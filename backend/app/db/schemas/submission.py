from .answer import Answer
from pydantic import BaseModel
from datetime import datetime


class SubmissionBase(BaseModel):
    quiz_id: int
    email: str = None
    submitted_date: datetime = None


class SubmissionCreate(SubmissionBase):
    pass


class SubmissionUpdate(SubmissionBase):
    pass


class Submission(SubmissionBase):
    id: int
    score: int = None
    answers: list[Answer] = []

    class Config:
        orm_mode = True
