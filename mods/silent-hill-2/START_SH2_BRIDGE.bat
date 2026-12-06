@echo off
title OMAY x Silent Hill 2 (D:\SILENT HILL 2)
cd /d "%~dp0"

set "SH2_WIN64=D:\SILENT HILL 2\SHProto\Binaries\Win64"

if exist "%SH2_WIN64%" (
    mkdir "%SH2_WIN64%\Mods\OMAY_SH2\Scripts" 2>nul
    copy /Y "%~dp0main.lua" "%SH2_WIN64%\Mods\OMAY_SH2\Scripts\main.lua" >nul
    echo. > "%SH2_WIN64%\Mods\OMAY_SH2\enabled.txt"
    echo [OK] Synced OMAY_SH2 mod into "%SH2_WIN64%\Mods\OMAY_SH2"
)

echo Starting OMAY x Silent Hill 2 Live In-Game Hotkey ^& Weapon Bridge...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0sh2_hotkey_bridge.ps1"
pause
