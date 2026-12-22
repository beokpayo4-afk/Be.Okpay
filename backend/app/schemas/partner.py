from datetime import datetime
from pydantic import BaseModel


class AgentListItem(BaseModel):
    """Safe list representation — never exposes PAN or sensitive documents."""

    agent_id: int
    user_id: int
    full_name: str
    email: str
    mobile_number: str
    shop_name: str
    distributor_id: int | None = None
    approval_status: str
    account_status: str
    created_at: datetime


class AgentDetailResponse(AgentListItem):
    business_address: str | None = None
    masked_pan: str | None = None


class DistributorListItem(BaseModel):
    """Safe list representation — never exposes PAN or sensitive documents."""

    distributor_id: int
    user_id: int
    full_name: str
    email: str
    mobile_number: str
    business_name: str
    approval_status: str
    account_status: str
    created_at: datetime


class DistributorDetailResponse(DistributorListItem):
    business_address: str | None = None
    masked_pan: str | None = None
    assigned_agent_count: int = 0
