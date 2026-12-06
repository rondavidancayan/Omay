@echo off
title Create OMAY Desktop Shortcut
cd /d "%~dp0"

set "TARGET=%~dp0START_OMAY.bat"
set "SHORTCUT=%USERPROFILE%\Desktop\OMAY.lnk"

powershell -NoProfile -Command "$ws = New-Object -ComObject WScript.Shell; $s = $ws.CreateShortcut('%SHORTCUT%'); $s.TargetPath = '%TARGET%'; $s.WorkingDirectory = '%~dp0'; $s.IconLocation = 'shell32.dll,137'; $s.Description = 'OMAY - TikTok LIVE Studio App'; $s.Save()"

echo ========================================================
echo  Created "OMAY" shortcut on your Desktop!
echo ========================================================
pause
