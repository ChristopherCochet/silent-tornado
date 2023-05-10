from sqlalchemy.orm import Session
from uuid import UUID

from .. import models
from ..schemas.company import CompanyCreate, CompanyUpdate


def get_company_by_id(db: Session, company_id: UUID):
    return db.query(models.Company).filter(models.Company.id == company_id).first()


def create_company(db: Session, company: CompanyCreate):
    db_company = models.Company(name=company.name)
    db.add(db_company)
    db.commit()
    db.refresh(db_company)
    print(f"Company {db_company.id} created successfully")
    return db_company


def update_company(db: Session, company_id: UUID, company: CompanyUpdate):
    db_company = get_company_by_id(db, company_id=company_id)
    for key, value in company.dict(exclude_unset=True).items():
        setattr(db_company, key, value)
    db.commit()
    db.refresh(db_company)
    print(f"Company {db_company.id} updated successfully")
    return db_company


def delete_company(db: Session, company_id: UUID):
    db_company = get_company_by_id(db, company_id=company_id)
    db.delete(db_company)
    db.commit()
    print(f"Company {db_company.id} deleted successfully")
    return db_company
