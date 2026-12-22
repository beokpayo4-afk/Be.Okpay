from sqlalchemy import func, select
from sqlalchemy.orm import Session
from app.models import Transaction


def get_transaction_by_id(db: Session, transaction_id: int) -> Transaction | None:
    stmt = select(Transaction).where(Transaction.id == transaction_id)
    return db.execute(stmt).scalar_one_or_none()


def list_transactions(
    db: Session,
    allowed_user_ids: list[int] | None,
    page: int = 1,
    page_size: int = 20,
    status: str | None = None,
    service_type: str | None = None,
) -> tuple[list[Transaction], int]:
    base = select(Transaction)
    if allowed_user_ids is not None:
        if not allowed_user_ids:
            return [], 0
        base = base.where(Transaction.user_id.in_(allowed_user_ids))
    if status:
        base = base.where(Transaction.status == status.strip().upper())
    if service_type:
        base = base.where(Transaction.service_type == service_type.strip().upper())

    total = db.execute(select(func.count()).select_from(base.subquery())).scalar_one()
    items = (
        db.execute(
            base.order_by(Transaction.created_at.desc(), Transaction.id.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        .scalars()
        .all()
    )
    return list(items), int(total)
