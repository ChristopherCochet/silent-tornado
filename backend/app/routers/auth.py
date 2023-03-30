from sqlalchemy.orm import Session
from ..db import schemas, database
from ..utils.security import create_access_token, decode_token
from ..db.crud.user import get_user_by_email
from fastapi import APIRouter, HTTPException, Depends

router = APIRouter()


@router.post("/auth/login")
def login(email: str, db: Session = Depends(database.get_db)):
    user = get_user_by_email(db, email)
    if user is None:
        raise HTTPException(status_code=404, detail="Email not found")

    token_info = {
        "id": user.id,
    }

    token = create_access_token(token_info)

    return {"token": token}


@router.post("/auth/verify")
def verify_token(token: str):
    token_info = decode_token(token)

    return {"token": token_info}
