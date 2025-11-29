@echo off
echo ==========================================
echo   Starting Bird vs Drone Backend Server
echo ==========================================
echo.

cd /d "%~dp0"
echo Current directory: %CD%
echo.

echo Loading models and starting server...
echo Server will be available at: http://127.0.0.1:8000
echo Press CTRL+C to stop the server
echo.

"%~dp0venv\Scripts\python.exe" "%~dp0main.py"

pause
