from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from app.models import SupportTicket, TicketStatus, User, UserRole
from app.repositories import operations_repo
from app.schemas.common import PaginatedResponse
from app.schemas.support import TicketCreateRequest, TicketResponse


def create_ticket(
    db: Session,
    current_user: User,
    payload: TicketCreateRequest,
) -> TicketResponse:
    ticket = SupportTicket(
        user_id=current_user.id,
        subject=payload.subject.strip(),
        description=payload.description.strip(),
        priority=payload.priority,
        status=TicketStatus.OPEN.value,
    )
    operations_repo.create_support_ticket(db, ticket)
    operations_repo.create_audit_log(
        db,
        user_id=current_user.id,
        action="TICKET_CREATED",
        module="SUPPORT",
        details=f"Created support ticket priority={ticket.priority}",
    )
    db.commit()
    db.refresh(ticket)
    return TicketResponse.model_validate(ticket)


def list_tickets(
    db: Session,
    current_user: User,
    status_filter: str | None = None,
    page: int = 1,
    page_size: int = 20,
) -> PaginatedResponse[TicketResponse]:
    scoped_user_id = None if current_user.role == UserRole.ADMIN.value else current_user.id
    items, total = operations_repo.list_support_tickets(
        db,
        user_id=scoped_user_id,
        status=status_filter,
        page=page,
        page_size=page_size,
    )
    return PaginatedResponse[TicketResponse](
        items=[TicketResponse.model_validate(item) for item in items],
        total=total,
        page=page,
        page_size=page_size,
    )


def get_ticket(
    db: Session,
    current_user: User,
    ticket_id: int,
) -> TicketResponse:
    ticket = operations_repo.get_support_ticket_by_id(db, ticket_id)
    if not ticket:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Support ticket not found.",
        )

    if current_user.role != UserRole.ADMIN.value and ticket.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You do not have permission to view this support ticket.",
        )

    return TicketResponse.model_validate(ticket)
