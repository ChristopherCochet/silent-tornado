from pydantic import BaseModel


class AnswerBase(BaseModel):
    pass


class AnswerCreate(AnswerBase):
    submission_id: int
    question_id: int


class AnswerUpdate(AnswerBase):
    question_option_id: int = None


class Answer(AnswerBase):
    id: int
    submission_id: int
    question_id: int
    question_option_id: int = None

    class Config:
        orm_mode = True
