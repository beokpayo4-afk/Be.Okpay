from datetime import datetime, timezone
from sqlalchemy import or_, select
from sqlalchemy.orm import Session, joinedload
from app.models import (
    AgentProfile,
    CustomerProfile,
    DistributorProfile,
    RefreshToken,
    User,
)


def get_user_by_id(db: Session, user_id: int) -> User | None:
    stmt = (
        select(User)
        .options(
            joinedload(User.customer_profile),
            joinedload(User.agent_profile),
            joinedload(User.distributor_profile),
        )
        .where(User.id == user_id)
    )
    return db.execute(stmt).scalar_one_or_none()


def get_user_by_email_or_mobile(
    db: Session,
    email: str | None = None,
    mobile_number: str | None = None,
) -> User | None:
    conditions = []
    if email:
        conditions.append(User.email == email.strip().lower())
    if mobile_number:
        conditions.append(User.mobile_number == mobile_number.strip())
    if not conditions:
        return None
    stmt = select(User).where(or_(*conditions))
    return db.execute(stmt).scalar_one_or_none()


def get_user_by_identifier(db: Session, identifier: str) -> User | None:
    cleaned = identifier.strip().lower()
    stmt = select(User).where(or_(User.email == cleaned, User.mobile_number == cleaned))
    return db.execute(stmt).scalar_one_or_none()


def create_user(db: Session, user: User) -> User:
    db.add(user)
    db.flush()
    return user


def create_customer_profile(db: Session, profile: CustomerProfile) -> CustomerProfile:
    db.add(profile)
    db.flush()
    return profile


def create_agent_profile(db: Session, profile: AgentProfile) -> AgentProfile:
    db.add(profile)
    db.flush()
    return profile


def create_distributor_profile(db: Session, profile: DistributorProfile) -> DistributorProfile:
    db.add(profile)
    db.flush()
    return profile


def store_refresh_token(db: Session, token_row: RefreshToken) -> RefreshToken:
    db.add(token_row)
    db.flush()
    return token_row


def get_refresh_token_by_hash(db: Session, token_hash: str) -> RefreshToken | None:
    stmt = select(RefreshToken).where(RefreshToken.token_hash == token_hash)
    return db.execute(stmt).scalar_one_or_none()


def revoke_refresh_token(db: Session, token_row: RefreshToken) -> None:
    token_row.revoked_at = datetime.now(timezone.utc)
    db.flush()


def revoke_all_user_refresh_tokens(db: Session, user_id: int) -> None:
    now = datetime.now(timezone.utc)
    stmt = select(RefreshToken).where(
        RefreshToken.user_id == user_id,
        RefreshToken.revoked_at.is_(None),
    )
    for row in db.execute(stmt).scalars().all():
        row.revoked_at = now
    db.flush()
