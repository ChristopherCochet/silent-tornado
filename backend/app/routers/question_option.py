from ..db.crud.question import get_question_by_id
from ..dependencies.security import get_current_user
from ..db.crud.question_option import (
    create_question_option,
    delete_question_option,
    get_question_option_by_id,
    update_question_option,
    update_question_option_position,
)
from ..db import database
from ..db.schemas.question_option import (
    QuestionOptionPositionUpdate,
    QuestionOptionUpdate,
    QuestionOptionCreate,
    QuestionOption,
)
from ..db.schemas.user import User
from sqlalchemy.orm import Session
from fastapi import Depends, HTTPException
from uuid import UUID
from ..utils.router import APIRouter


router = APIRouter()

router.prefix = "/questionOption"


@router.get("/{id}", response_model=QuestionOption)
def get(
    id: UUID,
    db: Session = Depends(database.get_db),
):
    db_question_option = get_question_option_by_id(db, id=id)
    if db_question_option is None:
        raise HTTPException(status_code=404, detail="Question option not found")
    return db_question_option


@router.post("/", response_model=QuestionOption)
def create(
    question_option_create_input: QuestionOptionCreate,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    db_question_option = create_question_option(
        db=db, question_option_create_input=question_option_create_input
    )

    return db_question_option


@router.put("/{id}", response_model=QuestionOption)
def update(
    id: UUID,
    question_option_update_input: QuestionOptionUpdate,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    db_question_option = get_question_option_by_id(db, id=id)
    if db_question_option is None:
        raise HTTPException(status_code=404, detail="Question option not found")
    update_question_option(
        db,
        id=id,
        question_option_update_input=question_option_update_input,
    )
    return db_question_option


@router.put("/{id}/moveToPosition", response_model=QuestionOption)
def move_to(
    id: UUID,
    question_option_update_input: QuestionOptionPositionUpdate,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    db_question_option = get_question_option_by_id(db, id=id)
    if db_question_option is None:
        raise HTTPException(status_code=404, detail="Question option not found")
    update_question_option_position(
        db,
        id=id,
        new_position=question_option_update_input.position,
    )
    return db_question_option


@router.delete("/{id}")
def delete(
    id: UUID,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    db_question_option = get_question_option_by_id(db, id=id)
    if db_question_option is None:
        raise HTTPException(status_code=404, detail="Question option not found")
    delete_question_option(db, id=id)
    return {"status": 200, "message": "Question option deleted"}
