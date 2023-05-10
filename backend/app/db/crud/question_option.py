from sqlalchemy.orm import Session
import uuid

from .. import models
from ..schemas.question_option import QuestionOptionCreate, QuestionOptionUpdate


def get_question_option_by_id(db: Session, question_option_id: uuid.UUID):
    return (
        db.query(models.QuestionOption)
        .filter(models.QuestionOption.id == question_option_id)
        .first()
    )


def get_question_option_by_question_id(db: Session, question_id: uuid.UUID):
    return (
        db.query(models.QuestionOption)
        .filter(models.QuestionOption.question_id == question_id)
        .order_by(models.QuestionOption.id)
        .all()
    )


def create_question_option(db: Session, question_option: QuestionOptionCreate):
    db_question_option = models.QuestionOption(
        id=uuid.uuid4(), **question_option.dict()
    )
    db.add(db_question_option)
    db.commit()
    db.refresh(db_question_option)
    print(f"QuestionOption {db_question_option.id} created successfully")
    return db_question_option


def update_question_option(
    db: Session,
    question_option_id: uuid.UUID,
    question_option: QuestionOptionUpdate,
):
    db_question_option = get_question_option_by_id(
        db, question_option_id=question_option_id
    )
    for key, value in question_option.dict(exclude_unset=True).items():
        setattr(db_question_option, key, value)
    db.commit()
    db.refresh(db_question_option)
    print(f"QuestionOption {db_question_option.id} updated successfully")
    return db_question_option


def delete_question_option(db: Session, question_option_id: uuid.UUID):
    db_question_option = get_question_option_by_id(
        db, question_option_id=question_option_id
    )
    db.delete(db_question_option)
    db.commit()
    print(f"QuestionOption {db_question_option.id} deleted successfully")
    return db_question_option
