"""
ResNet / Transfer Learning Model — Stub Implementation.

This module will contain a ResNet-based model with transfer learning
for Modi Lipi character recognition. Currently a stub.
"""

from typing import Any, Dict
import numpy as np

from app.recognition.base_model import RecognitionModel


class ResNetModel(RecognitionModel):
    """
    ResNet with transfer learning for Modi Lipi recognition.

    Architecture (planned):
        - Pretrained ResNet-50 backbone (ImageNet weights)
        - Custom classification head for Modi characters
        - Fine-tuned on Modi Lipi dataset

    Status: NOT TRAINED — returns unavailable message.
    """

    def __init__(self):
        super().__init__()
        self.model_name = "ResNet50-TransferLearning"
        self.model_type = "resnet"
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
        info["description"] = "ResNet-50 transfer learning — not yet trained."
        info["status"] = "not_trained"
        return info
