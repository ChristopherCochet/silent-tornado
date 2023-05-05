from ..dependencies.security import get_current_user
from ..db.crud.quiz import (
    create_quiz,
    delete_quiz,
    get_all_quizzes_by_user,
    get_quiz_by_id,
    get_quiz_by_slug,
    update_quiz,
)
from ..db import database
from ..db.schemas.quiz import QuizUpdate, QuizCreate, Quiz
from ..db.schemas.user import User
from sqlalchemy.orm import Session
from fastapi import APIRouter, Depends, HTTPException
from uuid import UUID


router = APIRouter()

router.prefix = "/quiz"


@router.get("/all", response_model=list[Quiz])
async def get_all_by_user(
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
    skip: int = 0,
    limit: int = 100,
):
    db_quizzes = get_all_quizzes_by_user(
        db, user_id=current_user.id, skip=skip, limit=limit
    )
    return db_quizzes


@router.get("/id/{quiz_id}", response_model=Quiz)
async def get(
    quiz_id: UUID,
    db: Session = Depends(database.get_db),
):
    db_quiz = get_quiz_by_id(db, quiz_id=quiz_id)
    if db_quiz is None:
        raise HTTPException(status_code=404, detail="Quiz not found")
    return db_quiz


@router.get("/slug/{slug}", response_model=Quiz)
async def get_by_slug(slug: str, db: Session = Depends(database.get_db)):
    db_quiz = get_quiz_by_slug(db, slug=slug)
    if db_quiz is None:
        raise HTTPException(status_code=404, detail="Quiz not found")
    return db_quiz


@router.post("/", response_model=Quiz)
async def create(
    quiz: QuizCreate,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    return create_quiz(db=db, quiz=quiz, user_id=current_user.id)


@router.put("/{quiz_id}", response_model=Quiz)
async def update(
    quiz_id: UUID,
    quiz: QuizCreate,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    db_quiz = get_quiz_by_id(db, quiz_id=quiz_id)
    if db_quiz is None:
        raise HTTPException(status_code=404, detail="Quiz not found")
    update_quiz(db, quiz_id=quiz_id, quiz=quiz)
    return db_quiz


@router.delete("/{quiz_id}")
async def delete(
    quiz_id: UUID,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    db_quiz = get_quiz_by_id(db, quiz_id=quiz_id)
    if db_quiz is None:
        raise HTTPException(status_code=404, detail="Quiz not found")
    delete_quiz(db, quiz_id)
    return {"message": f"Quiz {quiz_id} deleted successfully"}
