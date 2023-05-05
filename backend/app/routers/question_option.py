from ..dependencies.security import get_current_user
from ..db.crud.question_option import (
    create_question_option,
    delete_question_option,
    get_question_option_by_id,
    update_question_option,
)
from ..db import database
from ..db.schemas.question_option import (
    QuestionOptionUpdate,
    QuestionOptionCreate,
    QuestionOption,
)
from ..db.schemas.user import User
from sqlalchemy.orm import Session
from fastapi import APIRouter, Depends, HTTPException
from uuid import UUID


router = APIRouter()

router.prefix = "/question_option"


@router.get("/{question_option_id}", response_model=QuestionOption)
def get(
    question_option_id: UUID,
    db: Session = Depends(database.get_db),
):
    db_question_option = get_question_option_by_id(
        db, question_option_id=question_option_id
    )
    if db_question_option is None:
        raise HTTPException(status_code=404, detail="Question option not found")
    return db_question_option


@router.post("/", response_model=QuestionOption)
def create(
    question_option: QuestionOptionCreate,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    db_question_option = create_question_option(db=db, question_option=question_option)
    return db_question_option


@router.put("/{question_option_id}", response_model=QuestionOption)
def update(
    question_option_id: UUID,
    question_option: QuestionOptionUpdate,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    db_question_option = get_question_option_by_id(
        db, question_option_id=question_option_id
    )
    if db_question_option is None:
        raise HTTPException(status_code=404, detail="Question option not found")
    update_question_option(
        db,
        question_option_id=question_option_id,
        question_option=question_option,
    )
    return db_question_option


@router.delete("/{question_option_id}")
def delete(
    question_option_id: UUID,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    db_question_option = get_question_option_by_id(
        db, question_option_id=question_option_id
    )
    if db_question_option is None:
        raise HTTPException(status_code=404, detail="Question option not found")
    delete_question_option(db, question_option_id=question_option_id)
    return db_question_option
