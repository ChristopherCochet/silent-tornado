from humps import camelize
from .answer import Answer
from pydantic import BaseModel
from datetime import datetime
from uuid import UUID
from enum import Enum


# Create enum for tier
class Tier(str, Enum):
    low = "low"
    medium = "medium"
    high = "high"


class SubmissionBase(BaseModel):
    quiz_slug: str
    email: str = None
    submitted_date: datetime = None
    score: int = None
    points: int = None
    tier: Tier = None


class SubmissionCreate(BaseModel):
    quiz_slug: str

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
