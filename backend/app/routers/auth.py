from fastapi import Body, Depends, HTTPException, Response
from sqlalchemy.orm import Session

from ..config import settings
from ..db import database
from ..db.crud.company import get_company_by_user_id
from ..db.crud.user import get_user_by_email, update_user
from ..db.schemas.user import User, UserUpdate
from ..dependencies.authentication import get_current_user
from ..utils.email import email_client
from ..utils.router import APIRouter
from ..utils.security import create_invite_token, delete_auth_cookie

router = APIRouter()

router.prefix = "/auth"


@router.get("/logout")
def logout(
    response: Response,
    current_user: User = Depends(get_current_user),
) -> dict:
    if current_user is None:
        raise HTTPException(status_code=400, detail="Not logged in")
    # Delete token
    delete_auth_cookie(response=response)

    return {"status": 200, "message": "User logged out"}


# Accept invite
@router.post(
    "/accept-invite",
)
def accept_invite(
    response: Response,
    inviteCode: str = Body(...),
    email: str = Body(...),
    name: str = Body(...),
    db: Session = Depends(database.get_db),
):
    db_user = get_user_by_email(db, email=email)

    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")

    if db_user.active:
        raise HTTPException(status_code=400, detail="User already active")

    db_company = get_company_by_user_id(db, user_id=db_user.id)
    if db_company is None:
        raise HTTPException(status_code=404, detail="Company not found")

    if db_company.invite_code != inviteCode:
        raise HTTPException(status_code=400, detail="Invalid invite code")

    update_data = {"name": name, "active": True}

    db_user = update_user(db, id=db_user.id, user=UserUpdate(**update_data))

    token_info = {
        "id": db_user.id,
    }

    token = create_invite_token(token_info)

    data = {
        "name": db_user.name,
        "verificationUrl": f"{settings.FRONTEND_URL}/auth/verify-login/{token}",
    }

    try:
        email_client.send_mail(
            recipients=[email],
            subject=f"Thanks for logging in, {db_user.name}!",
            data=data,
            template_id=settings.SENDGRID_LOGIN_TEMPLATE_ID,
        )
    except:
        raise HTTPException(status_code=500, detail="Something went wrong")

    return {"message": "User accepted invite", "status": 200}
