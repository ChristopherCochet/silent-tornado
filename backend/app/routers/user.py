from typing import List
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from ..db import schemas, database
from ..db.crud.user import get_user, get_user_by_email, get_users, create_user


router = APIRouter()


@router.post(
    "/users/",
    response_model=schemas.User,
)
def create_new_user(user: schemas.UserCreate, db: Session = Depends(database.get_db)):
    db_user = get_user_by_email(db, email=user.email)
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    return create_user(db=db, user=user)


@router.get("/users/", response_model=List[schemas.User])
def read_users(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(database.get_db),
):
    users = get_users(db, skip=skip, limit=limit)
    return users


@router.get("/users/{user_id}", response_model=schemas.User)
def read_user(user_id: int, db: Session = Depends(database.get_db)):
    db_user = get_user(db, user_id=user_id)
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return db_user


@router.get("/me")
def read_user_me(request: Request, db: Session = Depends(database.get_db)):
    current_user = request.state.user
    if current_user is None:
        raise HTTPException(status_code=401, detail="Not authenticated")

    return current_user
