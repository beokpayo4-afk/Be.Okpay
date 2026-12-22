from datetime import datetime
from pydantic import BaseModel, Field, field_validator
from app.schemas.auth import UserSafeResponse
from app.utils.validators import validate_indian_pincode


class CustomerProfileOut(BaseModel):
    address: str | None = None
    city: str | None = None
    district: str | None = None
    state: str | None = None
    pincode: str | None = None

    model_config = {"from_attributes": True}


class AgentProfileOut(BaseModel):
    id: int
    shop_name: str
    business_address: str | None = None
    masked_pan: str | None = None
    distributor_id: int | None = None
    approval_status: str


class DistributorProfileOut(BaseModel):
    id: int
    business_name: str
    business_address: str | None = None
    masked_pan: str | None = None
    approval_status: str


class FullProfileResponse(BaseModel):
    user: UserSafeResponse
    customer_profile: CustomerProfileOut | None = None
    agent_profile: AgentProfileOut | None = None
    distributor_profile: DistributorProfileOut | None = None


class UserUpdateRequest(BaseModel):
    """Editable self-service profile fields."""

    full_name: str | None = Field(default=None, min_length=2, max_length=150)
    address: str | None = Field(default=None, max_length=500)
    city: str | None = Field(default=None, max_length=100)
    district: str | None = Field(default=None, max_length=100)
    state: str | None = Field(default=None, max_length=100)
    pincode: str | None = Field(default=None, max_length=6)
    shop_name: str | None = Field(default=None, max_length=200)
    business_name: str | None = Field(default=None, max_length=200)
    business_address: str | None = Field(default=None, max_length=500)

    @field_validator("pincode")
    @classmethod
    def check_pincode(cls, value: str | None) -> str | None:
        if value is None or not value.strip():
            return None
        return validate_indian_pincode(value)


class UserMeResponse(UserSafeResponse):
    updated_at: datetime
