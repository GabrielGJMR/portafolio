from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..core.db import get_db
from ..models.project import Project, ProjectStatus
from ..schemas.project import ProjectPublic, ProjectPublicDetail

router = APIRouter(prefix="/api/projects", tags=["projects"])


@router.get("", response_model=list[ProjectPublic])
def list_projects(
    status_filter: ProjectStatus | None = Query(default=None, alias="status"),
    db: Session = Depends(get_db),
) -> list[Project]:
    stmt = select(Project).where(Project.is_hidden.is_(False)).order_by(Project.order_index)
    if status_filter is not None:
        stmt = stmt.where(Project.status == status_filter)
    return list(db.scalars(stmt))


@router.get("/{project_id}", response_model=ProjectPublicDetail)
def get_project(project_id: int, db: Session = Depends(get_db)) -> Project:
    project = db.get(Project, project_id)
    if project is None or project.is_hidden:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Proyecto no encontrado")
    return project
