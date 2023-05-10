from sqlalchemy.orm import Session
from uuid import UUID

from .. import models
from ..schemas.answer import AnswerCreate, AnswerUpdate


def get_answer_by_id(db: Session, answer_id: UUID):
    return db.query(models.Answer).filter(models.Answer.id == answer_id).first()


def get_answers_by_submission_id(db: Session, submission_id: UUID):
    return (
        db.query(models.Answer)
        .filter(models.Answer.submission_id == submission_id)
        .all()
    )


def create_answer(db: Session, answer_create_input: AnswerCreate):
    db_answer = models.Answer(**answer_create_input.dict())
    db.add(db_answer)
    db.commit()
    db.refresh(db_answer)
    print(f"Answer {db_answer.id} created successfully")
    return db_answer


def update_answer(db: Session, answer_id: UUID, answer: AnswerUpdate):
    db_answer = get_answer_by_id(db, answer_id=answer_id)
    for key, value in answer.dict(exclude_unset=True).items():
        setattr(db_answer, key, value)
    db.commit()
    db.refresh(db_answer)
    print(f"Answer {db_answer.id} updated successfully")
    return db_answer


def delete_answer(db: Session, answer_id: UUID):
    db_answer = get_answer_by_id(db, answer_id=answer_id)
    db.delete(db_answer)
    db.commit()
    print(f"Answer {db_answer.id} deleted successfully")
    return db_answer
