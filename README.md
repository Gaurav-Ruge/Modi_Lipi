# Modi Lipi AI Converter

> **AI-Based Recognition, Digitization and Multilingual Translation of Historical Modi Lipi Documents**

[![Research Prototype](https://img.shields.io/badge/Status-Research%20Prototype-blue)]()
[![Python](https://img.shields.io/badge/Python-3.10+-green)]()
[![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688)]()
[![React](https://img.shields.io/badge/Frontend-React%20+%20Vite-61DAFB)]()

---

## Project Overview

This application is a **research prototype** implementing an AI-based framework for recognition, digitization, and multilingual translation of historical Modi Lipi documents using deep learning techniques.

The system follows a multi-stage pipeline:

```
Historical Modi Lipi Document
        ↓
Image Preprocessing (Grayscale, Denoising, Contrast, Binarization, Deskewing)
        ↓
Deep Learning Recognition (CNN / ResNet / ViT / Hybrid)
        ↓
Digitized Devanagari / Marathi Text
        ↓
Hindi Translation
        ↓
English Translation
        ↓
Accessible Digital Content
```

> **⚠️ Important:** This prototype uses **Demo Recognition Mode** by default. Demo mode clearly labels its output and does not claim to be a trained Modi recognition model. Real model integration is supported via the modular model registry.

---

## Research Motivation

Modi Lipi (Modi script) was the official script for writing Marathi from the 13th to the mid-20th century. Millions of historical documents — administrative records, letters, literary works — remain inaccessible because few people can read Modi script today.

This research investigates deep learning approaches for automated recognition and digitization of these documents, making them accessible through transliteration to Devanagari and translation to Hindi and English.

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    React Frontend                        │
│    Upload │ Preview │ Results │ Evaluation │ About       │
└────────────────────────┬────────────────────────────────┘
                         │ HTTP / REST API
┌────────────────────────┴────────────────────────────────┐
│                   FastAPI Backend                        │
│                                                          │
│  ┌──────────┐  ┌──────────────┐  ┌────────────────┐    │
│  │ Preproc. │→│  Recognition  │→│  Translation    │    │
│  │ Pipeline │  │  Service      │  │  Service        │    │
│  └──────────┘  └──────┬───────┘  └────────────────┘    │
│                       │                                  │
│              ┌────────┴─────────┐                       │
│              │  Model Registry  │                       │
│              │  demo│cnn│resnet │                       │
│              │  vit │hybrid     │                       │
│              └──────────────────┘                       │
└─────────────────────────────────────────────────────────┘
```

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS 3, Axios |
| Backend | Python 3.10+, FastAPI, Uvicorn |
| AI / CV | PyTorch, OpenCV, Pillow, NumPy |
| Translation | Modular (demo fallback / API integration) |
| Evaluation | scikit-learn, jiwer (CER/WER) |

---

## Folder Structure

```
modi-lipi-converter/
├── frontend/           # React + Vite application
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/      # Route pages
│   │   ├── services/   # API client
│   │   ├── hooks/      # Custom React hooks
│   │   └── utils/      # Helpers
│   └── ...
├── backend/            # FastAPI application
│   ├── app/
│   │   ├── api/            # Route definitions & schemas
│   │   ├── preprocessing/  # Image preprocessing pipeline
│   │   ├── recognition/    # Model registry & recognition service
│   │   ├── translation/    # Translation service
│   │   ├── evaluation/     # Metrics & error analysis
│   │   ├── training/       # Model training scripts (skeleton)
│   │   └── utils/          # Shared utilities
│   ├── models/         # Saved model weights (gitignored)
│   └── uploads/        # Temporary uploads (gitignored)
├── data/
│   ├── raw/            # Unprocessed Modi images
│   ├── processed/      # Preprocessed images
│   ├── sample/         # Sample images for demo
│   └── dataset_config.yaml
├── notebooks/          # Jupyter notebooks for experiments
├── docs/               # Research documentation
├── .env.example        # Environment variable template
├── docker-compose.yml  # Optional containerization
└── README.md           # This file
```

---

## Installation

### Prerequisites

- **Python 3.10+** with pip
- **Node.js 18+** with npm
- **Git**

### 1. Clone the Repository

```bash
git clone <repository-url>
cd modi-lipi-converter
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Activate (Linux/Mac)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install
```

### 4. Environment Variables

```bash
# From project root
copy .env.example .env
# Edit .env with your configuration
```

---

## Running the Application

### Start Backend

```bash
cd backend
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend will be available at: `http://localhost:8000`

API documentation: `http://localhost:8000/docs`

### Start Frontend

```bash
cd frontend
npm run dev
```

Frontend will be available at: `http://localhost:5173`

---

## Demo Mode

By default, the application runs in **Demo Recognition Mode**:

- ✅ Image preprocessing is **real** (OpenCV/Pillow pipeline)
- ⚠️ Text recognition uses **demo output** (clearly labelled)
- ⚠️ Translation uses **demo/fallback mode** (clearly labelled)
- ✅ Evaluation metrics are **real** when ground truth is provided

Demo mode is indicated in:
- API responses (`"mode": "demo"`)
- UI badges and labels
- Result panels

---

## Real Model Integration

To integrate a trained Modi recognition model:

1. Implement the `RecognitionModel` interface in `backend/app/recognition/`
2. Register the model in `MODEL_REGISTRY` (in `model_registry.py`)
3. Set `ACTIVE_MODEL` in `.env` to the registered model key
4. Restart the backend

```python
# Example: backend/app/recognition/my_model.py
from app.recognition.base_model import RecognitionModel

class MyModiModel(RecognitionModel):
    def load(self):
        # Load model weights
        pass

    def recognize(self, image):
        # Run inference
        return {"text": "...", "confidence": 0.95}
```

---

## Dataset Setup

1. Place Modi script images in `data/raw/images/`
2. Create an annotations file at `data/raw/annotations.csv`
3. Configure `data/dataset_config.yaml` with your dataset parameters
4. Use the training scripts in `backend/app/training/`

**Important:** The test set must remain unseen during training. The default split is 80/10/10 (train/val/test).

---

## Model Training

Training scripts are located in `backend/app/training/`:

| Script | Model |
|---|---|
| `train_cnn.py` | Custom CNN |
| `train_resnet.py` | ResNet / Transfer Learning |
| `train_vit.py` | Vision Transformer |
| `evaluate.py` | Model evaluation |

These are skeleton implementations that will be populated when training data and compute resources are available.

---

## Evaluation

The evaluation module (`backend/app/evaluation/`) supports:

| Metric | Description |
|---|---|
| **Accuracy** | Overall character classification accuracy |
| **Precision** | Correct positive predictions / total positive predictions |
| **Recall** | Correct positive predictions / total actual positives |
| **F1-score** | Harmonic mean of precision and recall |
| **CER** | Character Error Rate |
| **WER** | Word Error Rate |

Metrics are only computed when ground-truth reference text is available. **No metrics are fabricated.**

---

## API Documentation

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/recognize` | Full pipeline (preprocess + recognize + translate) |
| `POST` | `/api/preprocess` | Preprocessing only |
| `POST` | `/api/translate` | Text translation only |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/models` | List available models |

Interactive API docs available at `http://localhost:8000/docs` when backend is running.

---

## Limitations

- **Demo Mode:** Default recognition uses demo output, not a trained model.
- **No Production Model:** A trained Modi recognition model requires a labeled dataset and GPU training.
- **Translation:** Default translation is a demo fallback, not a neural machine translation system.
- **Single User:** No authentication or multi-user support in the MVP.
- **Local Only:** Designed for local development, not cloud deployment.

---

## Future Work

- [ ] Train CNN model on MODI-HChar dataset
- [ ] Train ResNet model with transfer learning
- [ ] Train Vision Transformer model
- [ ] Train Hybrid CNN–Transformer model
- [ ] Integrate real NMT for Hindi/English translation
- [ ] Comparative evaluation across all four architectures
- [ ] Document-level segmentation and recognition
- [ ] Error analysis with visual similar character detection
- [ ] Production deployment with Docker
- [ ] User authentication and session management
- [ ] Database integration for experiment tracking

---

## License

This project is part of an academic research initiative. See the research paper for citation information.
