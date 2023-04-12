from ..db.crud.user import get_user_by_id
from ..utils.security import decode_access_token
from ..config import settings

from fastapi import Request, Depends, HTTPException

from ..db import database


async def get_auth_token(request: Request):
    """This dependency retrieves the auth token from the request"""
    auth_token = request.cookies.get(settings.AUTH_TOKEN_COOKIE_NAME)
    if not auth_token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    return auth_token


async def get_current_user(request: Request, auth_token: str = Depends(get_auth_token)):
    """This is a dependency to check the current user and make the route protected"""
    payload = decode_access_token(auth_token)
    user_id = payload.get("id")
    user = get_user_by_id(db=database.SessionLocal(), user_id=user_id)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    return user
