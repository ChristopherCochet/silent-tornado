import uuid

from sqlalchemy.orm import Session

from ...utils.logger import logger
from .. import models
from ..schemas.user import UserCreate, UserUpdate


def get_user_by_email(db: Session, email: str):
    return db.query(models.User).filter(models.User.email == email).first()


def get_all_users(db: Session, skip: int = 0, limit: int = 100):
    return (
        db.query(models.User).order_by(models.User.id).offset(skip).limit(limit).all()
    )


def get_user_by_id(db: Session, id: uuid.UUID):
    return db.query(models.User).filter(models.User.id == id).first()


def create_user(db: Session, user: UserCreate):
    db_user = models.User(email=user.email, name=user.name, company_id=user.company_id)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    logger.info(f"User {db_user.id} created successfully")
    return db_user


def update_user(db: Session, id: uuid.UUID, user: UserUpdate):
    db_user = get_user_by_id(db, id=id)
    for attr, value in user.dict(exclude_unset=True).items():
        setattr(db_user, attr, value)
    db.commit()
    db.refresh(db_user)
    logger.info(f"User {db_user.id} updated successfully")
    return db_user
