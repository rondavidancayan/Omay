@echo off
title Install OMAY In-Game Monster ^& Gun Spawner into D:\SILENT HILL 2
cd /d "%~dp0"

set "SH2_BIN=D:\SILENT HILL 2\SHProto\Binaries\Win64"

echo ======================================================================
echo  OMAY x SILENT HILL 2 (D:\SILENT HILL 2) — AUTO-INSTALLER
echo ======================================================================
echo.

if not exist "%SH2_BIN%" (
    echo [WARNING] Folder "%SH2_BIN%" was not found yet.
    echo Creating mod folder structure at "%SH2_BIN%\Mods\OMAY_SH2"...
    mkdir "%SH2_BIN%\Mods\OMAY_SH2\Scripts" 2>nul
)

:: 1. Copy latest OMAY_SH2 Lua script into D:\SILENT HILL 2
mkdir "%SH2_BIN%\Mods\OMAY_SH2\Scripts" 2>nul
copy /Y "%~dp0main.lua" "%SH2_BIN%\Mods\OMAY_SH2\Scripts\main.lua" >nul
echo. > "%SH2_BIN%\Mods\OMAY_SH2\enabled.txt"
echo [OK] Installed OMAY_SH2 Monster ^& Gun Spawner script into:
echo      %SH2_BIN%\Mods\OMAY_SH2\Scripts\main.lua

:: 2. Download & Extract UE4SS into D:\SILENT HILL 2\SHProto\Binaries\Win64 if dwmapi.dll is not installed yet
if not exist "%SH2_BIN%\dwmapi.dll" (
    echo.
    echo Downloading UE4SS Lua Engine for Silent Hill 2 (UE5)...
    powershell -NoProfile -ExecutionPolicy Bypass -Command ^
      "$ErrorActionPreference='Stop'; " ^
      "$url='https://github.com/UE4SS-RE/RE-UE4SS/releases/download/v3.0.1/UE4SS_v3.0.1.zip'; " ^
      "$zip=Join-Path $env:TEMP 'UE4SS_v3.0.1.zip'; " ^
      "Invoke-WebRequest -Uri $url -OutFile $zip; " ^
      "Expand-Archive -Path $zip -DestinationPath '%SH2_BIN%' -Force; " ^
      "Write-Host '[OK] UE4SS installed into D:\SILENT HILL 2\SHProto\Binaries\Win64!' -ForegroundColor Green"
)

:: 3. Ensure OMAY_SH2 : 1 is enabled in Mods\mods.txt
if exist "%SH2_BIN%\Mods\mods.txt" (
    findstr /C:"OMAY_SH2" "%SH2_BIN%\Mods\mods.txt" >nul 2>nul
    if %errorlevel% neq 0 (
        echo.>> "%SH2_BIN%\Mods\mods.txt"
        echo OMAY_SH2 : 1 >> "%SH2_BIN%\Mods\mods.txt"
    )
)

echo.
echo ======================================================================
echo  DONE! D:\SILENT HILL 2 is now hooked up to OMAY!
echo  - Send Rose / Heart / Donut / Galaxy -> Spawns Monsters in-game ^& stream
echo  - Send Ice Cream / Crane / Corgi     -> Drops Guns ^& Ammo in-game ^& stream
echo ======================================================================
pause
