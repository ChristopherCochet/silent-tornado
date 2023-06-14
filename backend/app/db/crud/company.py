from sqlalchemy.orm import Session
from uuid import UUID

from ..crud.submission import get_all_submissions_this_month

from .. import models
from ..schemas.company import CompanyCreate, CompanyUpdate


def get_company_by_user_id(db: Session, user_id: UUID = None):
    db_user = db.query(models.User).filter(models.User.id == user_id).first()
    db_company = (
        db.query(models.Company).filter(models.Company.id == db_user.company_id).first()
    )
    if not db_company:
        return None

    submissions_this_month = get_all_submissions_this_month(db=db, user_id=user_id)
    db_company.submissions_cap = db_company.submissions_cap - len(
        submissions_this_month
    )

    if db_company.submissions_cap < 0:
        db_company.submissions_cap = 0
    return db_company


def create_company(db: Session, company: CompanyCreate):
    db_company = models.Company(name=company.name)
    db.add(db_company)
    db.commit()
    db.refresh(db_company)
    print(f"Company {db_company.id} created successfully")
    return db_company


def update_company(db: Session, user_id: UUID, company: CompanyUpdate):
    db_company = get_company_by_user_id(db, user_id=user_id)
    for key, value in company.dict(exclude_unset=True).items():
        setattr(db_company, key, value)
    db.commit()
    db.refresh(db_company)
    print(f"Company {db_company.id} updated successfully")
    return db_company


def delete_company(db: Session, user_id: UUID):
    db_company = get_company_by_user_id(db, user_id=user_id)
    db.delete(db_company)
    db.commit()
    print(f"Company {db_company.id} deleted successfully")
    return db_company
