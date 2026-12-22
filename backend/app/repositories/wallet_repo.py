from decimal import Decimal
from sqlalchemy import case, func, select
from sqlalchemy.orm import Session
from app.models import LedgerEntryType, Wallet, WalletLedger


def create_wallet(db: Session, wallet: Wallet) -> Wallet:
    db.add(wallet)
    db.flush()
    return wallet


def get_wallet_by_user_id(db: Session, user_id: int) -> Wallet | None:
    stmt = select(Wallet).where(Wallet.user_id == user_id)
    return db.execute(stmt).scalar_one_or_none()


def compute_wallet_balance(db: Session, wallet_id: int) -> Decimal:
    """
    Compute exact INR balance from the immutable wallet_ledger table.
    CREDIT adds to balance; DEBIT subtracts from balance.
    """
    signed_amount = case(
        (WalletLedger.entry_type == LedgerEntryType.CREDIT.value, WalletLedger.amount),
        else_=-WalletLedger.amount,
    )
    stmt = select(func.coalesce(func.sum(signed_amount), Decimal("0.00"))).where(
        WalletLedger.wallet_id == wallet_id
    )
    result = db.execute(stmt).scalar_one()
    return Decimal(result).quantize(Decimal("0.01"))


def list_wallet_ledger(
    db: Session,
    wallet_id: int,
    page: int = 1,
    page_size: int = 20,
    entry_type: str | None = None,
) -> tuple[list[WalletLedger], int]:
    base = select(WalletLedger).where(WalletLedger.wallet_id == wallet_id)
    if entry_type:
        base = base.where(WalletLedger.entry_type == entry_type.upper())

    total = db.execute(select(func.count()).select_from(base.subquery())).scalar_one()
    items = (
        db.execute(
            base.order_by(WalletLedger.created_at.desc(), WalletLedger.id.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        .scalars()
        .all()
    )
    return list(items), int(total)
