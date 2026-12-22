from fastapi import APIRouter
from app.core.config import settings
from app.core.database import check_db_connection

router = APIRouter()


def build_health_payload() -> dict:
    db_configured = bool(settings.database_url)
    db_connected = False
    if db_configured:
        try:
            db_connected = check_db_connection()
        except Exception:
            db_connected = False
    return {
        "status": "ok" if db_connected else "degraded",
        "service": settings.app_name,
        "environment": settings.app_env,
        "database_configured": db_configured,
        "database_connected": db_connected,
    }


@router.get("/health", summary="API & PostgreSQL Health Check")
def health_check():
    """Verify API availability and PostgreSQL database connectivity."""
    return build_health_payload()
