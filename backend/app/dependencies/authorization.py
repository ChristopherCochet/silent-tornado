from enum import Enum
from typing import List

from fastapi import Depends, HTTPException

from ..db.models import RoleEnum
from ..db.schemas.user import User
from .authentication import get_current_user


class PermissionEnum(str, Enum):
    # Common permissions
    CREATE_QUIZ = "create_quiz"
    READ_QUIZ = "read_quiz"
    UPDATE_QUIZ = "update_quiz"
    DELETE_QUIZ = "delete_quiz"

    # Admin permissions
    INVITE_USER = "invite_user"
    DELETE_USER = "delete_user"


role_permissions = {
    RoleEnum.admin: [
        PermissionEnum.CREATE_QUIZ,
        PermissionEnum.READ_QUIZ,
        PermissionEnum.UPDATE_QUIZ,
        PermissionEnum.DELETE_QUIZ,
        PermissionEnum.INVITE_USER,
        PermissionEnum.DELETE_USER,
    ],
    RoleEnum.user: [
        PermissionEnum.CREATE_QUIZ,
        PermissionEnum.READ_QUIZ,
        PermissionEnum.UPDATE_QUIZ,
        PermissionEnum.DELETE_QUIZ,
    ],
}


def authorize(required_permissions: List[PermissionEnum]):
    def _authorize(current_user: User = Depends(get_current_user)):
        user_permissions = role_permissions.get(current_user.role, [])
        if not set(required_permissions).issubset(set(user_permissions)):
            raise HTTPException(status_code=403, detail="Not enough permissions")
        return current_user

    return _authorize
