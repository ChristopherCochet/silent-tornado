import uuid
from datetime import datetime, timedelta

from jose import jwt

from ..config import settings


def generate_jwt(
    data: dict,
    algorithm: str = settings.ALGORITHM,
    secret_key: str = settings.ACCESS_TOKEN_SECRET_KEY,
    expires_delta: timedelta = timedelta(days=settings.ACCESS_TOKEN_EXPIRE_DAYS),
) -> str:
    for key, value in data.items():
        if isinstance(value, uuid.UUID):
            data[key] = str(value)

    to_encode = data.copy()
    expire = datetime.utcnow() + expires_delta

    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, secret_key, algorithm)
    return encoded_jwt


def decode_jwt(
    token: str,
    algorithm: str = settings.ALGORITHM,
    secret_key: str = settings.ACCESS_TOKEN_SECRET_KEY,
) -> dict:
    try:
        payload = jwt.decode(token, secret_key, algorithms=[algorithm])
        return payload
    except jwt.JWTError:
        return None


def create_access_token(data: dict) -> str:
    return generate_jwt(data)


def decode_access_token(token: str) -> dict:
    return decode_jwt(token)


def create_invite_token(data: dict) -> str:
    return generate_jwt(
        data,
        algorithm=settings.ALGORITHM,
        secret_key=settings.INVITE_TOKEN_SECRET_KEY,
        expires_delta=timedelta(minutes=settings.INVITE_TOKEN_EXPIRE_MINUTES),
    )


def decode_invite_token(token: str) -> dict:
    return decode_jwt(
        token, algorithm=settings.ALGORITHM, secret_key=settings.INVITE_TOKEN_SECRET_KEY
    )
