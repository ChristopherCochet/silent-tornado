from sqlalchemy.orm import Session
from ..helpers.generate_pdf import generate_pdf
from ..db.crud.quiz import get_quiz_by_id
from ..db.models import Submission
from ..db.crud.question_option import (
    get_question_option_by_id,
)
from ..db.crud.answer import get_answers_by_submission_id
import math


def normalize_score(total_score: int, number_of_questions: int, max_answer_score: int):
    return math.floor((total_score / (number_of_questions * max_answer_score)) * 100)


def compute_submission_score(db: Session, submission: Submission):
    db_answers = get_answers_by_submission_id(db, submission_id=submission.id)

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

    print(f"The score for submission {submission.id} is {score}")

    submission.score = score
    db.commit()
    db.refresh(submission)

    return submission


def generate_tier_pdf(db: Session, submission: Submission):
    db_quiz = get_quiz_by_id(db, quiz_id=submission.quiz_id)
    low_medium_cutoff, medium_high_cutoff = (
        db_quiz.low_medium_cutoff,
        db_quiz.medium_high_cutoff,
    )

    def get_tier(score: int):
        if score < low_medium_cutoff:
            return db_quiz.low_score_text
        elif score < medium_high_cutoff:
            return db_quiz.medium_score_text
        else:
            return db_quiz.high_score_text

    tier = get_tier(submission.score)
    generate_pdf(html_string=tier, output=f"tier_{submission.id}.pdf")
    return tier
