"""
Abstract base class for all recognition models.

Every model in the MODEL_REGISTRY must inherit from this class
and implement the `recognize()` method. This allows the recognition
service to swap models without changing any API or pipeline code.
"""

from abc import ABC, abstractmethod
from typing import Any, Dict, Optional
import numpy as np


class RecognitionModel(ABC):
    """
    Base interface for Modi Lipi recognition models.

    Subclasses must implement:
        - load()       : Load model weights / initialize
        - recognize()  : Run inference on a preprocessed image
        - model_info() : Return metadata about the model
    """

    def __init__(self):
        self.is_loaded: bool = False
        self.model_name: str = "BaseRecognitionModel"
        self.model_type: str = "base"
        self.is_demo: bool = False

    @abstractmethod
    def load(self) -> None:
        """Load model weights and prepare for inference."""
        pass

    @abstractmethod
    def recognize(self, image: np.ndarray) -> Dict[str, Any]:
        """
        Recognize Modi Lipi characters in the given image.

        Args:
            image: Preprocessed image as numpy array.

        Returns:
            Dictionary with keys:
                - "text" (str): Recognized Devanagari/Marathi text
                - "confidence" (float | None): Confidence score if available
                - "details" (dict): Additional model-specific details
        """
        pass

    def model_info(self) -> Dict[str, Any]:
        """Return metadata about this model."""
        return {
            "name": self.model_name,
            "type": self.model_type,
            "is_loaded": self.is_loaded,
            "is_demo": self.is_demo,
        }
