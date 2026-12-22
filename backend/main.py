"""Convenience ASGI entrypoint shim re-exporting `app` from `app.main`."""

from app.main import app

__all__ = ["app"]
