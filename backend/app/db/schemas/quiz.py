from datetime import datetime
from uuid import UUID

from humps import camelize
from pydantic import BaseModel

from .question import Question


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


class QuizCreate(BaseModel):
    title: str = None

    class Config:
        alias_generator = camelize
        allow_population_by_field_name = True


class QuizUpdate(BaseModel):
    title: str = None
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

    class Config:
        alias_generator = camelize
        allow_population_by_field_name = True


class Quiz(QuizBase):
    id: UUID
    questions: list[Question] = []
    created_at: datetime
    updated_at: datetime
    company_logo_url: str = None

    class Config:
        orm_mode = True
        alias_generator = camelize
        allow_population_by_field_name = True
