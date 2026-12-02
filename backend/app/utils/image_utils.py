"""Utility functions for image handling."""

from pathlib import Path
from app.config import settings


ALLOWED_EXTENSIONS = settings.ALLOWED_EXTENSIONS
MAX_SIZE_BYTES = settings.MAX_FILE_SIZE_MB * 1024 * 1024


def validate_image_file(filename: str, file_size: int) -> tuple:
    """
    Validate uploaded image file.
    Returns (is_valid, error_message).
    """
    if not filename:
        return False, "No filename provided."

    ext = filename.rsplit('.', 1)[-1].lower() if '.' in filename else ''
    if ext not in ALLOWED_EXTENSIONS:
        return False, f"Unsupported format '.{ext}'. Allowed: {', '.join(ALLOWED_EXTENSIONS)}"

    if file_size > MAX_SIZE_BYTES:
        return False, f"File too large ({file_size // (1024*1024)}MB). Max: {settings.MAX_FILE_SIZE_MB}MB"

    return True, ""


def sanitize_filename(filename: str) -> str:
    """Sanitize filename to prevent path traversal attacks."""
    return Path(filename).name.replace('..', '').replace('/', '').replace('\\', '')
