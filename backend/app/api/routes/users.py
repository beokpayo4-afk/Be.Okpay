from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.api.deps import get_current_user
from app.core.database import get_db
from app.models import User
from app.schemas.user import FullProfileResponse, UserMeResponse, UserUpdateRequest
from app.services import user_service

router = APIRouter()


@router.get(
    "/me",
    response_model=UserMeResponse,
    summary="Get current user account details",
)
def get_my_account(current_user: User = Depends(get_current_user)):
    """Return the authenticated user's core account fields."""
    return UserMeResponse.model_validate(current_user)


@router.put(
    "/me",
    response_model=FullProfileResponse,
    summary="Update current user's own profile",
)
def update_my_account(
    payload: UserUpdateRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Update editable fields for the authenticated user's own account and role profile."""
    return user_service.update_own_profile(db, current_user, payload)


@router.get(
    "/me/profile",
    response_model=FullProfileResponse,
    summary="Get current user's full role-specific profile",
)
def get_my_full_profile(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Return core user details along with Customer, Agent, or Distributor profile."""
    return user_service.build_full_profile(db, current_user.id)
