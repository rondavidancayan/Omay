@echo off
title OMAY Studio — 1-Click Installer
setlocal EnableDelayedExpansion

:: ============================================================================
:: SET YOUR GITHUB REPO HERE (e.g. YOUR_USERNAME/omay-studio)
:: ============================================================================
set "GITHUB_REPO=YOUR_USERNAME/omay-studio"
set "BRANCH=main"
set "INSTALL_DIR=%LOCALAPPDATA%\Programs\OMAY-Studio"

echo ======================================================================
echo   OMAY Studio — Automatic Installer ^& Updater
echo   Install Path: %INSTALL_DIR%
echo ======================================================================
echo.

if "%GITHUB_REPO%"=="YOUR_USERNAME/omay-studio" (
    echo [ACTION NEEDED] Open INSTALL_OMAY.bat in Notepad and replace
    echo   YOUR_USERNAME/omay-studio
    echo with your actual GitHub username/repo first!
    pause
    exit /b 1
)

:: 1. Ensure Node.js is installed (auto-install via winget if missing)
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [1/4] Node.js not found. Installing Node.js LTS via winget...
    winget install OpenJS.NodeJS.LTS --accept-package-agreements --accept-source-agreements
    set "PATH=%PATH%;%ProgramFiles%\nodejs"
    where node >nul 2>nul
    if %errorlevel% neq 0 (
        echo [ERROR] Please finish installing Node.js from https://nodejs.org/ and re-run this installer.
        pause
        exit /b 1
    )
) else (
    echo [1/4] Node.js detected.
)

:: 2. Download & Extract latest OMAY Studio from GitHub (preserves config.json & custom sounds)
echo [2/4] Downloading latest OMAY Studio from GitHub (%GITHUB_REPO%)...
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$ErrorActionPreference='Stop'; " ^
  "$url='https://github.com/%GITHUB_REPO%/archive/refs/heads/%BRANCH%.zip'; " ^
  "$zip=Join-Path $env:TEMP 'omay-latest.zip'; " ^
  "$tmp=Join-Path $env:TEMP 'omay-extract'; " ^
  "if (Test-Path $tmp) { Remove-Item $tmp -Recurse -Force }; " ^
  "Invoke-WebRequest -Uri $url -OutFile $zip -UseBasicParsing; " ^
  "Expand-Archive -Path $zip -DestinationPath $tmp -Force; " ^
  "$src=(Get-ChildItem $tmp -Directory | Select-Object -First 1).FullName; " ^
  "New-Item -ItemType Directory -Force -Path '%INSTALL_DIR%' | Out-Null; " ^
  "$preserve=@('config.json','live-session.json','streamers.json'); " ^
  "Get-ChildItem $src -Force | ForEach-Object { " ^
  "  if ($preserve -contains $_.Name -and (Test-Path (Join-Path '%INSTALL_DIR%' $_.Name))) { return }; " ^
  "  Copy-Item $_.FullName -Destination '%INSTALL_DIR%' -Recurse -Force " ^
  "}; " ^
  "Remove-Item $zip,$tmp -Recurse -Force -ErrorAction SilentlyContinue; " ^
  "Write-Host '[OK] Extracted latest OMAY Studio files!' -ForegroundColor Green"

if %errorlevel% neq 0 (
    echo [ERROR] Failed to download from GitHub. Check that %GITHUB_REPO% exists and is Public.
    pause
    exit /b 1
)

:: 3. Install Node packages
echo [3/4] Installing dependencies...
cd /d "%INSTALL_DIR%"
call npm install --no-optional

:: 4. Create Desktop Shortcut
echo [4/4] Creating Desktop shortcut...
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$ws=New-Object -ComObject WScript.Shell; " ^
  "$sc=$ws.CreateShortcut([Environment]::GetFolderPath('Desktop') + '\OMAY Studio.lnk'); " ^
  "$sc.TargetPath='%INSTALL_DIR%\START_OMAY.bat'; " ^
  "$sc.WorkingDirectory='%INSTALL_DIR%'; " ^
  "if (Test-Path '%INSTALL_DIR%\omay.ico') { $sc.IconLocation='%INSTALL_DIR%\omay.ico' }; " ^
  "$sc.Save(); " ^
  "Write-Host '[OK] Desktop shortcut created!' -ForegroundColor Green"

echo.
echo ======================================================================
echo   OMAY Studio installed! Launching now...
echo ======================================================================
start "" "%INSTALL_DIR%\START_OMAY.bat"
exit /b 0
