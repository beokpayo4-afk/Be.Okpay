from datetime import datetime
from decimal import Decimal
from pydantic import BaseModel


class WalletResponse(BaseModel):
    """Read-only wallet summary with balance computed from immutable ledger entries."""

    id: int
    user_id: int
    currency: str
    status: str
    balance: Decimal
    created_at: datetime


class WalletLedgerEntryResponse(BaseModel):
    id: int
    wallet_id: int
    transaction_reference: str
    entry_type: str
    amount: Decimal
    description: str | None = None
    created_at: datetime

    model_config = {"from_attributes": True}
