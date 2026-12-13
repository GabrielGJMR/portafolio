from fastapi import APIRouter, Depends, HTTPException, Request, Response, status
from sqlalchemy.orm import Session

from ..core.db import get_db
from ..models.image import Image

router = APIRouter(prefix="/api/images", tags=["images"])

_CACHE_CONTROL = "public, max-age=31536000, immutable"


@router.get("/{image_id}")
def get_image(image_id: int, request: Request, db: Session = Depends(get_db)) -> Response:
    image = db.get(Image, image_id)
    if image is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Imagen no encontrada")

    etag = f'"{image.etag}"'
    if request.headers.get("if-none-match") == etag:
        return Response(status_code=status.HTTP_304_NOT_MODIFIED, headers={"ETag": etag})

    return Response(
        content=image.data,
        media_type=image.content_type,
        headers={"Cache-Control": _CACHE_CONTROL, "ETag": etag},
    )
