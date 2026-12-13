from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str
    database_url_unpooled: str | None = None
    jwt_secret: str
    jwt_algorithm: str = "HS256"
    jwt_expires_minutes: int = 60

    admin_username: str
    admin_password_hash: str

    cors_origins: str = "http://localhost:5173"

    login_max_attempts: int = 5
    login_lockout_minutes: int = 15

    max_image_bytes: int = 4 * 1024 * 1024

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]

    @staticmethod
    def _with_psycopg_driver(url: str) -> str:
        """Neon entrega URLs como `postgresql://`; forzamos el driver psycopg3
        (`postgresql+psycopg://`) que es el que instalamos, en vez del
        psycopg2 que SQLAlchemy usaría por defecto."""
        if url.startswith("postgresql://"):
            return url.replace("postgresql://", "postgresql+psycopg://", 1)
        if url.startswith("postgres://"):
            return url.replace("postgres://", "postgresql+psycopg://", 1)
        return url

    @property
    def sqlalchemy_database_url(self) -> str:
        return self._with_psycopg_driver(self.database_url)

    @property
    def sqlalchemy_database_url_unpooled(self) -> str:
        return self._with_psycopg_driver(self.database_url_unpooled or self.database_url)


@lru_cache
def get_settings() -> Settings:
    return Settings()
