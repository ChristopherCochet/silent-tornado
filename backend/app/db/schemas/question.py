from uuid import UUID
from pydantic import BaseModel
from .question_option import QuestionOption


class QuestionBase(BaseModel):
    text: str


class QuestionCreate(QuestionBase):
    quiz_id: UUID


class QuestionUpdate(QuestionBase):
    pass


class Question(QuestionBase):
    id: UUID
    quiz_id: UUID
    options: list[QuestionOption] = []

    class Config:
        orm_mode = True
