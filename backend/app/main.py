"""
Modi Lipi AI Converter — FastAPI Application Entry Point.

AI-Based Recognition, Digitization and Multilingual Translation
of Historical Modi Lipi Documents.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.api.routes import router

app = FastAPI(
    title=settings.APP_NAME,
    description=(
        "AI-Based Framework for Recognition, Digitization and "
        "Multilingual Translation of Historical Modi Lipi Documents "
        "Using Comparative Analysis of Deep Learning Techniques. "
        "Research Prototype."
    ),
    version=settings.APP_VERSION,
    docs_url="/docs",
    redoc_url="/redoc",
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API routes
app.include_router(router)


@app.get("/")
async def root():
    return {
        "app": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "status": "running",
        "docs": "/docs",
        "api": "/api/health",
    }
