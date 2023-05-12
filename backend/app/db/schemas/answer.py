from uuid import UUID
from pydantic import BaseModel
from humps import camelize


class AnswerBase(BaseModel):
    pass


class AnswerCreate(AnswerBase):
    submission_id: UUID
    question_id: UUID

    class Config:
        alias_generator = camelize
        allow_population_by_field_name = True


class AnswerUpdate(AnswerBase):
    question_option_id: UUID = None

    class Config:
        alias_generator = camelize
        allow_population_by_field_name = True


class Answer(AnswerBase):
    id: UUID
    submission_id: UUID
    question_id: UUID
    question_option_id: UUID = None

    class Config:
        orm_mode = True
        alias_generator = camelize
        allow_population_by_field_name = True
