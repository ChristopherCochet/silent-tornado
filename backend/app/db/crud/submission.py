from sqlalchemy.orm import Session
import uuid

from .. import models
from ..schemas.submission import SubmissionCreate, SubmissionUpdate


def get_submission_by_id(db: Session, submission_id: uuid.UUID):
    return (
        db.query(models.Submission)
        .filter(models.Submission.id == submission_id)
        .first()
    )


def get_submissions_by_quiz_id(db: Session, quiz_id: uuid.UUID):
    return (
        db.query(models.Submission)
        .filter(models.Submission.quiz_id == quiz_id)
        .order_by(models.Submission.id)
        .all()
    )


def create_submission(db: Session, create_submission_input: SubmissionCreate):
    db_submission = models.Submission(quiz_id=create_submission_input.quiz_id)
    db.add(db_submission)
    db.commit()
    db.refresh(db_submission)
    print(f"Submission {db_submission.id} created successfully")
    return db_submission


def update_submission(
    db: Session, submission_id: uuid.UUID, update_submission_input: SubmissionUpdate
):
    db_submission = get_submission_by_id(db, submission_id=submission_id)
    for key, value in update_submission_input.dict(exclude_unset=True).items():
        setattr(db_submission, key, value)
    db.commit()
    db.refresh(db_submission)
    print(f"Submission {db_submission.id} updated successfully")
    return db_submission


def delete_submission(db: Session, submission_id: uuid.UUID):
    db_submission = get_submission_by_id(db, submission_id=submission_id)
    if db_submission:
        db.delete(db_submission)
        db.commit()
        print(f"Submission {db_submission.id} deleted successfully")
        return True
    return False
