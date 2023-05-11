from sqlalchemy.orm import Session
from uuid import UUID, uuid4

from .. import models
from ..schemas.quiz import QuizCreate, QuizUpdate


def get_quiz_by_id(db: Session, quiz_id: UUID):
    return db.query(models.Quiz).filter(models.Quiz.id == quiz_id).first()


def get_quiz_by_slug(db: Session, slug: str):
    return db.query(models.Quiz).filter(models.Quiz.slug == slug).first()


def get_all_quizzes_by_user(
    db: Session, user_id: UUID, skip: int = 0, limit: int = 100
):
    return (
        db.query(models.Quiz)
        .filter(models.Quiz.user_id == user_id)
        .order_by(models.Quiz.id)
        .offset(skip)
        .limit(limit)
        .all()
    )


def get_all_quizzes(db: Session, skip: int = 0, limit: int = 100):
    return (
        db.query(models.Quiz).order_by(models.Quiz.id).offset(skip).limit(limit).all()
    )


def create_quiz(db: Session, quiz_create_input: QuizCreate, user_id: UUID):
    db_quiz = models.Quiz(title=quiz_create_input.title, user_id=user_id)
    # Generate a slug for the quiz
    db_quiz.slug = (
        f"{quiz_create_input.title.lower().replace(' ', '_')}_{uuid4().hex[:6]}"
    )
    db.add(db_quiz)
    db.commit()
    db.refresh(db_quiz)
    print(f"Quiz {db_quiz.id} created successfully")
    return db_quiz


def update_quiz(db: Session, quiz_id: UUID, quiz_update_input: QuizUpdate):
    db_quiz = get_quiz_by_id(db, quiz_id=quiz_id)
    for attr, value in quiz_update_input.dict(exclude_unset=True).items():
        setattr(db_quiz, attr, value)
    db.commit()
    db.refresh(db_quiz)
    print(f"Quiz {db_quiz.id} updated successfully")
    return db_quiz


def delete_quiz(db: Session, quiz_id: UUID):
    db_quiz = get_quiz_by_id(db, quiz_id=quiz_id)
    db.delete(db_quiz)
    db.commit()
    print(f"Quiz {db_quiz.id} deleted successfully")
    return db_quiz
