from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from ..core.db import get_db
from ..models.contact_message import ContactMessage
from ..models.site_config import SiteConfig
from ..schemas.site import ContactMessageCreate, SiteConfigOut

router = APIRouter(prefix="/api", tags=["site"])


def get_or_create_config(db: Session) -> SiteConfig:
    config = db.get(SiteConfig, 1)
    if config is None:
        config = SiteConfig(id=1)
        db.add(config)
        db.commit()
        db.refresh(config)
    return config


@router.get("/site-config", response_model=SiteConfigOut)
def get_site_config(db: Session = Depends(get_db)) -> SiteConfig:
    return get_or_create_config(db)


@router.post("/contact", status_code=status.HTTP_201_CREATED)
def send_contact_message(payload: ContactMessageCreate, db: Session = Depends(get_db)) -> dict[str, str]:
    message = ContactMessage(**payload.model_dump())
    db.add(message)
    db.commit()
    return {"status": "recibido"}
