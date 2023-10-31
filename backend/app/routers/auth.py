from typing import Annotated

from fastapi import Body, Depends, HTTPException, Response
from fastapi.responses import RedirectResponse
from sqlalchemy.orm import Session

from ..config import settings
from ..db import database
from ..db.crud.company import create_company, get_company_by_user_id
from ..db.crud.user import create_user, get_user_by_email, update_user
from ..db.schemas.company import CompanyCreate
from ..db.schemas.user import User, UserCreate, UserRegister, UserUpdate
from ..dependencies.authentication import (
    get_current_user,
    get_github_access_token,
    get_github_user,
)
from ..utils.email import email_client
from ..utils.router import APIRouter
from ..utils.security import (
    create_access_token,
    create_invite_token,
    decode_invite_token,
    delete_auth_cookie,
    set_auth_cookie,
)

router = APIRouter()

router.prefix = "/auth"


@router.post("/register")
def register_user(
    current_user: Annotated[User, Depends(get_current_user)],
    registration_data: UserRegister,
    db: Session = Depends(database.get_db),
) -> dict:
    if current_user is not None:
        raise HTTPException(status_code=400, detail="Already logged in")

    db_user = get_user_by_email(db, email=registration_data.email)
    if db_user is not None:
        raise HTTPException(status_code=409, detail="Email already registered")
    db_company = create_company(
        db=db,
        company=CompanyCreate(name=registration_data.company_name),
    )

    user_registration_data = UserCreate(
        email=registration_data.email,
        name=registration_data.name,
        company_id=db_company.id,
    )

    db_user = create_user(db=db, user=user_registration_data)
    token_info = {
        "id": db_user.id,
    }

    token = create_invite_token(token_info)

    data = {
        "name": db_user.name,
        "verificationUrl": f"{settings.FRONTEND_URL}/auth/verify-login/{token}",
    }
    try:
        email_client.send_mail(
            recipients=[registration_data.email],
            subject=f"Thanks for logging in, {db_user.name}!",
            data=data,
            template_id=settings.SENDGRID_SIGNUP_TEMPLATE_ID,
        )
    except:
        raise HTTPException(status_code=500, detail="Something went wrong")

    return {"status": 200, "message": "User created"}


@router.post("/passwordless/request-login")
def request_passwordless_login(
    current_user: Annotated[User, Depends(get_current_user)],
    email: str,
    db: Session = Depends(database.get_db),
) -> dict:
    if current_user is not None:
        raise HTTPException(status_code=400, detail="Already logged in")

    user = get_user_by_email(db, email)
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")

    token_info = {
        "id": user.id,
    }

    token = create_invite_token(token_info)

    data = {
        "name": user.name,
        "verificationUrl": f"{settings.FRONTEND_URL}/auth/verify-login/{token}",
    }

    try:
        email_client.send_mail(
            recipients=[email],
            subject=f"Thanks for logging in, {user.name}!",
            data=data,
            template_id=settings.SENDGRID_LOGIN_TEMPLATE_ID,
        )
    except:
        raise HTTPException(status_code=500, detail="Something went wrong")

    return {"message": "Email successfully sent"}


@router.get("/passwordless/verify-login")
def verify_passwordless_login(
    token: str, response: Response, current_user: User = Depends(get_current_user)
) -> dict:
    if current_user is not None:
        raise HTTPException(status_code=400, detail="Already logged in")

    token_info = decode_invite_token(token)

    if token_info is None:
        raise HTTPException(status_code=401, detail="Invalid token")

    token = create_access_token(token_info)

    set_auth_cookie(response=response, token=token)

    return {"status": 200, "message": f"User {token_info['id']} successfully logged in"}


@router.get("/github/request-login")
def request_github_login(
    current_user: Annotated[User, Depends(get_current_user)],
):
    if current_user is not None:
        raise HTTPException(status_code=400, detail="Already logged in")

    return {
        "url": f"https://github.com/login/oauth/authorize?client_id={settings.GITHUB_CLIENT_ID}",
        "status": 200,
    }


@router.get("/github/verify-login")
def verify_github_login(
    code: str,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
) -> RedirectResponse:
    if current_user is not None:
        raise HTTPException(status_code=400, detail="Already logged in")

    github_access_token = get_github_access_token(code)

    github_user = get_github_user(access_token=github_access_token)

    if github_user["email"] is None:
        raise HTTPException(
            status_code=400,
            detail="Your GitHub account must have a public email address to log in",
        )

    db_user = get_user_by_email(db, email=github_user["email"])

    if db_user is None:
        db_company = create_company(
            db=db,
            company=CompanyCreate(name=github_user["login"]),
        )

        user_name = github_user["name"] or github_user["login"]

        user_registration_data = UserCreate(
            email=github_user["email"],
            name=user_name,
            company_id=db_company.id,
        )

        db_user = create_user(db=db, user=user_registration_data)

    token_info = {
        "id": db_user.id,
    }

    token = create_access_token(token_info)

    redirect_response = RedirectResponse(url=settings.FRONTEND_URL, status_code=302)

    set_auth_cookie(response=redirect_response, token=token)

    return redirect_response


@router.get("/logout")
def logout(
    response: Response,
    current_user: User = Depends(get_current_user),
) -> dict:
    if current_user is None:
        raise HTTPException(status_code=400, detail="Not logged in")
    # Delete token
    delete_auth_cookie(response=response)

    return {"status": 200, "message": "User logged out"}


# Accept invite
@router.post(
    "/accept-invite",
)
def accept_invite(
    response: Response,
    inviteCode: str = Body(...),
    email: str = Body(...),
    name: str = Body(...),
    db: Session = Depends(database.get_db),
):
    db_user = get_user_by_email(db, email=email)

    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")

    if db_user.active:
        raise HTTPException(status_code=400, detail="User already active")

    db_company = get_company_by_user_id(db, user_id=db_user.id)
    if db_company is None:
        raise HTTPException(status_code=404, detail="Company not found")

    if db_company.invite_code != inviteCode:
        raise HTTPException(status_code=400, detail="Invalid invite code")

    update_data = {"name": name, "active": True}

    db_user = update_user(db, id=db_user.id, user=UserUpdate(**update_data))

    token_info = {
        "id": db_user.id,
    }

    token = create_invite_token(token_info)

    data = {
        "name": db_user.name,
        "verificationUrl": f"{settings.FRONTEND_URL}/auth/verify-login/{token}",
    }

    try:
        email_client.send_mail(
            recipients=[email],
            subject=f"Thanks for logging in, {db_user.name}!",
            data=data,
            template_id=settings.SENDGRID_LOGIN_TEMPLATE_ID,
        )
    except:
        raise HTTPException(status_code=500, detail="Something went wrong")

    return {"message": "User accepted invite", "status": 200}
