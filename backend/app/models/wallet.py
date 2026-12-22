from datetime import datetime, timezone
from decimal import Decimal
from sqlalchemy import CheckConstraint, DateTime, ForeignKey, Index, Integer, Numeric, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base
from app.models.enums import WalletStatus


def _utcnow() -> datetime:
    return datetime.now(timezone.utc)


class Wallet(Base):
    """User wallet container (INR). Balance is derived strictly from the immutable ledger."""

    __tablename__ = "wallets"
    __table_args__ = (
        CheckConstraint("currency = 'INR'", name="ck_wallets_currency_inr"),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    user_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        unique=True,
        index=True,
        nullable=False,
    )
    currency: Mapped[str] = mapped_column(String(3), nullable=False, default="INR")
    status: Mapped[str] = mapped_column(
        String(32),
        index=True,
        nullable=False,
        default=WalletStatus.ACTIVE.value,
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        default=_utcnow,
    )

    user: Mapped["User"] = relationship(back_populates="wallet")  # noqa: F821
    ledger_entries: Mapped[list["WalletLedger"]] = relationship(
        back_populates="wallet",
        order_by="WalletLedger.created_at.desc()",
    )


class WalletLedger(Base):
    """
    Append-only immutable financial ledger entries.
    Amounts use DECIMAL(14, 2) for exact financial precision.
    """

    __tablename__ = "wallet_ledger"
    __table_args__ = (
        CheckConstraint("amount > 0", name="ck_wallet_ledger_amount_positive"),
        CheckConstraint("entry_type IN ('CREDIT', 'DEBIT')", name="ck_wallet_ledger_entry_type"),
        Index("ix_wallet_ledger_wallet_created", "wallet_id", "created_at"),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    wallet_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey("wallets.id", ondelete="RESTRICT"),
        index=True,
        nullable=False,
    )
    transaction_reference: Mapped[str] = mapped_column(String(64), index=True, nullable=False)
    entry_type: Mapped[str] = mapped_column(String(16), nullable=False)
    amount: Mapped[Decimal] = mapped_column(Numeric(14, 2), nullable=False)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        default=_utcnow,
    )

    wallet: Mapped["Wallet"] = relationship(back_populates="ledger_entries")
