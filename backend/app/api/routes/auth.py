from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from app.api.deps import get_current_user
from app.core.database import get_db
from app.middleware.rate_limit import rate_limit_auth
from app.models import User
from app.schemas.auth import (
    AuthResponse,
    LoginRequest,
    LogoutRequest,
    RefreshRequest,
    RegisterRequest,
    UserSafeResponse,
)
from app.schemas.common import MessageResponse
from app.services import auth_service

router = APIRouter()


@router.post(
    "/register",
    response_model=AuthResponse,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(rate_limit_auth)],
    summary="Register a new Customer, Agent, or Distributor account",
)
def register(payload: RegisterRequest, db: Session = Depends(get_db)):
    """Create a user account, its role-specific profile, and an INR wallet container."""
    return auth_service.register_user(db, payload)


@router.post(
    "/login",
    response_model=AuthResponse,
    dependencies=[Depends(rate_limit_auth)],
    summary="Authenticate with email or Indian mobile number",
)
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    """Validate credentials and issue JWT access + refresh tokens."""
    return auth_service.login_user(db, payload)


@router.post(
    "/refresh",
    response_model=AuthResponse,
    dependencies=[Depends(rate_limit_auth)],
    summary="Rotate and refresh JWT access/refresh tokens",
)
def refresh(payload: RefreshRequest, db: Session = Depends(get_db)):
    """Revoke the supplied refresh token and issue a fresh token pair."""
    return auth_service.refresh_tokens(db, payload.refresh_token)


@router.post(
    "/logout",
    response_model=MessageResponse,
    summary="Logout and revoke refresh tokens",
)
def logout(
    payload: LogoutRequest | None = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Revoke the provided refresh token (or all active refresh tokens for this user)."""
    token = payload.refresh_token if payload else None
    auth_service.logout_user(db, current_user, token)
    return MessageResponse(message="Logged out successfully.")


@router.get(
    "/me",
    response_model=UserSafeResponse,
    summary="Get authenticated user summary",
)
def me(current_user: User = Depends(get_current_user)):
    """Return safe profile details for the currently authenticated user."""
    return UserSafeResponse.model_validate(current_user)
