from ..dependencies.security import get_current_user
from ..db.crud.answer import (
    create_answer,
    delete_answer,
    get_answer_by_id,
    update_answer,
)
from ..db.schemas.answer import AnswerCreate, AnswerUpdate, Answer
from ..db.schemas.user import User
from ..db import database
from sqlalchemy.orm import Session
from fastapi import APIRouter, Depends, HTTPException
from uuid import UUID


router = APIRouter()

router.prefix = "/answer"


@router.get("/{answer_id}", response_model=Answer)
def get(
    answer_id: UUID,
    db: Session = Depends(database.get_db),
):
    db_answer = get_answer_by_id(db, answer_id=answer_id)
    if db_answer is None:
        raise HTTPException(status_code=404, detail="Answer not found")
    return db_answer


@router.put("/{answer_id}", response_model=Answer)
def update(
    answer_id: UUID,
    answer: AnswerUpdate,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    db_answer = get_answer_by_id(db, answer_id=answer_id)
    if db_answer is None:
        raise HTTPException(status_code=404, detail="Answer not found")
    update_answer(
        db,
        answer_id=answer_id,
        answer=answer,
    )
    return db_answer


@router.delete("/{answer_id}")
def delete(
    answer_id: UUID,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    db_answer = get_answer_by_id(db, answer_id=answer_id)
    if db_answer is None:
        raise HTTPException(status_code=404, detail="Answer not found")
    delete_answer(db, answer_id=answer_id)
    return db_answer
