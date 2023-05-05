from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..dependencies.security import get_current_user
from ..db import database
from ..db.schemas.user import User, UserUpdate
from ..db.crud.user import (
    get_user_by_id,
    update_user,
)
from uuid import UUID


router = APIRouter()


@router.get("/user/{user_id}", response_model=User)
def get(
    user_id: UUID,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    if current_user.id != user_id:
        raise HTTPException(status_code=403, detail="Forbidden")
    db_user = get_user_by_id(db, user_id=user_id)
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return db_user


@router.put("/user/{user_id}", response_model=User)
def update(
    user_id: UUID,
    user_update_data: UserUpdate,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    if current_user.id != user_id:
        raise HTTPException(status_code=403, detail="Forbidden")

    db_user = get_user_by_id(db, user_id=user_id)
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")

    return update_user(db, user_id, user=user_update_data)


@router.get("/me", response_model=User | None)
def get_me(
    current_user: User = Depends(get_current_user),
):
    if current_user is None:
        return None
    return current_user
