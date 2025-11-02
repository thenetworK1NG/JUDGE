@echo off
echo 🎤 Speech to Text Server
echo.
echo Starting local server...
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python not found. Please install Python from https://python.org
    echo.
    echo Alternative: Use Node.js server instead
    echo   1. Install Node.js from https://nodejs.org
    echo   2. Run: npx http-server
    pause
    exit /b 1
)

echo ✅ Python found
echo 📡 Starting server on http://localhost:8000
echo 🌐 Browser will open automatically
echo ⏹️  Press Ctrl+C to stop
echo.

python server.py

pause