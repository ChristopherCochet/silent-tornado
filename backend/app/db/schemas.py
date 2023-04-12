from enum import Enum
from pydantic import BaseModel


class QuizBase(BaseModel):
    title: str
    slug: str = None
    introduction: str = None
    show_company_logo: bool = False
    background_image_url: str = None
    main_color: str = None
    low_score_text: str = None
    medium_score_text: str = None
    high_score_text: str = None
    low_medium_cutoff: int = None
    medium_high_cutoff: int = None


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


class QuestionOptionBase(BaseModel):
    text: str
    weight: int


class QuestionOptionCreate(QuestionOptionBase):
    question_id: int


class QuestionOptionUpdate(QuestionOptionBase):
    pass


class QuestionOption(QuestionOptionBase):
    id: int
    question_id: int

    class Config:
        orm_mode = True


class SubmissionBase(BaseModel):
    email: str
    score: int


class SubmissionCreate(SubmissionBase):
    pass


class SubmissionUpdate(SubmissionBase):
    pass


class Submission(SubmissionBase):
    id: int
    quiz_id: int

    class Config:
        orm_mode = True


class AnswerBase(BaseModel):
    question_id: int
    question_option_id: int
    submission_id: int


class AnswerCreate(AnswerBase):
    pass


class AnswerUpdate(AnswerBase):
    pass


class Answer(AnswerBase):
    id: int

    class Config:
        orm_mode = True


class CompanyBase(BaseModel):
    name: str
    website: str = None
    logo_url: str = None
    stripe_customer_id: str = None
    api_key: str = None
    api_secret: str = None


class CompanyCreate(CompanyBase):
    pass


class CompanyUpdate(CompanyBase):
    pass


class Company(CompanyBase):
    id: int

    class Config:
        orm_mode = True


class UserBase(BaseModel):
    email: str
    name: str


class UserCreate(UserBase):
    company_id: int


class UserUpdate(UserBase):
    pass


class UserRegister(UserBase):
    company_name: str


class User(UserBase):
    id: int
    quizzes: list[Quiz] = []
    company: Company

    class Config:
        orm_mode = True
