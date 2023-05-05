from sqlalchemy.orm import Session
from ..db.crud.question_option import (
    get_question_option_by_id,
)
from fastapi import HTTPException
from ..db.crud.submission import get_submission_by_id
from ..db.crud.answer import get_answers_by_submission_id
from uuid import UUID
import math


def normalize_score(total_score: int, number_of_questions: int, max_answer_score: int):
    return math.floor((total_score / (number_of_questions * max_answer_score)) * 100)


def compute_submission_score(db: Session, submission_id: UUID):
    db_submission = get_submission_by_id(db, submission_id=submission_id)
    if db_submission is None:
        raise HTTPException(status_code=404, detail="Submission not found")

    db_answers = get_answers_by_submission_id(db, submission_id=submission_id)

    score = 0
    for db_answer in db_answers:
        db_answer_option = db_answer.question_option_id
        if db_answer_option is None:
            continue
        score = (
            score
            + get_question_option_by_id(
                db=db, question_option_id=db_answer_option
            ).score
        )

    score = normalize_score(
        total_score=score,
        number_of_questions=len(db_answers),
        max_answer_score=5,
    )

    print(f"The score for submission {submission_id} is {score}")

    db_submission.score = score
    db.commit()
    db.refresh(db_submission)

    return db_submission
