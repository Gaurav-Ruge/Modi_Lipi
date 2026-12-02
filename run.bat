@echo off
title Modi Lipi AI Converter Launcher
echo ============================================================
echo Starting Modi Lipi AI Converter (Backend + Frontend)
echo ============================================================

cd /d "%~dp0"

echo [1/2] Starting Backend FastAPI Server on http://localhost:8000 ...
start "Modi Lipi Backend" cmd /k "cd /d ""%~dp0backend"" && .\venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000"

echo [2/2] Starting Frontend Vite Server on http://localhost:5173 ...
start "Modi Lipi Frontend" cmd /k "cd /d ""%~dp0frontend"" && npm run dev"

echo ============================================================
echo Both servers are launching in separate windows!
echo - Frontend UI:  http://localhost:5173
echo - Backend API:  http://localhost:8000
echo - Swagger Docs: http://localhost:8000/docs
echo ============================================================
