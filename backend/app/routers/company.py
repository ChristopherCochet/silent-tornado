from ..db.schemas.image import Crop
from ..helpers.image import crop_image
from ..dependencies.security import get_current_user
from fastapi import Body, Depends, Form, HTTPException, File, UploadFile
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
from ..utils.router import APIRouter


router = APIRouter()

router.prefix = "/company"


@router.get("/", response_model=Company)
def get_company_by_user(
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    db_company = get_company_by_id(db, id=current_user.company_id)
    if db_company is None:
        raise HTTPException(status_code=404, detail="Company not found")
    return db_company


@router.get("/{id}", response_model=Company)
def get(
    id: UUID,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    if id != current_user.company_id:
        raise HTTPException(status_code=403, detail="Not allowed")

    db_company = get_company_by_id(db, id=id)
    if db_company is None:
        raise HTTPException(status_code=404, detail="Company not found")
    return db_company


@router.put("/{id}", response_model=Company)
def update(
    id: UUID,
    company: CompanyUpdate,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    if id != current_user.company_id:
        raise HTTPException(status_code=403, detail="Not allowed")

    db_company = get_company_by_id(db, id=id)
    if db_company is None:
        raise HTTPException(status_code=404, detail="Company not found")

    update_company(db=db, id=id, company=company)

    return db_company


@router.post("/{id}/logo", response_model=Company)
def upload_logo(
    id: UUID,
    crop: Crop = Body(...),
    logo: UploadFile = File(...),
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    if id != current_user.company_id:
        raise HTTPException(status_code=403, detail="Not allowed")
    db_company = get_company_by_id(db, id=current_user.company_id)
    if db_company is None:
        raise HTTPException(status_code=404, detail="Company not found")

    if db_company.logo_url is not None:
        delete_uploaded_file(db_company.logo_url)
        db_company.logo_url = None

    file_data = crop_image(image=logo, crop=crop)

    url = upload_file(
        file_data=file_data,
        content_type=logo.content_type,
        folder_name="company-logos",
    )

    update_data = {"logo_url": url}
    db_company = update_company(
        db, id=current_user.company_id, company=CompanyUpdate(**update_data)
    )

    return db_company


@router.delete("/{id}/logo")
def delete_logo(
    id: UUID,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
):
    if id != current_user.company_id:
        raise HTTPException(status_code=403, detail="Not allowed")
    db_company = get_company_by_id(db, id=current_user.company_id)
    if db_company is None:
        raise HTTPException(status_code=404, detail="Company not found")

    url = db_company.logo_url
    delete_uploaded_file(url)

    # Update the logo_url of the company to None using the update_company helper
    update_data = {"logo_url": None}
    db_company = update_company(
        db, id=current_user.company_id, company=CompanyUpdate(**update_data)
    )

    return db_company
