from typing import List
from ..dependencies.security import get_current_user
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from ..db import schemas, database
from ..db.crud.company import (
    get_company_by_id,
    update_company,
)


router = APIRouter()

router.prefix = "/company"


@router.get("/", response_model=schemas.Company)
def get_company_by_user(
    db: Session = Depends(database.get_db),
    current_user: schemas.User = Depends(get_current_user),
):
    db_company = get_company_by_id(db, company_id=current_user.company_id)
    if db_company is None:
        raise HTTPException(status_code=404, detail="Company not found")
    return db_company


@router.get("/{company_id}", response_model=schemas.Company)
def get(
    company_id: int,
    db: Session = Depends(database.get_db),
    current_user: schemas.User = Depends(get_current_user),
):
    if current_user.company_id != company_id:
        raise HTTPException(status_code=403, detail="Not allowed")

    db_company = get_company_by_id(db, company_id=company_id)
    if db_company is None:
        raise HTTPException(status_code=404, detail="Company not found")
    return db_company


@router.put("/{company_id}", response_model=schemas.Company)
def update(
    company_id: int,
    company: schemas.CompanyUpdate,
    db: Session = Depends(database.get_db),
    current_user: schemas.User = Depends(get_current_user),
):
    if current_user.company_id != company_id:
        raise HTTPException(status_code=403, detail="Not allowed")

    db_company = get_company_by_id(db, company_id=company_id)
    if db_company is None:
        raise HTTPException(status_code=404, detail="Company not found")

    return update_company(db, company_id, company=company)
