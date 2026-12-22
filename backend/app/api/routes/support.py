from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session
from app.api.deps import get_current_user
from app.core.database import get_db
from app.models import User
from app.schemas.common import PaginatedResponse
from app.schemas.support import TicketCreateRequest, TicketResponse
from app.services import support_service

router = APIRouter()


@router.post(
    "/tickets",
    response_model=TicketResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Create a new support ticket",
)
def create_support_ticket(
    payload: TicketCreateRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Create a support ticket owned by the authenticated user."""
    return support_service.create_ticket(db, current_user, payload)


@router.get(
    "/tickets",
    response_model=PaginatedResponse[TicketResponse],
    summary="List support tickets (own tickets; Admin sees all)",
)
def list_support_tickets(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=20, ge=1, le=100),
    status_filter: str | None = Query(default=None, alias="status"),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Return paginated support tickets accessible to the authenticated user."""
    return support_service.list_tickets(
        db,
        current_user=current_user,
        status_filter=status_filter,
        page=page,
        page_size=page_size,
    )


@router.get(
    "/tickets/{ticket_id}",
    response_model=TicketResponse,
    summary="Get support ticket details",
)
def get_support_ticket(
    ticket_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Return a single support ticket if owned by the caller or caller is ADMIN."""
    return support_service.get_ticket(db, current_user, ticket_id)
