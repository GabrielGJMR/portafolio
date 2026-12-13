from datetime import datetime

from sqlalchemy import JSON, DateTime, Integer, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column

from ..core.db import Base


class SiteConfig(Base):
    """Fila única (id=1) con el contenido editable desde el admin."""

    __tablename__ = "site_config"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, default=1)
    hero_name: Mapped[str] = mapped_column(String(150), nullable=False, default="Gabriel Murillo")
    hero_tagline: Mapped[str] = mapped_column(String(300), nullable=False, default="")
    about_text: Mapped[str] = mapped_column(Text, nullable=False, default="")
    tech_stack: Mapped[dict[str, list[str]]] = mapped_column(JSON, nullable=False, default=dict)
    github_url: Mapped[str] = mapped_column(String(300), nullable=False, default="")
    instagram_url: Mapped[str | None] = mapped_column(String(300), nullable=True)
    contact_email: Mapped[str | None] = mapped_column(String(150), nullable=True)
    contact_phone: Mapped[str | None] = mapped_column(String(30), nullable=True)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now()
    )
