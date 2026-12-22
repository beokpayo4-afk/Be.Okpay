from datetime import datetime
from typing import Literal
from pydantic import BaseModel, Field


class TicketCreateRequest(BaseModel):
    subject: str = Field(..., min_length=4, max_length=200)
    description: str = Field(..., min_length=10, max_length=2000)
    priority: Literal["LOW", "MEDIUM", "HIGH", "URGENT"] = "MEDIUM"


class TicketResponse(BaseModel):
    id: int
    user_id: int
    subject: str
    description: str
    priority: str
    status: str
    created_at: datetime

    model_config = {"from_attributes": True}
