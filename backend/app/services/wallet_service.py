from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from app.models import User, Wallet, WalletStatus
from app.repositories import wallet_repo
from app.schemas.common import PaginatedResponse
from app.schemas.wallet import WalletLedgerEntryResponse, WalletResponse


def _get_or_provision_own_wallet(db: Session, current_user: User) -> Wallet:
    wallet = wallet_repo.get_wallet_by_user_id(db, current_user.id)
    if wallet is None:
        wallet = wallet_repo.create_wallet(
            db,
            Wallet(
                user_id=current_user.id,
                currency="INR",
                status=WalletStatus.ACTIVE.value,
            ),
        )
        db.commit()
        db.refresh(wallet)
    return wallet


def get_my_wallet(db: Session, current_user: User) -> WalletResponse:
    wallet = _get_or_provision_own_wallet(db, current_user)
    if wallet.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You are not authorized to access this wallet.",
        )
    balance = wallet_repo.compute_wallet_balance(db, wallet.id)
    return WalletResponse(
        id=wallet.id,
        user_id=wallet.user_id,
        currency=wallet.currency,
        status=wallet.status,
        balance=balance,
        created_at=wallet.created_at,
    )


def get_my_wallet_ledger(
    db: Session,
    current_user: User,
    page: int = 1,
    page_size: int = 20,
    entry_type: str | None = None,
) -> PaginatedResponse[WalletLedgerEntryResponse]:
    wallet = _get_or_provision_own_wallet(db, current_user)
    items, total = wallet_repo.list_wallet_ledger(
        db,
        wallet_id=wallet.id,
        page=page,
        page_size=page_size,
        entry_type=entry_type,
    )
    return PaginatedResponse[WalletLedgerEntryResponse](
        items=[WalletLedgerEntryResponse.model_validate(item) for item in items],
        total=total,
        page=page,
        page_size=page_size,
    )
