# OMAY — Silent Hill 2 Hotkey & Weapon Bridge (PowerShell)
# Sends weapon switch / flashlight keys to Silent Hill 2, and leaves .cmd files for
# UE4SS (main.lua) if dwmapi.dll is installed so UE4SS can spawn/teleport monsters!

$QueueDir = Join-Path $PSScriptRoot "..\..\game-queue"
$Ue4ssDll = "D:\SILENT HILL 2\SHProto\Binaries\Win64\dwmapi.dll"
$SeenFiles = @{}
Add-Type -AssemblyName System.Windows.Forms

Write-Host "==========================================================" -ForegroundColor Red
Write-Host "  OMAY x SILENT HILL 2 — LIVE MONSTER & GUN BRIDGE ACTIVE" -ForegroundColor Red
Write-Host "  Watching: $QueueDir" -ForegroundColor Gray
Write-Host "==========================================================" -ForegroundColor Red

$KeyMap = @{
    "spawn_cowboy"           = "{F1}"
    "spawn_sh2_lying_figure" = "{F1}"
    "spawn_wolf"             = "{F2}"
    "spawn_sh2_mannequin"    = "{F2}"
    "spawn_bear"             = "{F3}"
    "spawn_sh2_nurse"        = "{F3}"
    "spawn_ambush"           = "{F4}"
    "spawn_sh2_pyramid_head" = "{F4}"
    "drop_weapon"            = "f"
    "sh2_flashlight_off"     = "f"
    "give_sh2_handgun"       = "2"
    "give_sh2_shotgun"       = "3"
    "give_sh2_rifle"         = "4"
}

while ($true) {
    if (Test-Path $QueueDir) {
        $files = Get-ChildItem -Path $QueueDir -Filter "*.cmd" | Sort-Object Name
        foreach ($f in $files) {
            if ($SeenFiles.ContainsKey($f.Name)) {
                # Clean up file after 1.5s if UE4SS hasn't consumed it yet
                if (((Get-Date) - $SeenFiles[$f.Name]).TotalSeconds -gt 1.5) {
                    Remove-Item $f.FullName -Force -ErrorAction SilentlyContinue
                    $SeenFiles.Remove($f.Name)
                }
                continue
            }
            try {
                $lines = Get-Content $f.FullName -ErrorAction Stop
                $SeenFiles[$f.Name] = Get-Date
                if (-not (Test-Path $Ue4ssDll)) {
                    Remove-Item $f.FullName -Force -ErrorAction SilentlyContinue
                }
                $data = @{}
                foreach ($line in $lines) {
                    if ($line -match "^([^=]+)=(.*)$") {
                        $data[$matches[1]] = $matches[2]
                    }
                }
                $act = $data["action"]
                $sender = $data["sender"]
                $key = $KeyMap[$act]
                if ($key) {
                    Write-Host "[SH2 ACTION] $sender triggered $act -> pressing key $key" -ForegroundColor Yellow
                    [System.Windows.Forms.SendKeys]::SendWait($key)
                }
            } catch {}
        }
    }
    Start-Sleep -Milliseconds 200
}
