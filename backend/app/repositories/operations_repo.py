from sqlalchemy import func, select
from sqlalchemy.orm import Session
from app.models import AuditLog, Notification, SupportTicket


def create_audit_log(
    db: Session,
    action: str,
    module: str,
    user_id: int | None = None,
    details: str | None = None,
) -> AuditLog:
    row = AuditLog(user_id=user_id, action=action, module=module, details=details)
    db.add(row)
    db.flush()
    return row


def create_support_ticket(db: Session, ticket: SupportTicket) -> SupportTicket:
    db.add(ticket)
    db.flush()
    return ticket


def get_support_ticket_by_id(db: Session, ticket_id: int) -> SupportTicket | None:
    stmt = select(SupportTicket).where(SupportTicket.id == ticket_id)
    return db.execute(stmt).scalar_one_or_none()


def list_support_tickets(
    db: Session,
    user_id: int | None,
    status: str | None = None,
    page: int = 1,
    page_size: int = 20,
) -> tuple[list[SupportTicket], int]:
    base = select(SupportTicket)
    if user_id is not None:
        base = base.where(SupportTicket.user_id == user_id)
    if status:
        base = base.where(SupportTicket.status == status.strip().upper())

    total = db.execute(select(func.count()).select_from(base.subquery())).scalar_one()
    items = (
        db.execute(
            base.order_by(SupportTicket.created_at.desc(), SupportTicket.id.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        .scalars()
        .all()
    )
    return list(items), int(total)


def list_notifications(
    db: Session,
    user_id: int,
    unread_only: bool = False,
    page: int = 1,
    page_size: int = 20,
) -> tuple[list[Notification], int]:
    base = select(Notification).where(Notification.user_id == user_id)
    if unread_only:
        base = base.where(Notification.is_read.is_(False))

    total = db.execute(select(func.count()).select_from(base.subquery())).scalar_one()
    items = (
        db.execute(
            base.order_by(Notification.created_at.desc(), Notification.id.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        .scalars()
        .all()
    )
    return list(items), int(total)


def get_notification_by_id(db: Session, notification_id: int) -> Notification | None:
    stmt = select(Notification).where(Notification.id == notification_id)
    return db.execute(stmt).scalar_one_or_none()
