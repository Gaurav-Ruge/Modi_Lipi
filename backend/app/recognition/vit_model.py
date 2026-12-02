"""
Vision Transformer (ViT) Model — Stub Implementation.

This module will contain a Vision Transformer architecture for
Modi Lipi character/document recognition. Currently a stub.
"""

from typing import Any, Dict
import numpy as np

from app.recognition.base_model import RecognitionModel


class ViTModel(RecognitionModel):
    """
    Vision Transformer for Modi Lipi recognition.

    Architecture (planned):
        - Patch embedding layer
        - Transformer encoder blocks with multi-head self-attention
        - Classification head for Modi characters

    Status: NOT TRAINED — returns unavailable message.
    """

    def __init__(self):
        super().__init__()
        self.model_name = "VisionTransformer"
        self.model_type = "vit"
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
        info["description"] = "Vision Transformer — not yet trained."
        info["status"] = "not_trained"
        return info
