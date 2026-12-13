import secrets

from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.orm import Session

from ..core.config import get_settings
from ..core.db import get_db
from ..core.rate_limit import ensure_not_locked_out, get_client_identifier, record_attempt
from ..core.security import create_access_token, verify_password
from ..schemas.auth import LoginRequest, LoginResponse

router = APIRouter(prefix="/api/admin", tags=["auth"])
settings = get_settings()


@router.post("/login", response_model=LoginResponse)
def login(payload: LoginRequest, request: Request, db: Session = Depends(get_db)) -> LoginResponse:
    identifier = get_client_identifier(request)
    ensure_not_locked_out(db, identifier)

    username_ok = secrets.compare_digest(payload.username, settings.admin_username)
    password_ok = verify_password(payload.password, settings.admin_password_hash)

    if not (username_ok and password_ok):
        record_attempt(db, identifier, success=False)
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Usuario o contraseña incorrectos"
        )

    record_attempt(db, identifier, success=True)
    token = create_access_token(subject=settings.admin_username)
    return LoginResponse(access_token=token)
