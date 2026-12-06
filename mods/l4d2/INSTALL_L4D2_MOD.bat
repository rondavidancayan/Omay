@echo off
title OMAY x Left 4 Dead 2 - Auto Installer
cd /d "%~dp0"

echo ====================================================================
echo  OMAY x LEFT 4 DEAD 2 — 1-CLICK ZOMBIE ^& GUN SPAWNER INSTALLER
echo ====================================================================
echo.

set "FOUND_L4D2="
for %%D in (
    "D:\SteamLibrary\steamapps\common\Left 4 Dead 2\left4dead2"
    "C:\Program Files (x86)\Steam\steamapps\common\Left 4 Dead 2\left4dead2"
    "D:\Left 4 Dead 2\left4dead2"
    "C:\Left 4 Dead 2\left4dead2"
    "E:\SteamLibrary\steamapps\common\Left 4 Dead 2\left4dead2"
) do (
    if exist "%%~D" (
        set "FOUND_L4D2=%%~D"
    )
)

if "%FOUND_L4D2%"=="" (
    set /p FOUND_L4D2="Paste your Left 4 Dead 2\left4dead2 folder path: "
)

mkdir "%FOUND_L4D2%\scripts\vscripts" 2>nul
mkdir "%FOUND_L4D2%\ems" 2>nul
copy /Y "%~dp0director_base_addon.nut" "%FOUND_L4D2%\scripts\vscripts\director_base_addon.nut" >nul
echo. > "%FOUND_L4D2%\ems\omay_queue.txt"

echo [SUCCESS] Installed OMAY Spawner into:
echo   %FOUND_L4D2%\scripts\vscripts\director_base_addon.nut
echo   %FOUND_L4D2%\ems\omay_queue.txt
echo.
echo Start any Campaign (Single Player or Local Server) in Left 4 Dead 2
echo and every TikTok gift in OMAY will spawn Zombies, Witches, Tanks, ^& Guns!
pause
