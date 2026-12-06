@echo off
title OMAY Studio — Auto-Updater
cd /d "%~dp0"

:: If linked via Git, pull cleanly; otherwise download latest GitHub zip via INSTALL_OMAY.bat
where git >nul 2>nul
if %errorlevel% equ 0 (
    if exist ".git" (
        echo Pulling latest OMAY Studio updates from GitHub...
        git pull --ff-only origin main
        call npm install --no-optional
        echo [OK] Update complete!
        pause
        exit /b 0
    )
)

call "%~dp0INSTALL_OMAY.bat"
