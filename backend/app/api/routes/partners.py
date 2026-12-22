from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from app.api.deps import require_roles
from app.core.database import get_db
from app.models import User, UserRole
from app.schemas.common import PaginatedResponse
from app.schemas.partner import (
    AgentDetailResponse,
    AgentListItem,
    DistributorDetailResponse,
    DistributorListItem,
)
from app.services import partner_service

router = APIRouter()


@router.get(
    "/agents",
    response_model=PaginatedResponse[AgentListItem],
    summary="List agents (Admin: all, Distributor: assigned agents only)",
)
def list_agents(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=20, ge=1, le=100),
    approval_status: str | None = Query(default=None),
    current_user: User = Depends(require_roles(UserRole.ADMIN, UserRole.DISTRIBUTOR)),
    db: Session = Depends(get_db),
):
    """List agent accounts without exposing PAN or sensitive KYC documents."""
    return partner_service.list_agents(
        db,
        current_user=current_user,
        approval_status=approval_status,
        page=page,
        page_size=page_size,
    )


@router.get(
    "/agents/{agent_id}",
    response_model=AgentDetailResponse,
    summary="Get agent detail (Admin, assigned Distributor, or self Agent)",
)
def get_agent(
    agent_id: int,
    current_user: User = Depends(
        require_roles(UserRole.ADMIN, UserRole.DISTRIBUTOR, UserRole.AGENT)
    ),
    db: Session = Depends(get_db),
):
    """Retrieve a single agent record with PAN masked."""
    return partner_service.get_agent_detail(db, current_user, agent_id)


@router.get(
    "/distributors",
    response_model=PaginatedResponse[DistributorListItem],
    summary="List distributors (Admin only)",
)
def list_distributors(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=20, ge=1, le=100),
    approval_status: str | None = Query(default=None),
    _admin_user: User = Depends(require_roles(UserRole.ADMIN)),
    db: Session = Depends(get_db),
):
    """List distributor accounts (Admin only) without exposing PAN."""
    return partner_service.list_distributors(
        db,
        approval_status=approval_status,
        page=page,
        page_size=page_size,
    )


@router.get(
    "/distributors/{distributor_id}",
    response_model=DistributorDetailResponse,
    summary="Get distributor detail (Admin or self Distributor)",
)
def get_distributor(
    distributor_id: int,
    current_user: User = Depends(require_roles(UserRole.ADMIN, UserRole.DISTRIBUTOR)),
    db: Session = Depends(get_db),
):
    """Retrieve a single distributor record with PAN masked."""
    return partner_service.get_distributor_detail(db, current_user, distributor_id)
