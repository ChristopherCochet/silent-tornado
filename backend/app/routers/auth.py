from datetime import timedelta
from typing import Annotated

import requests
from fastapi import Depends, HTTPException, Response
from fastapi.responses import RedirectResponse
from sqlalchemy.orm import Session

from ..config import Environment, settings
from ..db import database
from ..db.crud.company import create_company
from ..db.crud.user import create_user, get_user_by_email
from ..db.schemas.company import CompanyCreate
from ..db.schemas.user import User, UserCreate, UserRegister
from ..dependencies.authentication import get_current_user
from ..utils.email import email_client
from ..utils.router import APIRouter
from ..utils.security import (
    create_access_token,
    create_invite_token,
    decode_invite_token,
)

router = APIRouter()

router.prefix = "/auth"

GITHUB_CLIENT_ID = "48aa0d22fb9bf98c15cc"
GITHUB_CLIENT_SECRET = "7bd2e1eaaff80e1eb21f37ec334c8a80036bfe75"


@router.post("/register")
def register_user(
    registration_data: UserRegister, db: Session = Depends(database.get_db)
) -> dict:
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
def verify_passwordless_login(token: str, response: Response) -> dict:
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
        samesite=settings.ENVIRONMENT == Environment.PRODUCTION.value
        and "None"
        or None,
        max_age=timedelta(days=settings.ACCESS_TOKEN_EXPIRE_DAYS).total_seconds(),
    )

    return {"status": 200, "message": f"User {token_info['id']} successfully logged in"}


@router.get("/github/request-login")
def request_github_login(
    current_user: Annotated[User, Depends(get_current_user)],
) -> dict:
    if current_user is not None:
        raise HTTPException(status_code=400, detail="Already logged in")

    return {
        "redirect_url": f"https://github.com/login/oauth/authorize?client_id={GITHUB_CLIENT_ID}",
        "status": 302,
    }


@router.get("/github/verify-login")
def verify_github_login(
    response: Response, code: str, db: Session = Depends(database.get_db)
) -> dict:
    github_access_token_response = requests.post(
        url="https://github.com/login/oauth/access_token",
        data={
            "client_id": GITHUB_CLIENT_ID,
            "client_secret": GITHUB_CLIENT_SECRET,
            "code": code,
        },
        headers={"Accept": "application/json"},
        timeout=10,
    )

    github_access_token = github_access_token_response.json()
    github_access_token = github_access_token["access_token"]

    github_user_response = requests.get(
        url="https://api.github.com/user",
        headers={
            "Accept": "application/json",
            "Authorization": f"Bearer {github_access_token}",
        },
        timeout=10,
    )

    github_user = github_user_response.json()

    db_user = get_user_by_email(db, email=github_user["email"])

    if db_user is None:
        db_company = create_company(
            db=db,
            company=CompanyCreate(name=github_user["name"]),
        )

        user_registration_data = UserCreate(
            email=github_user["email"],
            name=github_user["name"],
            company_id=db_company.id,
        )

        db_user = create_user(db=db, user=user_registration_data)

    token_info = {
        "id": db_user.id,
    }

    token = create_access_token(token_info)

    response.set_cookie(
        key=settings.AUTH_TOKEN_COOKIE_NAME,
        value=token,
        httponly=True,
        domain=settings.DOMAIN,
        secure=settings.ENVIRONMENT == Environment.PRODUCTION.value and True or False,
        samesite=settings.ENVIRONMENT == Environment.PRODUCTION.value
        and "None"
        or None,
        max_age=timedelta(days=settings.ACCESS_TOKEN_EXPIRE_DAYS).total_seconds(),
    )

    return {"status": 200, "message": f"User {token_info['id']} successfully logged in"}


@router.get("/logout")
def logout(
    response: Response,
    current_user: User = Depends(get_current_user),
) -> dict:
    if current_user is None:
        raise HTTPException(status_code=400, detail="Not logged in")
    # Delete token
    response.delete_cookie(
        key=settings.AUTH_TOKEN_COOKIE_NAME,
        domain=settings.DOMAIN,
    )

    return {"status": 200, "message": "User logged out"}
