from .answer import Answer
from pydantic import BaseModel


class SubmissionBase(BaseModel):
    quiz_id: int
    email: str = None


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
