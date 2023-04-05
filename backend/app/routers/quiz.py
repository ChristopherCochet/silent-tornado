from fastapi import APIRouter

router = APIRouter()


@router.get("/quiz/{quiz_id}")
async def get_quiz(quiz_id: int):
    return {"id": quiz_id}


@router.get("/quiz")
async def get_all_quizzes():
    return [
        {"id": 1, "title": "Your first Quiz"},
        {"id": 2, "title": "Your second Quiz"},
    ]
