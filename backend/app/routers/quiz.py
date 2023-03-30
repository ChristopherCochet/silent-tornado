from fastapi import APIRouter

router = APIRouter()


@router.get("/quiz/{quiz_id}")
async def get_quiz(quiz_id: int):
    return {"quiz": quiz_id}
