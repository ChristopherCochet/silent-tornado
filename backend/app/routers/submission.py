from ..db.crud.quiz import get_quiz_by_id
from ..dependencies.security import get_current_user
from ..db.crud.submission import (
    delete_submission,
    get_submission_by_id,
    get_submissions_by_quiz_id,
    update_submission,
)
from ..db import schemas, database
from sqlalchemy.orm import Session
from fastapi import APIRouter, Depends, HTTPException

router = APIRouter()

router.prefix = "/submission"


@router.get("/")
def get_all_by_quiz_id(
    quiz_id: int,
    db: Session = Depends(database.get_db),
    current_user: schemas.User = Depends(get_current_user),
):
    db_quiz = get_quiz_by_id(db, quiz_id=quiz_id)
    if db_quiz.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Forbidden")

    return get_submissions_by_quiz_id(db, quiz_id=quiz_id)


@router.get("/{submission_id}")
def get(
    submission_id: int,
    db: Session = Depends(database.get_db),
):
    db_submission = get_submission_by_id(db, submission_id=submission_id)
    if db_submission is None:
        raise HTTPException(status_code=404, detail="Submission not found")
    return db_submission


@router.put("/{submission_id}")
def update(
    submission_id: int,
    submission: schemas.SubmissionCreate,
    db: Session = Depends(database.get_db),
    current_user: schemas.User = Depends(get_current_user),
):
    db_submission = get_submission_by_id(db, submission_id=submission_id)
    if db_submission is None:
        raise HTTPException(status_code=404, detail="Submission not found")
    update_submission(
        db,
        submission_id=submission_id,
        submission=submission,
    )
    return db_submission


@router.delete("/{submission_id}")
def delete(
    submission_id: int,
    db: Session = Depends(database.get_db),
    current_user: schemas.User = Depends(get_current_user),
):
    db_submission = get_submission_by_id(db, submission_id=submission_id)
    if db_submission is None:
        raise HTTPException(status_code=404, detail="Submission not found")
    delete_submission(db, submission_id=submission_id)
    return db_submission
