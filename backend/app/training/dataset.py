"""
Dataset Loader — Skeleton Implementation.
Awaiting actual training data.
"""
from typing import Dict
from pathlib import Path
import yaml


def load_dataset_config(config_path: str = "data/dataset_config.yaml") -> Dict:
    """Load dataset configuration from YAML file."""
    path = Path(config_path)
    if not path.exists():
        return {"status": "not_configured", "message": f"Config not found at {config_path}"}
    with open(path, 'r', encoding='utf-8') as f:
        return yaml.safe_load(f)


def get_dataset_info() -> Dict:
    """Return information about the current dataset status."""
    config = load_dataset_config()
    return {
        "config_loaded": "dataset" in config,
        "dataset_name": config.get("dataset", {}).get("name", "Not configured"),
        "status": "Training data not yet available.",
    }
