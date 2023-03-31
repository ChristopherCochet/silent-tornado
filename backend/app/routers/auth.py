from datetime import timedelta, datetime
from sqlalchemy.orm import Session

from ..config import settings
from ..db import database
from ..utils.security import (
    create_access_token,
    create_invite_token,
    decode_invite_token,
)
from ..db.crud.user import get_user_by_email
from fastapi import APIRouter, HTTPException, Depends, Response

router = APIRouter()


@router.post("/auth/passwordless/request-login")
def request_login(email: str, db: Session = Depends(database.get_db)):
    user = get_user_by_email(db, email)
    if user is None:
        raise HTTPException(status_code=404, detail="Email not found")

    token_info = {
        "id": user.id,
    }

    token = create_invite_token(token_info)

    # TODO: Send email with token

    return {"token": token}


@router.post("/auth/passwordless/verify-login")
def verify_token(token: str, response: Response):
    token_info = decode_invite_token(token)

    if token_info is None:
        response.status_code = 401
        return {"message": "Invalid token"}

    token = create_access_token(token_info)

    response.set_cookie(
        key="auth_token",
        value=token,
        httponly=True,
        samesite="none",
        max_age=timedelta(days=settings.ACCESS_TOKEN_EXPIRE_DAYS).total_seconds(),
    )

    return {"message": "User successfully logged in", "token": token}
