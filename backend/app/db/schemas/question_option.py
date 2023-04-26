from pydantic import BaseModel


class QuestionOptionBase(BaseModel):
    text: str = None
    score: int = None


class QuestionOptionCreate(QuestionOptionBase):
    question_id: int


class QuestionOptionUpdate(QuestionOptionBase):
    pass


class QuestionOption(QuestionOptionBase):
    id: int
    question_id: int

    class Config:
        orm_mode = True
