from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from app.models import AgentProfile, DistributorProfile, User, UserRole
from app.repositories import partner_repo
from app.schemas.common import PaginatedResponse
from app.schemas.partner import (
    AgentDetailResponse,
    AgentListItem,
    DistributorDetailResponse,
    DistributorListItem,
)
from app.utils.masking import mask_pan


def _to_agent_list_item(agent: AgentProfile) -> AgentListItem:
    return AgentListItem(
        agent_id=agent.id,
        user_id=agent.user_id,
        full_name=agent.user.full_name,
        email=agent.user.email,
        mobile_number=agent.user.mobile_number,
        shop_name=agent.shop_name,
        distributor_id=agent.distributor_id,
        approval_status=agent.approval_status,
        account_status=agent.user.account_status,
        created_at=agent.user.created_at,
    )


def _to_distributor_list_item(dist: DistributorProfile) -> DistributorListItem:
    return DistributorListItem(
        distributor_id=dist.id,
        user_id=dist.user_id,
        full_name=dist.user.full_name,
        email=dist.user.email,
        mobile_number=dist.user.mobile_number,
        business_name=dist.business_name,
        approval_status=dist.approval_status,
        account_status=dist.user.account_status,
        created_at=dist.user.created_at,
    )


def list_agents(
    db: Session,
    current_user: User,
    approval_status: str | None = None,
    page: int = 1,
    page_size: int = 20,
) -> PaginatedResponse[AgentListItem]:
    distributor_profile_id: int | None = None
    if current_user.role == UserRole.DISTRIBUTOR.value:
        dist = partner_repo.get_distributor_by_user_id(db, current_user.id)
        if not dist:
            return PaginatedResponse[AgentListItem](
                items=[], total=0, page=page, page_size=page_size
            )
        distributor_profile_id = dist.id

    items, total = partner_repo.list_agents(
        db,
        distributor_profile_id=distributor_profile_id,
        approval_status=approval_status,
        page=page,
        page_size=page_size,
    )
    return PaginatedResponse[AgentListItem](
        items=[_to_agent_list_item(a) for a in items],
        total=total,
        page=page,
        page_size=page_size,
    )


def get_agent_detail(
    db: Session,
    current_user: User,
    agent_id: int,
) -> AgentDetailResponse:
    agent = partner_repo.get_agent_by_id(db, agent_id)
    if not agent:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Agent record not found.",
        )

    if current_user.role == UserRole.DISTRIBUTOR.value:
        dist = partner_repo.get_distributor_by_user_id(db, current_user.id)
        if not dist or agent.distributor_id != dist.id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You can only view agents assigned to your distributor network.",
            )
    elif current_user.role == UserRole.AGENT.value and agent.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only view your own agent record.",
        )

    base = _to_agent_list_item(agent)
    return AgentDetailResponse(
        **base.model_dump(),
        business_address=agent.business_address,
        masked_pan=mask_pan(agent.pan_number),
    )


def list_distributors(
    db: Session,
    approval_status: str | None = None,
    page: int = 1,
    page_size: int = 20,
) -> PaginatedResponse[DistributorListItem]:
    items, total = partner_repo.list_distributors(
        db,
        approval_status=approval_status,
        page=page,
        page_size=page_size,
    )
    return PaginatedResponse[DistributorListItem](
        items=[_to_distributor_list_item(d) for d in items],
        total=total,
        page=page,
        page_size=page_size,
    )


def get_distributor_detail(
    db: Session,
    current_user: User,
    distributor_id: int,
) -> DistributorDetailResponse:
    dist = partner_repo.get_distributor_by_id(db, distributor_id)
    if not dist:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Distributor record not found.",
        )

    if current_user.role == UserRole.DISTRIBUTOR.value and dist.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only view your own distributor profile.",
        )

    base = _to_distributor_list_item(dist)
    return DistributorDetailResponse(
        **base.model_dump(),
        business_address=dist.business_address,
        masked_pan=mask_pan(dist.pan_number),
        assigned_agent_count=partner_repo.count_agents_for_distributor(db, dist.id),
    )
