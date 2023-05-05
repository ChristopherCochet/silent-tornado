from uuid import UUID
from pydantic import BaseModel


class AnswerBase(BaseModel):
    pass


class AnswerCreate(AnswerBase):
    submission_id: UUID
    question_id: UUID


class AnswerUpdate(AnswerBase):
    question_option_id: UUID = None


class Answer(AnswerBase):
    id: UUID
    submission_id: UUID
    question_id: UUID
    question_option_id: UUID = None

    class Config:
        orm_mode = True
