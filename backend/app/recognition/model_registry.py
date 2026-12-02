"""
Model Registry.

Central registry of all available recognition models.
The active model is determined by the ACTIVE_MODEL setting in .env.
"""

from typing import Dict, Type

from app.recognition.base_model import RecognitionModel
from app.recognition.demo_model import DemoRecognitionModel
from app.recognition.cnn_model import CNNModel
from app.recognition.resnet_model import ResNetModel
from app.recognition.vit_model import ViTModel
from app.recognition.hybrid_model import HybridModel

# ============================================================
# MODEL REGISTRY
# ============================================================
# Register all model classes here. The key is used in .env
# as the ACTIVE_MODEL value.
#
# To add a new model:
#   1. Create a class inheriting from RecognitionModel
#   2. Add it to this registry with a unique key
#   3. Set ACTIVE_MODEL=<key> in .env
# ============================================================

MODEL_REGISTRY: Dict[str, Type[RecognitionModel]] = {
    "demo": DemoRecognitionModel,
    "cnn": CNNModel,
    "resnet": ResNetModel,
    "vit": ViTModel,
    "hybrid": HybridModel,
}


def get_model(model_key: str) -> RecognitionModel:
    """
    Instantiate and return a recognition model by registry key.

    Args:
        model_key: Key from MODEL_REGISTRY (e.g., "demo", "cnn").

    Returns:
        An instance of the corresponding RecognitionModel.

    Raises:
        ValueError: If the model key is not in the registry.
    """
    if model_key not in MODEL_REGISTRY:
        available = ", ".join(MODEL_REGISTRY.keys())
        raise ValueError(
            f"Unknown model '{model_key}'. Available models: {available}"
        )

    model_class = MODEL_REGISTRY[model_key]
    model = model_class()
    model.load()
    return model


def list_models() -> list:
    """Return metadata for all registered models."""
    results = []
    for key, model_class in MODEL_REGISTRY.items():
        model = model_class()
        info = model.model_info()
        info["key"] = key
        results.append(info)
    return results
