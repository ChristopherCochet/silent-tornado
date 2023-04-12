from typing import List
from ..dependencies.security import get_current_user
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from ..db import schemas, database
from ..db.crud.user import (
    get_user_by_id,
    update_user,
)


router = APIRouter()


@router.get("/user/{user_id}", response_model=schemas.User)
def read_user(
    user_id: int,
    db: Session = Depends(database.get_db),
    current_user: schemas.User = Depends(get_current_user),
):
    if current_user != user_id:
        raise HTTPException(status_code=403, detail="Forbidden")
    db_user = get_user_by_id(db, user_id=user_id)
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return db_user


@router.put("/user/{user_id}", response_model=schemas.User)
def update(
    user_id: int,
    user_update_data: schemas.UserUpdate,
    db: Session = Depends(database.get_db),
    current_user: schemas.User = Depends(get_current_user),
):
    if current_user != user_id:
        raise HTTPException(status_code=403, detail="Forbidden")

    db_user = get_user_by_id(db, user_id=user_id)
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")

    return update_user(db, user_id, user=user_update_data)


@router.get("/me")
def read_user_me(
    current_user: schemas.User = Depends(get_current_user),
):
    if current_user is None:
        return None
    return current_user
