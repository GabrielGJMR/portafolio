from datetime import datetime

from pydantic import BaseModel, EmailStr, Field


class SiteConfigOut(BaseModel):
    hero_name: str
    hero_tagline: str
    about_text: str
    tech_stack: dict[str, list[str]]
    github_url: str
    instagram_url: str | None
    contact_email: str | None
    contact_phone: str | None

    model_config = {"from_attributes": True}


class SiteConfigUpdate(BaseModel):
    hero_name: str | None = Field(default=None, min_length=1, max_length=150)
    hero_tagline: str | None = Field(default=None, max_length=300)
    about_text: str | None = None
    tech_stack: dict[str, list[str]] | None = None
    github_url: str | None = Field(default=None, max_length=300)
    instagram_url: str | None = Field(default=None, max_length=300)
    contact_email: EmailStr | None = None
    contact_phone: str | None = Field(default=None, max_length=30)


class ContactMessageCreate(BaseModel):
    name: str = Field(min_length=1, max_length=150)
    email: EmailStr
    message: str = Field(min_length=1)


class ContactMessageOut(BaseModel):
    id: int
    name: str
    email: str
    message: str
    is_read: bool
    created_at: datetime

    model_config = {"from_attributes": True}
