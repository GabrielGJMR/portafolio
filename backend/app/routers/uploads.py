from fastapi import APIRouter, Depends, UploadFile
from sqlalchemy.orm import Session

from ..core.db import get_db
from ..core.images import process_upload
from ..core.security import require_admin
from ..models.image import Image

router = APIRouter(prefix="/api/admin/uploads", tags=["admin-uploads"])


@router.post("/image")
async def upload_image(
    file: UploadFile,
    db: Session = Depends(get_db),
    _: str = Depends(require_admin),
) -> dict[str, int]:
    processed = await process_upload(file)
    image = Image(
        data=processed.data,
        content_type="image/webp",
        size_bytes=processed.size_bytes,
        width=processed.width,
        height=processed.height,
        etag=processed.etag,
    )
    db.add(image)
    db.commit()
    db.refresh(image)
    return {"id": image.id, "width": image.width, "height": image.height}
