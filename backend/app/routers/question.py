from ..db.crud.question_option import create_question_option
from ..db.crud.question import (
    create_question,
    delete_question,
    get_question_by_id,
    update_question,
)
from ..dependencies.security import get_current_user
from ..db import database
from ..db.schemas.question import QuestionCreate, QuestionUpdate, Question
from ..db.schemas.question_option import QuestionOptionCreate
from ..db.schemas.user import User
from sqlalchemy.orm import Session
from fastapi import APIRouter, Depends, HTTPException
import time

router = APIRouter()

router.prefix = "/question"


@router.get("/{question_id}", response_model=Question)
def get(
    question_id: int,
    db: Session = Depends(database.get_db),
):
    db_question = get_question_by_id(db, question_id=question_id)
    if db_question is None:
        raise HTTPException(status_code=404, detail="Question not found")
    return db_question


@router.post("/", response_model=Question)
def create(
    question_create_input: QuestionCreate,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    start_time_create_question = time.time()
    db_question = create_question(db=db, question_create_input=question_create_input)
    print(f"Time to create question: {time.time() - start_time_create_question}")

    for i in range(4):
        start_time_create_question_option = time.time()
        default_question_option = QuestionOptionCreate(
            question_id=db_question.id, text=f"Option {i+1}", score=0
        )

        create_question_option(db=db, question_option=default_question_option)
        print(
            f"Time to create question option: {time.time() - start_time_create_question_option}"
        )
    print(f"Total Time to create question: {time.time() - start_time_create_question}")

    return db_question


@router.put("/{question_id}", response_model=Question)
def update(
    question_id: int,
    question_update_input: QuestionUpdate,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    db_question = get_question_by_id(db, question_id=question_id)
    if db_question is None:
        raise HTTPException(status_code=404, detail="Question not found")
    update_question(
        db, question_id=question_id, question_update_input=question_update_input
    )
    return db_question


@router.delete("/{question_id}")
def delete(
    question_id: int,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    db_question = get_question_by_id(db, question_id=question_id)
    if db_question is None:
        raise HTTPException(status_code=404, detail="Question not found")
    delete_question(db, question_id=question_id)
    return db_question
