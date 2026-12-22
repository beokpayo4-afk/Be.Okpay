from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from app.models import User
from app.repositories import operations_repo
from app.schemas.common import PaginatedResponse
from app.schemas.notification import NotificationResponse


def list_my_notifications(
    db: Session,
    current_user: User,
    unread_only: bool = False,
    page: int = 1,
    page_size: int = 20,
) -> PaginatedResponse[NotificationResponse]:
    items, total = operations_repo.list_notifications(
        db,
        user_id=current_user.id,
        unread_only=unread_only,
        page=page,
        page_size=page_size,
    )
    return PaginatedResponse[NotificationResponse](
        items=[NotificationResponse.model_validate(item) for item in items],
        total=total,
        page=page,
        page_size=page_size,
    )


def mark_notification_read(
    db: Session,
    current_user: User,
    notification_id: int,
) -> NotificationResponse:
    notification = operations_repo.get_notification_by_id(db, notification_id)
    if not notification:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Notification not found.",
        )
    if notification.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You do not have permission to modify this notification.",
        )

    notification.is_read = True
    db.commit()
    db.refresh(notification)
    return NotificationResponse.model_validate(notification)
