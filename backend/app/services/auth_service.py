from datetime import datetime, timezone
from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from app.core.config import settings
from app.core.security import (
    create_access_token,
    create_refresh_token,
    decode_token,
    encrypt_sensitive_value,
    hash_password,
    hash_token,
    verify_password,
)
from app.models import (
    AccountStatus,
    AgentProfile,
    ApprovalStatus,
    CustomerProfile,
    DistributorProfile,
    RefreshToken,
    User,
    UserRole,
    Wallet,
    WalletStatus,
)
from app.repositories import operations_repo, user_repo, wallet_repo
from app.schemas.auth import AuthResponse, LoginRequest, RegisterRequest, UserSafeResponse


def _issue_token_pair(db: Session, user: User, message: str) -> AuthResponse:
    access_token, _ = create_access_token(user.id, user.role, user.email)
    refresh_token, jti, refresh_exp = create_refresh_token(user.id, user.role, user.email)

    user_repo.store_refresh_token(
        db,
        RefreshToken(
            user_id=user.id,
            jti=jti,
            token_hash=hash_token(refresh_token),
            expires_at=refresh_exp,
        ),
    )
    return AuthResponse(
        message=message,
        access_token=access_token,
        refresh_token=refresh_token,
        expires_in_minutes=settings.access_token_expire_minutes,
        user=UserSafeResponse.model_validate(user),
    )


def register_user(db: Session, payload: RegisterRequest) -> AuthResponse:
    existing = user_repo.get_user_by_email_or_mobile(
        db,
        email=payload.email,
        mobile_number=payload.mobile_number,
    )
    if existing:
        if existing.email == payload.email:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="An account with this email address already exists.",
            )
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this mobile number already exists.",
        )

    is_partner = payload.role in (UserRole.AGENT.value, UserRole.DISTRIBUTOR.value)
    new_user = User(
        full_name=payload.full_name.strip(),
        email=payload.email,
        mobile_number=payload.mobile_number,
        password_hash=hash_password(payload.password),
        role=payload.role,
        account_status=AccountStatus.ACTIVE.value,
        is_verified=not is_partner,
    )
    user_repo.create_user(db, new_user)

    # Create role-specific profile
    if payload.role == UserRole.CUSTOMER.value:
        user_repo.create_customer_profile(
            db,
            CustomerProfile(
                user_id=new_user.id,
                address=payload.address.strip() if payload.address else None,
                city=payload.city.strip() if payload.city else None,
                district=payload.district.strip() if payload.district else None,
                state=payload.state.strip() if payload.state else None,
                pincode=payload.pincode.strip() if payload.pincode else None,
            ),
        )
    elif payload.role == UserRole.AGENT.value:
        shop_name = (payload.shop_name or payload.business_name or f"{new_user.full_name} Counter").strip()
        biz_addr = (payload.business_address or payload.address or "").strip() or None
        user_repo.create_agent_profile(
            db,
            AgentProfile(
                user_id=new_user.id,
                shop_name=shop_name,
                business_address=biz_addr,
                pan_number=encrypt_sensitive_value(payload.pan_number),
                approval_status=ApprovalStatus.PENDING.value,
            ),
        )
    elif payload.role == UserRole.DISTRIBUTOR.value:
        biz_name = (payload.business_name or payload.shop_name or f"{new_user.full_name} Enterprises").strip()
        biz_addr = (payload.business_address or payload.address or "").strip() or None
        user_repo.create_distributor_profile(
            db,
            DistributorProfile(
                user_id=new_user.id,
                business_name=biz_name,
                business_address=biz_addr,
                pan_number=encrypt_sensitive_value(payload.pan_number),
                approval_status=ApprovalStatus.PENDING.value,
            ),
        )

    # Provision read-only INR wallet container with 0.00 balance
    wallet_repo.create_wallet(
        db,
        Wallet(user_id=new_user.id, currency="INR", status=WalletStatus.ACTIVE.value),
    )

    operations_repo.create_audit_log(
        db,
        user_id=new_user.id,
        action="USER_REGISTERED",
        module="AUTH",
        details=f"Registered role={new_user.role}",
    )

    auth_resp = _issue_token_pair(db, new_user, message="Account created successfully.")
    db.commit()
    return auth_resp


def login_user(db: Session, payload: LoginRequest) -> AuthResponse:
    user = user_repo.get_user_by_identifier(db, payload.identifier)
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email/mobile number or password.",
        )

    if payload.role and user.role.upper() != payload.role:
        role_labels = {
            "CUSTOMER": "Customer",
            "AGENT": "Agent / Retailer",
            "DISTRIBUTOR": "Distributor",
            "ADMIN": "Admin",
        }
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail=(
                f"This account is registered as {role_labels.get(user.role.upper(), user.role)}. "
                "Please select the matching role to login."
            ),
        )

    if user.account_status != AccountStatus.ACTIVE.value:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Your account is not active. Please contact BE.OKPAY support.",
        )

    operations_repo.create_audit_log(
        db,
        user_id=user.id,
        action="USER_LOGIN",
        module="AUTH",
        details=f"Login role={user.role}",
    )

    auth_resp = _issue_token_pair(db, user, message="Login successful.")
    db.commit()
    return auth_resp


def refresh_tokens(db: Session, raw_refresh_token: str) -> AuthResponse:
    payload = decode_token(raw_refresh_token, expected_type="refresh")
    if not payload or not payload.get("sub"):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired refresh token.",
        )

    stored = user_repo.get_refresh_token_by_hash(db, hash_token(raw_refresh_token))
    now = datetime.now(timezone.utc)
    if not stored or stored.revoked_at is not None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token has been revoked or is invalid.",
        )

    expires_at = stored.expires_at
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=timezone.utc)
    if expires_at <= now:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token has expired. Please login again.",
        )

    user = user_repo.get_user_by_id(db, stored.user_id)
    if not user or user.account_status != AccountStatus.ACTIVE.value:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Account not found or inactive.",
        )

    # Rotate refresh token (revoke old, issue new pair)
    user_repo.revoke_refresh_token(db, stored)
    auth_resp = _issue_token_pair(db, user, message="Token refreshed successfully.")
    db.commit()
    return auth_resp


def logout_user(db: Session, current_user: User, raw_refresh_token: str | None) -> None:
    if raw_refresh_token:
        stored = user_repo.get_refresh_token_by_hash(db, hash_token(raw_refresh_token))
        if stored and stored.user_id == current_user.id and stored.revoked_at is None:
            user_repo.revoke_refresh_token(db, stored)
    else:
        user_repo.revoke_all_user_refresh_tokens(db, current_user.id)

    operations_repo.create_audit_log(
        db,
        user_id=current_user.id,
        action="USER_LOGOUT",
        module="AUTH",
        details="Session refresh token revoked",
    )
    db.commit()
