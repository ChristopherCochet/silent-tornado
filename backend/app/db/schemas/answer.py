from pydantic import BaseModel


class AnswerBase(BaseModel):
    question_id: int
    question_option_id: int
    submission_id: int = None


class AnswerCreate(AnswerBase):
    pass


class AnswerUpdate(AnswerBase):
    pass


class Answer(AnswerBase):
    id: int
    submission_id: int

    class Config:
        orm_mode = True
