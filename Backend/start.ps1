Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  Starting Bird vs Drone Backend Server" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

$BackendDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $BackendDir

Write-Host "Current directory: $BackendDir" -ForegroundColor Yellow
Write-Host ""

Write-Host "Loading models and starting server..." -ForegroundColor Green
Write-Host "Server will be available at: http://127.0.0.1:8000" -ForegroundColor Green
Write-Host "Press CTRL+C to stop the server" -ForegroundColor Yellow
Write-Host ""

& "$BackendDir\venv\Scripts\python.exe" "$BackendDir\main.py"

Write-Host ""
Write-Host "Server stopped." -ForegroundColor Red
pause
