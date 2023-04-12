from typing import List
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from ..db import schemas, database
from ..db.crud.user import (
    get_user_by_id,
    get_user_by_email,
    get_all_users,
    create_user,
    update_user,
)


router = APIRouter()


@router.get("/user/{user_id}", response_model=schemas.User)
def read_user(user_id: int, db: Session = Depends(database.get_db)):
    db_user = get_user_by_id(db, user_id=user_id)
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return db_user


@router.put("/user/{user_id}", response_model=schemas.User)
def update(
    user_id: int, user: schemas.UserUpdate, db: Session = Depends(database.get_db)
):
    db_user = get_user_by_id(db, user_id=user_id)
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")

    return update_user(db, user_id, user=user)


@router.get("/me")
def read_user_me(request: Request):
    current_user = request.state.user
    if current_user is None:
        return None
    return current_user
