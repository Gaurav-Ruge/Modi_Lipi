# Modi Lipi AI Converter PowerShell Launcher
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "Starting Modi Lipi AI Converter (Backend + Frontend)" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan

$rootDir = Split-Path -Parent $MyInvocation.MyCommand.Path

# 1. Start Backend
Write-Host "[1/2] Starting Backend FastAPI Server on http://localhost:8000 ..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$rootDir\backend'; & '.\venv\Scripts\python.exe' -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000"

# 2. Start Frontend
Write-Host "[2/2] Starting Frontend Vite Server on http://localhost:5173 ..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$rootDir\frontend'; npm run dev"

Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "Both servers launched!" -ForegroundColor Green
Write-Host "- Frontend UI:  http://localhost:5173" -ForegroundColor Yellow
Write-Host "- Backend API:  http://localhost:8000" -ForegroundColor Yellow
Write-Host "- Swagger Docs: http://localhost:8000/docs" -ForegroundColor Yellow
Write-Host "============================================================" -ForegroundColor Cyan
