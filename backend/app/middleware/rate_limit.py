from collections import defaultdict, deque
import time
from fastapi import HTTPException, Request, status
from app.core.config import settings


class SlidingWindowRateLimiter:
    """Lightweight in-memory sliding-window rate limiter for authentication routes."""

    def __init__(self, max_requests: int, window_seconds: int) -> None:
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self._hits: dict[str, deque[float]] = defaultdict(deque)

    def reset(self) -> None:
        self._hits.clear()

    def check(self, key: str) -> None:
        now = time.monotonic()
        cutoff = now - self.window_seconds
        bucket = self._hits[key]
        while bucket and bucket[0] < cutoff:
            bucket.popleft()
        if len(bucket) >= self.max_requests:
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail="Too many authentication attempts. Please wait a moment and try again.",
            )
        bucket.append(now)


auth_rate_limiter = SlidingWindowRateLimiter(
    max_requests=settings.auth_rate_limit_requests,
    window_seconds=settings.auth_rate_limit_window_seconds,
)


def rate_limit_auth(request: Request) -> None:
    """FastAPI dependency enforcing rate limits on auth endpoints."""
    if settings.app_env == "test":
        return
    client_ip = request.client.host if request.client else "unknown"
    auth_rate_limiter.check(f"{client_ip}:{request.url.path}")
