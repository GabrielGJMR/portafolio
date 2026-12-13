from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .core.config import get_settings
from .core.security import require_admin
from .routers import auth, images, projects, projects_admin, site, site_admin, uploads

settings = get_settings()

app = FastAPI(title="Portafolio API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(projects.router)
app.include_router(projects_admin.router)
app.include_router(images.router)
app.include_router(uploads.router)
app.include_router(site.router)
app.include_router(site_admin.router)


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/admin/me")
def admin_me(username: str = Depends(require_admin)) -> dict[str, str]:
    return {"username": username}
