# TikPulse Studio — Free Local TikFinity-Style Overlays

A 100% free, local TikTok LIVE interactive studio with **10 OBS / TikTok LIVE Studio overlays**, built-in **Text-to-Speech (TTS)**, **Sound Alerts**, a **Test Simulator**, and a **Game Bridge** (ready for RDR2 / GTA / custom game mods).

## Quick Start
1. Make sure **Node.js** (LTS) is installed from https://nodejs.org/
2. Double-click **`START_TIKPULSE.bat`**.
   - On first run, it installs dependencies automatically and opens the Dashboard at `http://localhost:3333`.
3. Use the **Simulator** buttons right away to test every overlay without going live, or enter your TikTok `@username` and click **Connect LIVE** when you're streaming!

## Adding Overlays to OBS Studio or TikTok LIVE Studio
In the Dashboard, click **Copy URL** on any overlay card and paste it as a **Browser Source** (OBS) or **Link Source** (TikTok LIVE Studio):

| Overlay | URL | Recommended Size |
| :--- | :--- | :--- |
| **Physics Gift Jar** | `http://localhost:3333/overlay/gift-jar.html` | 420 × 540 |
| **Wheel of Actions** | `http://localhost:3333/overlay/wheel.html` | 520 × 560 |
| **Subathon Timer** | `http://localhost:3333/overlay/timer.html` | 460 × 180 |
| **Goal Bars** | `http://localhost:3333/overlay/goals.html` | 420 × 280 |
| **Top Gifters & Streak** | `http://localhost:3333/overlay/leaderboard.html` | 400 × 440 |
| **Last X Bar** | `http://localhost:3333/overlay/last-x.html` | 720 × 120 |
| **Pop-up Alerts + TTS + Sound** | `http://localhost:3333/overlay/alerts.html` | 600 × 320 |
| **Emoji Rain** | `http://localhost:3333/overlay/emoji-rain.html` | 1920 × 1080 |
| **On-Screen Chat** | `http://localhost:3333/overlay/chat.html` | 420 × 500 |
| **Gift-to-Action Legend** | `http://localhost:3333/overlay/legend.html` | 360 × 420 |

## Game Bridge (RDR2 / Custom Mods)
Every mapped gift or wheel spin writes a small `.cmd` file into `game-queue/` (e.g., `action=spawn_cowboy`) so any PC game mod can read and execute it immediately.
