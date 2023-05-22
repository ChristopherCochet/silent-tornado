from datetime import datetime
from humps import camelize
from .company import Company
from .quiz import Quiz
from pydantic import BaseModel
from uuid import UUID


class UserBase(BaseModel):
    email: str
    name: str


class UserCreate(UserBase):
    company_id: UUID

    class Config:
        alias_generator = camelize
        allow_population_by_field_name = True


class UserUpdate(BaseModel):
    name: str
    email: str = None

    class Config:
        alias_generator = camelize
        allow_population_by_field_name = True


class UserRegister(UserBase):
    company_name: str

    class Config:
        alias_generator = camelize
        allow_population_by_field_name = True


class User(UserBase):
    id: UUID
    company: Company
    created_at: datetime
    updated_at: datetime

    class Config:
        orm_mode = True
        alias_generator = camelize
        allow_population_by_field_name = True
