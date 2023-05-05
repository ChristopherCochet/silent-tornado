from .answer import Answer
from pydantic import BaseModel
from datetime import datetime
from uuid import UUID


class SubmissionBase(BaseModel):
    quiz_id: UUID
    email: str = None
    submitted_date: datetime = None


class SubmissionCreate(SubmissionBase):
    pass


class SubmissionUpdate(SubmissionBase):
    pass


class Submission(SubmissionBase):
    id: UUID
    score: int = None
    answers: list[Answer] = []

    class Config:
        orm_mode = True
