from .answer import Answer
from pydantic import BaseModel


class SubmissionBase(BaseModel):
    email: str
    answers: list[Answer] = []


class SubmissionCreate(SubmissionBase):
    quiz_id: int


class SubmissionUpdate(SubmissionBase):
    pass


class Submission(SubmissionBase):
    id: int
    quiz_id: int
    score: int

    class Config:
        orm_mode = True
