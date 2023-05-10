from uuid import UUID
from pydantic import BaseModel


class CompanyBase(BaseModel):
    name: str
    website: str = None
    logo_url: str = None
    stripe_customer_id: str = None
    api_key: str = None
    api_secret: str = None


class CompanyCreate(BaseModel):
    name: str


class CompanyUpdate(BaseModel):
    name: str = None
    website: str = None
    logo_url: str = None
    stripe_customer_id: str = None
    api_key: str = None
    api_secret: str = None


class Company(CompanyBase):
    id: UUID

    class Config:
        orm_mode = True
