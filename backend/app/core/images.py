import hashlib
import io

from fastapi import HTTPException, UploadFile, status
from PIL import Image as PILImage

from .config import get_settings

settings = get_settings()

_ALLOWED_CONTENT_TYPES = {"image/jpeg", "image/png", "image/webp", "image/gif"}
_MAX_DIMENSION = 2000


class ProcessedImage:
    def __init__(self, data: bytes, width: int, height: int):
        self.data = data
        self.width = width
        self.height = height
        self.size_bytes = len(data)
        self.etag = hashlib.sha256(data).hexdigest()


async def process_upload(file: UploadFile) -> ProcessedImage:
    if file.content_type not in _ALLOWED_CONTENT_TYPES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Formato de imagen no soportado. Usa JPG, PNG, WEBP o GIF.",
        )

    raw = await file.read()
    if len(raw) > settings.max_image_bytes:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"La imagen supera el límite de {settings.max_image_bytes // (1024 * 1024)}MB.",
        )

    try:
        with PILImage.open(io.BytesIO(raw)) as img:
            img = img.convert("RGB") if img.mode in ("P", "CMYK") else img
            if img.mode not in ("RGB", "RGBA"):
                img = img.convert("RGBA") if "A" in img.getbands() else img.convert("RGB")

            if img.width > _MAX_DIMENSION or img.height > _MAX_DIMENSION:
                img.thumbnail((_MAX_DIMENSION, _MAX_DIMENSION), PILImage.LANCZOS)

            buffer = io.BytesIO()
            img.save(buffer, format="WEBP", quality=82, method=6)
            data = buffer.getvalue()
            width, height = img.width, img.height
    except PILImage.UnidentifiedImageError as exc:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="El archivo no es una imagen válida."
        ) from exc

    if len(data) > settings.max_image_bytes:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="La imagen sigue siendo muy grande incluso tras comprimirla.",
        )

    return ProcessedImage(data=data, width=width, height=height)
