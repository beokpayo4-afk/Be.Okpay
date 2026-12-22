from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings loaded from environment variables / backend/.env."""

    app_name: str = "BE.OKPAY API"
    app_env: str = "development"
    debug: bool = True

    # Database
    database_url: str = "postgresql+psycopg://postgres:postgres@localhost:5432/beokpay"

    # JWT
    jwt_secret_key: str = "change-this-dev-secret-key-in-backend-env-32chars"
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = 30
    refresh_token_expire_days: int = 7

    # CORS (supports both CORS_ALLOWED_ORIGINS and legacy CORS_ORIGINS)
    cors_allowed_origins: str = Field(
        default="http://localhost:5173,http://127.0.0.1:5173",
    )
    cors_origins: str | None = None

    # Auth rate limiting
    auth_rate_limit_requests: int = 30
    auth_rate_limit_window_seconds: int = 60

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @property
    def sqlalchemy_database_url(self) -> str:
        url = (self.database_url or "").strip()
        if not url:
            return "sqlite:///./beokpay_dev.db"
        if url.startswith("postgresql://"):
            return url.replace("postgresql://", "postgresql+psycopg://", 1)
        if url.startswith("postgres://"):
            return url.replace("postgres://", "postgresql+psycopg://", 1)
        return url

    @property
    def cors_origin_list(self) -> list[str]:
        raw = self.cors_allowed_origins or self.cors_origins or ""
        return [origin.strip() for origin in raw.split(",") if origin.strip()]


settings = Settings()
