from sqlalchemy.orm import Session

from .. import models, schemas


def get_quiz_by_id(db: Session, quiz_id: int):
    return db.query(models.Quiz).filter(models.Quiz.id == quiz_id).first()


def get_all_quizzes_by_user(db: Session, user_id: int):
    return (
        db.query(models.Quiz)
        .filter(models.Quiz.user_id == user_id)
        .order_by(models.Quiz.id.desc())
        .all()
    )


def get_all_quizzes(db: Session, skip: int = 0, limit: int = 100):
    return (
        db.query(models.Quiz)
        .order_by(models.Quiz.id.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )


def create_quiz(db: Session, quiz: schemas.QuizUpdate, user_id: int):
    db_quiz = models.Quiz(
        title=quiz.title, description=quiz.description, user_id=user_id
    )
    db.add(db_quiz)
    db.commit()
    db.refresh(db_quiz)
    print(f"Quiz {db_quiz.id} created successfully")
    return db_quiz


def update_quiz(db: Session, quiz_id: int, quiz: schemas.QuizCreate):
    db_quiz = get_quiz_by_id(db, quiz_id=quiz_id)
    db_quiz.title = quiz.title
    db_quiz.description = quiz.description
    db.commit()
    db.refresh(db_quiz)
    print(f"Quiz {db_quiz.id} updated successfully")
    return db_quiz


def delete_quiz(db: Session, quiz_id: int):
    db_quiz = get_quiz_by_id(db, quiz_id=quiz_id)
    db.delete(db_quiz)
    db.commit()
    print(f"Quiz {db_quiz.id} deleted successfully")
    return db_quiz
