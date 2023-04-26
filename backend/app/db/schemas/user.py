from .company import Company
from .quiz import Quiz
from pydantic import BaseModel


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
