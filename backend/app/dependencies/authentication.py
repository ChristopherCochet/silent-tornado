from fastapi import Depends, HTTPException, Request
from sqlalchemy.orm import Session

from ..config import settings
from ..db import database
from ..db.crud.user import get_user_by_id
from ..db.schemas.user import User
from ..utils.security import decode_access_token


async def get_auth_token(request: Request) -> str:
    """This dependency retrieves the auth token from the request"""
    auth_token = request.cookies.get(settings.AUTH_TOKEN_COOKIE_NAME)
    return auth_token


async def get_current_user(
    request: Request,
    auth_token: str = Depends(get_auth_token),
    db: Session = Depends(database.get_db),
) -> User | None:
    """This is a dependency to check the current user and make the route protected"""
    if not auth_token:
        return None
    payload = decode_access_token(auth_token)
    id = payload.get("id")
    user = get_user_by_id(db=db, id=id)
    if not user:
        raise HTTPException(status_code=401, detail="Unauthorized")
    return user
