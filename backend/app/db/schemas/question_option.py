from uuid import UUID
from pydantic import BaseModel


class QuestionOptionBase(BaseModel):
    text: str = None
    score: int = None


class QuestionOptionCreate(QuestionOptionBase):
    question_id: UUID


class QuestionOptionUpdate(QuestionOptionBase):
    pass


class QuestionOption(QuestionOptionBase):
    id: UUID
    question_id: UUID

    class Config:
        orm_mode = True
