"""
Hybrid CNN–Transformer Model — Stub Implementation.

This module will contain a hybrid architecture combining CNN feature
extraction with Transformer sequence modeling for Modi Lipi recognition.
Currently a stub.
"""

from typing import Any, Dict
import numpy as np

from app.recognition.base_model import RecognitionModel


class HybridModel(RecognitionModel):
    """
    Hybrid CNN–Transformer for Modi Lipi recognition.

    Architecture (planned):
        - CNN backbone for visual feature extraction
        - Transformer encoder for sequence modeling
        - CTC or attention-based decoder

    Status: NOT TRAINED — returns unavailable message.
    """

    def __init__(self):
        super().__init__()
        self.model_name = "CNN-Transformer-Hybrid"
        self.model_type = "hybrid"
        self.is_demo = False

    def load(self) -> None:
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
        info["description"] = "CNN–Transformer hybrid — not yet trained."
        info["status"] = "not_trained"
        return info
