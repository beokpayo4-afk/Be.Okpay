from datetime import datetime
from decimal import Decimal
from pydantic import BaseModel


class TransactionResponse(BaseModel):
    id: int
    transaction_reference: str
    user_id: int
    service_type: str
    amount: Decimal
    status: str
    provider_reference: str | None = None
    created_at: datetime

    model_config = {"from_attributes": True}
