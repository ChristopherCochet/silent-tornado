from ..db.crud.user import get_user_by_id
from ..utils.security import decode_access_token
from fastapi import Request
from fastapi.responses import JSONResponse

from ..db import database


async def get_current_user(auth_token: str):
    if not auth_token:
        return None
    payload = decode_access_token(auth_token)
    user_id = payload.get("id")

    user = get_user_by_id(db=database.SessionLocal(), user_id=user_id)
    if not user:
        return None
    return user


excluded_paths = [
    "/auth/passwordless/request-login",
    "/auth/passwordless/verify-login",
    "/auth/register",
    "/docs",
    "/redoc",
    "/openapi.json",
]


class SecurityMiddleware:
    def __init__(self, app):
        self.app = app

    async def __call__(self, scope, receive, send):
        request = Request(scope, receive=receive)
        if request.method == "OPTIONS":
            return await self.app(scope, receive, send)
        if request.url.path not in excluded_paths:
            auth_cookie = request.cookies.get("auth_token")
            user = await get_current_user(auth_cookie)
            if not user:
                response = JSONResponse(
                    {"detail": "Not authenticated"}, status_code=401
                )
                return await response(scope, receive, send)

            request.state.user = user

        return await self.app(scope, receive, send)
