from .company import Company
from .quiz import Quiz
from pydantic import BaseModel
from uuid import UUID


class UserBase(BaseModel):
    email: str
    name: str


class UserCreate(UserBase):
    company_id: UUID


class UserUpdate(UserBase):
    pass


class UserRegister(UserBase):
    company_name: str


class User(UserBase):
    id: UUID
    company: Company

    class Config:
        orm_mode = True
