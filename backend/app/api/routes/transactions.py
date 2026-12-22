from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from app.api.deps import get_current_user
from app.core.database import get_db
from app.models import User
from app.schemas.common import PaginatedResponse
from app.schemas.transaction import TransactionResponse
from app.services import transaction_service

router = APIRouter()


@router.get(
    "",
    response_model=PaginatedResponse[TransactionResponse],
    summary="List permitted transaction records",
)
def list_transactions(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=20, ge=1, le=100),
    status: str | None = Query(default=None, description="Filter by transaction status"),
    service_type: str | None = Query(default=None, description="Filter by service type"),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """
    Return paginated transactions scoped by role:
    - CUSTOMER / AGENT: own transactions only
    - DISTRIBUTOR: own + assigned agents' transactions
    - ADMIN: all platform transactions
    """
    return transaction_service.list_permitted_transactions(
        db,
        current_user=current_user,
        page=page,
        page_size=page_size,
        status_filter=status,
        service_type=service_type,
    )


@router.get(
    "/{transaction_id}",
    response_model=TransactionResponse,
    summary="Get a single permitted transaction record",
)
def get_transaction(
    transaction_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Return a transaction by ID if permitted by the caller's role and ownership."""
    return transaction_service.get_permitted_transaction(db, current_user, transaction_id)
