from fastapi import APIRouter
from app.api.routes import (
    auth,
    health,
    notifications,
    partners,
    support,
    transactions,
    users,
    wallet,
)

api_router = APIRouter()
api_router.include_router(health.router, tags=["Health"])
api_router.include_router(auth.router, prefix="/auth", tags=["Authentication"])
api_router.include_router(users.router, prefix="/users", tags=["Users & Profiles"])
api_router.include_router(wallet.router, prefix="/wallet", tags=["Wallet (Read-Only)"])
api_router.include_router(transactions.router, prefix="/transactions", tags=["Transactions"])
api_router.include_router(partners.router, tags=["Agents & Distributors"])
api_router.include_router(support.router, prefix="/support", tags=["Support Tickets"])
api_router.include_router(notifications.router, prefix="/notifications", tags=["Notifications"])
