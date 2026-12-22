"""Masking utilities so sensitive identifiers are never exposed in plain text."""

from app.core.security import decrypt_sensitive_value


def mask_pan(raw_or_encrypted_pan: str | None) -> str | None:
    """
    Return a masked PAN such as 'AB*****4F'.
    Accepts either an encrypted PAN stored in DB or a 10-char raw PAN.
    """
    if not raw_or_encrypted_pan:
        return None
    plain = decrypt_sensitive_value(raw_or_encrypted_pan) or raw_or_encrypted_pan
    plain = plain.strip().upper()
    if len(plain) != 10:
        return "**********"
    return f"{plain[:2]}******{plain[-2:]}"
