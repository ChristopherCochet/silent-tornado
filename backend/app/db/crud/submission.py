from sqlalchemy.orm import Session

from .. import models
from ..schemas.submission import SubmissionCreate, SubmissionUpdate


def get_submission_by_id(db: Session, submission_id: int):
    return (
        db.query(models.Submission)
        .filter(models.Submission.id == submission_id)
        .first()
    )


def get_submissions_by_quiz_id(db: Session, quiz_id: int):
    return (
        db.query(models.Submission)
        .filter(models.Submission.quiz_id == quiz_id)
        .order_by(models.Submission.id)
        .all()
    )


def create_submission(db: Session, submission: SubmissionCreate):
    db_submission = models.Submission(quiz_id=submission.quiz_id)
    db.add(db_submission)
    db.commit()
    db.refresh(db_submission)
    return db_submission


def update_submission(db: Session, submission: SubmissionUpdate):
    db_submission = get_submission_by_id(db, submission_id=submission.id)
    for key, value in submission.dict().items():
        setattr(db_submission, key, value)
    db.commit()
    db.refresh(db_submission)
    return db_submission


def delete_submission(db: Session, submission_id: int):
    db_submission = get_submission_by_id(db, submission_id=submission_id)
    if db_submission:
        db.delete(db_submission)
        db.commit()
        return True
    return False
