from sqlalchemy.orm import Session
from app.models import (
    AgentProfile,
    CustomerProfile,
    DistributorProfile,
    User,
    UserRole,
)
from app.repositories import operations_repo, user_repo
from app.schemas.auth import UserSafeResponse
from app.schemas.user import (
    AgentProfileOut,
    CustomerProfileOut,
    DistributorProfileOut,
    FullProfileResponse,
    UserUpdateRequest,
)
from app.utils.masking import mask_pan


def build_full_profile(db: Session, user_id: int) -> FullProfileResponse:
    user = user_repo.get_user_by_id(db, user_id)
    assert user is not None

    customer_out = (
        CustomerProfileOut.model_validate(user.customer_profile)
        if user.customer_profile
        else None
    )
    agent_out = (
        AgentProfileOut(
            id=user.agent_profile.id,
            shop_name=user.agent_profile.shop_name,
            business_address=user.agent_profile.business_address,
            masked_pan=mask_pan(user.agent_profile.pan_number),
            distributor_id=user.agent_profile.distributor_id,
            approval_status=user.agent_profile.approval_status,
        )
        if user.agent_profile
        else None
    )
    distributor_out = (
        DistributorProfileOut(
            id=user.distributor_profile.id,
            business_name=user.distributor_profile.business_name,
            business_address=user.distributor_profile.business_address,
            masked_pan=mask_pan(user.distributor_profile.pan_number),
            approval_status=user.distributor_profile.approval_status,
        )
        if user.distributor_profile
        else None
    )

    return FullProfileResponse(
        user=UserSafeResponse.model_validate(user),
        customer_profile=customer_out,
        agent_profile=agent_out,
        distributor_profile=distributor_out,
    )


def update_own_profile(
    db: Session,
    current_user: User,
    payload: UserUpdateRequest,
) -> FullProfileResponse:
    user = user_repo.get_user_by_id(db, current_user.id)
    assert user is not None

    if payload.full_name is not None:
        user.full_name = payload.full_name.strip()

    if user.role == UserRole.CUSTOMER.value:
        profile = user.customer_profile
        if profile is None:
            profile = CustomerProfile(user_id=user.id)
            user_repo.create_customer_profile(db, profile)
        for field in ("address", "city", "district", "state", "pincode"):
            val = getattr(payload, field)
            if val is not None:
                setattr(profile, field, val.strip())

    elif user.role == UserRole.AGENT.value:
        profile = user.agent_profile
        if profile is None:
            profile = AgentProfile(
                user_id=user.id,
                shop_name=payload.shop_name or f"{user.full_name} Counter",
            )
            user_repo.create_agent_profile(db, profile)
        if payload.shop_name is not None:
            profile.shop_name = payload.shop_name.strip()
        if payload.business_address is not None:
            profile.business_address = payload.business_address.strip()

    elif user.role == UserRole.DISTRIBUTOR.value:
        profile = user.distributor_profile
        if profile is None:
            profile = DistributorProfile(
                user_id=user.id,
                business_name=payload.business_name or f"{user.full_name} Enterprises",
            )
            user_repo.create_distributor_profile(db, profile)
        if payload.business_name is not None:
            profile.business_name = payload.business_name.strip()
        if payload.business_address is not None:
            profile.business_address = payload.business_address.strip()

    operations_repo.create_audit_log(
        db,
        user_id=user.id,
        action="PROFILE_UPDATED",
        module="USERS",
        details="User updated own profile fields",
    )
    db.commit()
    return build_full_profile(db, user.id)
