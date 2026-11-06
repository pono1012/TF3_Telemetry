@echo off
title Transport Fever 3 Telemetry Dashboard
cd /d "%~dp0"
echo ============================================================
echo   TRANSPORT FEVER 3 — LIVE TELEMETRY ^& COCKPIT SERVER
echo ============================================================
echo.
if not exist node_modules (
    echo [INFO] First time setup: Installing Node.js dependencies...
    echo [INFO] Ersteinrichtung: Installiere Node.js Abhaengigkeiten (npm install)...
    echo.
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo.
        echo [ERROR] 'npm install' fehlgeschlagen. Bitte stelle sicher, dass Node.js (https://nodejs.org/) installiert ist.
        echo [ERROR] 'npm install' failed. Please ensure Node.js (https://nodejs.org/) is installed.
        pause
        exit /b
    )
)

REM Ensure Python dependency (zstandard) for Savegame Editor is installed
where python >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    python -c "import zstandard" >nul 2>nul
    if %ERRORLEVEL% NEQ 0 (
        echo [INFO] Installing Python dependency 'zstandard' for Savegame Editor...
        echo [INFO] Installiere Python-Paket 'zstandard' fuer den Savegame-Editor...
        python -m pip install zstandard --quiet --disable-pip-version-check
    )
)

echo.
echo Launching Web Cockpit Dashboard on http://localhost:3000 ...
echo (Starte Web-Dashboard auf http://localhost:3000 ...)
echo.
start http://localhost:3000
node server.js
pause
