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


class QuestionBase(BaseModel):
    text: str


class QuestionCreate(QuestionBase):
    quiz_id: int


class QuestionUpdate(QuestionBase):
    pass


class QuestionOptionBase(BaseModel):
    text: str = None
    score: int = None


class QuestionOptionCreate(QuestionOptionBase):
    question_id: int


class QuestionOptionUpdate(QuestionOptionBase):
    pass


class AnswerBase(BaseModel):
    question_id: int
    question_option_id: int
    submission_id: int = None


class AnswerCreate(AnswerBase):
    pass


class AnswerUpdate(AnswerBase):
    pass


class SubmissionBase(BaseModel):
    email: str
    answers: list[AnswerBase]


class SubmissionCreate(SubmissionBase):
    quiz_id: int


class SubmissionUpdate(SubmissionBase):
    pass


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


class UserBase(BaseModel):
    email: str
    name: str


class UserCreate(UserBase):
    company_id: int


class UserUpdate(UserBase):
    pass


class UserRegister(UserBase):
    company_name: str


class QuestionOption(QuestionOptionBase):
    id: int
    question_id: int

    class Config:
        orm_mode = True


class Question(QuestionBase):
    id: int
    quiz_id: int
    options: list[QuestionOption] = []

    class Config:
        orm_mode = True


class Answer(AnswerBase):
    id: int
    submission_id: int

    class Config:
        orm_mode = True


class Submission(SubmissionBase):
    id: int
    quiz_id: int
    score: int

    class Config:
        orm_mode = True


class Company(CompanyBase):
    id: int

    class Config:
        orm_mode = True


class Quiz(QuizBase):
    id: int
    questions: list[Question] = []

    class Config:
        orm_mode = True


class User(UserBase):
    id: int
    quizzes: list[Quiz] = []
    company: Company

    class Config:
        orm_mode = True
