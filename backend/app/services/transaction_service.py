from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from app.models import User, UserRole
from app.repositories import partner_repo, transaction_repo
from app.schemas.common import PaginatedResponse
from app.schemas.transaction import TransactionResponse


def _resolve_allowed_user_ids(db: Session, current_user: User) -> list[int] | None:
    """
    Determine which user_ids' transactions the authenticated user may view:
    - ADMIN: all users (None = unrestricted)
    - DISTRIBUTOR: own transactions + assigned agents' transactions
    - AGENT / CUSTOMER: own transactions only
    """
    if current_user.role == UserRole.ADMIN.value:
        return None
    if current_user.role == UserRole.DISTRIBUTOR.value:
        dist = partner_repo.get_distributor_by_user_id(db, current_user.id)
        agent_user_ids = (
            partner_repo.get_assigned_agent_user_ids(db, dist.id) if dist else []
        )
        return [current_user.id, *agent_user_ids]
    return [current_user.id]


def list_permitted_transactions(
    db: Session,
    current_user: User,
    page: int = 1,
    page_size: int = 20,
    status_filter: str | None = None,
    service_type: str | None = None,
) -> PaginatedResponse[TransactionResponse]:
    allowed_ids = _resolve_allowed_user_ids(db, current_user)
    items, total = transaction_repo.list_transactions(
        db,
        allowed_user_ids=allowed_ids,
        page=page,
        page_size=page_size,
        status=status_filter,
        service_type=service_type,
    )
    return PaginatedResponse[TransactionResponse](
        items=[TransactionResponse.model_validate(item) for item in items],
        total=total,
        page=page,
        page_size=page_size,
    )


def get_permitted_transaction(
    db: Session,
    current_user: User,
    transaction_id: int,
) -> TransactionResponse:
    txn = transaction_repo.get_transaction_by_id(db, transaction_id)
    if not txn:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Transaction not found.",
        )

    allowed_ids = _resolve_allowed_user_ids(db, current_user)
    if allowed_ids is not None and txn.user_id not in allowed_ids:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You do not have permission to view this transaction.",
        )

    return TransactionResponse.model_validate(txn)
