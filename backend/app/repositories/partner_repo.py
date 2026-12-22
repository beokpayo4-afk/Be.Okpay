from sqlalchemy import func, select
from sqlalchemy.orm import Session, joinedload
from app.models import AgentProfile, DistributorProfile


def get_distributor_by_user_id(db: Session, user_id: int) -> DistributorProfile | None:
    stmt = select(DistributorProfile).where(DistributorProfile.user_id == user_id)
    return db.execute(stmt).scalar_one_or_none()


def get_assigned_agent_user_ids(db: Session, distributor_profile_id: int) -> list[int]:
    stmt = select(AgentProfile.user_id).where(AgentProfile.distributor_id == distributor_profile_id)
    return list(db.execute(stmt).scalars().all())


def list_agents(
    db: Session,
    distributor_profile_id: int | None = None,
    approval_status: str | None = None,
    page: int = 1,
    page_size: int = 20,
) -> tuple[list[AgentProfile], int]:
    base = select(AgentProfile).options(joinedload(AgentProfile.user))
    if distributor_profile_id is not None:
        base = base.where(AgentProfile.distributor_id == distributor_profile_id)
    if approval_status:
        base = base.where(AgentProfile.approval_status == approval_status.strip().upper())

    count_stmt = select(func.count()).select_from(base.order_by(None).subquery())
    total = db.execute(count_stmt).scalar_one()
    items = (
        db.execute(
            base.order_by(AgentProfile.id.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        .scalars()
        .all()
    )
    return list(items), int(total)


def get_agent_by_id(db: Session, agent_id: int) -> AgentProfile | None:
    stmt = (
        select(AgentProfile)
        .options(joinedload(AgentProfile.user))
        .where(AgentProfile.id == agent_id)
    )
    return db.execute(stmt).scalar_one_or_none()


def list_distributors(
    db: Session,
    approval_status: str | None = None,
    page: int = 1,
    page_size: int = 20,
) -> tuple[list[DistributorProfile], int]:
    base = select(DistributorProfile).options(joinedload(DistributorProfile.user))
    if approval_status:
        base = base.where(DistributorProfile.approval_status == approval_status.strip().upper())

    count_stmt = select(func.count()).select_from(base.order_by(None).subquery())
    total = db.execute(count_stmt).scalar_one()
    items = (
        db.execute(
            base.order_by(DistributorProfile.id.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        .scalars()
        .all()
    )
    return list(items), int(total)


def get_distributor_by_id(db: Session, distributor_id: int) -> DistributorProfile | None:
    stmt = (
        select(DistributorProfile)
        .options(joinedload(DistributorProfile.user))
        .where(DistributorProfile.id == distributor_id)
    )
    return db.execute(stmt).scalar_one_or_none()


def count_agents_for_distributor(db: Session, distributor_profile_id: int) -> int:
    stmt = select(func.count()).where(AgentProfile.distributor_id == distributor_profile_id)
    return int(db.execute(stmt).scalar_one())
