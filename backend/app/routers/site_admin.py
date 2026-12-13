from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..core.db import get_db
from ..core.security import require_admin
from ..models.contact_message import ContactMessage
from ..models.site_config import SiteConfig
from ..schemas.site import ContactMessageOut, SiteConfigOut, SiteConfigUpdate
from .site import get_or_create_config

router = APIRouter(prefix="/api/admin", tags=["admin-site"], dependencies=[Depends(require_admin)])


@router.patch("/site-config", response_model=SiteConfigOut)
def update_site_config(payload: SiteConfigUpdate, db: Session = Depends(get_db)) -> SiteConfig:
    config = get_or_create_config(db)
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(config, field, value)
    db.commit()
    db.refresh(config)
    return config


@router.get("/contact-messages", response_model=list[ContactMessageOut])
def list_contact_messages(db: Session = Depends(get_db)) -> list[ContactMessage]:
    stmt = select(ContactMessage).order_by(ContactMessage.created_at.desc())
    return list(db.scalars(stmt))


@router.patch("/contact-messages/{message_id}/read", response_model=ContactMessageOut)
def mark_message_read(message_id: int, db: Session = Depends(get_db)) -> ContactMessage:
    message = db.get(ContactMessage, message_id)
    if message is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Mensaje no encontrado")
    message.is_read = True
    db.commit()
    db.refresh(message)
    return message


@router.delete("/contact-messages/{message_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_message(message_id: int, db: Session = Depends(get_db)) -> None:
    message = db.get(ContactMessage, message_id)
    if message is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Mensaje no encontrado")
    db.delete(message)
    db.commit()
