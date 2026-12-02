"""
Recognition Service.

High-level service that orchestrates the recognition pipeline.
This is the primary interface called by the API layer.
"""

from typing import Any, Dict, Optional
import numpy as np

from app.config import settings
from app.recognition.base_model import RecognitionModel
from app.recognition.model_registry import get_model


class RecognitionService:
    """
    Service layer for Modi Lipi recognition.

    Manages model lifecycle and provides a clean interface
    for the API to call without knowing model internals.
    """

    def __init__(self):
        self._model: Optional[RecognitionModel] = None
        self._model_key: str = settings.ACTIVE_MODEL

    @property
    def model(self) -> RecognitionModel:
        """Lazy-load the active model on first access."""
        if self._model is None:
            self._model = get_model(self._model_key)
        return self._model

    def recognize(self, image: np.ndarray) -> Dict[str, Any]:
        """
        Run recognition on a preprocessed image.

        Args:
            image: Preprocessed image as numpy array.

        Returns:
            Recognition result dictionary.
        """
        result = self.model.recognize(image)
        result["mode"] = "demo" if self.model.is_demo else "real"
        result["model_name"] = self.model.model_name
        return result

    def get_model_info(self) -> Dict[str, Any]:
        """Return information about the currently active model."""
        return self.model.model_info()

    def switch_model(self, model_key: str) -> Dict[str, Any]:
        """
        Switch to a different model at runtime.

        Args:
            model_key: Key from MODEL_REGISTRY.

        Returns:
            New model info.
        """
        self._model = get_model(model_key)
        self._model_key = model_key
        return self.get_model_info()


# Singleton instance for the application
recognition_service = RecognitionService()
