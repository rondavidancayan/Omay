@echo off
title OMAY - TikTok LIVE Studio App
cd /d "%~dp0"

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo Please download and install Node.js LTS from https://nodejs.org/
    pause
    exit /b 1
)

:: Auto-update from GitHub if this folder is linked to a Git remote
where git >nul 2>nul
if %errorlevel% equ 0 (
    if exist ".git" (
        echo Checking GitHub for OMAY updates...
        git pull --ff-only origin main >nul 2>nul
        if %errorlevel% equ 0 (
            echo [OK] OMAY is up to date!
        )
    )
)

if not exist "node_modules\express" (
    echo Installing OMAY packages...
    call npm install --no-optional
)

:: Stop any older server running on port 3333 so updates always apply cleanly
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":3333 " ^| findstr "LISTENING"') do (
    taskkill /F /PID %%a >nul 2>nul
)

start "OMAY Server" /min cmd /c "node server.js"
timeout /t 2 /nobreak >nul

where msedge >nul 2>nul
if %errorlevel% equ 0 (
    start "" msedge --app=http://localhost:3333 --window-size=1180,780
    exit /b 0
)

where chrome >nul 2>nul
if %errorlevel% equ 0 (
    start "" chrome --app=http://localhost:3333 --window-size=1180,780
    exit /b 0
)

start "" http://localhost:3333
