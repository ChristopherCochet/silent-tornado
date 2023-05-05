from uuid import UUID
from pydantic import BaseModel, validator

min = 0
max = 5


class QuestionOptionBase(BaseModel):
    text: str = None
    score: int = None

    @validator("score")
    def score_range(cls, v):
        if v < min or v > max:
            raise ValueError(f"score must be between {min} and {max}")
        return v


class QuestionOptionCreate(QuestionOptionBase):
    question_id: UUID


class QuestionOptionUpdate(QuestionOptionBase):
    pass


class QuestionOption(QuestionOptionBase):
    id: UUID
    question_id: UUID

    class Config:
        orm_mode = True
