from sqlalchemy.orm import Session

from .. import models, schemas


def get_question_by_id(db: Session, question_id: int):
    return db.query(models.Question).filter(models.Question.id == question_id).first()


def get_question_by_quiz_id(db: Session, quiz_id: int):
    return db.query(models.Question).filter(models.Question.quiz_id == quiz_id).all()


def create_question(db: Session, question: schemas.QuestionCreate, quiz_id: int):
    db_question = models.Question(question=question, quiz_id=quiz_id)
    db.add(db_question)
    db.commit()
    db.refresh(db_question)
    print(f"Question {db_question.id} created successfully")
    return db_question


def update_question(db: Session, question_id: int, question: schemas.QuestionCreate):
    db_question = get_question_by_id(db, question_id=question_id)
    for attr, value in question.dict().items():
        setattr(db_question, attr, value)
    db.commit()
    db.refresh(db_question)
    print(f"Question {db_question.id} updated successfully")
    return db_question


def delete_question(db: Session, question_id: int):
    db_question = get_question_by_id(db, question_id=question_id)
    db.delete(db_question)
    db.commit()
    print(f"Question {db_question.id} deleted successfully")
    return db_question
