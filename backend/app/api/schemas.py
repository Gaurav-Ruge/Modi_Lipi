"""Pydantic schemas for API request/response validation."""

from typing import Any, Dict, List, Optional
from pydantic import BaseModel


class HealthResponse(BaseModel):
    status: str
    app_name: str
    version: str
    active_model: str


class PreprocessingConfig(BaseModel):
    grayscale: bool = True
    denoising: bool = True
    contrast_enhancement: bool = True
    thresholding: bool = True
    deskewing: bool = True
    normalization: bool = True


class RecognitionResponse(BaseModel):
    success: bool
    mode: str  # "demo" or "real"
    model: str
    recognized_text: str
    hindi_translation: Optional[str] = None
    english_translation: Optional[str] = None
    confidence: Optional[float] = None
    processing_time: float
    preprocessing: Dict[str, bool]
    original_image_base64: Optional[str] = None
    processed_image_base64: Optional[str] = None
    image_resolution: Optional[str] = None
    details: Optional[Dict[str, Any]] = None
    hindi_details: Optional[Dict[str, Any]] = None
    english_details: Optional[Dict[str, Any]] = None


class TranslationRequest(BaseModel):
    text: str
    source_language: str = "mr"
    target_language: str = "en"


class TranslationResponse(BaseModel):
    success: bool
    text: str
    provider: str
    is_demo: bool
    note: Optional[str] = None


class ModelInfo(BaseModel):
    key: str
    name: str
    type: str
    is_loaded: bool
    is_demo: bool
    description: Optional[str] = None
    status: Optional[str] = None


class ModelsResponse(BaseModel):
    models: List[ModelInfo]
    active_model: str


class EvaluateRequest(BaseModel):
    reference_text: str
    hypothesis_text: str


class EvaluateResponse(BaseModel):
    success: bool
    metrics: Dict[str, Optional[float]]
    alignment: Optional[List[Dict[str, Any]]] = None
    error_summary: Optional[Dict[str, Any]] = None


class ErrorResponse(BaseModel):
    success: bool = False
    error: str
    detail: Optional[str] = None


class BenchmarkModelMetrics(BaseModel):
    key: str
    name: str
    type: str
    accuracy: float
    precision: float
    recall: float
    f1_score: float
    cer: float
    wer: float
    latency_ms: float
    parameters_m: float
    epochs: int
    pros: str
    cons: str
    badge: str
    badge_color: str


class AblationItem(BaseModel):
    stage: str
    accuracy: float
    cer: float
    delta_acc: float
    description: str


class ConfusionPair(BaseModel):
    pair: str
    glyph_a: str
    glyph_b: str
    confusion_rate: str
    reason: str
    affected_models: str
    mitigation: str


class SampleTestCase(BaseModel):
    id: str
    title: str
    document_type: str
    century: str
    reference: str
    hypothesis: str
    description: str
    context_translation: str


class BenchmarkDataResponse(BaseModel):
    success: bool = True
    dataset_name: str
    total_classes: int
    classes_breakdown: Dict[str, int]
    splits: Dict[str, float]
    models: Dict[str, BenchmarkModelMetrics]
    ablation_study: List[AblationItem]
    confusion_pairs: List[ConfusionPair]
    sample_cases: List[SampleTestCase]


class SampleCasesResponse(BaseModel):
    success: bool = True
    sample_cases: List[SampleTestCase]

