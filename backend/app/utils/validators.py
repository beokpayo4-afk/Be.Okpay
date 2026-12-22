"""Reusable validation helpers for BE.OKPAY."""

import re

EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]{2,}$")
INDIAN_MOBILE_RE = re.compile(r"^[6-9]\d{9}$")
INDIAN_PINCODE_RE = re.compile(r"^\d{6}$")
PAN_RE = re.compile(r"^[A-Z]{5}[0-9]{4}[A-Z]{1}$")


def validate_email_value(value: str) -> str:
    cleaned = value.strip().lower()
    if not EMAIL_RE.match(cleaned):
        raise ValueError("Please enter a valid email address.")
    return cleaned


def validate_indian_mobile(value: str) -> str:
    cleaned = value.strip()
    if not INDIAN_MOBILE_RE.match(cleaned):
        raise ValueError("Enter a valid 10-digit Indian mobile number starting with 6-9.")
    return cleaned


def validate_indian_pincode(value: str) -> str:
    cleaned = value.strip()
    if not INDIAN_PINCODE_RE.match(cleaned):
        raise ValueError("Enter a valid 6-digit Indian pincode.")
    return cleaned


def validate_pan(value: str | None) -> str | None:
    if value is None or not value.strip():
        return None
    cleaned = value.strip().upper()
    if not PAN_RE.match(cleaned):
        raise ValueError("Enter a valid 10-character PAN (e.g., ABCDE1234F).")
    return cleaned
