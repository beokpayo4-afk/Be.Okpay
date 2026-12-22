from datetime import datetime, timezone
from decimal import Decimal
from sqlalchemy import CheckConstraint, DateTime, ForeignKey, Index, Integer, Numeric, String
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base
from app.models.enums import TransactionStatus


def _utcnow() -> datetime:
    return datetime.now(timezone.utc)


class Transaction(Base):
    """Service transaction records (foundation phase — no live payment gateway execution)."""

    __tablename__ = "transactions"
    __table_args__ = (
        CheckConstraint("amount >= 0", name="ck_transactions_amount_non_negative"),
        Index("ix_transactions_user_created", "user_id", "created_at"),
        Index("ix_transactions_status_service", "status", "service_type"),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    transaction_reference: Mapped[str] = mapped_column(
        String(64),
        unique=True,
        index=True,
        nullable=False,
    )
    user_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey("users.id", ondelete="RESTRICT"),
        index=True,
        nullable=False,
    )
    service_type: Mapped[str] = mapped_column(String(64), index=True, nullable=False)
    amount: Mapped[Decimal] = mapped_column(Numeric(14, 2), nullable=False)
    status: Mapped[str] = mapped_column(
        String(32),
        index=True,
        nullable=False,
        default=TransactionStatus.INITIATED.value,
    )
    provider_reference: Mapped[str | None] = mapped_column(String(128), nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        default=_utcnow,
    )

    user: Mapped["User"] = relationship(back_populates="transactions")  # noqa: F821
    commissions: Mapped[list["Commission"]] = relationship(back_populates="transaction")


class Commission(Base):
    """Commission records linked to partner transactions."""

    __tablename__ = "commissions"
    __table_args__ = (
        CheckConstraint("commission_amount >= 0", name="ck_commissions_amount_non_negative"),
        Index("ix_commissions_user_created", "user_id", "created_at"),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    user_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey("users.id", ondelete="RESTRICT"),
        index=True,
        nullable=False,
    )
    transaction_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey("transactions.id", ondelete="RESTRICT"),
        index=True,
        nullable=False,
    )
    commission_amount: Mapped[Decimal] = mapped_column(Numeric(14, 2), nullable=False)
    commission_type: Mapped[str] = mapped_column(String(32), nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        default=_utcnow,
    )

    user: Mapped["User"] = relationship(back_populates="commissions")  # noqa: F821
    transaction: Mapped["Transaction"] = relationship(back_populates="commissions")
