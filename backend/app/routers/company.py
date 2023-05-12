from ..db.schemas.image import CropData
from ..helpers.image import crop_image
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
from ..helpers.file import delete_uploaded_file, upload_file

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


@router.post("/{company_id}/logo")
def upload_logo(
    company_id: UUID,
    crop_data: CropData = Depends(),
    logo: UploadFile = File(...),
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    if current_user.company_id != company_id:
        raise HTTPException(status_code=403, detail="Not allowed")
    db_company = get_company_by_id(db, company_id=current_user.company_id)
    if db_company is None:
        raise HTTPException(status_code=404, detail="Company not found")

    if db_company.logo_url is not None:
        delete_uploaded_file(db_company.logo_url)
        db_company.logo_url = None

    file_data = crop_image(image=logo, crop_data=crop_data)

    url = upload_file(
        file_data=file_data,
        content_type=logo.content_type,
        folder_name="company-logos",
    )

    update_data = {"logo_url": url}
    db_company = update_company(
        db, company_id=current_user.company_id, company=CompanyUpdate(**update_data)
    )

    return db_company


@router.delete("/{company_id}/logo")
def delete_logo(
    company_id: UUID,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    if current_user.company_id != company_id:
        raise HTTPException(status_code=403, detail="Not allowed")
    db_company = get_company_by_id(db, company_id=current_user.company_id)
    if db_company is None:
        raise HTTPException(status_code=404, detail="Company not found")

    url = db_company.logo_url
    delete_uploaded_file(url)

    # Update the logo_url of the company to None using the update_company helper
    update_data = {"logo_url": None}
    db_company = update_company(
        db, company_id=current_user.company_id, company=CompanyUpdate(**update_data)
    )

    return db_company
