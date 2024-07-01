from datetime import datetime
from typing import Any
from uuid import UUID

from humps import camelize
from pydantic import BaseModel, validator

min = 0
max = 5


class QuestionOptionBase(BaseModel):
    text: str | None = None
    score: int = 0

    @validator("score")
    def score_range(cls, v: Any) -> Any:
        if v < min or v > max:
            raise ValueError(f"score must be between {min} and {max}")
        return v


class QuestionOptionCreate(QuestionOptionBase):
    question_id: UUID

    class Config:
        alias_generator = camelize
        allow_population_by_field_name = True


class QuestionOptionUpdate(QuestionOptionBase):
    class Config:
        alias_generator = camelize
        allow_population_by_field_name = True


class QuestionOptionPositionUpdate(BaseModel):
    position: int

    class Config:
        alias_generator = camelize
        allow_population_by_field_name = True


class QuestionOption(QuestionOptionBase):
    id: UUID
    question_id: UUID
    created_at: datetime
    updated_at: datetime
    position: int

    class Config:
        orm_mode = True
        alias_generator = camelize
        allow_population_by_field_name = True
