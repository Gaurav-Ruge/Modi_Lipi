# Modi Lipi AI Converter — Backend

FastAPI backend for the Modi Lipi AI recognition, digitization, and translation pipeline.

## Quick Start

```bash
# Create virtual environment
python -m venv venv
venv\Scripts\activate  # Windows

# Install dependencies
pip install -r requirements.txt

# Run server
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

API docs at: `http://localhost:8000/docs`

## Architecture

- `app/api/` — Route definitions and Pydantic schemas
- `app/preprocessing/` — Image preprocessing pipeline (OpenCV)
- `app/recognition/` — Model registry and recognition service
- `app/translation/` — Translation service abstraction
- `app/evaluation/` — CER/WER metrics and error analysis
- `app/training/` — Model training scripts (skeleton)
