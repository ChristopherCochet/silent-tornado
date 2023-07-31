from uuid import UUID

from sqlalchemy.orm import Session

from ...utils.logger import logger
from .. import models
from ..schemas.question import QuestionCreate, QuestionUpdate


def get_question_by_id(db: Session, id: UUID):
    return db.query(models.Question).filter(models.Question.id == id).first()


def create_question(db: Session, question_create_input: QuestionCreate):
    db_question = models.Question(**question_create_input.dict())
    db.add(db_question)
    db.commit()
    db.refresh(db_question)
    logger.info(f"Question {db_question.id} created successfully")
    return db_question


def update_question(
    db: Session,
    id: UUID,
    question_update_input: QuestionUpdate,
):
    db_question = get_question_by_id(db, id=id)
    for attr, value in question_update_input.dict(exclude_unset=True).items():
        setattr(db_question, attr, value)
    db.commit()
    db.refresh(db_question)
    logger.info(f"Question {db_question.id} updated successfully")
    return db_question


def delete_question(db: Session, id: UUID):
    db_question = get_question_by_id(db, id=id)
    db.delete(db_question)
    # Delete all question options associated with the question
    db_question_options = db.query(models.QuestionOption).filter(
        models.QuestionOption.question_id == id
    )
    for db_question_option in db_question_options:
        db.delete(db_question_option)
    db_answers = db.query(models.Answer).filter(models.Answer.question_id == id)
    for db_answer in db_answers:
        db.delete(db_answer)
    db.commit()
    logger.info(f"Question {db_question.id} deleted successfully")
    return db_question
