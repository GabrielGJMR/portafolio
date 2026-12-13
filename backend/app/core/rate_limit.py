from datetime import datetime, timedelta, timezone

from fastapi import HTTPException, Request, status
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from ..models.login_attempt import LoginAttempt
from .config import get_settings

settings = get_settings()


def get_client_identifier(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


def ensure_not_locked_out(db: Session, identifier: str) -> None:
    window_start = datetime.now(timezone.utc) - timedelta(minutes=settings.login_lockout_minutes)
    recent_failures = db.scalar(
        select(func.count())
        .select_from(LoginAttempt)
        .where(
            LoginAttempt.identifier == identifier,
            LoginAttempt.success.is_(False),
            LoginAttempt.attempted_at >= window_start,
        )
    )
    if recent_failures is not None and recent_failures >= settings.login_max_attempts:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail=(
                f"Demasiados intentos fallidos. Intenta de nuevo en "
                f"{settings.login_lockout_minutes} minutos."
            ),
        )


def record_attempt(db: Session, identifier: str, success: bool) -> None:
    db.add(LoginAttempt(identifier=identifier, success=success))
    db.commit()
