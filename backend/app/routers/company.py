from fastapi import Body, Depends, File, HTTPException, UploadFile
from sqlalchemy.orm import Session

from ..db import database
from ..db.crud.company import get_company_by_user_id, update_company
from ..db.crud.submission import get_all_submissions_this_month_count
from ..db.schemas.company import Company, CompanyUpdate
from ..db.schemas.image import Crop
from ..db.schemas.user import User
from ..dependencies.authentication import get_current_user
from ..dependencies.authorization import PermissionChecker, PermissionEnum
from ..helpers.file import delete_uploaded_file, upload_file
from ..helpers.image import crop_image
from ..utils.router import APIRouter

router = APIRouter()

router.prefix = "/company"


@router.get("/", response_model=Company)
def get_company_by_user(
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
) -> Company:
    if current_user is None:
        return None

    db_company = get_company_by_user_id(db, user_id=current_user.id)
    if db_company is None:
        raise HTTPException(status_code=404, detail="Company not found")

    submissions_this_month_count = get_all_submissions_this_month_count(
        db=db, user_id=current_user.id
    )
    db_company.submissions_cap = (
        db_company.submissions_cap - submissions_this_month_count
    )

    if db_company.submissions_cap < 0:
        db_company.submissions_cap = 0

    return db_company


@router.put(
    "/",
    response_model=Company,
    dependencies=[
        Depends(PermissionChecker(required_permissions=[PermissionEnum.UPDATE_COMPANY]))
    ],
)
def update(
    company: CompanyUpdate,
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
) -> Company:
    db_company = get_company_by_user_id(db, user_id=current_user.id)
    if db_company is None:
        raise HTTPException(status_code=404, detail="Company not found")

    update_company(db=db, user_id=current_user.id, company=company)

    return db_company


@router.post(
    "/logo",
    response_model=Company,
    dependencies=[
        Depends(PermissionChecker(required_permissions=[PermissionEnum.UPDATE_COMPANY]))
    ],
)
def upload_logo(
    crop: Crop = Body(...),
    logo: UploadFile = File(...),
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
) -> Company:
    db_company = get_company_by_user_id(db, user_id=current_user.id)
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
        db, user_id=current_user.id, company=CompanyUpdate(**update_data)
    )

    return db_company


@router.delete(
    "/logo",
    dependencies=[
        Depends(PermissionChecker(required_permissions=[PermissionEnum.UPDATE_COMPANY]))
    ],
)
def delete_logo(
    db: Session = Depends(database.get_db),
    current_user: User = Depends(get_current_user),
) -> Company:
    db_company = get_company_by_user_id(db, user_id=current_user.id)
    if db_company is None:
        raise HTTPException(status_code=404, detail="Company not found")

    url = db_company.logo_url
    delete_uploaded_file(url)

    # Update the logo_url of the company to None using the update_company helper
    update_data = {"logo_url": None}
    db_company = update_company(
        db, user_id=current_user.id, company=CompanyUpdate(**update_data)
    )

    return db_company
