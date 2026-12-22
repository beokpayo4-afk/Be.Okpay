from datetime import datetime
from typing import Literal
from pydantic import BaseModel, Field, field_validator, model_validator
from app.utils.validators import (
    validate_email_value,
    validate_indian_mobile,
    validate_indian_pincode,
    validate_pan,
)


class RegisterRequest(BaseModel):
    """
    Registration payload for CUSTOMER, AGENT, or DISTRIBUTOR.
    ADMIN registration via public API is intentionally disallowed.
    Accepts either `mobile_number` (canonical) or `mobile` (legacy frontend compatibility).
    """

    full_name: str = Field(..., min_length=2, max_length=150)
    email: str = Field(..., max_length=255)
    mobile_number: str | None = Field(default=None, min_length=10, max_length=10)
    mobile: str | None = Field(default=None, min_length=10, max_length=10)
    password: str = Field(..., min_length=8, max_length=128)
    role: Literal["CUSTOMER", "AGENT", "DISTRIBUTOR"] = "CUSTOMER"

    # Optional address fields (stored on CustomerProfile / business_address)
    address: str | None = Field(default=None, max_length=500)
    city: str | None = Field(default=None, max_length=100)
    district: str | None = Field(default=None, max_length=100)
    state: str | None = Field(default=None, max_length=100)
    pincode: str | None = Field(default=None, max_length=6)

    # Partner fields (AGENT / DISTRIBUTOR)
    shop_name: str | None = Field(default=None, max_length=200)
    business_name: str | None = Field(default=None, max_length=200)
    business_address: str | None = Field(default=None, max_length=500)
    pan_number: str | None = Field(default=None, max_length=10)

    @field_validator("role", mode="before")
    @classmethod
    def normalize_role(cls, value: str) -> str:
        if isinstance(value, str):
            return value.strip().upper()
        return value

    @field_validator("email")
    @classmethod
    def check_email(cls, value: str) -> str:
        return validate_email_value(value)

    @field_validator("pincode")
    @classmethod
    def check_pincode(cls, value: str | None) -> str | None:
        if value is None or not value.strip():
            return None
        return validate_indian_pincode(value)

    @field_validator("pan_number")
    @classmethod
    def check_pan(cls, value: str | None) -> str | None:
        return validate_pan(value)

    @model_validator(mode="after")
    def resolve_mobile(self) -> "RegisterRequest":
        raw_mobile = self.mobile_number or self.mobile
        if not raw_mobile:
            raise ValueError("mobile_number is required.")
        self.mobile_number = validate_indian_mobile(raw_mobile)
        return self


class LoginRequest(BaseModel):
    """Login via email or 10-digit Indian mobile number."""

    identifier: str = Field(..., min_length=3, max_length=255)
    password: str = Field(..., min_length=8, max_length=128)
    role: Literal["CUSTOMER", "AGENT", "DISTRIBUTOR", "ADMIN"] | None = None

    @field_validator("role", mode="before")
    @classmethod
    def normalize_role(cls, value: str | None) -> str | None:
        if isinstance(value, str) and value.strip():
            return value.strip().upper()
        return None


class RefreshRequest(BaseModel):
    refresh_token: str = Field(..., min_length=20)


class LogoutRequest(BaseModel):
    refresh_token: str | None = Field(default=None, min_length=20)


class UserSafeResponse(BaseModel):
    """Safe user payload — never includes password_hash or raw PAN."""

    id: int
    full_name: str
    email: str
    mobile_number: str
    role: str
    account_status: str
    is_verified: bool
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class AuthResponse(BaseModel):
    message: str
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    expires_in_minutes: int
    user: UserSafeResponse
