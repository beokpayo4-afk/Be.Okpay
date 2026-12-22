from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from app.api.deps import get_current_user
from app.core.database import get_db
from app.models import User
from app.schemas.common import PaginatedResponse
from app.schemas.notification import NotificationResponse
from app.services import notification_service

router = APIRouter()


@router.get(
    "",
    response_model=PaginatedResponse[NotificationResponse],
    summary="List authenticated user's notifications",
)
def list_notifications(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=20, ge=1, le=100),
    unread_only: bool = Query(default=False),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Return paginated notifications belonging strictly to the caller."""
    return notification_service.list_my_notifications(
        db,
        current_user=current_user,
        unread_only=unread_only,
        page=page,
        page_size=page_size,
    )


@router.patch(
    "/{notification_id}/read",
    response_model=NotificationResponse,
    summary="Mark one of the caller's notifications as read",
)
def mark_notification_read(
    notification_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Mark a notification as read after verifying ownership."""
    return notification_service.mark_notification_read(db, current_user, notification_id)
