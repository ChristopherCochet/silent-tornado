from ..dependencies.security import get_current_user
from fastapi import APIRouter, Depends, HTTPException, File, UploadFile
from sqlalchemy.orm import Session
from ..db import database
from ..db.schemas.company import Company, CompanyUpdate
from ..db.schemas.user import User
from ..db.crud.company import (
    get_company_by_id,
    update_company,
)
from uuid import UUID
from ..helpers.file_upload import upload_file

router = APIRouter()

router.prefix = "/company"


@router.get("/", response_model=Company)
def get_company_by_user(
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    db_company = get_company_by_id(db, company_id=current_user.company_id)
    if db_company is None:
        raise HTTPException(status_code=404, detail="Company not found")
    return db_company


@router.get("/{company_id}", response_model=Company)
def get(
    company_id: UUID,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    if current_user.company_id != company_id:
        raise HTTPException(status_code=403, detail="Not allowed")

    db_company = get_company_by_id(db, company_id=company_id)
    if db_company is None:
        raise HTTPException(status_code=404, detail="Company not found")
    return db_company


@router.put("/{company_id}", response_model=Company)
def update(
    company_id: UUID,
    company: CompanyUpdate,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    if current_user.company_id != company_id:
        raise HTTPException(status_code=403, detail="Not allowed")

    db_company = get_company_by_id(db, company_id=company_id)
    if db_company is None:
        raise HTTPException(status_code=404, detail="Company not found")

    return update_company(db, company_id, company=company)


@router.post("/logo")
def upload_logo(
    file: UploadFile = File(...),
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    db_company = get_company_by_id(db, company_id=current_user.company_id)
    if db_company is None:
        raise HTTPException(status_code=404, detail="Company not found")

    url = upload_file(
        file_stream=file.file.read(),
        filename=file.filename,
        content_type=file.content_type,
    )

    return {"logo": url}
