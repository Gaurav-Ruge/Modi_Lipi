"""
Custom CNN Model — Stub Implementation.

This module will contain a custom CNN architecture for Modi Lipi
character recognition. Currently a stub awaiting:
    1. Training data (MODI-HChar or similar dataset)
    2. Model architecture definition
    3. Trained weights

Part of the comparative evaluation framework.
"""

from typing import Any, Dict
import numpy as np

from app.recognition.base_model import RecognitionModel


class CNNModel(RecognitionModel):
    """
    Custom CNN for Modi Lipi character recognition.

    Architecture (planned):
        - Conv2D blocks with BatchNorm and ReLU
        - MaxPooling layers
        - Fully connected classifier
        - Softmax output over character classes

    Status: NOT TRAINED — returns unavailable message.
    """

    def __init__(self):
        super().__init__()
        self.model_name = "CustomCNN"
        self.model_type = "cnn"
        self.is_demo = False

    def load(self) -> None:
        """Model weights not yet available."""
        self.is_loaded = False

    def recognize(self, image: np.ndarray) -> Dict[str, Any]:
        return {
            "text": "",
            "confidence": None,
            "details": {
                "error": "Model not trained/configured.",
                "model": self.model_name,
                "status": "awaiting_training",
            },
        }

    def model_info(self) -> Dict[str, Any]:
        info = super().model_info()
        info["description"] = "Custom CNN — not yet trained."
        info["status"] = "not_trained"
        return info
