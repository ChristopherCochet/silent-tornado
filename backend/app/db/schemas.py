from enum import Enum
from pydantic import BaseModel


class QuizBase(BaseModel):
    title: str
    description: str


class QuizCreate(QuizBase):
    pass


class QuizUpdate(QuizBase):
    pass


class Quiz(QuizBase):
    id: int
    user_id: int

    class Config:
        orm_mode = True


class QuestionBase(BaseModel):
    text: str


class QuestionCreate(QuestionBase):
    quiz_id: int


class QuestionUpdate(QuestionBase):
    pass


class Question(QuestionBase):
    id: int
    quiz_id: int

    class Config:
        orm_mode = True


class ChoiceBase(BaseModel):
    text: str
    weight: int


class ChoiceCreate(ChoiceBase):
    question_id: int


class ChouceUpdate(ChoiceBase):
    pass


class Choice(ChoiceBase):
    id: int
    question_id: int

    class Config:
        orm_mode = True


class SubmissionBase(BaseModel):
    quiz_id: int
    user_id: int
    score: int


class SubmissionCreate(SubmissionBase):
    pass


class SubmissionUpdate(SubmissionBase):
    pass


class Submission(SubmissionBase):
    id: int

    class Config:
        orm_mode = True


class AnswerBase(BaseModel):
    question_id: int
    choice_id: int
    submission_id: int


class AnswerCreate(AnswerBase):
    pass


class AnswerUpdate(AnswerBase):
    pass


class Answer(AnswerBase):
    id: int

    class Config:
        orm_mode = True


class ScoreTierBase(BaseModel):
    score: int
    tier: str


class ScoreTierCreate(ScoreTierBase):
    pass


class ScoreTierUpdate(ScoreTierBase):
    pass


class ScoreTier(ScoreTierBase):
    id: int

    class Config:
        orm_mode = True


class UserRole(str, Enum):
    TAKER = "taker"
    CREATOR = "creator"


class UserBase(BaseModel):
    email: str
    name: str
    avatar: str
    role: UserRole


class UserCreate(UserBase):
    pass


class UserUpdate(UserBase):
    pass


class User(UserBase):
    id: int
    quizzes: list[Quiz] = []

    class Config:
        orm_mode = True
