from ..utils.router import APIRouter
from ..dependencies.security import get_current_user
from ..db.crud.answer import (
    delete_answer,
    get_answer_by_id,
    update_answer,
)
from ..db.schemas.answer import AnswerUpdate, Answer
from ..db.schemas.user import User
from ..db import database
from sqlalchemy.orm import Session
from fastapi import Depends, HTTPException
from uuid import UUID


router = APIRouter()

router.prefix = "/answer"


@router.get("/{id}", response_model=Answer)
def get(
    id: UUID,
    db: Session = Depends(database.get_db),
):
    db_answer = get_answer_by_id(db, id=id)
    if db_answer is None:
        raise HTTPException(status_code=404, detail="Answer not found")
    return db_answer


@router.put("/{id}", response_model=Answer)
def update(
    id: UUID,
    answer: AnswerUpdate,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    db_answer = get_answer_by_id(db, id=id)
    if db_answer is None:
        raise HTTPException(status_code=404, detail="Answer not found")
    update_answer(
        db,
        id=id,
        answer=answer,
    )
    return db_answer


@router.delete("/{id}")
def delete(
    id: UUID,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    db_answer = get_answer_by_id(db, id=id)
    if db_answer is None:
        raise HTTPException(status_code=404, detail="Answer not found")
    delete_answer(db, id=id)
    return {"message": "Answer deleted"}
