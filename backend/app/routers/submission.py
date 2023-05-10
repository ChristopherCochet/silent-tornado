from ..helpers.generate_pdf import generate_pdf
from ..db.schemas.answer import AnswerCreate
from ..helpers.submission import compute_submission_score
from ..db.crud.answer import create_answer
from ..db.crud.quiz import get_quiz_by_id
from ..dependencies.security import get_current_user
from ..db.crud.submission import (
    create_submission,
    delete_submission,
    get_submission_by_id,
    get_submissions_by_quiz_id,
    update_submission,
)
from ..db import database
from ..db.schemas.submission import SubmissionUpdate, SubmissionCreate, Submission
from ..db.schemas.user import User
from sqlalchemy.orm import Session
from fastapi import APIRouter, Depends, HTTPException
from datetime import datetime
from uuid import UUID


router = APIRouter()

router.prefix = "/submission"


@router.post("/", response_model=Submission)
def create(
    create_submission_input: SubmissionCreate,
    db: Session = Depends(database.get_db),
):
    db_questions = get_quiz_by_id(db, quiz_id=create_submission_input.quiz_id).questions

    db_submission = create_submission(
        db=db, create_submission_input=create_submission_input
    )
    # Create answers for submission
    for question in db_questions:
        # Create answer create input dict with question id and submission id
        answer_create_input = AnswerCreate(
            question_id=question.id, submission_id=db_submission.id
        )

        create_answer(db=db, answer_create_input=answer_create_input)

    return db_submission


@router.get("/all", response_model=list[Submission])
def get_all_by_quiz_id(
    quiz_id: UUID,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    db_quiz = get_quiz_by_id(db, quiz_id=quiz_id)
    if db_quiz.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Forbidden")

    return get_submissions_by_quiz_id(db, quiz_id=quiz_id)


@router.get("/id/{submission_id}", response_model=Submission)
def get(
    submission_id: UUID,
    db: Session = Depends(database.get_db),
):
    db_submission = get_submission_by_id(db, submission_id=submission_id)
    if db_submission is None:
        raise HTTPException(status_code=404, detail="Submission not found")
    return db_submission


@router.put("/{submission_id}", response_model=Submission)
def submit_quiz(
    submission_id: UUID,
    update_submission_input: SubmissionUpdate,
    db: Session = Depends(database.get_db),
):
    db_submission = get_submission_by_id(db, submission_id=submission_id)
    if db_submission is None:
        raise HTTPException(status_code=404, detail="Submission not found")

    update_submission_input.submitted_date = datetime.now()
    db_submission = update_submission(
        db,
        submission_id=submission_id,
        update_submission_input=update_submission_input,
    )

    # Update score
    compute_submission_score(db, submission_id=submission_id)
    return db_submission


@router.delete("/{submission_id}")
def delete(
    submission_id: UUID,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    db_submission = get_submission_by_id(db, submission_id=submission_id)
    if db_submission is None:
        raise HTTPException(status_code=404, detail="Submission not found")
    delete_submission(db, submission_id=submission_id)
    return db_submission


@router.post("/generate/pdf")
def generate_pdf_from_html(html_string: str, output: str):
    return generate_pdf(html_string, output)
