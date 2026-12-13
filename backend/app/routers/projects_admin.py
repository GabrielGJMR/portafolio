from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from ..core.db import get_db
from ..core.security import require_admin
from ..models.project import Project, ProjectUpdate
from ..schemas.project import (
    ProjectAdmin,
    ProjectCreate,
    ProjectUpdateCreate,
    ProjectUpdatePayload,
    ProjectUpdateOut,
    ReorderPayload,
)

router = APIRouter(prefix="/api/admin/projects", tags=["admin-projects"], dependencies=[Depends(require_admin)])


def _get_project_or_404(db: Session, project_id: int) -> Project:
    project = db.get(Project, project_id)
    if project is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Proyecto no encontrado")
    return project


@router.get("", response_model=list[ProjectAdmin])
def list_all_projects(db: Session = Depends(get_db)) -> list[Project]:
    stmt = select(Project).order_by(Project.order_index)
    return list(db.scalars(stmt))


@router.post("", response_model=ProjectAdmin, status_code=status.HTTP_201_CREATED)
def create_project(payload: ProjectCreate, db: Session = Depends(get_db)) -> Project:
    next_order = db.scalar(select(func.coalesce(func.max(Project.order_index), -1))) + 1
    project = Project(**payload.model_dump(), order_index=next_order)
    db.add(project)
    db.commit()
    db.refresh(project)
    return project


@router.patch("/{project_id}", response_model=ProjectAdmin)
def update_project(project_id: int, payload: ProjectUpdatePayload, db: Session = Depends(get_db)) -> Project:
    project = _get_project_or_404(db, project_id)
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(project, field, value)
    db.commit()
    db.refresh(project)
    return project


@router.delete("/{project_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_project(project_id: int, db: Session = Depends(get_db)) -> None:
    project = _get_project_or_404(db, project_id)
    db.delete(project)
    db.commit()


@router.post("/reorder", status_code=status.HTTP_204_NO_CONTENT)
def reorder_projects(payload: ReorderPayload, db: Session = Depends(get_db)) -> None:
    projects = {p.id: p for p in db.scalars(select(Project).where(Project.id.in_(payload.ordered_ids)))}
    for index, project_id in enumerate(payload.ordered_ids):
        project = projects.get(project_id)
        if project is not None:
            project.order_index = index
    db.commit()


@router.get("/{project_id}/updates", response_model=list[ProjectUpdateOut])
def list_updates(project_id: int, db: Session = Depends(get_db)) -> list[ProjectUpdate]:
    _get_project_or_404(db, project_id)
    stmt = (
        select(ProjectUpdate)
        .where(ProjectUpdate.project_id == project_id)
        .order_by(ProjectUpdate.entry_date.desc())
    )
    return list(db.scalars(stmt))


@router.post("/{project_id}/updates", response_model=ProjectUpdateOut, status_code=status.HTTP_201_CREATED)
def create_update(
    project_id: int, payload: ProjectUpdateCreate, db: Session = Depends(get_db)
) -> ProjectUpdate:
    _get_project_or_404(db, project_id)
    entry = ProjectUpdate(project_id=project_id, **payload.model_dump())
    db.add(entry)
    db.commit()
    db.refresh(entry)
    return entry


@router.patch("/updates/{update_id}", response_model=ProjectUpdateOut)
def edit_update(update_id: int, payload: ProjectUpdateCreate, db: Session = Depends(get_db)) -> ProjectUpdate:
    entry = db.get(ProjectUpdate, update_id)
    if entry is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Entrada no encontrada")
    for field, value in payload.model_dump().items():
        setattr(entry, field, value)
    db.commit()
    db.refresh(entry)
    return entry


@router.delete("/updates/{update_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_update(update_id: int, db: Session = Depends(get_db)) -> None:
    entry = db.get(ProjectUpdate, update_id)
    if entry is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Entrada no encontrada")
    db.delete(entry)
    db.commit()
