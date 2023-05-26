from humps import camelize
from .answer import Answer
from pydantic import BaseModel
from datetime import datetime
from uuid import UUID


class SubmissionBase(BaseModel):
    quiz_id: UUID
    email: str = None
    submitted_date: datetime = None
    score: int = None


class SubmissionCreate(SubmissionBase):
    class Config:
        alias_generator = camelize
        allow_population_by_field_name = True


class SubmissionUpdate(BaseModel):
    email: str = None
    submitted_date: datetime = None
    score: int = None

    class Config:
        alias_generator = camelize
        allow_population_by_field_name = True


class Submission(SubmissionBase):
    id: UUID
    score: int = None
    answers: list[Answer] = []
    created_at: datetime
    updated_at: datetime

    class Config:
        orm_mode = True
        alias_generator = camelize
        allow_population_by_field_name = True
