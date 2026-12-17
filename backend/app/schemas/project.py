from datetime import date, datetime

from pydantic import BaseModel, Field

from ..models.project import ProjectStatus


class ProjectUpdateOut(BaseModel):
    id: int
    entry_date: date
    text: str
    image_id: int | None

    model_config = {"from_attributes": True}


class ProjectUpdateCreate(BaseModel):
    entry_date: date
    text: str = Field(min_length=1)
    image_id: int | None = None


class ProjectPublic(BaseModel):
    id: int
    title: str
    summary: str
    description: str
    technologies: list[str]
    status: ProjectStatus
    progress: int
    github_url: str | None
    demo_url: str | None
    cover_image_id: int | None
    logo_image_id: int | None

    model_config = {"from_attributes": True}


class ProjectPublicDetail(ProjectPublic):
    updates: list[ProjectUpdateOut] = []


class ProjectAdmin(ProjectPublic):
    order_index: int
    is_hidden: bool
    created_at: datetime
    updated_at: datetime


class ProjectCreate(BaseModel):
    title: str = Field(min_length=1, max_length=150)
    summary: str = Field(min_length=1, max_length=300)
    description: str = ""
    technologies: list[str] = Field(default_factory=list)
    status: ProjectStatus = ProjectStatus.PLANEADO
    progress: int = Field(default=0, ge=0, le=100)
    github_url: str | None = None
    demo_url: str | None = None
    cover_image_id: int | None = None
    logo_image_id: int | None = None


class ProjectUpdatePayload(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=150)
    summary: str | None = Field(default=None, min_length=1, max_length=300)
    description: str | None = None
    technologies: list[str] | None = None
    status: ProjectStatus | None = None
    progress: int | None = Field(default=None, ge=0, le=100)
    github_url: str | None = None
    demo_url: str | None = None
    cover_image_id: int | None = None
    logo_image_id: int | None = None
    is_hidden: bool | None = None


class ReorderPayload(BaseModel):
    ordered_ids: list[int]
