from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes.health import build_health_payload
from app.api.routes.router import api_router
from app.core.config import settings
from app.middleware.error_handler import register_exception_handlers

app = FastAPI(
    title=settings.app_name,
    version="1.0.0",
    description=(
        "BE.OKPAY (beokpay.com) Fintech Portal Backend Foundation — "
        "Authentication, Role-Based Access Control, Profiles, Read-Only Wallet & Ledger, "
        "Transactions Foundation, Partner Management, Support Tickets, and Notifications."
    ),
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type"],
)

register_exception_handlers(app)
app.include_router(api_router, prefix="/api/v1")


@app.api_route("/", methods=["GET", "HEAD"], tags=["Root"], summary="API Root")
def read_root():
    return {
        "message": "BE.OKPAY Backend API is running",
        "version": "1.0.0",
        "docs": "/docs",
        "redoc": "/redoc",
        "health": "/health",
    }


@app.get("/health", tags=["Health"], summary="Root Health Check")
def root_health():
    """Root health endpoint checking API and PostgreSQL connectivity."""
    return build_health_payload()
