from sqlalchemy.orm import Session

from .. import models
from ..schemas.question import QuestionCreate, QuestionUpdate
from uuid import UUID


def get_question_by_id(db: Session, question_id: UUID):
    return db.query(models.Question).filter(models.Question.id == question_id).first()


def create_question(db: Session, question_create_input: QuestionCreate):
    db_question = models.Question(**question_create_input.dict())
    db.add(db_question)
    db.commit()
    db.refresh(db_question)
    print(f"Question {db_question.id} created successfully")
    return db_question


def update_question(
    db: Session,
    question_id: UUID,
    question_update_input: QuestionUpdate,
):
    db_question = get_question_by_id(db, question_id=question_id)
    for attr, value in question_update_input.dict(exclude_unset=True).items():
        setattr(db_question, attr, value)
    db.commit()
    db.refresh(db_question)
    print(f"Question {db_question.id} updated successfully")
    return db_question


def delete_question(db: Session, question_id: UUID):
    db_question = get_question_by_id(db, question_id=question_id)
    db.delete(db_question)
    db.commit()
    print(f"Question {db_question.id} deleted successfully")
    return db_question
