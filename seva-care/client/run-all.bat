@echo off
REM One-command launcher for full project (backend + AI service)

REM Navigate to backend server folder and install dependencies if needed
cd /d "%~dp0server"
if not exist node_modules (
  echo Installing Node dependencies...
  npm install
)
echo Starting backend server on port 5000...
start "Backend Server" cmd /k "npm run start"

REM Navigate to AI service folder and setup Python venv if needed
cd /d "%~dp0ai-service"
if not exist venv (
  echo Creating Python virtual environment...
  python -m venv venv
)
echo Starting AI service on port 8000...
start "AI Service" cmd /k "call venv\Scripts\activate && pip install -r requirements.txt && uvicorn app:app --host 0.0.0.0 --port 8000"

echo Done. Backend -> http://localhost:5000  |  AI -> http://localhost:8000
pause