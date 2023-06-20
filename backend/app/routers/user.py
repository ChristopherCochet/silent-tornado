from fastapi import Depends, HTTPException
from sqlalchemy.orm import Session

from ..dependencies.security import get_current_user
from ..db import database
from ..db.schemas.user import User, UserUpdate
from ..db.crud.user import (
    get_user_by_id,
    update_user,
)
from uuid import UUID
from ..utils.router import APIRouter
from ..utils.logger import logger


router = APIRouter()


@router.get("/user/{id}", response_model=User)
def get(
    id: UUID,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    if current_user.id != id:
        raise HTTPException(status_code=403, detail="Forbidden")
    db_user = get_user_by_id(db, id=id)
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return db_user


@router.put("/user/{id}", response_model=User)
def update(
    id: UUID,
    user_update_data: UserUpdate,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    if current_user.id != id:
        raise HTTPException(status_code=403, detail="Forbidden")

    db_user = get_user_by_id(db, id=id)
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")

    update_user(db, id, user=user_update_data)
    return db_user


@router.get("/me", response_model=User | None)
def get_me(
    current_user: User = Depends(get_current_user),
):
    if current_user is None:
        return None
    return current_user
