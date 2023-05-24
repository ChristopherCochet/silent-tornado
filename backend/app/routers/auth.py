from datetime import timedelta
from typing import Annotated
from sqlalchemy.orm import Session
from ..db.crud.company import create_company
from ..db.crud.user import create_user, get_user_by_email
from ..dependencies.security import get_current_user
from ..db.schemas.user import UserCreate, UserRegister, User
from ..db.schemas.company import CompanyCreate
from ..utils.email import send_mail
from ..config import Environment, settings
from ..db import database
from ..utils.security import (
    create_access_token,
    create_invite_token,
    decode_invite_token,
)
from fastapi import HTTPException, Depends, Response
from ..utils.router import APIRouter


router = APIRouter()

router.prefix = "/auth"


@router.post("/passwordless/request-login")
def request_login(
    current_user: Annotated[User, Depends(get_current_user)],
    email: str,
    db: Session = Depends(database.get_db),
):
    print(email)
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
        send_mail(
            data,
            subject=f"Thanks for logging in, {user.name}!",
            template_id=settings.SENDGRID_LOGIN_TEMPLATE_ID,
            recipients=[email],
        )
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Something went wrong")

    return {"message": "Email successfully sent"}


@router.get("/passwordless/verify-login")
def verify_token(token: str, response: Response):
    token_info = decode_invite_token(token)

    if token_info is None:
        raise HTTPException(status_code=401, detail="Invalid token")

    token = create_access_token(token_info)

    response.set_cookie(
        key=settings.AUTH_TOKEN_COOKIE_NAME,
        value=token,
        httponly=True,
        domain=settings.DOMAIN,
        secure=settings.ENVIRONMENT == Environment.PRODUCTION.value and True or False,
        samesite="none",
        max_age=timedelta(days=settings.ACCESS_TOKEN_EXPIRE_DAYS).total_seconds(),
    )

    return {"status": 200, "message": f"User {token_info['id']} successfully logged in"}


@router.get("/logout")
def logout(
    response: Response,
    current_user: User = Depends(get_current_user),
):
    if current_user is None:
        raise HTTPException(status_code=400, detail="Not logged in")
    # Delete token
    response.delete_cookie(
        key=settings.AUTH_TOKEN_COOKIE_NAME,
        domain=settings.DOMAIN,
        secure=settings.ENVIRONMENT == Environment.PRODUCTION.value and True or False,
        samesite="none",
    )

    return {"status": 200, "message": "User logged out"}


@router.post("/register")
def register_user(
    registration_data: UserRegister, db: Session = Depends(database.get_db)
):
    db_user = get_user_by_email(db, email=registration_data.email)
    if db_user is not None:
        raise HTTPException(status_code=400, detail="Email already registered")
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
        send_mail(
            data,
            subject=f"Thanks for logging in, {db_user.name}!",
            template_id=settings.SENDGRID_SIGNUP_TEMPLATE_ID,
            recipients=[registration_data.email],
        )
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Something went wrong")

    return {"status": 200, "message": "User created"}
