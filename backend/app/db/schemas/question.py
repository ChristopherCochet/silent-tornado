from pydantic import BaseModel
from .question_option import QuestionOption


class QuestionBase(BaseModel):
    text: str


class QuestionCreate(QuestionBase):
    quiz_id: int


class QuestionUpdate(QuestionBase):
    pass


class Question(QuestionBase):
    id: int
    quiz_id: int
    options: list[QuestionOption] = []

    class Config:
        orm_mode = True
