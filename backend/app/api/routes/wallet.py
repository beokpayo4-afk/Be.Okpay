from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from app.api.deps import get_current_user
from app.core.database import get_db
from app.models import User
from app.schemas.common import PaginatedResponse
from app.schemas.wallet import WalletLedgerEntryResponse, WalletResponse
from app.services import wallet_service

router = APIRouter()


@router.get(
    "/me",
    response_model=WalletResponse,
    summary="Get authenticated user's read-only INR wallet",
)
def get_wallet_me(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Return read-only INR wallet metadata and ledger-derived balance for the caller."""
    return wallet_service.get_my_wallet(db, current_user)


@router.get(
    "/me/ledger",
    response_model=PaginatedResponse[WalletLedgerEntryResponse],
    summary="Get authenticated user's immutable wallet ledger",
)
def get_wallet_ledger_me(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=20, ge=1, le=100),
    entry_type: str | None = Query(default=None, description="Filter by CREDIT or DEBIT"),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Return paginated immutable ledger entries belonging strictly to the caller's wallet."""
    return wallet_service.get_my_wallet_ledger(
        db,
        current_user=current_user,
        page=page,
        page_size=page_size,
        entry_type=entry_type,
    )
