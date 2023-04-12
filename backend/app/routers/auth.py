from datetime import timedelta, datetime
from sqlalchemy.orm import Session

from ..dependencies.security import get_current_user

from ..db import schemas

from ..utils.email import send_mail

from ..config import settings
from ..db import database
from ..utils.security import (
    create_access_token,
    create_invite_token,
    decode_invite_token,
)
from ..db.crud.user import create_user, get_user_by_email
from fastapi import APIRouter, HTTPException, Depends, Response

router = APIRouter()

router.prefix = "/auth"


@router.post("/passwordless/request-login")
def request_login(email: str, db: Session = Depends(database.get_db)):
    user = get_user_by_email(db, email)
    if user is None:
        raise HTTPException(status_code=404, detail="Email not found")

    token_info = {
        "id": user.id,
    }

    token = create_invite_token(token_info)

    data = {
        "verificationUrl": f"{settings.FRONTEND_URL}/auth/verify-login/{token}",
    }

    try:
        send_mail(
            data,
            subject="hello world!",
            template_id=settings.SENDGRID_INVITE_TEMPLATE_ID,
            recipients="tevci93@gmail.com",
        )
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Email could not be sent")

    return "Email sent to user"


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
        samesite="none",
        max_age=timedelta(days=settings.ACCESS_TOKEN_EXPIRE_DAYS).total_seconds(),
    )

    return f"User {token_info['id']} successfully logged in"


@router.get("/logout")
def logout(
    response: Response,
    current_user: schemas.User = Depends(get_current_user),
):
    response.delete_cookie(key="auth_token")
    return "Successfully logged out"


@router.post("/register")
def register_user(user: schemas.UserCreate, db: Session = Depends(database.get_db)):
    db_user = get_user_by_email(db, email=user.email)
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    return create_user(db=db, user=user)
