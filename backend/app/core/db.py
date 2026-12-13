from collections.abc import Generator

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

from .config import get_settings

settings = get_settings()

# pool_pre_ping evita usar conexiones muertas tras los "sleeps" de Neon en el
# plan free; pool_size bajo porque cada función serverless es una instancia
# pequeña y de corta vida.
engine = create_engine(
    settings.sqlalchemy_database_url, pool_pre_ping=True, pool_size=3, max_overflow=2
)

SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)


class Base(DeclarativeBase):
    pass


def get_db() -> Generator[Session, None, None]:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
