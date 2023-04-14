from ..db.crud.question import (
    create_question,
    delete_question,
    get_question_by_id,
    update_question,
)
from ..dependencies.security import get_current_user
from ..db import schemas, database
from sqlalchemy.orm import Session
from fastapi import APIRouter, Depends, HTTPException

router = APIRouter()

router.prefix = "/question"


@router.get("/{question_id}")
def get(
    question_id: int,
    db: Session = Depends(database.get_db),
):
    db_question = get_question_by_id(db, question_id=question_id)
    if db_question is None:
        raise HTTPException(status_code=404, detail="Question not found")
    return db_question


@router.post("/")
def create(
    question: schemas.QuestionCreate,
    quiz_id: int,
    db: Session = Depends(database.get_db),
    current_user: schemas.User = Depends(get_current_user),
):
    return create_question(db=db, question=question, quiz_id=quiz_id)


@router.put("/{question_id}")
def update(
    question_id: int,
    question: schemas.QuestionCreate,
    db: Session = Depends(database.get_db),
    current_user: schemas.User = Depends(get_current_user),
):
    db_question = get_question_by_id(db, question_id=question_id)
    if db_question is None:
        raise HTTPException(status_code=404, detail="Question not found")
    update_question(db, question_id=question_id, question=question)
    return db_question


@router.delete("/{question_id}")
def delete(
    question_id: int,
    db: Session = Depends(database.get_db),
    current_user: schemas.User = Depends(get_current_user),
):
    db_question = get_question_by_id(db, question_id=question_id)
    if db_question is None:
        raise HTTPException(status_code=404, detail="Question not found")
    delete_question(db, question_id=question_id)
    return db_question
