from sqlalchemy.orm import Session
from ..db.crud.user import get_user_by_email
from fastapi import HTTPException


def check_existing_email(db: Session, email: str):
    db_user = get_user_by_email(db, email=email)
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
