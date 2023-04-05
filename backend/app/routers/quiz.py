from ..db.crud.quiz import create_quiz, get_all_quizzes, get_quiz_by_id
from ..db import schemas, database
from sqlalchemy.orm import Session
from fastapi import APIRouter, Depends, HTTPException, Request

router = APIRouter()


@router.get("/quiz/{quiz_id}", response_model=schemas.Quiz)
async def get_quiz(quiz_id: int, db: Session = Depends(database.get_db)):
    db_quiz = get_quiz_by_id(db, quiz_id=quiz_id)
    if db_quiz is None:
        raise HTTPException(status_code=404, detail="Quiz not found")
    return db_quiz


@router.get("/quiz")
async def get_quizzes(db: Session = Depends(database.get_db)):
    db_quizzes = get_all_quizzes(db)
    return db_quizzes


@router.post("/create-quiz", response_model=schemas.Quiz)
async def create_new_quiz(
    quiz: schemas.QuizCreate, request: Request, db: Session = Depends(database.get_db)
):
    current_user = request.state.user
    return create_quiz(db=db, quiz=quiz, user_id=current_user.id)
