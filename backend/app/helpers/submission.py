from sqlalchemy.orm import Session
from ..db.crud.company import get_company_by_user_id
from ..helpers.generate_pdf import generate_pdf
from ..db.crud.quiz import get_quiz_by_slug
from ..db.models import Submission, Answer, Quiz
from ..db.crud.question_option import (
    get_question_option_by_id,
)
from ..db.crud.answer import get_answers_by_submission_id
import math
from ..utils.logger import logger


def normalize_score(total_score: int, number_of_questions: int, max_answer_score: int):
    return math.floor((total_score / (number_of_questions * max_answer_score)) * 100)


def compute_total_points(db: Session, db_answers: list[Answer]):
    points = 0
    for db_answer in db_answers:
        db_answer_option = db_answer.question_option_id
        if db_answer_option is None:
            continue
        points = points + get_question_option_by_id(db=db, id=db_answer_option).score

    return points


def get_tier(score: int, quiz: Quiz):
    if score < quiz.low_medium_cutoff:
        return "low"
    elif score < quiz.medium_high_cutoff:
        return "medium"
    else:
        return "high"


def compute_submission_score(db: Session, submission: Submission):
    db_answers = get_answers_by_submission_id(db, submission_id=submission.id)

    points = compute_total_points(db=db, db_answers=db_answers)
    submission.points = points

    logger.info(f"The total points for submission {submission.id} is {points}")

    score = normalize_score(
        total_score=points,
        number_of_questions=len(db_answers),
        max_answer_score=5,
    )

    logger.info(f"The score percentage for submission {submission.id} is {score}%")

    submission.score = score

    db_quiz = get_quiz_by_slug(db, slug=submission.quiz_slug)
    submission.tier = get_tier(score=score, quiz=db_quiz)

    db.commit()
    db.refresh(submission)

    return submission


def generate_tier_pdf(db: Session, submission: Submission):
    db_quiz = get_quiz_by_slug(db, slug=submission.quiz_slug)
    db_company = get_company_by_user_id(db, user_id=db_quiz.user_id)

    tier = submission.tier

    if tier == "low":
        tier_text = db_quiz.low_score_text
    elif tier == "medium":
        tier_text = db_quiz.medium_score_text
    else:
        tier_text = db_quiz.high_score_text

    output = f"tier_{submission.id}.pdf"

    generate_pdf(html_string=tier_text, output=output, company_logo=db_company.logo_url)
    return output
