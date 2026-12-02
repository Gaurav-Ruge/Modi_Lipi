"""
API Routes for Modi Lipi AI Converter.

Endpoints:
    POST /api/recognize   — Full pipeline
    POST /api/preprocess  — Preprocessing only
    POST /api/translate   — Translation only
    GET  /api/health      — Health check
    GET  /api/models      — List models
    POST /api/evaluate    — Compute metrics
"""

import time
from typing import Optional
from fastapi import APIRouter, File, UploadFile, HTTPException

from app.config import settings
from app.api.schemas import (
    HealthResponse, RecognitionResponse, TranslationRequest,
    TranslationResponse, ModelsResponse, EvaluateRequest,
    EvaluateResponse, ErrorResponse, BenchmarkDataResponse,
    SampleCasesResponse,
)
from app.utils.image_utils import validate_image_file
from app.preprocessing.pipeline import preprocess_image
from app.recognition.recognition_service import recognition_service
from app.recognition.model_registry import list_models
from app.translation.translator import translation_service
from app.evaluation.metrics import compute_all_metrics
from app.evaluation.error_analysis import compute_character_diff, summarize_errors
from app.evaluation.benchmarks import get_benchmark_summary, SAMPLE_EVALUATION_CASES

router = APIRouter(prefix="/api")


@router.get("/health", response_model=HealthResponse)
async def health_check():
    """Health check endpoint."""
    return HealthResponse(
        status="healthy",
        app_name=settings.APP_NAME,
        version=settings.APP_VERSION,
        active_model=settings.ACTIVE_MODEL,
    )


@router.get("/models", response_model=ModelsResponse)
async def get_models():
    """List all registered recognition models."""
    models = list_models()
    return ModelsResponse(
        models=models,
        active_model=settings.ACTIVE_MODEL,
    )


@router.post("/recognize", response_model=RecognitionResponse)
async def recognize_image(file: UploadFile = File(...)):
    """
    Full recognition pipeline:
    Upload → Preprocess → Recognize → Translate
    """
    start_time = time.time()

    # Validate file
    contents = await file.read()
    is_valid, error_msg = validate_image_file(file.filename or "", len(contents))
    if not is_valid:
        raise HTTPException(status_code=400, detail=error_msg)

    try:
        # Step 1: Preprocess
        prep_result = preprocess_image(contents)

        # Step 2: Recognize
        recog_result = recognition_service.recognize(prep_result["processed_image"])

        # Step 3: Translate
        recognized_text = recog_result.get("text", "")
        hindi = translation_service.translate_to_hindi(recognized_text)
        english = translation_service.translate_to_english(recognized_text)

        processing_time = round(time.time() - start_time, 2)

        return RecognitionResponse(
            success=True,
            mode=recog_result.get("mode", "demo"),
            model=recog_result.get("model_name", "unknown"),
            recognized_text=recognized_text,
            hindi_translation=hindi.get("text", ""),
            english_translation=english.get("text", ""),
            confidence=recog_result.get("confidence"),
            processing_time=processing_time,
            preprocessing=prep_result["metadata"]["preprocessing"],
            original_image_base64=prep_result.get("original_base64"),
            processed_image_base64=prep_result.get("processed_base64"),
            image_resolution=prep_result["metadata"].get("original_resolution"),
            details=recog_result.get("details"),
            hindi_details=hindi,
            english_details=english,
        )

    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Recognition failed: {str(e)}")


@router.post("/preprocess")
async def preprocess_only(file: UploadFile = File(...)):
    """Preprocess an image without recognition."""
    contents = await file.read()
    is_valid, error_msg = validate_image_file(file.filename or "", len(contents))
    if not is_valid:
        raise HTTPException(status_code=400, detail=error_msg)

    try:
        result = preprocess_image(contents)
        return {
            "success": True,
            "original_base64": result["original_base64"],
            "processed_base64": result["processed_base64"],
            "metadata": result["metadata"],
        }
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Preprocessing failed: {str(e)}")


@router.post("/translate", response_model=TranslationResponse)
async def translate_text(request: TranslationRequest):
    """Translate text (Devanagari → Hindi or English)."""
    if not request.text.strip():
        raise HTTPException(status_code=400, detail="No text provided.")

    try:
        if request.target_language == "hi":
            result = translation_service.translate_to_hindi(request.text)
        elif request.target_language == "en":
            result = translation_service.translate_to_english(request.text)
        else:
            raise HTTPException(status_code=400, detail=f"Unsupported target: {request.target_language}")

        return TranslationResponse(
            success=True,
            text=result["text"],
            provider=result["provider"],
            is_demo=result["is_demo"],
            note=result.get("note"),
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Translation failed: {str(e)}")


@router.post("/evaluate", response_model=EvaluateResponse)
async def evaluate_recognition(request: EvaluateRequest):
    """Compute evaluation metrics given reference and hypothesis text."""
    metrics = compute_all_metrics(request.reference_text, request.hypothesis_text)
    alignment = compute_character_diff(request.reference_text, request.hypothesis_text)
    summary = summarize_errors(alignment)

    return EvaluateResponse(
        success=True,
        metrics=metrics,
        alignment=alignment,
        error_summary=summary,
    )


@router.get("/evaluation/benchmarks", response_model=BenchmarkDataResponse)
async def get_benchmarks():
    """Get research literature benchmark metrics and comparative evaluations."""
    data = get_benchmark_summary()
    return BenchmarkDataResponse(
        success=True,
        dataset_name=data["dataset_name"],
        total_classes=data["total_classes"],
        classes_breakdown=data["classes_breakdown"],
        splits=data["splits"],
        models=data["models"],
        ablation_study=data["ablation_study"],
        confusion_pairs=data["confusion_pairs"],
        sample_cases=data["sample_cases"],
    )


@router.get("/evaluation/sample-cases", response_model=SampleCasesResponse)
async def get_sample_cases():
    """Get curated historical Modi document sample cases for interactive evaluation."""
    return SampleCasesResponse(
        success=True,
        sample_cases=SAMPLE_EVALUATION_CASES,
    )
