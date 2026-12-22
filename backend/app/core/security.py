import base64
import hashlib
import secrets
from datetime import datetime, timedelta, timezone
from argon2 import PasswordHasher
from argon2.exceptions import InvalidHashError, VerifyMismatchError
import bcrypt
from cryptography.fernet import Fernet, InvalidToken
import jwt
from app.core.config import settings

_argon2_hasher = PasswordHasher()


def hash_password(plain_password: str) -> str:
    """Hash a plaintext password using Argon2id."""
    return _argon2_hasher.hash(plain_password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """
    Verify a plaintext password against an Argon2id or legacy bcrypt hash.
    Supporting both ensures existing Part 3 bcrypt accounts remain usable.
    """
    if not hashed_password:
        return False
    if hashed_password.startswith("$argon2"):
        try:
            return _argon2_hasher.verify(hashed_password, plain_password)
        except (VerifyMismatchError, InvalidHashError):
            return False
    if hashed_password.startswith("$2"):
        try:
            return bcrypt.checkpw(
                plain_password.encode("utf-8"),
                hashed_password.encode("utf-8"),
            )
        except ValueError:
            return False
    return False


def create_access_token(user_id: int, role: str, email: str) -> tuple[str, datetime]:
    """Create a signed JWT access token and return (token, expires_at)."""
    now = datetime.now(timezone.utc)
    expire = now + timedelta(minutes=settings.access_token_expire_minutes)
    payload = {
        "sub": str(user_id),
        "role": role,
        "email": email,
        "type": "access",
        "jti": secrets.token_hex(16),
        "iat": now,
        "exp": expire,
    }
    token = jwt.encode(payload, settings.jwt_secret_key, algorithm=settings.jwt_algorithm)
    return token, expire


def create_refresh_token(user_id: int, role: str, email: str) -> tuple[str, str, datetime]:
    """
    Create a signed JWT refresh token.
    Returns (token, jti, expires_at) so the token hash can be stored for revocation/rotation.
    """
    now = datetime.now(timezone.utc)
    expire = now + timedelta(days=settings.refresh_token_expire_days)
    jti = secrets.token_hex(24)
    payload = {
        "sub": str(user_id),
        "role": role,
        "email": email,
        "type": "refresh",
        "jti": jti,
        "iat": now,
        "exp": expire,
    }
    token = jwt.encode(payload, settings.jwt_secret_key, algorithm=settings.jwt_algorithm)
    return token, jti, expire


def decode_token(token: str, expected_type: str | None = None) -> dict | None:
    """Decode and validate a signed JWT token."""
    try:
        payload = jwt.decode(
            token,
            settings.jwt_secret_key,
            algorithms=[settings.jwt_algorithm],
        )
    except jwt.PyJWTError:
        return None
    if expected_type and payload.get("type") != expected_type:
        return None
    return payload


def hash_token(token: str) -> str:
    """Create a SHA-256 hex digest of a token so raw tokens are never stored in DB."""
    return hashlib.sha256(token.encode("utf-8")).hexdigest()


def _get_fernet() -> Fernet:
    """Derive a stable Fernet key from the configured secret key."""
    digest = hashlib.sha256(settings.jwt_secret_key.encode("utf-8")).digest()
    return Fernet(base64.urlsafe_b64encode(digest))


def encrypt_sensitive_value(value: str | None) -> str | None:
    """Encrypt sensitive identifiers (e.g. PAN) before storing in PostgreSQL."""
    if not value:
        return None
    return _get_fernet().encrypt(value.strip().upper().encode("utf-8")).decode("utf-8")


def decrypt_sensitive_value(encrypted_value: str | None) -> str | None:
    """Decrypt a stored encrypted identifier. Returns None on invalid ciphertext."""
    if not encrypted_value:
        return None
    try:
        return _get_fernet().decrypt(encrypted_value.encode("utf-8")).decode("utf-8")
    except (InvalidToken, ValueError):
        return None
