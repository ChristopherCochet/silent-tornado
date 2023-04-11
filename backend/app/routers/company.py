from typing import List
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from ..db import schemas, database
from ..db.crud.company import (
    get_company_by_id,
    create_company,
    update_company,
    delete_company,
)


router = APIRouter()


@router.post(
    "/company",
    response_model=schemas.Company,
)
def create_new_company(
    company: schemas.CompanyCreate, db: Session = Depends(database.get_db)
):
    return create_company(db=db, company=company)


@router.get("/company/{company_id}", response_model=schemas.Company)
def read_company(company_id: int, db: Session = Depends(database.get_db)):
    db_company = get_company_by_id(db, company_id=company_id)
    if db_company is None:
        raise HTTPException(status_code=404, detail="Company not found")
    return db_company


@router.put("/company/{company_id}", response_model=schemas.Company)
def update(
    company_id: int,
    company: schemas.CompanyUpdate,
    db: Session = Depends(database.get_db),
):
    db_company = get_company_by_id(db, company_id=company_id)
    if db_company is None:
        raise HTTPException(status_code=404, detail="Company not found")

    return update_company(db, company_id, company=company)


@router.delete("/company/{company_id}", response_model=schemas.Company)
def delete(company_id: int, db: Session = Depends(database.get_db)):
    db_company = get_company_by_id(db, company_id=company_id)
    if db_company is None:
        raise HTTPException(status_code=404, detail="Company not found")

    return delete_company(db, company_id)
