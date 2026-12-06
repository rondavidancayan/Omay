@echo off
title Install OMAY Voxel Mod into D:\A Game About Digging A Hole
cd /d "%~dp0"

set "DIG_BIN=D:\A Game About Digging A Hole\DiggingGame\Binaries\Win64"

echo ======================================================================
echo  OMAY x A Game About Digging a Hole — UE4SS Voxel Mod Installer
echo ======================================================================
echo.

mkdir "%DIG_BIN%\Mods\OMAY_Digging\Scripts" 2>nul
copy /Y "%~dp0main.lua" "%DIG_BIN%\Mods\OMAY_Digging\Scripts\main.lua" >nul
echo. > "%DIG_BIN%\Mods\OMAY_Digging\enabled.txt"

if exist "%DIG_BIN%\Mods\mods.txt" (
    findstr /C:"OMAY_Digging" "%DIG_BIN%\Mods\mods.txt" >nul 2>nul
    if %errorlevel% neq 0 (
        echo.>> "%DIG_BIN%\Mods\mods.txt"
        echo OMAY_Digging : 1 >> "%DIG_BIN%\Mods\mods.txt"
    )
)

echo [OK] Installed OMAY_Digging Voxel Mod into:
echo      %DIG_BIN%\Mods\OMAY_Digging\Scripts\main.lua
pause
