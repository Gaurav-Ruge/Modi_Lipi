"""Utility functions for file operations."""

from pathlib import Path
from app.config import settings


def ensure_upload_dir() -> Path:
    """Ensure upload directory exists and return its path."""
    settings.UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
    return settings.UPLOAD_DIR
