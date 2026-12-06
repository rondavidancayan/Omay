const OVERLAYS = [
  {
    id: 'ffs-neobistro',
    name: 'Fast Food Sim: Neo-Bistro Pro HUD',
    desc: '1080×1920 vertical Neo-Bistro HUD with 15:00 Shift Overtime Timer, 2,500-Like Health Inspector Shield, Tug-of-War, Supporter Bar, 1–1000c Dual Matrix & Built-in SFX!',
    bg: 'radial-gradient(circle at 50% 35%, rgba(74,222,128,0.22), rgba(251,113,133,0.18), #14161d)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="10" y="10" width="44" height="44" rx="12" fill="#1c1f29" stroke="#4ade80" stroke-width="2.5"/><path d="M20 26h24M20 34h16M20 42h20" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/><circle cx="46" cy="18" r="5" fill="#fb7185"/></svg>`
  },
  {
    id: 'fast-food-menu',
    name: 'Fast Food Sim: Compact Help/Troll',
    desc: 'Ultra-slim 245px side strip for Fast Food Simulator (v0.3.0 UE4SS) — saves screen space while showing live Help vs. Troll gifts!',
    bg: 'radial-gradient(circle at 50% 35%, rgba(251,191,36,0.28), rgba(16,185,129,0.16), #07090f)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><ellipse cx="32" cy="22" rx="18" ry="8" fill="#d97706" stroke="#fde68a" stroke-width="2.5"/><rect x="14" y="29" width="36" height="5" rx="2.5" fill="#22c55e"/><rect x="15" y="36" width="34" height="7" rx="3" fill="#b45309"/><rect x="16" y="45" width="32" height="5" rx="2.5" fill="#d97706"/></svg>`
  },
  {
    id: 'zh-army-menu',
    name: 'C&C Zero Hour: Help vs. Troll',
    desc: 'Army War LIVE menu for Command & Conquer Generals Zero Hour showing gifters what 1c–1000c gifts spawn or sabotage!',
    bg: 'radial-gradient(circle at 50% 35%, rgba(251,191,36,0.28), rgba(16,185,129,0.16), #07090f)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><polygon points="32,8 39,24 56,24 42,35 47,52 32,42 17,52 22,35 8,24 25,24" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="2.5"/></svg>`
  },
  {
    id: 'gift-board-plus',
    name: 'Gift Board (+)',
    desc: 'Transparent Plus (+) gift ladder overlay (e.g. Rose +100, Finger Heart +250, Heart Gaze +500, Perfume +1000) with pop animations.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(16,185,129,0.28), #07090f)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="10" y="12" width="44" height="40" rx="10" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="3"/><path d="M32 22v20M22 32h20" stroke="#34d399" stroke-width="4" stroke-linecap="round"/></svg>`
  },
  {
    id: 'gift-board-minus',
    name: 'Gift Board (-)',
    desc: 'Transparent Minus (-) gift ladder overlay (e.g. LIVE FEST -100, Overreact -250, Rosa -500, Rage Mode -1000) with pop animations.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(255,42,95,0.28), #07090f)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="10" y="12" width="44" height="40" rx="10" fill="rgba(255,42,95,0.16)" stroke="#ff2a5f" stroke-width="3"/><path d="M22 32h20" stroke="#fb7185" stroke-width="4" stroke-linecap="round"/></svg>`
  },
  {
    id: 'attendance',
    name: 'Attendance (+/- Win)',
    desc: 'When viewers join, send Heart Me, or type !here for attendance, it rolls +Win or -Win on your 0/30 Win counter.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(37,244,238,0.28), #0f1219)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="12" y="10" width="40" height="44" rx="6" stroke="#25f4ee" stroke-width="3" fill="rgba(37,244,238,0.1)"/><path d="M20 24l4 4 7-8M20 40l4 4 7-8" stroke="#22c55e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 26h10M36 42h10" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'win',
    name: 'Plus or Minus Win HUD (0/30)',
    desc: 'Full Plus-or-Minus Win HUD with 0/30 counter, Biggest Gift, Highest Combo, Palow -Win & Plus/Minus Gift Ladder.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(168,85,247,0.32), #0f1219)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="8" y="18" width="48" height="28" rx="8" stroke="#a855f7" stroke-width="3" fill="rgba(168,85,247,0.15)"/><text x="32" y="37" text-anchor="middle" fill="#fff" font-size="14" font-weight="900" font-family="Segoe UI">0 / 30</text></svg>`
  },
  {
    id: 'pz',
    name: 'Project Zomboid Zombies & Guns',
    desc: 'Spawns Zombies, Crawlers + Alarm, Police Horde, Firefighter Horde & Helicopter Event + drops Katana, Shotgun, M16 & Full Heal.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(234,179,8,0.34), #0f1219)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="10" y="12" width="44" height="40" rx="10" fill="rgba(234,179,8,0.18)" stroke="#eab308" stroke-width="3"/><text x="32" y="38" text-anchor="middle" fill="#fde047" font-size="16" font-weight="900" font-family="Segoe UI">PZ</text></svg>`
  },
  {
    id: 'l4d2',
    name: 'Left 4 Dead 2 Zombies & Guns',
    desc: 'Spawns Hunter, Boomer, Charger, Crying Witch & TANK BOSS + drops Magnum, AK-47, Auto-Shotgun, M60 & Chainsaw.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(220,38,38,0.36), #0f1219)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="12" y="12" width="40" height="40" rx="10" fill="rgba(220,38,38,0.18)" stroke="#ef4444" stroke-width="3"/><text x="32" y="38" text-anchor="middle" fill="#fff" font-size="16" font-weight="900" font-family="Segoe UI">L4D2</text></svg>`
  },
  {
    id: 'sc2',
    name: 'StarCraft II Tactical HUD',
    desc: 'Interactive Terran, Zerg & Protoss choices: Zergling Rush, Nydus Worm, Dark Templar, Siege Tanks, MULE, Ghost Nuke & Battlecruiser Yamato.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(56,189,248,0.32), #0f1219)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="10" y="12" width="44" height="40" rx="10" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="3"/><text x="32" y="38" text-anchor="middle" fill="#7dd3fc" font-size="16" font-weight="900" font-family="Segoe UI">SC2</text></svg>`
  },
  {
    id: 'sc2-menu',
    name: 'SC2 10 Angels vs 10 Devils Menu',
    desc: 'Clean transparent text overlay listing all 10 Angel (Help) vs 10 Devil (Troll) gifts with live Angel/Devil score bar and hit highlights.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(34,197,94,0.28), #0f1219)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="8" y="12" width="48" height="40" rx="8" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="2.5"/><line x1="32" y1="16" x2="32" y2="48" stroke="#94a3b8" stroke-width="2"/><line x1="14" y1="24" x2="27" y2="24" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/><line x1="14" y1="33" x2="27" y2="33" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/><line x1="37" y1="24" x2="50" y2="24" stroke="#f87171" stroke-width="3" stroke-linecap="round"/><line x1="37" y1="33" x2="50" y2="33" stroke="#f87171" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'broadcast-hud',
    name: 'All-in-One Broadcast HUD & Rule Builder',
    desc: 'Plain, studio-clean Stream Goals, Top 5 Gifters Leaderboard, Live Alerts, Web Speech TTS & TikFinity-style Gift-to-Action Rule Builder.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(56,189,248,0.22), #0f1219)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="8" y="12" width="48" height="40" rx="8" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2.5"/><rect x="14" y="20" width="16" height="10" rx="3" fill="#38bdf8" opacity="0.6"/><rect x="34" y="20" width="16" height="24" rx="3" fill="#34d399" opacity="0.5"/><rect x="14" y="34" width="16" height="10" rx="3" fill="#fbbf24" opacity="0.5"/></svg>`
  },
  {
    id: 'climbing',
    name: 'A Difficult Game About Climbing — Live Chaos',
    desc: 'Real Win32 Hand & Mouse Chaos (Slip Left/Right Hand, Drop Both Hands, Arm Spin, Quake, Yeet Down + Troll Shield) with a 100% transparent movable HUD.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(244,63,94,0.28), rgba(56,189,248,0.22), #0f172a)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><polygon points="8,52 28,16 40,34 48,22 58,52" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="3" stroke-linejoin="round"/><circle cx="32" cy="18" r="5" fill="#f43f5e"/></svg>`
  },
  {
    id: 'digging',
    name: 'A Game About Digging a Hole — Help vs Troll',
    desc: 'Balanced Helper vs Troller coin system with 100m/150m/250m/500m Depth Goal, micro-click depth buttons, Auto-Dig, Jetpack, Dynamite, Freeze Dig, Spin & Troll Shield.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(56,189,248,0.3), rgba(244,63,94,0.22), #0f172a)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="10" y="14" width="44" height="36" rx="10" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2.5"/><path d="M22 24L42 44M36 22L44 30L30 44L22 36Z" stroke="#25f4ee" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'zombie-runner',
    name: 'Zombie Tsunami: Interactive Goal Race',
    desc: 'Standalone Zombie Tsunami–style interactive game with zero obstacles, checkered Goal Flag, and customizable gift vehicles (Car, Bus, Truck, Tank, Bulldozer) pushing forward or back.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(118,224,48,0.28), rgba(56,189,248,0.2), #0f172a)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="10" y="14" width="30" height="28" rx="9" fill="#76e030" stroke="#0f172a" stroke-width="3"/><circle cx="21" cy="26" r="5" fill="#fff" stroke="#0f172a" stroke-width="2"/><circle cx="32" cy="25" r="4" fill="#fff" stroke="#0f172a" stroke-width="2"/><circle cx="22.5" cy="26" r="1.8" fill="#0f172a"/><circle cx="33" cy="25" r="1.5" fill="#0f172a"/><rect x="46" y="12" width="4" height="40" fill="#e2e8f0"/><rect x="50" y="12" width="10" height="12" fill="#facc15"/></svg>`
  },
  {
    id: 'zombie-tsunami',
    name: 'Pro Distance & Win Broadcast HUD',
    desc: 'Clean, fully adjustable esports HUD with Distance Goal, Wins, Boost vs Challenge Momentum bar, Top MVPs & customizable gift rules.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(56,189,248,0.26), #0f1219)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="10" y="14" width="44" height="36" rx="8" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="2.5"/><rect x="16" y="23" width="32" height="5" rx="2.5" fill="#38bdf8"/><rect x="16" y="34" width="14" height="8" rx="2" fill="rgba(56,189,248,0.35)"/><rect x="34" y="34" width="14" height="8" rx="2" fill="rgba(239,68,68,0.35)"/></svg>`
  },
  {
    id: 'legend',
    name: 'Attack Me or Help Me Menu',
    desc: 'Landscape menu split into 👹 ATTACK ME (Spawn Zombies/Monsters) and 🔫 HELP ME (Drop Guns & Heals).',
    bg: 'radial-gradient(circle at 50% 35%, rgba(34,197,94,0.28), #0f1219)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="12" y="10" width="40" height="44" rx="6" stroke="#22c55e" stroke-width="3" fill="rgba(34,197,94,0.1)"/><path d="M20 22h24" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/><path d="M20 33h24M20 42h16" stroke="#22c55e" stroke-width="3.5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'silent-hill',
    name: 'Silent Hill 2 Monsters & Guns',
    desc: 'Spawns Pyramid Head, Nurse, Mannequin & Lying Figure + drops 9mm Handgun, 12G Shotgun & Hunting Rifle.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(185,28,28,0.28), #0f1219)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><polygon points="32,8 10,42 32,52 54,42" fill="#991b1b" stroke="#f87171" stroke-width="3"/><line x1="32" y1="8" x2="32" y2="52" stroke="#fca5a5" stroke-width="2.5"/></svg>`
  },
  {
    id: 'timer',
    name: 'Subathon Timer',
    desc: 'Countdown clock (2 Hours, custom H:M:S) with Tap-Tap = -0.5s and automatic bonus time on gifts & follows.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(34,197,94,0.24), #0f1219)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="6" y="18" width="52" height="28" rx="8" stroke="#22c55e" stroke-width="3" fill="rgba(34,197,94,0.12)"/><text x="32" y="37" text-anchor="middle" fill="#fff" font-size="13" font-weight="900" font-family="Segoe UI">02:00:00</text></svg>`
  },
  {
    id: 'gift-jar',
    name: '3D Physics Gift Jar',
    desc: 'Glossy gift orbs drop into a crystal jar, bounce with 2D physics, and burst with confetti when full.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(37,99,235,0.28), #0f1219)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="20" y="8" width="24" height="6" rx="3" fill="#3b82f6"/><path d="M22 14v6c0 3-8 6-8 14v16a8 8 0 0 0 8 8h20a8 8 0 0 0 8-8V34c0-8-8-11-8-14v-6" stroke="#60a5fa" stroke-width="3" fill="rgba(59,130,246,0.1)"/><circle cx="26" cy="46" r="5" fill="#ef4444"/><circle cx="38" cy="46" r="5" fill="#fbbf24"/><circle cx="32" cy="37" r="5" fill="#a855f7"/></svg>`
  },
  {
    id: 'wheel',
    name: 'Casino Spin Wheel',
    desc: 'Animated prize wheel with blinking rim lights, tick audio, and winner celebration banner.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(245,158,11,0.25), #0f1219)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><circle cx="32" cy="34" r="22" stroke="#60a5fa" stroke-width="3" fill="rgba(37,99,235,0.15)"/><path d="M32 12v44M10 34h44M16 18l32 32M48 18L16 50" stroke="#fff" stroke-opacity="0.4" stroke-width="2"/><circle cx="32" cy="34" r="6" fill="#fbbf24"/><polygon points="32,14 27,5 37,5" fill="#fbbf24"/></svg>`
  },
  {
    id: 'goals',
    name: 'Animated Goal Bars',
    desc: 'Live glowing progress trackers for Coin Goals, Like Goals, and Follower Goals.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(234,179,8,0.24), #0f1219)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="10" y="16" width="44" height="8" rx="4" fill="#1e293b"/><rect x="10" y="16" width="32" height="8" rx="4" fill="#fbbf24"/><rect x="10" y="29" width="44" height="8" rx="4" fill="#1e293b"/><rect x="10" y="29" width="38" height="8" rx="4" fill="#ef4444"/><rect x="10" y="42" width="44" height="8" rx="4" fill="#1e293b"/><rect x="10" y="42" width="24" height="8" rx="4" fill="#3b82f6"/></svg>`
  },
  {
    id: 'alerts',
    name: 'Pro Alerts + Voice TTS',
    desc: 'Pop-up cards for gifts & follows with custom MP3 / sound chimes and automatic Text-to-Speech.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(168,85,247,0.26), #0f1219)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="8" y="16" width="48" height="32" rx="10" stroke="#a855f7" stroke-width="3" fill="rgba(168,85,247,0.14)"/><path d="M22 32h20M26 39h12" stroke="#60a5fa" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="24" r="3" fill="#fbbf24"/></svg>`
  },
  {
    id: 'leaderboard',
    name: 'Top Gifters Podium',
    desc: 'Gold, Silver, and Bronze supporter leaderboard plus live Top Combo Streak spotlight.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(250,204,21,0.25), #0f1219)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><path d="M20 14h24v12a12 12 0 0 1-24 0V14z" stroke="#fbbf24" stroke-width="3" fill="rgba(251,191,36,0.16)"/><path d="M32 38v10M22 48h20" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'last-x',
    name: 'Last Supporter Bar',
    desc: 'Showcases Last Gifter, Last Follower, Last Sharer, and Last Liker in real time.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(56,189,248,0.24), #0f1219)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="6" y="22" width="24" height="20" rx="5" stroke="#fbbf24" stroke-width="3" fill="rgba(251,191,36,0.12)"/><rect x="34" y="22" width="24" height="20" rx="5" stroke="#3b82f6" stroke-width="3" fill="rgba(59,130,246,0.12)"/></svg>`
  },
  {
    id: 'emoji-rain',
    name: 'Emoji & Gift Rain',
    desc: 'Fullscreen physics shower of gift icons, hearts, and viewer chat emojis across the stream.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(236,72,153,0.24), #0f1219)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><circle cx="20" cy="22" r="6" fill="#ef4444"/><circle cx="44" cy="20" r="5" fill="#fbbf24"/><circle cx="32" cy="36" r="7" fill="#3b82f6"/><circle cx="18" cy="46" r="4" fill="#a855f7"/><circle cx="46" cy="44" r="5" fill="#22c55e"/></svg>`
  },
  {
    id: 'chat',
    name: 'Live Stream Chat Box',
    desc: 'Transparent chat overlay with slide-in messages and highlighted gift callouts.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(99,102,241,0.25), #0f1219)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><path d="M12 16h40a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H24l-12 8V20a4 4 0 0 1 4-4z" stroke="#6366f1" stroke-width="3" fill="rgba(99,102,241,0.15)"/><path d="M22 27h20M22 35h12" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'mvp',
    name: 'MVP Combo Card',
    desc: 'Compact combined card showing #1 Gifter, #1 Tap-Taper, and Biggest Single Gift.',
    bg: 'radial-gradient(circle at 50% 35%, rgba(37,244,238,0.22), #0f1219)',
    svg: `<svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="10" y="14" width="44" height="36" rx="7" stroke="#25f4ee" stroke-width="3" fill="rgba(37,244,238,0.12)"/><path d="M18 25h28M18 33h22M18 41h16" stroke="#facc15" stroke-width="3" stroke-linecap="round"/></svg>`
  }
];

const GIFT_CATALOG = [
  { name: 'Rose', coins: 1, emoji: '🌹', tag: '🧟 3x Zombies' },
  { name: 'GG', coins: 1, emoji: '🎮', tag: '🚨 Crawlers + Alarm' },
  { name: 'TikTok', coins: 1, emoji: '🍺', tag: '🤡 100% Drunk Vision' },
  { name: 'Finger Heart', coins: 5, emoji: '❤️', tag: '🚓 Police Horde' },
  { name: 'Rosa', coins: 10, emoji: '🌺', tag: '🤡 Disarm Weapon' },
  { name: 'Doughnut', coins: 30, emoji: '🍩', tag: '🚒 10x Firefighters' },
  { name: 'Hand Hearts', coins: 100, emoji: '👗', tag: '🤡 Strip Armor & Clothes' },
  { name: 'Sunglasses', coins: 199, emoji: '🦊', tag: '🦊 16x Spiffo Horde' },
  { name: 'Galaxy', coins: 1000, emoji: '🌌', tag: '🚁 Helicopter + 20x Army' },
  { name: 'Lion', coins: 29999, emoji: '🦁', tag: '☠️ 40x Boss Apocalypse' },
  { name: 'Ice Cream Cone', coins: 1, emoji: '🍦', tag: '⚔️ Katana + .44 Magnum' },
  { name: 'Heart Me', coins: 1, emoji: '🧡', tag: '🍔 Burger + Stamina' },
  { name: 'Love-you', coins: 25, emoji: '⚒️', tag: '⚒️ Fire Axe + Sledge' },
  { name: 'Cap', coins: 99, emoji: '🎩', tag: '🛡️ Military Armor + Bag' },
  { name: 'Paper Crane', coins: 99, emoji: '🕊️', tag: '💥 Shotgun + Full Heal' },
  { name: 'Corgi', coins: 299, emoji: '🐶', tag: '🔥 M16 + Katana + Cure' },
  { name: 'Money Gun', coins: 500, emoji: '☢️', tag: '☢️ NUKE All Zombies!' },
  { name: 'Perfume', coins: 20, emoji: '💎', tag: '✨ Speed & Stamina Boost' },
  { name: 'Confetti', coins: 100, emoji: '🎉', tag: '🎉 Party Horde + Fireworks' },
  { name: 'Crown', coins: 500, emoji: '👑', tag: '👑 Royal Armor + Full Heal' },
  { name: 'Diamond', coins: 1000, emoji: '💎', tag: '💎 Diamond Drop + Ammo' },
  { name: 'Fireworks', coins: 1088, emoji: '🎆', tag: '🎆 Explosive Airstrike' },
  { name: 'Whale', coins: 2150, emoji: '🐳', tag: '🐳 Mega Supply Drop' },
  { name: 'Sports Car', coins: 7000, emoji: '🏎️', tag: '🏎️ Escape Vehicle + Fuel' },
  { name: 'TikTok Universe', coins: 44999, emoji: '🌌', tag: '☠️ Ultimate Boss Event' }
];

let streamersState = { owner: 'rondavidin', approved: [], pending: [], lanUrls: [] };

let appState = null;
let currentPreviewId = null;
let currentPreviewUrl = '';

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2200);
}

async function api(url, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body || {})
  });
  return res.json();
}

// Sidebar Page Switching
window.switchPage = (pageId) => {
  document.querySelectorAll('.sb-item').forEach((b) => b.classList.toggle('active', b.dataset.page === pageId));
  document.querySelectorAll('.page').forEach((p) => p.classList.toggle('active', p.id === `page-${pageId}`));
  if (pageId === 'streamers') loadStreamers();
  if ((pageId === 'games' || pageId === 'settings' || pageId === 'sounds') && appState?.config && !editorsLoaded) {
    renderEditors(appState.config);
    editorsLoaded = true;
  }
};

document.querySelectorAll('.sb-item').forEach((btn) => {
  btn.addEventListener('click', () => switchPage(btn.dataset.page));
});

// Overlays Grid
function renderOverlayGallery() {
  const grid = document.getElementById('overlayGrid');
  grid.innerHTML = OVERLAYS.map((o) => {
    const fullUrl = `${location.origin}/overlay/${o.id}.html`;
    return `
      <div class="ov-card">
        <div class="ov-preview-art" style="background:${o.bg};cursor:pointer" onclick="openPreview('${o.id}', '${o.name}', '${fullUrl}')">
          <span class="ov-tag">LIVE STUDIO</span>
          ${o.svg}
        </div>
        <div class="ov-body">
          <div class="ov-title">${o.name}</div>
          <div class="ov-desc">${o.desc}</div>
          <div class="ov-actions">
            <button class="btn btn-sm" onclick="copyUrl('${fullUrl}')">Copy Link</button>
            <button class="btn btn-sm btn-blue" onclick="openPreview('${o.id}', '${o.name}', '${fullUrl}')">Preview &amp; Edit</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

let liveGiftCatalog = [];
let testerCoinRange = 'all';
let modalCoinRange = 'all';
let modalTargetRow = null;

function getActiveGiftCatalog() {
  return liveGiftCatalog.length ? liveGiftCatalog : GIFT_CATALOG;
}

function matchGiftFilter(g, query, range) {
  const coins = Number(g.coins) || 1;
  if (range === '1-10' && (coins < 1 || coins > 10)) return false;
  if (range === '11-99' && (coins < 11 || coins > 99)) return false;
  if (range === '100-999' && (coins < 100 || coins > 999)) return false;
  if (range === '1000+' && coins < 1000) return false;
  if (!query) return true;
  const q = query.trim().toLowerCase();
  return (g.name || '').toLowerCase().includes(q) || String(coins).includes(q);
}

function renderGiftIconVisual(g, size = 42) {
  if (g.imgUrl) {
    return `<img src="${TikPulse.escapeHtml(g.imgUrl)}" alt="" style="width:${size}px;height:${size}px;object-fit:contain" onerror="this.style.display='none'" />`;
  }
  return window.TikPulse?.giftIconHtml ? TikPulse.giftIconHtml(g.name, g.emoji || '🎁', size) : (g.emoji || '🎁');
}

window.loadServerGiftCatalog = async () => {
  try {
    const res = await fetch('/api/gift-catalog');
    const data = await res.json();
    if (data && Array.isArray(data.gifts) && data.gifts.length) {
      liveGiftCatalog = data.gifts;
      renderGiftCatalog();
      renderGiftCatalogModal();
    }
  } catch (_) {}
};

window.syncGiftCatalog = async () => {
  toast('Syncing TikTok PH Gift Catalog...');
  const res = await api('/api/gift-catalog/sync', {});
  if (res && Array.isArray(res.gifts)) {
    liveGiftCatalog = res.gifts;
    renderGiftCatalog();
    renderGiftCatalogModal();
    toast(res.synced ? `Synced ${res.count} PH gifts from TikTok!` : (res.message || `Loaded ${res.count} gifts!`));
  }
};

window.setTesterCoinRange = (range) => {
  testerCoinRange = range;
  document.querySelectorAll('#testerCoinTabs .coin-tab').forEach((b) => b.classList.toggle('active', b.dataset.range === range));
  renderGiftCatalog();
};

window.setModalCoinRange = (range) => {
  modalCoinRange = range;
  document.querySelectorAll('#modalCoinTabs .coin-tab').forEach((b) => b.classList.toggle('active', b.dataset.range === range));
  renderGiftCatalogModal();
};

window.openGiftCatalogModal = (rowIdx = null) => {
  modalTargetRow = typeof rowIdx === 'number' ? rowIdx : null;
  document.getElementById('giftCatalogModal').classList.add('open');
  renderGiftCatalogModal();
  setTimeout(() => document.getElementById('modalCatalogSearch')?.focus(), 50);
};

window.closeGiftCatalogModal = () => {
  document.getElementById('giftCatalogModal').classList.remove('open');
  modalTargetRow = null;
};

window.renderGiftCatalogModal = () => {
  const grid = document.getElementById('modalCatalogGrid');
  const meta = document.getElementById('modalCatalogMeta');
  if (!grid) return;
  const all = getActiveGiftCatalog();
  const q = document.getElementById('modalCatalogSearch')?.value || '';
  const filtered = all.filter((g) => matchGiftFilter(g, q, modalCoinRange));
  if (meta) meta.textContent = `${all.length} gifts (PH) · ${filtered.length} matches`;
  grid.innerHTML = filtered.slice(0, 240).map((g) => {
    const safeName = TikPulse.escapeHtml(g.name);
    const safeEmoji = TikPulse.escapeHtml(g.emoji || '🎁');
    return `
      <div class="catalog-card" onclick="pickCatalogGift('${safeName.replace(/'/g, "\\'")}', ${Number(g.coins) || 1}, '${safeEmoji.replace(/'/g, "\\'")}')">
        ${renderGiftIconVisual(g, 44)}
        <div class="catalog-card-name">${safeName}</div>
        <div class="catalog-card-coins">${(Number(g.coins) || 1).toLocaleString()} coins</div>
      </div>
    `;
  }).join('');
};

window.pickCatalogGift = (giftName, coins, emoji) => {
  const cfg = ensureAppConfig();
  const list = readGiftActions();
  if (modalTargetRow !== null && list[modalTargetRow]) {
    list[modalTargetRow].giftName = giftName;
    list[modalTargetRow].coins = coins;
    list[modalTargetRow].emoji = emoji || '🎁';
    toast(`Updated row to ${giftName} (${coins} coins)`);
  } else {
    list.push({
      emoji: emoji || '🎁',
      giftName,
      coins,
      actionLabel: `🎁 ${giftName} Action`,
      command: 'pz_walker',
      macroKey: String(Math.min(9, list.length + 1))
    });
    toast(`Added ${giftName} (${coins} coins) — click Save Rules!`);
  }
  cfg.giftActions = list;
  renderEditors(cfg);
  closeGiftCatalogModal();
};

// Gift Icons Catalog
function renderGiftCatalog() {
  const grid = document.getElementById('giftCatalogGrid');
  if (!grid) return;
  const all = getActiveGiftCatalog();
  const q = document.getElementById('testerSearchInput')?.value || '';
  const filtered = all.filter((g) => matchGiftFilter(g, q, testerCoinRange));
  const countEl = document.getElementById('testerGiftCount');
  if (countEl) countEl.textContent = `${all.length} gifts (PH) · ${filtered.length} matches`;
  grid.innerHTML = filtered.slice(0, 240).map((g) => {
    const imgHtml = renderGiftIconVisual(g, 42);
    const safeName = TikPulse.escapeHtml(g.name);
    const safeEmoji = TikPulse.escapeHtml(g.emoji || '🎁');
    return `
      <div class="gift-tile" onclick="simGift('${safeName.replace(/'/g, "\\'")}', ${g.coins}, '${safeEmoji.replace(/'/g, "\\'")}');toast('Simulated ${safeName}!')">
        <div class="g-em" style="display:grid;place-items:center;height:46px">${imgHtml}</div>
        <div class="g-name">${safeName}</div>
        <div class="g-coins">${(Number(g.coins) || 1).toLocaleString()} Coins</div>
        ${g.tag ? `<div style="font-size:11px;font-weight:800;color:var(--gold);margin-top:2px">${g.tag}</div>` : ''}
        <button class="btn btn-sm btn-blue" style="width:100%;margin-top:6px">Send Test</button>
      </div>
    `;
  }).join('');
}
loadServerGiftCatalog();

// Multi-Streamer Access Control (Server-Backed)
window.loadStreamers = async () => {
  try {
    const res = await fetch('/api/streamers');
    const data = await res.json();
    if (data.ok) {
      streamersState = data;
      renderStreamers();
    }
  } catch (_) {}
};

window.renderStreamers = () => {
  const badge = document.getElementById('pendingStreamersBadge');
  const pendingCount = streamersState.pending?.length || 0;
  if (badge) {
    badge.textContent = pendingCount;
    badge.style.display = pendingCount > 0 ? 'inline-flex' : 'none';
  }
  const countEl = document.getElementById('pendingCountText');
  if (countEl) countEl.textContent = pendingCount;

  const linksBox = document.getElementById('joinLinksBox');
  if (linksBox) {
    const allUrls = [`${location.origin}/join`, ...(streamersState.lanUrls || [])];
    linksBox.innerHTML = [...new Set(allUrls)].map((u) => `
      <div class="pill-box" style="gap:8px">
        <code style="font-size:12px">${TikPulse.escapeHtml(u)}</code>
        <button class="btn btn-sm" onclick="copyText('${u}')">Copy</button>
      </div>
    `).join('');
  }

  const pendingEl = document.getElementById('pendingStreamersList');
  if (pendingEl) {
    if (!pendingCount) {
      pendingEl.innerHTML = '<div style="color:var(--text-dim);font-size:13px">No pending join requests right now.</div>';
    } else {
      pendingEl.innerHTML = streamersState.pending.map((p) => `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;margin-bottom:8px;background:rgba(255,255,255,0.02)">
          <div>
            <div style="font-weight:700;font-size:14px">@${TikPulse.escapeHtml(p.username)} ${p.nickname && p.nickname !== p.username ? `<span style="color:var(--text-dim);font-weight:400">(${TikPulse.escapeHtml(p.nickname)})</span>` : ''}</div>
            <div style="font-size:12px;color:var(--text-dim)">${p.note ? TikPulse.escapeHtml(p.note) : 'Requested to join OMAY Studio'} · ${new Date(p.requestedAt).toLocaleString()}</div>
          </div>
          <div style="display:flex;gap:6px">
            <button class="btn btn-sm btn-green" onclick="approveStreamer('${p.username}')">✓ Approve</button>
            <button class="btn btn-sm btn-red" onclick="denyStreamer('${p.username}')">✕ Deny</button>
          </div>
        </div>
      `).join('');
    }
  }

  const tbody = document.getElementById('approvedStreamersBody');
  if (tbody) {
    const ownerRow = `
      <tr>
        <td><b>@${TikPulse.escapeHtml(streamersState.owner || 'rondavidin')}</b> <span class="status-tag" style="margin-left:6px">OWNER</span></td>
        <td><span class="status-tag">● Active</span></td>
        <td style="color:var(--text-dim)">Full Admin Access</td>
        <td style="color:var(--text-dim)">Always Allowed</td>
        <td style="text-align:right">
          <button class="btn btn-sm btn-blue" onclick="connectAsStreamer('${streamersState.owner || 'rondavidin'}')">Connect Live</button>
        </td>
      </tr>
    `;
    const rows = (streamersState.approved || []).map((s) => {
      const isActive = s.status === 'active';
      const seen = s.lastSeen ? new Date(s.lastSeen).toLocaleString() : 'Never';
      return `
        <tr>
          <td>
            <div style="font-weight:700">@${TikPulse.escapeHtml(s.username)}</div>
            ${s.nickname && s.nickname !== s.username ? `<div style="font-size:11px;color:var(--text-dim)">${TikPulse.escapeHtml(s.nickname)}</div>` : ''}
          </td>
          <td>
            <span class="status-tag" style="${!isActive ? 'background:var(--red-bg);color:#f87171;border-color:rgba(239,68,68,0.3)' : ''}">
              ● ${isActive ? 'Active' : 'Revoked'}
            </span>
          </td>
          <td style="color:var(--text-dim);font-size:12px">${TikPulse.escapeHtml(s.note || '—')}</td>
          <td style="color:var(--text-dim);font-size:12px">${seen}</td>
          <td style="text-align:right">
            <div style="display:inline-flex;gap:6px">
              ${isActive ? `<button class="btn btn-sm btn-blue" onclick="connectAsStreamer('${s.username}')">Connect Live</button>` : ''}
              <button class="btn btn-sm ${isActive ? 'btn-red' : 'btn-green'}" onclick="${isActive ? `revokeStreamer('${s.username}')` : `restoreStreamer('${s.username}')`}">${isActive ? '⊘ Revoke' : '↺ Restore'}</button>
              <button class="btn btn-sm btn-red" onclick="deleteStreamer('${s.username}')">🗑</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
    tbody.innerHTML = ownerRow + rows;
  }
};

window.copyText = (txt) => {
  navigator.clipboard.writeText(txt);
  toast('Copied: ' + txt);
};

window.copyJoinLink = () => {
  const url = (streamersState.lanUrls && streamersState.lanUrls[0]) || `${location.origin}/join`;
  navigator.clipboard.writeText(url);
  toast('Join link copied: ' + url);
};

window.addApprovedStreamer = async () => {
  const userEl = document.getElementById('addStreamerUser');
  const nickEl = document.getElementById('addStreamerNick');
  const username = (userEl?.value || '').trim();
  if (!username) return toast('Enter a TikTok @username first');
  const res = await api('/api/streamers/add', { username, nickname: (nickEl?.value || '').trim() });
  if (res.ok) {
    if (userEl) userEl.value = '';
    if (nickEl) nickEl.value = '';
    await loadStreamers();
    toast(`Approved @${username.replace(/^@+/, '')}!`);
  } else {
    toast(res.error || 'Failed to add streamer');
  }
};

window.approveStreamer = async (username) => {
  const res = await api('/api/streamers/approve', { username });
  if (res.ok) {
    await loadStreamers();
    toast(`Approved @${username}!`);
  }
};

window.denyStreamer = async (username) => {
  const res = await api('/api/streamers/deny', { username });
  if (res.ok) {
    await loadStreamers();
    toast(`Denied @${username}`);
  }
};

window.revokeStreamer = async (username) => {
  const res = await api('/api/streamers/revoke', { username });
  if (res.ok) {
    await loadStreamers();
    toast(`Revoked access for @${username}`);
  }
};

window.restoreStreamer = async (username) => {
  const res = await api('/api/streamers/restore', { username });
  if (res.ok) {
    await loadStreamers();
    toast(`Restored access for @${username}`);
  }
};

window.deleteStreamer = async (username) => {
  const res = await api('/api/streamers/delete', { username });
  if (res.ok) {
    await loadStreamers();
    toast(`Removed @${username}`);
  }
};

window.connectAsStreamer = async (username) => {
  document.getElementById('usernameInput').value = `@${username}`;
  document.getElementById('connectBtn').click();
};

window.copyUrl = (url) => {
  navigator.clipboard.writeText(url);
  toast('Link copied! Paste in TikTok LIVE Studio -> Add Source -> Link');
};

window.copyCurrentPreviewUrl = () => {
  if (currentPreviewUrl) window.copyUrl(currentPreviewUrl);
};

window.openPreview = async (id, title, url) => {
  currentPreviewId = id;
  currentPreviewUrl = url;
  document.getElementById('previewTitle').textContent = `${title} — Live Preview & Editor`;
  document.getElementById('previewFrame').src = `${url}?preview=1&v=${Date.now()}`;
  document.getElementById('previewModal').classList.add('open');
  if (!appState || !appState.config) {
    try {
      const r = await fetch('/api/state');
      const s = await r.json();
      if (s && s.config) {
        appState = s;
        updateStats(s);
      }
    } catch (_) {}
  }
  renderModalInspector(id);
};

window.closePreview = () => {
  document.getElementById('previewModal').classList.remove('open');
  document.getElementById('previewFrame').src = 'about:blank';
  currentPreviewId = null;
};

// Side-by-Side Inspector Drawer inside the Preview Modal
function renderModalInspector(id) {
  const box = document.getElementById('modalInspector');
  if (!appState || !appState.config) return;
  const cfg = appState.config;
  sanitizeBrokenEmojis(cfg);
  const defaultPreset = id === 'silent-hill' ? 'siren' : id === 'goals' || id === 'wheel' ? 'win' : 'coin';
  const ovAudio = (cfg.overlayAudio && cfg.overlayAudio[id]) || { enabled: true, preset: defaultPreset, volume: 0.8 };

  const audioHtml = `
    <div class="insp-section">
      <h4>🔊 Overlay Audio &amp; Custom Sound</h4>
      <label class="switch-row" style="margin:0">
        <span>Enable Sound on this Overlay</span>
        <input id="inspAudioOn" type="checkbox" ${ovAudio.enabled !== false ? 'checked' : ''} />
      </label>
      <div class="insp-field">
        <span>Built-in Sound Preset</span>
        <select id="inspAudioPreset">
          <option value="coin" ${ovAudio.preset === 'coin' ? 'selected' : ''}>Coin / Cash Ding</option>
          <option value="gift" ${ovAudio.preset === 'gift' ? 'selected' : ''}>Gift Chime</option>
          <option value="win" ${ovAudio.preset === 'win' ? 'selected' : ''}>Goal Complete / Victory Fanfare</option>
          <option value="big_gift" ${ovAudio.preset === 'big_gift' ? 'selected' : ''}>Big Gift Synth</option>
          <option value="hype" ${ovAudio.preset === 'hype' ? 'selected' : ''}>Hype Arcade</option>
          <option value="siren" ${ovAudio.preset === 'siren' ? 'selected' : ''}>Silent Hill Siren</option>
        </select>
      </div>
      <div class="insp-field">
        <span>Volume (${Math.round((ovAudio.volume ?? 0.8) * 100)}%)</span>
        <input id="inspAudioVol" type="range" min="0" max="1" step="0.05" value="${ovAudio.volume ?? 0.8}" />
      </div>
      <div class="insp-field">
        <span>Custom Audio File (.mp3 / .wav)</span>
        <div style="font-size:11px;color:var(--gold)">${ovAudio.customName ? '🎵 Active: ' + TikPulse.escapeHtml(ovAudio.customName) : 'Using built-in preset'}</div>
        <input id="inspAudioFile" type="file" accept="audio/*" onchange="uploadOverlayAudio('${id}', this)" style="font-size:11px" />
      </div>
      <div style="display:flex;gap:6px">
        <button class="btn btn-sm" style="flex:1" onclick="testInspectorAudio('${id}')">🔊 Test Sound</button>
        ${ovAudio.customUrl ? `<button class="btn btn-sm" onclick="clearCustomAudio('${id}')">Clear MP3</button>` : ''}
        <button class="btn btn-sm btn-blue" style="flex:1" onclick="saveInspectorAudio('${id}')">Save Audio</button>
      </div>
    </div>
  `;

  let specificHtml = '';
  if (id === 'timer') {
    const curSec = Math.max(0, Math.floor(appState.timer?.remainingSeconds ?? cfg.timer.initialSeconds ?? 1800));
    const hrs = Math.floor(curSec / 3600);
    const mins = Math.floor((curSec % 3600) / 60);
    const secs = curSec % 60;
    specificHtml = `
      <div class="insp-section">
        <h4>⏱️ Set Timer Time (e.g. 2 Hours)</h4>
        <div style="display:flex;gap:5px;flex-wrap:wrap">
          <button class="btn btn-sm" onclick="setTimerPreset(1800)">30m</button>
          <button class="btn btn-sm" onclick="setTimerPreset(3600)">1 Hour</button>
          <button class="btn btn-sm btn-blue" onclick="setTimerPreset(7200)">2 Hours</button>
          <button class="btn btn-sm" onclick="setTimerPreset(10800)">3 Hours</button>
          <button class="btn btn-sm" onclick="setTimerPreset(18000)">5 Hours</button>
          <button class="btn btn-sm" onclick="setTimerPreset(43200)">12 Hours</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px">
          <div class="insp-field"><span>Hours</span><input id="inspTimeH" type="number" min="0" max="999" value="${hrs}" /></div>
          <div class="insp-field"><span>Minutes</span><input id="inspTimeM" type="number" min="0" max="59" value="${mins}" /></div>
          <div class="insp-field"><span>Seconds</span><input id="inspTimeS" type="number" min="0" max="59" value="${secs}" /></div>
        </div>
        <button class="btn btn-sm btn-blue" onclick="applyCustomTimerTime()">⏱️ Apply Time to Clock Now</button>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:2px">
          <button class="btn btn-sm btn-green" style="flex:1" onclick="timerCmd('start')">▶ Start</button>
          <button class="btn btn-sm" style="flex:1" onclick="timerCmd('pause')">⏸ Pause</button>
          <button class="btn btn-sm" onclick="timerCmd('add', 60)">+1m</button>
          <button class="btn btn-sm" onclick="timerCmd('add', 600)">+10m</button>
          <button class="btn btn-sm" onclick="timerCmd('add', 3600)">+1h</button>
        </div>
      </div>
      <div class="insp-section">
        <h4>⚙️ Timer Rules (Tap-Tap &amp; Gifts)</h4>
        <div class="insp-field"><span>Timer Title</span><input id="inspTimerTitle" type="text" value="${TikPulse.escapeHtml(cfg.timer.title || 'SUBATHON TIMER')}" /></div>
        <div class="insp-field"><span>Tap-Tap (Sec per Tap/Like, e.g. -0.5)</span><input id="inspTimerTap" type="number" step="0.1" value="${cfg.timer.secondsPerTap ?? -0.5}" /></div>
        <div class="insp-field"><span>Seconds per Coin</span><input id="inspTimerCoin" type="number" step="0.5" value="${cfg.timer.secondsPerCoin ?? 2}" /></div>
        <div class="insp-field"><span>Seconds per Follow</span><input id="inspTimerFol" type="number" step="1" value="${cfg.timer.secondsPerFollow ?? 10}" /></div>
        <button class="btn btn-sm btn-blue" onclick="saveInspectorTimer()">Save Timer Rules</button>
      </div>
    `;
  } else if (id === 'attendance' || id === 'win') {
    const wc = cfg.win || { title: 'WIN GOAL', target: 30, mode: 'random', joinDelta: 1, heartMeDelta: 5, followDelta: -1 };
    specificHtml = `
      <div class="insp-section">
        <h4>🎲 Test Attendance &amp; +/- Win</h4>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
          <button class="btn btn-sm" onclick="api('/api/simulate/join',{username:'Viewer'+Math.floor(Math.random()*900+100)})">👋 Test Join (±Win)</button>
          <button class="btn btn-sm btn-blue" onclick="api('/api/simulate/chat',{username:'Viewer'+Math.floor(Math.random()*900+100),comment:'!here'})">✅ Test !here (±Win)</button>
          <button class="btn btn-sm" onclick="simGift('Heart Me', 1, '🧡')">🧡 Heart Me (±${wc.heartMeDelta ?? 5})</button>
          <button class="btn btn-sm" onclick="simFollow()">➕ Palow (${wc.followDelta ?? -1} Win)</button>
          <button class="btn btn-sm btn-green" onclick="api('/api/win',{delta:1})">+1 Win</button>
          <button class="btn btn-sm btn-red" onclick="api('/api/win',{delta:-1})">-1 Win</button>
        </div>
        <button class="btn btn-sm btn-red" onclick="api('/api/win',{set:0});resetAllStats()">↺ Reset Wins &amp; Attendance to 0</button>
      </div>
      <div class="insp-section">
        <h4>⚙️ Edit +/- Win Rules &amp; Score</h4>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
          <div class="insp-field"><span>Win Goal Title</span><input id="inspWinTitle" type="text" value="${TikPulse.escapeHtml(wc.title || 'WIN GOAL')}" /></div>
          <div class="insp-field"><span>Current Win Score</span><input id="inspWinCurrent" type="number" value="${appState.winScore ?? 0}" /></div>
        </div>
        <div class="insp-field">
          <span>Win Mode (When Someone Joins / Attendance)</span>
          <select id="inspWinMode">
            <option value="random" ${wc.mode === 'random' ? 'selected' : ''}>🎲 Plus or Minus (50/50 Random +Win or -Win)</option>
            <option value="plus" ${wc.mode === 'plus' ? 'selected' : ''}>➕ Always +Win</option>
            <option value="minus" ${wc.mode === 'minus' ? 'selected' : ''}>➖ Always -Win</option>
          </select>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
          <div class="insp-field"><span>Win Goal Target</span><input id="inspWinTarget" type="number" value="${wc.target ?? 30}" /></div>
          <div class="insp-field"><span>Join / !here Win</span><input id="inspWinJoin" type="number" value="${wc.joinDelta ?? 1}" /></div>
          <div class="insp-field"><span>Heart Me Win</span><input id="inspWinHeart" type="number" value="${wc.heartMeDelta ?? 5}" /></div>
          <div class="insp-field"><span>Palow (Follow) Win</span><input id="inspWinFollow" type="number" value="${wc.followDelta ?? -1}" /></div>
        </div>
        <button class="btn btn-sm btn-blue" onclick="saveInspectorWin()">Save +/- Win Settings</button>
      </div>
    `;
  } else if (id === 'fast-food-menu' || id === 'ffs-neobistro') {
    const rulesHtml = (cfg.giftActions || []).map((a, i) => `
      <div data-insp-zh="${i}" style="display:grid;grid-template-columns:32px minmax(0,0.9fr) 52px minmax(0,1.25fr) 62px;gap:4px;margin-bottom:5px;align-items:center">
        <input type="text" value="${TikPulse.escapeHtml(a.emoji || '🌹')}" style="width:100%;text-align:center;padding:4px 2px;font-size:12px" />
        <input type="text" value="${TikPulse.escapeHtml(a.giftName)}" placeholder="Gift" style="width:100%;padding:4px 5px;font-size:11px" />
        <input type="number" value="${Number(a.coins) || 1}" title="Coins" style="width:100%;padding:4px 4px;font-size:11px;text-align:center" />
        <input type="text" value="${TikPulse.escapeHtml(a.actionLabel)}" placeholder="Effect" style="width:100%;padding:4px 5px;font-size:11px" />
        <select style="width:100%;padding:4px 2px;font-size:10.5px">
          <option value="help" ${a.side !== 'troll' ? 'selected' : ''}>🟢 Help</option>
          <option value="troll" ${a.side === 'troll' ? 'selected' : ''}>🔴 Troll</option>
        </select>
      </div>
    `).join('');
    specificHtml = `
      <div class="insp-section">
        <h4>🍔 Test Fast Food Sim Gifts</h4>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px">
          <button class="btn btn-sm btn-green" onclick="simGift('Rose', 1, '🌹')">🌹 1c Espresso</button>
          <button class="btn btn-sm btn-red" onclick="simGift('GG', 1, '🎮')">🎮 1c 180° Spin</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Rosa', 10, '🌺')">🌺 10c +$500 Tip</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Friendship Necklace', 10, '🔥')">🔥 10c Lights Out</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Confetti', 100, '🎉')">🎉 100c AI Worker</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Doughnut', 20, '🍩')">🍩 20c Time Warp</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Fireworks', 1000, '🎆')">🎆 1k God Chef</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Galaxy', 1000, '🌌')">🌌 1k Apocalypse</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:5px">
          <button class="btn btn-sm btn-blue" onclick="api('/api/simulate/like',{likeCount:500}).then(()=>toast('+500 Likes sent!'))">🛡️ +500 Likes</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Panic Reset', 0, '🛑')">🛑 Panic Reset</button>
        </div>
        <button class="btn btn-sm btn-blue" style="width:100%;margin-top:6px" onclick="loadGamePreset('ffs').then(()=>renderModalInspector('${id}'))">🍔 Load Neo-Bistro 14-Gift Preset</button>
      </div>
      <div class="insp-section">
        <h4>✏️ Edit Compact Menu</h4>
        <div style="max-height:260px;overflow-y:auto;padding-right:2px">${rulesHtml}</div>
        <div style="display:flex;gap:6px;margin-top:6px">
          <button class="btn btn-sm" style="flex:1" onclick="openGiftCatalogModal()">🎁 Add Gift</button>
          <button class="btn btn-sm btn-blue" style="flex:1" onclick="saveInspectorZhMenu()">Save Menu</button>
        </div>
      </div>
    `;
  } else if (id === 'zh-army-menu') {
    const rulesHtml = (cfg.giftActions || []).map((a, i) => `
      <div data-insp-zh="${i}" style="display:grid;grid-template-columns:32px minmax(0,0.9fr) 52px minmax(0,1.25fr) 62px;gap:4px;margin-bottom:5px;align-items:center">
        <input type="text" value="${TikPulse.escapeHtml(a.emoji || '🌹')}" style="width:100%;text-align:center;padding:4px 2px;font-size:12px" />
        <input type="text" value="${TikPulse.escapeHtml(a.giftName)}" placeholder="Gift" style="width:100%;padding:4px 5px;font-size:11px" />
        <input type="number" value="${Number(a.coins) || 1}" title="Coins" style="width:100%;padding:4px 4px;font-size:11px;text-align:center" />
        <input type="text" value="${TikPulse.escapeHtml(a.actionLabel)}" placeholder="Effect" style="width:100%;padding:4px 5px;font-size:11px" />
        <select style="width:100%;padding:4px 2px;font-size:10.5px">
          <option value="help" ${a.side !== 'troll' ? 'selected' : ''}>🟢 Help</option>
          <option value="troll" ${a.side === 'troll' ? 'selected' : ''}>🔴 Troll</option>
        </select>
      </div>
    `).join('');
    specificHtml = `
      <div class="insp-section">
        <h4>⭐ Test C&amp;C Zero Hour Gifts</h4>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px">
          <button class="btn btn-sm btn-green" onclick="simGift('Rose', 1, '🌹')">🌹 1c Infantry</button>
          <button class="btn btn-sm btn-red" onclick="simGift('GG', 1, '🎮')">🎮 1c Angry Mob</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Perfume', 20, '💎')">💎 20c My Overlord</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Rage Mode', 20, '🔥')">🔥 20c Heroic Boss</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Boxing Gloves', 299, '💥')">💥 299c Juggernaut</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Diamond', 1000, '💎')">💎 1000c 4x Emperors</button>
        </div>
        <button class="btn btn-sm btn-blue" style="width:100%;margin-top:6px" onclick="loadGamePreset('zh').then(()=>renderModalInspector('${id}'))">⭐ Load C&amp;C Zero Hour Preset</button>
      </div>
      <div class="insp-section">
        <h4>✏️ Edit Army War Menu</h4>
        <div style="max-height:260px;overflow-y:auto;padding-right:2px">${rulesHtml}</div>
        <div style="display:flex;gap:6px;margin-top:6px">
          <button class="btn btn-sm" style="flex:1" onclick="openGiftCatalogModal()">🎁 Add Gift</button>
          <button class="btn btn-sm btn-blue" style="flex:1" onclick="saveInspectorZhMenu()">Save Menu</button>
        </div>
      </div>
    `;
  } else if (id === 'broadcast-hud') {
    const actions = Array.isArray(cfg.giftActions) ? cfg.giftActions : [];
    const soundOpts = ['chime', 'coin', 'explosion', 'siren', 'fanfare', 'thud', 'none'];
    const ruleRows = actions.map((a, i) => `
      <div class="rb-row" data-rb-idx="${i}" style="background:rgba(15,23,42,0.75);border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:7px;margin-bottom:6px">
        <div style="display:grid;grid-template-columns:1fr 56px 76px 26px;gap:4px;margin-bottom:4px">
          <input class="rb-gift" type="text" value="${TikPulse.escapeHtml(a.giftName || '')}" placeholder="Gift Name" style="padding:4px 6px;font-size:11px" />
          <input class="rb-coins" type="number" value="${Number(a.coins) || 1}" placeholder="Coins" style="padding:4px 5px;font-size:11px" />
          <select class="rb-side" style="padding:4px;font-size:11px;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:5px">
            <option value="help" ${a.side === 'help' ? 'selected' : ''}>Help</option>
            <option value="troll" ${a.side === 'troll' ? 'selected' : ''}>Troll</option>
            <option value="neutral" ${a.side !== 'help' && a.side !== 'troll' ? 'selected' : ''}>Neutral</option>
          </select>
          <button class="btn btn-sm btn-red" style="padding:2px 0;font-size:11px" onclick="rbDeleteRule(${i})" title="Delete">×</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 86px 46px;gap:4px;margin-bottom:4px">
          <input class="rb-label" type="text" value="${TikPulse.escapeHtml(a.actionLabel || '')}" placeholder="Alert / Action Label" style="padding:4px 6px;font-size:11px" />
          <select class="rb-sound" style="padding:4px;font-size:11px;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:5px">
            ${soundOpts.map(s => `<option value="${s}" ${(a.sound || 'chime') === s ? 'selected' : ''}>SFX: ${s}</option>`).join('')}
          </select>
          <button class="btn btn-sm ${a.customSoundUrl ? 'btn-blue' : ''}" style="padding:2px 4px;font-size:10px" onclick="rbUploadMp3(${i})" title="${TikPulse.escapeHtml(a.customSoundName || 'Upload custom MP3/WAV')}">${a.customSoundUrl ? 'MP3✓' : 'MP3'}</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr 48px;gap:4px">
          <input class="rb-tts" type="text" value="${TikPulse.escapeHtml(a.ttsText || '')}" placeholder="TTS: Thanks {user}!" style="padding:4px 6px;font-size:10.5px" />
          <input class="rb-cmd" type="text" value="${TikPulse.escapeHtml(a.command || a.macroKey || '')}" placeholder="Cmd / Macro" style="padding:4px 6px;font-size:10.5px" />
          <button class="btn btn-sm btn-green" style="padding:2px 4px;font-size:10.5px" onclick="simGift('${TikPulse.escapeHtml(a.giftName || 'Rose')}', ${Number(a.coins) || 1})">Test</button>
        </div>
      </div>
    `).join('');
    specificHtml = `
      <div class="insp-section">
        <h4>GIFT-TO-ACTION &amp; SOUND/TTS RULE BUILDER</h4>
        <div style="font-size:11px;color:#94a3b8;margin-bottom:7px">Plain TikFinity-style rule editor. Supports <b>{user}</b>, <b>{gift}</b>, <b>{coins}</b> in TTS and any OMAY command/macro.</div>
        <div style="display:flex;gap:5px;margin-bottom:8px;flex-wrap:wrap">
          <button class="btn btn-sm btn-green" style="flex:1" onclick="rbAddRule()">+ Add Rule</button>
          <button class="btn btn-sm btn-blue" style="flex:1.1" onclick="rbSaveRules()">Save All</button>
          <button class="btn btn-sm" onclick="rbExportProfile()" title="Export TikTok Profile JSON">Export</button>
          <button class="btn btn-sm" onclick="rbImportProfile()" title="Import TikTok Profile JSON">Import</button>
        </div>
        <div id="rbContainer" style="max-height:360px;overflow-y:auto;padding-right:2px">${ruleRows}</div>
      </div>
    `;
  } else if (id === 'digging') {
    const rulesHtml = (cfg.giftActions || []).map((a, i) => `
      <div class="row" data-insp-gact="${i}" style="display:grid;grid-template-columns:34px minmax(0,0.82fr) minmax(0,1.28fr);gap:5px;margin-bottom:6px;align-items:center">
        <input type="text" value="${TikPulse.escapeHtml(a.emoji || '🌹')}" style="width:100%;text-align:center;padding:5px 2px;font-size:12px" />
        <input type="text" value="${TikPulse.escapeHtml(a.giftName)}" placeholder="Gift" style="width:100%;padding:5px 6px;font-size:11.5px" />
        <input type="text" value="${TikPulse.escapeHtml(a.actionLabel)}" placeholder="Action" style="width:100%;padding:5px 6px;font-size:11.5px" />
      </div>
    `).join('');
    specificHtml = `
      <div class="insp-section">
        <h4>DIGGING A HOLE — UE4SS VOXEL MOD TEST</h4>
        <div style="font-size:11px;color:#94a3b8;margin-bottom:6px">Click <b>Load Digging Preset</b>, launch <b>DiggingGame.exe</b> (UE4SS Voxel Mod installed!), and test real 3D Dirt Fill &amp; Voxel Blast!</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px">
          <button class="btn btn-sm btn-green" onclick="simGift('Ice Cream Cone', 1, '🍦')">Ice Cream (0.45m)</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Rose', 1, '🌹')">Rose (+0.45m Dirt)</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Finger Heart', 5, '❤️')">Finger Heart (0.85m)</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Overreact', 5, '😜')">Overreact (+0.85m)</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Heart Gaze', 10, '💙')">Heart Gaze (1.25m)</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Rosa', 10, '🌺')">Rosa (+1.25m Rock)</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Perfume', 20, '💎')">Perfume (12s Shield)</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Doughnut', 30, '🍩')">Doughnut (+1.85m)</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Cap', 99, '🎩')">Cap (2.5m Dynamite)</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Hand Hearts', 100, '💖')">Hand Hearts (+2.5m)</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Boxing Gloves', 299, '💥')">Boxing Gloves (3.3m)</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Corgi', 299, '🐶')">Corgi (+3.3m)</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Money Gun', 500, '💵')">Money Gun (3.8m)</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Swan', 500, '🕊️')">Swan (+3.8m)</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Fireworks', 1000, '🎆')">Fireworks (4.4m)</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Galaxy', 1000, '🌌')">Galaxy (Refill+Top)</button>
        </div>
        <div style="display:flex;gap:5px;margin-top:6px">
          <button class="btn btn-sm btn-blue" style="flex:1" onclick="api('/api/digging/cmd',{command:'dig_goal_100'});toast('In-game goal: 100m')">100m</button>
          <button class="btn btn-sm btn-blue" style="flex:1" onclick="api('/api/digging/cmd',{command:'dig_goal_150'});toast('In-game goal: 150m')">150m</button>
          <button class="btn btn-sm btn-blue" style="flex:1" onclick="api('/api/digging/cmd',{command:'dig_goal_250'});toast('In-game goal: 250m')">250m</button>
          <button class="btn btn-sm btn-green" style="flex:1.2" onclick="api('/api/digging/cmd',{command:'dig_reset_z'});toast('Calibrated 0m surface!')">Set 0m</button>
        </div>
        <div style="display:flex;gap:6px;margin-top:6px">
          <button class="btn btn-sm btn-green" style="flex:1.4" onclick="api('/api/digging/hud',{action:'open'});toast('Launched In-Game Goal HUD!')">Launch In-Game HUD</button>
          <button class="btn btn-sm btn-red" style="flex:1" onclick="api('/api/digging/hud',{action:'close'});toast('Closed In-Game Goal HUD')">Close HUD</button>
        </div>
        <div style="display:flex;gap:6px;margin-top:6px">
          <button class="btn btn-sm btn-blue" style="flex:1.4" onclick="loadGamePreset('digging').then(()=>renderModalInspector('digging'))">Load Digging Preset</button>
          <button class="btn btn-sm btn-red" style="flex:1" onclick="api('/api/macros/panic',{targetWindow:'Active Window'});toast('Cleared Digging Queue!')">Stop Queue</button>
        </div>
      </div>
      <div class="insp-section">
        <h4>EDIT DIGGING GIFT RULES</h4>
        <div id="inspGiftRules">${rulesHtml}</div>
        <button class="btn btn-sm btn-blue" onclick="saveInspectorGiftRules()">Save Rules</button>
      </div>
    `;
  } else if (id === 'climbing') {
    const rulesHtml = (cfg.giftActions || []).map((a, i) => `
      <div class="row" data-insp-gact="${i}" style="display:grid;grid-template-columns:34px minmax(0,0.82fr) minmax(0,1.28fr);gap:5px;margin-bottom:6px;align-items:center">
        <input type="text" value="${TikPulse.escapeHtml(a.emoji || '🌹')}" style="width:100%;text-align:center;padding:5px 2px;font-size:12px" />
        <input type="text" value="${TikPulse.escapeHtml(a.giftName)}" placeholder="Gift" style="width:100%;padding:5px 6px;font-size:11.5px" />
        <input type="text" value="${TikPulse.escapeHtml(a.actionLabel)}" placeholder="Hand / Mouse Action" style="width:100%;padding:5px 6px;font-size:11.5px" />
      </div>
    `).join('');
    specificHtml = `
      <div class="insp-section">
        <h4>CLIMBING HAND &amp; MOUSE CHAOS TEST</h4>
        <div style="font-size:11px;color:#94a3b8;margin-bottom:6px">Arm Macros in the top bar, load the Climbing preset, then launch <b>A Difficult Game About Climbing</b>.</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px">
          <button class="btn btn-sm btn-red" onclick="simGift('Rose', 1, '🌹')">Rose (Slip Left)</button>
          <button class="btn btn-sm btn-red" onclick="simGift('GG', 1, '🎮')">GG (Slip Right)</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Finger Heart', 5, '❤️')">Finger Heart (Yank L)</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Overreact', 5, '😜')">Overreact (Yank R)</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Rosa', 10, '🌺')">Rosa (Arm Spin)</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Doughnut', 30, '🍩')">Doughnut (Drop BOTH)</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Hand Hearts', 100, '💖')">Hand Hearts (Quake)</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Corgi', 299, '🐶')">Corgi (YEET Down)</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Heart Me', 1, '🧡')">Heart Me (3s Shield)</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Perfume', 20, '💎')">Perfume (12s Shield)</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Cap', 99, '🎩')">Cap (22s Armor)</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Money Gun', 500, '💵')">Money Gun (35s GOD)</button>
        </div>
        <div style="display:flex;gap:6px;margin-top:6px">
          <button class="btn btn-sm btn-blue" style="flex:1.4" onclick="loadGamePreset('climbing').then(()=>renderModalInspector('climbing'))">Load Climbing Preset</button>
          <button class="btn btn-sm btn-red" style="flex:1" onclick="api('/api/macros/panic',{targetWindow:'Active Window'});toast('Cleared Climbing Troll Queue!')">Stop Queue</button>
        </div>
      </div>
      <div class="insp-section">
        <h4>EDIT CLIMBING GIFT RULES</h4>
        <div id="inspGiftRules">${rulesHtml}</div>
        <button class="btn btn-sm btn-blue" onclick="saveInspectorGiftRules()">Save Rules</button>
      </div>
    `;
  } else if (id === 'zombie-tsunami' || id === 'zombie-runner') {
    const defaultGifts = [
      { name: 'Rose',         coins: 1,    dir: 'forward', vehicle: 'sportscar', amount: 60 },
      { name: 'Finger Heart', coins: 5,    dir: 'forward', vehicle: 'bike',      amount: 120 },
      { name: 'Perfume',      coins: 20,   dir: 'forward', vehicle: 'monster',   amount: 240 },
      { name: 'Corgi',        coins: 299,  dir: 'forward', vehicle: 'hypercar',  amount: 500 },
      { name: 'GG',           coins: 1,    dir: 'back',    vehicle: 'suv',       amount: 60 },
      { name: 'Rosa',         coins: 10,   dir: 'back',    vehicle: 'bus',       amount: 160 },
      { name: 'Doughnut',     coins: 30,   dir: 'back',    vehicle: 'bulldozer', amount: 280 },
      { name: 'Galaxy',       coins: 1000, dir: 'back',    vehicle: 'tank',      amount: 600 }
    ];
    const zt = cfg.zombieTsunami || { title: 'GOAL FLAG RACE', goal: 1000, winGoal: 5, soundEnabled: true, showLegend: true, autoRestart: false, gifts: defaultGifts };
    const gifts = Array.isArray(zt.gifts) && zt.gifts.length ? zt.gifts : defaultGifts;
    const gRows = gifts.map((g, i) => `
      <div data-zt-row="${i}" style="display:grid;grid-template-columns:minmax(0,1fr) 44px 66px 76px 52px 24px;gap:4px;margin-bottom:5px;align-items:center">
        <input type="text" value="${TikPulse.escapeHtml(g.name)}" placeholder="Gift" style="width:100%;padding:4px 5px;font-size:11px" />
        <input type="number" value="${g.coins || 1}" min="1" title="Coins" style="width:100%;padding:4px 4px;font-size:11px" />
        <select style="width:100%;padding:4px 2px;font-size:10.5px">
          <option value="forward" ${g.dir !== 'back' ? 'selected' : ''}>Push +</option>
          <option value="back" ${g.dir === 'back' ? 'selected' : ''}>Back −</option>
        </select>
        <select style="width:100%;padding:4px 2px;font-size:10.5px">
          <option value="sportscar" ${g.vehicle === 'sportscar' || g.vehicle === 'car' ? 'selected' : ''}>Sports Car</option>
          <option value="bike" ${g.vehicle === 'bike' ? 'selected' : ''}>Nitro Bike</option>
          <option value="monster" ${g.vehicle === 'monster' || g.vehicle === 'truck' ? 'selected' : ''}>Monster</option>
          <option value="hypercar" ${g.vehicle === 'hypercar' ? 'selected' : ''}>Hypercar</option>
          <option value="suv" ${g.vehicle === 'suv' ? 'selected' : ''}>SUV</option>
          <option value="bus" ${g.vehicle === 'bus' ? 'selected' : ''}>Bus</option>
          <option value="bulldozer" ${g.vehicle === 'bulldozer' ? 'selected' : ''}>Dozer</option>
          <option value="tank" ${g.vehicle === 'tank' ? 'selected' : ''}>Tank</option>
        </select>
        <input type="number" value="${g.amount || 60}" min="10" step="10" title="Meters" style="width:100%;padding:4px 4px;font-size:11px" />
        <button class="btn btn-sm btn-red" style="padding:3px 0" onclick="this.parentElement.remove()">✕</button>
      </div>
    `).join('');
    specificHtml = `
      <div class="insp-section">
        <h4>LIVE PUSH / PULL TEST</h4>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px">
          <button class="btn btn-sm btn-green" onclick="simGift('Rose', 1, '🌹')">Rose (Sports Car +)</button>
          <button class="btn btn-sm btn-red" onclick="simGift('GG', 1, '🎮')">GG (SUV −)</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Finger Heart', 5, '❤️')">Finger Heart (Bike +)</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Rosa', 10, '🌺')">Rosa (Bus −)</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Perfume', 20, '💎')">Perfume (Monster +)</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Doughnut', 30, '🍩')">Doughnut (Dozer −)</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Corgi', 299, '🐶')">Corgi (Hypercar +)</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Galaxy', 1000, '🌌')">Galaxy (Tank −)</button>
        </div>
        <button class="btn btn-sm btn-blue" style="width:100%;margin-top:4px" onclick="resetJar();toast('Next Round Started (Horde Reset to 0m)!')">Next Round / Reset to Start</button>
      </div>
      <div class="insp-section">
        <h4>GOAL FLAG &amp; GIFT VEHICLE RULES</h4>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
          <div class="insp-field"><span>Race Title</span><input id="inspZtTitle" type="text" value="${TikPulse.escapeHtml(zt.title || 'GOAL FLAG RACE')}" /></div>
          <div class="insp-field"><span>Goal Distance (m)</span><input id="inspZtGoal" type="number" min="100" step="50" value="${zt.goal || 1000}" /></div>
          <div class="insp-field"><span>Win Goal</span><input id="inspZtWinGoal" type="number" min="1" value="${zt.winGoal || 5}" /></div>
          <div class="insp-field" style="justify-content:flex-end"><label class="switch-row" style="margin:0;padding:5px 8px"><span>Auto Next Round</span><input id="inspZtAuto" type="checkbox" ${zt.autoRestart ? 'checked' : ''} /></label></div>
        </div>
        <label class="switch-row" style="margin:2px 0"><span>Show Bottom Gift Legend</span><input id="inspZtLegend" type="checkbox" ${zt.showLegend !== false ? 'checked' : ''} /></label>
        <label class="switch-row" style="margin:2px 0"><span>Sound Effects</span><input id="inspZtSound" type="checkbox" ${zt.soundEnabled !== false ? 'checked' : ''} /></label>
        <div style="font-size:10px;color:#94a3b8;font-weight:700;margin-top:4px">GIFT | COINS | DIR | VEHICLE | METERS</div>
        <div id="inspZtGiftList">${gRows}</div>
        <div style="display:flex;gap:6px">
          <button class="btn btn-sm" style="flex:1" onclick="addZtGiftRow()">+ Add Gift</button>
          <button class="btn btn-sm btn-blue" style="flex:1.4" onclick="saveInspectorZt()">Save &amp; Sync Live</button>
        </div>
      </div>
    `;
  } else if (id === 'sc2') {
    const rulesHtml = (cfg.giftActions || []).map((a, i) => `
      <div data-insp-gact="${i}" style="display:grid;grid-template-columns:34px minmax(0,0.82fr) minmax(0,1.28fr);gap:5px;margin-bottom:6px;align-items:center">
        <input type="text" value="${TikPulse.escapeHtml(a.emoji || '🌹')}" style="width:100%;text-align:center;padding:5px 2px;font-size:12px" />
        <input type="text" value="${TikPulse.escapeHtml(a.giftName)}" placeholder="Gift" style="width:100%;padding:5px 6px;font-size:11.5px" />
        <input type="text" value="${TikPulse.escapeHtml(a.actionLabel)}" placeholder="SC2 Choice" style="width:100%;padding:5px 6px;font-size:11.5px" />
      </div>
    `).join('');
    specificHtml = `
      <div class="insp-section">
        <h4>🌌 StarCraft II Interactive Choices (18 Actions)</h4>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px">
          <button class="btn btn-sm" onclick="simGift('Rose', 1, '🌹')">🦎 Zergling Rush</button>
          <button class="btn btn-sm" onclick="simGift('GG', 1, '🎮')">💣 Baneling Bust</button>
          <button class="btn btn-sm" onclick="simGift('TikTok', 1, '🍺')">🔇 Ghost EMP</button>
          <button class="btn btn-sm" onclick="simGift('Finger Heart', 5, '❤️')">🦅 Mutalisk Flock</button>
          <button class="btn btn-sm" onclick="simGift('Rosa', 10, '🌺')">🌫️ Dark Templar</button>
          <button class="btn btn-sm" onclick="simGift('Doughnut', 30, '🍩')">🐛 Nydus Worm</button>
          <button class="btn btn-sm" onclick="simGift('Hand Hearts', 100, '👗')">🛸 Void Ray Fleet</button>
          <button class="btn btn-sm" onclick="simGift('Sunglasses', 199, '🦊')">🦖 Ultralisk Rampage</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Corgi', 299, '🐶')">☢️ Ghost Tactical Nuke</button>
          <button class="btn btn-sm btn-blue" onclick="simGift('Money Gun', 500, '☢️')">🛸 Carrier Armada</button>
          <button class="btn btn-sm btn-blue" style="grid-column:1/-1" onclick="simGift('Galaxy', 1000, '🌌')">🚀 Battlecruiser Yamato Fleet (Boss)</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Ice Cream Cone', 1, '🍦')">⚡ Calldown MULE</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Heart Me', 1, '🧡')">💉 Stim + Medivac</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Perfume', 20, '🧴')">⏳ Chronoboost x2</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Love-you', 25, '⚒️')">🛡️ Warp-In Zealots</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Cap', 99, '🎩')">🎯 Siege Tank Line</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Paper Crane', 99, '🦢')">🔮 High Templar Storm</button>
          <button class="btn btn-sm btn-green" style="grid-column:1/-1" onclick="simGift('Confetti', 100, '🎉')">💎 Mineral &amp; Vespene Jackpot</button>
        </div>
      </div>
      <div class="insp-section">
        <h4>🎮 StarCraft II 10-Angel vs 10-Devil Controls</h4>
        <div style="display:flex;gap:6px">
          <button class="btn btn-sm btn-blue" style="flex:1.4" onclick="loadGamePreset('sc2');setTimeout(()=>renderModalInspector('sc2'),200)">🌌 Load 20 SC2 Macros</button>
          <button class="btn btn-sm btn-red" style="flex:1" onclick="api('/api/macros/panic',{targetWindow:'StarCraft II'});toast('Emergency F12 Panic Reset: Queue Cleared!')">🛑 Panic Reset</button>
        </div>
        <div id="inspGiftRules">${rulesHtml}</div>
        <button class="btn btn-sm btn-blue" onclick="saveInspectorGiftRules()">Save Rules</button>
      </div>
    `;
  } else if (id === 'pz' || id === 'l4d2' || id === 'silent-hill') {
    const isPz = id === 'pz';
    const isL4d = id === 'l4d2';
    const rulesHtml = (cfg.giftActions || []).map((a, i) => `
      <div data-insp-gact="${i}" style="display:grid;grid-template-columns:34px minmax(0,0.82fr) minmax(0,1.28fr);gap:5px;margin-bottom:6px;align-items:center">
        <input type="text" value="${TikPulse.escapeHtml(a.emoji || '🌹')}" style="width:100%;text-align:center;padding:5px 2px;font-size:12px" />
        <input type="text" value="${TikPulse.escapeHtml(a.giftName)}" placeholder="Gift" style="width:100%;padding:5px 6px;font-size:11.5px" />
        <input type="text" value="${TikPulse.escapeHtml(a.actionLabel)}" placeholder="Monster / Gun" style="width:100%;padding:5px 6px;font-size:11.5px" />
      </div>
    `).join('');
    specificHtml = `
      <div class="insp-section">
        <h4>${isPz ? '🧟 Spawn Zombies, 🤡 Distract &amp; 🔫 Help Me' : isL4d ? '🧟 Spawn L4D2 Zombies &amp; 🔫 Drop Guns' : '🔺 Spawn Monsters &amp; 🔫 Drop Guns'}</h4>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px">
          <button class="btn btn-sm" onclick="simGift('Rose', 1, '🌹')">${isPz ? '🌹 3x Zombies' : isL4d ? '🌹 Hunter + Horde' : '🌹 Lying Figure'}</button>
          <button class="btn btn-sm" onclick="simGift('GG', 1, '🎮')">${isPz ? '🎮 Crawlers + Alarm' : isL4d ? '🎮 Boomer + Smoker' : '🎮 Blackout'}</button>
          <button class="btn btn-sm" onclick="simGift('TikTok', 1, '🍺')">${isPz ? '🍺 100% Drunk + Panic' : '🍺 Drunk'}</button>
          <button class="btn btn-sm" onclick="simGift('Rosa', 10, '🌺')">${isPz ? '🌺 Disarm My Weapon!' : '🌺 Disarm'}</button>
          <button class="btn btn-sm" onclick="simGift('Finger Heart', 5, '❤️')">${isPz ? '❤️ Police Horde' : isL4d ? '❤️ Charger + Jockey' : '❤️ Mannequin'}</button>
          <button class="btn btn-sm" onclick="simGift('Doughnut', 30, '🍩')">${isPz ? '🍩 Firefighter Horde' : isL4d ? '🍩 Crying Witch' : '🍩 Nurse'}</button>
          <button class="btn btn-sm" onclick="simGift('Hand Hearts', 100, '👗')">${isPz ? '👗 Strip Armor/Clothes' : '👗 Strip'}</button>
          <button class="btn btn-sm" onclick="simGift('Sunglasses', 199, '🦊')">${isPz ? '🦊 16x Spiffo Horde' : '🦊 Spiffo'}</button>
          <button class="btn btn-sm btn-blue" onclick="simGift('Galaxy', 1000, '🌌')">${isPz ? '🚁 Helicopter + Horde' : isL4d ? '🌌 TANK BOSS' : '🌌 Pyramid Head'}</button>
          <button class="btn btn-sm btn-red" onclick="simGift('Lion', 29999, '🦁')">${isPz ? '☠️ 40x Boss Apocalypse' : '🦁 Apocalypse'}</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Ice Cream Cone', 1, '🍦')">${isPz ? '⚔️ Katana + Magnum' : isL4d ? '🔫 Magnum + Katana' : '🔫 9mm Handgun'}</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Heart Me', 1, '🧡')">${isPz ? '🍔 Burger + Stamina' : '🧡 Feast'}</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Love-you', 25, '⚒️')">${isPz ? '⚒️ Axe + Sledge + Molotov' : '⚒️ Axe'}</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Cap', 99, '🎩')">${isPz ? '🛡️ Military Armor + Bag' : '🎩 Armor'}</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Paper Crane', 99, '🦢')">${isPz ? '💥 Shotgun + Heal' : isL4d ? '💥 AK-47 + Shotgun' : '💥 12G Shotgun'}</button>
          <button class="btn btn-sm btn-green" onclick="simGift('Corgi', 299, '🐶')">${isPz ? '🔥 M16 + Katana + Cure' : isL4d ? '🔥 M60 + Chainsaw' : '🎯 Hunting Rifle'}</button>
        </div>
        <button class="btn btn-sm btn-green" style="margin-top:4px;width:100%" onclick="simGift('Money Gun', 500, '☢️')">☢️ Tactical Nuke (Wipe All Zombies + Full Heal!)</button>
      </div>
      <div class="insp-section">
        <h4>🎮 Switch Game Preset &amp; Edit Rules</h4>
        <div style="display:flex;gap:5px;margin-bottom:4px">
          <button class="btn btn-sm btn-blue" style="flex:1" onclick="loadGamePreset('pz');setTimeout(()=>renderModalInspector('${id}'),200)">🧟 PZ</button>
          <button class="btn btn-sm" style="flex:1" onclick="loadGamePreset('l4d2');setTimeout(()=>renderModalInspector('${id}'),200)">🧟 L4D2</button>
          <button class="btn btn-sm" style="flex:1" onclick="loadGamePreset('sh2');setTimeout(()=>renderModalInspector('${id}'),200)">🔺 SH2</button>
        </div>
        <div id="inspGiftRules">${rulesHtml}</div>
        <button class="btn btn-sm btn-blue" onclick="saveInspectorGiftRules()">Save Rules</button>
      </div>
    `;
  } else if (id === 'emoji-rain') {
    const r = cfg.emojiRain || { emojis: '🌹 ❤️ 🍩 🌌 🔥 💎', count: 14, size: 44, speed: 1 };
    specificHtml = `
      <div class="insp-section">
        <h4>🌧️ Edit Emoji &amp; Gift Rain</h4>
        <button class="btn btn-sm btn-blue" onclick="simGift('Rose', 10, '🌹');simGift('Galaxy', 100, '🌌')">🌧️ Trigger Emoji Shower Now</button>
        <div class="insp-field">
          <span>Emojis (space-separated)</span>
          <input id="inspRainEmojis" type="text" value="${TikPulse.escapeHtml(r.emojis || '🌹 ❤️ 🍩 🌌 🔥 💎')}" />
        </div>
        <div class="insp-field">
          <span>Emojis per Gift (Count)</span>
          <input id="inspRainCount" type="number" min="3" max="40" value="${r.count || 14}" />
        </div>
        <div class="insp-field">
          <span>Emoji Size (px)</span>
          <input id="inspRainSize" type="number" min="24" max="90" value="${r.size || 44}" />
        </div>
        <div class="insp-field">
          <span>Fall Speed Multiplier</span>
          <input id="inspRainSpeed" type="number" step="0.2" min="0.4" max="3" value="${r.speed || 1}" />
        </div>
        <button class="btn btn-sm btn-blue" onclick="saveInspectorRain()">Save Emoji Rain</button>
      </div>
    `;
  } else if (id === 'alerts') {
    specificHtml = `
      <div class="insp-section">
        <h4>🚨 Test &amp; Edit Alerts + Voice TTS</h4>
        <div style="display:flex;gap:6px">
          <button class="btn btn-sm btn-blue" style="flex:1" onclick="simGift('Rose', 5, '🌹')">Test Gift Alert</button>
          <button class="btn btn-sm" style="flex:1" onclick="simFollow()">Test Follow Alert</button>
        </div>
        <label class="switch-row" style="margin:0"><span>Enable AI Voice (TTS)</span><input id="inspTtsOn" type="checkbox" ${cfg.tts.enabled ? 'checked' : ''} /></label>
        <label class="switch-row" style="margin:0"><span>Read Gifts Out Loud</span><input id="inspTtsGifts" type="checkbox" ${cfg.tts.readGifts ? 'checked' : ''} /></label>
        <label class="switch-row" style="margin:0"><span>Read Chat Out Loud</span><input id="inspTtsChat" type="checkbox" ${cfg.tts.readChat ? 'checked' : ''} /></label>
        <label class="switch-row" style="margin:0"><span>Read Follows Out Loud</span><input id="inspTtsFollows" type="checkbox" ${cfg.tts.readFollows ? 'checked' : ''} /></label>
        <button class="btn btn-sm btn-blue" onclick="saveInspectorTts()">Save Voice Settings</button>
      </div>
    `;
  } else if (id === 'wheel') {
    const slicesHtml = (cfg.wheel.slices || []).map((s, i) => `
      <div class="row" data-insp-slice="${i}" style="margin-bottom:6px">
        <input type="color" value="${s.color || '#2563eb'}" style="width:32px;height:30px;border:none;background:none;padding:0" />
        <input type="text" value="${TikPulse.escapeHtml(s.label)}" style="flex:1;padding:6px" />
      </div>
    `).join('');
    specificHtml = `
      <div class="insp-section">
        <h4>🎡 Edit Casino Spin Wheel</h4>
        <button class="btn btn-sm btn-blue" onclick="spinWheel()">🎡 Spin Wheel Now</button>
        <div class="insp-field">
          <span>Auto-Spin on Gift Name</span>
          <input id="inspWheelGift" type="text" value="${TikPulse.escapeHtml(cfg.wheel.triggerGift || 'Rose')}" />
        </div>
        <div id="inspWheelSlices">${slicesHtml}</div>
        <button class="btn btn-sm btn-blue" onclick="saveInspectorWheel()">Save Wheel Slices</button>
      </div>
    `;
  } else if (id === 'legend') {
    const rulesHtml = (cfg.giftActions || []).map((a, i) => `
      <div data-insp-gact="${i}" style="display:grid;grid-template-columns:34px minmax(0,0.82fr) minmax(0,1.28fr);gap:5px;margin-bottom:6px;align-items:center">
        <input type="text" value="${TikPulse.escapeHtml(a.emoji || '🌹')}" style="width:100%;text-align:center;padding:5px 2px;font-size:12px" />
        <input type="text" value="${TikPulse.escapeHtml(a.giftName)}" placeholder="Gift" style="width:100%;padding:5px 6px;font-size:11.5px" />
        <input type="text" value="${TikPulse.escapeHtml(a.actionLabel)}" placeholder="Monster / Gun" style="width:100%;padding:5px 6px;font-size:11.5px" />
      </div>
    `).join('');
    specificHtml = `
      <div class="insp-section">
        <h4>📜 Edit Attack Me or Help Me Menu</h4>
        <div style="display:flex;gap:5px;margin-bottom:4px">
          <button class="btn btn-sm btn-blue" style="flex:1" onclick="loadGamePreset('pz');setTimeout(()=>renderModalInspector('legend'),200)">🧟 PZ Preset</button>
          <button class="btn btn-sm" style="flex:1" onclick="loadGamePreset('l4d2');setTimeout(()=>renderModalInspector('legend'),200)">🧟 L4D2 Preset</button>
          <button class="btn btn-sm" style="flex:1" onclick="loadGamePreset('sh2');setTimeout(()=>renderModalInspector('legend'),200)">🔺 SH2 Preset</button>
        </div>
        <div id="inspGiftRules">${rulesHtml}</div>
        <button class="btn btn-sm btn-blue" onclick="saveInspectorGiftRules()">Save Gift Menu</button>
      </div>
    `;
  } else if (id === 'goals') {
    const g = cfg.goals;
    specificHtml = `
      <div class="insp-section">
        <h4>🎯 Edit Goal Bars</h4>
        <div class="insp-field"><span>Coin Goal Title &amp; Target</span>
          <div style="display:flex;gap:6px">
            <input id="inspGoalCoinLbl" type="text" value="${TikPulse.escapeHtml(g.coins.label || 'Coin Goal')}" />
            <input id="inspGoalCoinTgt" type="number" value="${g.coins.target}" style="width:95px" />
          </div>
        </div>
        <div class="insp-field"><span>Like Goal Title &amp; Target</span>
          <div style="display:flex;gap:6px">
            <input id="inspGoalLikeLbl" type="text" value="${TikPulse.escapeHtml(g.likes.label || 'Like Goal')}" />
            <input id="inspGoalLikeTgt" type="number" value="${g.likes.target}" style="width:95px" />
          </div>
        </div>
        <div class="insp-field"><span>Follower Goal Title &amp; Target</span>
          <div style="display:flex;gap:6px">
            <input id="inspGoalFolLbl" type="text" value="${TikPulse.escapeHtml(g.follows.label || 'Follower Goal')}" />
            <input id="inspGoalFolTgt" type="number" value="${g.follows.target}" style="width:95px" />
          </div>
        </div>
        <div style="display:flex;gap:6px;margin-top:4px">
          <button class="btn btn-sm" style="flex:1" onclick="resetGoals()">↺ Reset to 0</button>
          <button class="btn btn-sm btn-blue" style="flex:1" onclick="saveInspectorGoals()">Save Goals</button>
        </div>
      </div>
    `;
  } else if (id === 'gift-jar') {
    const fps = Number(cfg.jar.fps) === 30 ? 30 : 60;
    const liquidOn = cfg.jar.liquidFill !== false;
    specificHtml = `
      <div class="insp-section">
        <h4>🏺 Edit Gift Jar</h4>
        <div class="insp-field"><span>Jar Title</span><input id="inspJarTitle" type="text" value="${TikPulse.escapeHtml(cfg.jar.title || 'GIFT JAR')}" /></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
          <div class="insp-field"><span>Current Count</span><input id="inspJarCount" type="number" min="0" value="${appState.jarCount || 0}" /></div>
          <div class="insp-field"><span>Jar Capacity</span><input id="inspJarCap" type="number" min="1" value="${cfg.jar.capacity || 50}" /></div>
        </div>
        <div class="insp-field">
          <span>Physics Frame Rate (Save GPU)</span>
          <select id="inspJarFps">
            <option value="60" ${fps === 60 ? 'selected' : ''}>60 FPS (Ultra Smooth)</option>
            <option value="30" ${fps === 30 ? 'selected' : ''}>30 FPS (Low GPU Mode)</option>
          </select>
        </div>
        <label class="switch-row" style="margin:2px 0">
          <span>Rising Neon Liquid Fill Level</span>
          <input id="inspJarLiquid" type="checkbox" ${liquidOn ? 'checked' : ''} />
        </label>
        <div style="display:flex;gap:6px">
          <button class="btn btn-sm" style="flex:1" onclick="api('/api/jar/set',{delta:10})">+10</button>
          <button class="btn btn-sm" style="flex:1" onclick="resetJar()">🧹 Empty</button>
          <button class="btn btn-sm btn-blue" style="flex:1.4" onclick="saveInspectorJar()">Save Jar</button>
        </div>
      </div>
    `;
  } else if (id === 'leaderboard') {
    const gifters = (appState.topGifters || []).filter((g) => g.coins > 0).slice(0, 5);
    const tappers = (appState.topTappers || []).filter((t) => t.taps > 0).slice(0, 3);
    const gRows = gifters.map((g) => `
      <div style="display:flex;gap:4px;align-items:center;margin-bottom:4px">
        <input type="text" value="${TikPulse.escapeHtml(g.nickname || g.username)}" data-ed-gname="${TikPulse.escapeHtml(g.username || g.nickname)}" style="flex:1;padding:4px 6px;font-size:11.5px" />
        <input type="number" value="${g.coins}" data-ed-gcoins="${TikPulse.escapeHtml(g.username || g.nickname)}" style="width:62px;padding:4px 6px;font-size:11.5px" />
        <button class="btn btn-sm" onclick="editLbEntry('gifter','set',this.parentElement)">✓</button>
        <button class="btn btn-sm btn-red" onclick="deleteLbEntry('gifter','${TikPulse.escapeHtml(g.username || g.nickname)}')">✕</button>
      </div>
    `).join('');
    const tRows = tappers.map((t) => `
      <div style="display:flex;gap:4px;align-items:center;margin-bottom:4px">
        <input type="text" value="${TikPulse.escapeHtml(t.nickname || t.username)}" data-ed-tname="${TikPulse.escapeHtml(t.username || t.nickname)}" style="flex:1;padding:4px 6px;font-size:11.5px" />
        <input type="number" value="${t.taps}" data-ed-ttaps="${TikPulse.escapeHtml(t.username || t.nickname)}" style="width:62px;padding:4px 6px;font-size:11.5px" />
        <button class="btn btn-sm" onclick="editLbEntry('tapper','set',this.parentElement)">✓</button>
        <button class="btn btn-sm btn-red" onclick="deleteLbEntry('tapper','${TikPulse.escapeHtml(t.username || t.nickname)}')">✕</button>
      </div>
    `).join('');
    specificHtml = `
      <div class="insp-section">
        <h4>🏆 Edit Top 5 Gifters</h4>
        ${gRows || '<div style="font-size:11px;color:#94a3b8;margin-bottom:4px">No gifters yet</div>'}
        <div style="display:flex;gap:4px;margin-top:4px">
          <input id="addGifterName" type="text" placeholder="Name" style="flex:1;padding:4px 6px;font-size:11.5px" />
          <input id="addGifterCoins" type="number" placeholder="Coins" style="width:64px;padding:4px 6px;font-size:11.5px" />
          <button class="btn btn-sm btn-blue" onclick="addLbEntry('gifter')">+ Add</button>
        </div>
        <button class="btn btn-sm btn-red" style="margin-top:6px;width:100%" onclick="clearLb('gifter')">Clear All Gifters</button>
      </div>
      <div class="insp-section">
        <h4>❤️ Edit Top 3 Tap-Tapers</h4>
        ${tRows || '<div style="font-size:11px;color:#94a3b8;margin-bottom:4px">No tap-tapers yet</div>'}
        <div style="display:flex;gap:4px;margin-top:4px">
          <input id="addTapperName" type="text" placeholder="Name" style="flex:1;padding:4px 6px;font-size:11.5px" />
          <input id="addTapperTaps" type="number" placeholder="Taps" style="width:64px;padding:4px 6px;font-size:11.5px" />
          <button class="btn btn-sm btn-blue" onclick="addLbEntry('tapper')">+ Add</button>
        </div>
        <button class="btn btn-sm btn-red" style="margin-top:6px;width:100%" onclick="clearLb('tapper')">Clear All Tap-Tapers</button>
      </div>
    `;
  } else if (id === 'last-x') {
    const lx = appState.lastX || {};
    specificHtml = `
      <div class="insp-section">
        <h4>⚡ Edit Last X Tiles</h4>
        <div class="insp-field"><span>Last Gifter</span><input id="lxGifter" type="text" value="${TikPulse.escapeHtml(lx.gifter?.nickname || '')}" placeholder="Name" /></div>
        <div class="insp-field"><span>Last Follower</span><input id="lxFollower" type="text" value="${TikPulse.escapeHtml(lx.follower?.nickname || '')}" placeholder="Name" /></div>
        <div class="insp-field"><span>Last Sharer</span><input id="lxSharer" type="text" value="${TikPulse.escapeHtml(lx.sharer?.nickname || '')}" placeholder="Name" /></div>
        <div class="insp-field"><span>Last Liker</span><input id="lxLiker" type="text" value="${TikPulse.escapeHtml(lx.liker?.nickname || '')}" placeholder="Name" /></div>
        <button class="btn btn-sm btn-blue" style="margin-top:4px;width:100%" onclick="saveInspectorLastX()">Save Last X</button>
      </div>
    `;
  } else {
    specificHtml = `
      <div class="insp-section">
        <h4>⚡ Quick Test &amp; Reset</h4>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
          <button class="btn btn-sm" onclick="simRandomGifter()">+ Test Random Gifter</button>
          <button class="btn btn-sm" onclick="simFollow()">+ Test Follower</button>
          <button class="btn btn-sm" onclick="simLike(25)">+ Test Liker</button>
          <button class="btn btn-sm btn-blue" onclick="api('/api/simulate/chat',{username:'VIP_Fan',comment:'OMAY stream is fire!! 🔥🌹'})">+ Test Chat</button>
        </div>
        <button class="btn btn-sm btn-red" style="margin-top:4px" onclick="resetAllStats()">↺ Reset Top 1–5 &amp; Test Data</button>
      </div>
    `;
  }

  box.innerHTML = specificHtml + audioHtml;
}

// Inspector Save Actions
window.saveInspectorAudio = async (id) => {
  const enabled = document.getElementById('inspAudioOn').checked;
  const preset = document.getElementById('inspAudioPreset').value;
  const volume = parseFloat(document.getElementById('inspAudioVol').value) || 0.8;
  const existing = (appState.config.overlayAudio && appState.config.overlayAudio[id]) || {};
  await api('/api/config', { overlayAudio: { [id]: { ...existing, enabled, preset, volume } } });
  toast('Overlay audio saved!');
};

window.testInspectorAudio = (id) => {
  const preset = document.getElementById('inspAudioPreset').value;
  const volume = parseFloat(document.getElementById('inspAudioVol').value) || 0.8;
  const existing = (appState?.config?.overlayAudio && appState.config.overlayAudio[id]) || {};
  if (existing.customUrl) {
    const a = new Audio(existing.customUrl);
    a.volume = volume;
    a.play();
  } else {
    TikPulse.playSound(preset, volume);
  }
};

window.uploadOverlayAudio = (id, input) => {
  const file = input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async () => {
    toast('Uploading audio...');
    const res = await api('/api/upload-audio', { overlayId: id, fileName: file.name, dataUrl: reader.result });
    if (res.ok) {
      toast(`Uploaded ${file.name}!`);
      setTimeout(() => renderModalInspector(id), 300);
    } else {
      toast(res.error || 'Upload failed');
    }
  };
  reader.readAsDataURL(file);
};

window.clearCustomAudio = async (id) => {
  await api('/api/config', { overlayAudio: { [id]: { customUrl: '', customName: '' } } });
  toast('Reverted to built-in sound preset');
  setTimeout(() => renderModalInspector(id), 250);
};

// --- Live Session Analytics (PHP/USD Payout), Event Simulator & Live Event Log ---
window.updateSessionAnalytics = () => {
  const s = appState || {};
  const coins = Number(s.totalCoins) || 0;
  const rate = Math.max(1, Number(document.getElementById('phpRateInput')?.value) || 58);
  const usd = coins * 0.005;
  const php = usd * rate;
  const gifters = Object.values(s.gifters || {});
  const totalGifts = gifters.reduce((sum, g) => sum + (Number(g.count) || 0), 0);

  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt('anPayoutPhp', `PHP ${php.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);
  setTxt('anPayoutUsd', `$${usd.toFixed(2)} USD (~$0.005 / coin)`);
  setTxt('anTotalCoins', coins.toLocaleString());
  setTxt('anGiftCount', `${totalGifts.toLocaleString()} gifts received`);
  setTxt('anUniqueGifters', gifters.length.toLocaleString());
  setTxt('anNewFollows', `${Number(s.totalFollows || 0).toLocaleString()} new follows`);
  setTxt('anTotalLikes', Number(s.totalLikes || 0).toLocaleString());
  setTxt('anViewers', `${Number(s.viewerCount || 0).toLocaleString()} live viewers`);
};

window.appendLiveEventLog = (text, tone = '') => {
  const feed = document.getElementById('liveEventFeed');
  if (!feed) return;
  if (feed.children.length === 1 && feed.firstElementChild.textContent.includes('Waiting for live')) {
    feed.innerHTML = '';
  }
  const t = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const row = document.createElement('div');
  row.style.cssText = 'display:flex;justify-content:space-between;gap:8px;padding:4px 7px;border-radius:6px;background:rgba(255,255,255,0.04);border-left:2px solid ' + (tone === 'troll' ? '#f87171' : tone === 'help' ? '#34d399' : '#38bdf8');
  row.innerHTML = `<span style="color:#e2e8f0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${TikPulse.escapeHtml(text)}</span><span style="color:#64748b;font-size:10px;flex-shrink:0">${t}</span>`;
  feed.prepend(row);
  while (feed.children.length > 40) feed.removeChild(feed.lastChild);
};

window.clearLiveEventLog = () => {
  const feed = document.getElementById('liveEventFeed');
  if (feed) feed.innerHTML = '<div style="opacity:0.6">Log cleared. Waiting for events...</div>';
};

window.sendCustomSimGift = () => {
  const username = (document.getElementById('simUserInp')?.value || 'TestViewer').trim();
  const giftName = (document.getElementById('simGiftInp')?.value || 'Rose').trim();
  const repeatCount = Math.max(1, Number(document.getElementById('simQtyInp')?.value) || 1);
  const diamondCount = Math.max(1, Number(document.getElementById('simCoinsInp')?.value) || 1);
  api('/api/simulate/gift', { username, giftName, diamondCount, repeatCount });
  toast(`Simulated ${giftName} ×${repeatCount} (${diamondCount * repeatCount}c)`);
};

window.copySessionRecap = () => {
  const s = appState || {};
  const coins = Number(s.totalCoins) || 0;
  const rate = Math.max(1, Number(document.getElementById('phpRateInput')?.value) || 58);
  const php = (coins * 0.005 * rate).toFixed(2);
  const gifters = Object.keys(s.gifters || {}).length;
  const txt = `OMAY Live Recap | Coins: ${coins} (~PHP ${php}) | Gifters: ${gifters} | Likes: ${s.totalLikes || 0} | Follows: ${s.totalFollows || 0}`;
  navigator.clipboard?.writeText(txt).then(() => toast('Session recap copied!'));
};

// Global Pro Streamer Keyboard Shortcuts (when not typing in an input)
document.addEventListener('keydown', (e) => {
  const tag = (e.target && e.target.tagName || '').toUpperCase();
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (!e.altKey) return;
  const k = e.key.toLowerCase();
  if (k === 'm') {
    e.preventDefault();
    if (typeof toggleMacroArm === 'function') toggleMacroArm();
  } else if (k === 'p') {
    e.preventDefault();
    api('/api/macros/panic', { targetWindow: 'Active Window' });
    toast('Emergency Stop: Macro queue cleared!');
  } else if (k >= '1' && k <= '6') {
    const pages = ['overlays', 'games', 'settings', 'sounds', 'gifts', 'streamers'];
    const targetBtn = document.querySelector(`.sb-item[data-page="${pages[Number(k) - 1]}"]`);
    if (targetBtn) { e.preventDefault(); targetBtn.click(); }
  }
});

setInterval(() => { if (typeof updateSessionAnalytics === 'function') updateSessionAnalytics(); }, 1500);

window.rbUploadMp3 = (idx) => {
  const inp = document.createElement('input');
  inp.type = 'file';
  inp.accept = 'audio/*';
  inp.onchange = () => {
    const file = inp.files && inp.files[0];
    if (!file) return;
    if (file.size > 6 * 1024 * 1024) { toast('Audio must be under 6 MB'); return; }
    const reader = new FileReader();
    reader.onload = async () => {
      const res = await api('/api/upload-audio', {
        overlayId: 'gift_rule_' + idx,
        fileName: file.name,
        dataUrl: reader.result
      });
      if (res && res.ok && res.url) {
        const existing = Array.isArray(appState.config.giftActions) ? [...appState.config.giftActions] : [];
        if (existing[idx]) {
          existing[idx].customSoundUrl = res.url;
          existing[idx].customSoundName = file.name;
          await api('/api/config', { giftActions: existing });
          renderModalInspector('broadcast-hud');
          toast(`Attached ${file.name}!`);
        }
      } else {
        toast('Audio upload failed');
      }
    };
    reader.readAsDataURL(file);
  };
  inp.click();
};

window.rbExportProfile = () => {
  const profile = {
    version: 1,
    exportedAt: new Date().toISOString(),
    giftActions: appState?.config?.giftActions || [],
    goals: appState?.config?.goals || {},
    macros: appState?.config?.macros || {}
  };
  const blob = new Blob([JSON.stringify(profile, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `omay-tiktok-profile-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  toast('Profile exported!');
};

window.rbImportProfile = () => {
  const inp = document.createElement('input');
  inp.type = 'file';
  inp.accept = '.json,application/json';
  inp.onchange = () => {
    const file = inp.files && inp.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (!Array.isArray(parsed.giftActions)) throw new Error('Missing giftActions');
        const payload = { giftActions: parsed.giftActions };
        if (parsed.goals) payload.goals = parsed.goals;
        if (parsed.macros) payload.macros = parsed.macros;
        await api('/api/config', payload);
        renderEditors(appState.config);
        renderModalInspector('broadcast-hud');
        toast(`Imported ${parsed.giftActions.length} rules!`);
      } catch (e) {
        toast('Invalid profile JSON');
      }
    };
    reader.readAsText(file);
  };
  inp.click();
};

window.rbAddRule = async () => {
  const existing = Array.isArray(appState.config.giftActions) ? [...appState.config.giftActions] : [];
  existing.unshift({
    enabled: true, side: 'neutral', triggerType: 'gift', emoji: '🎁',
    giftName: 'Rose', coins: 1, actionLabel: 'Custom Alert',
    sound: 'chime', ttsText: 'Thank you {user} for {gift}!',
    command: '', macroKey: '', perGift: true, gapMs: 150, firedCount: 0
  });
  await api('/api/config', { giftActions: existing });
  renderModalInspector('broadcast-hud');
  toast('Added new rule!');
};

window.rbDeleteRule = async (idx) => {
  const existing = Array.isArray(appState.config.giftActions) ? [...appState.config.giftActions] : [];
  existing.splice(idx, 1);
  await api('/api/config', { giftActions: existing });
  renderModalInspector('broadcast-hud');
  toast('Rule deleted');
};

window.rbSaveRules = async () => {
  const rows = [...document.querySelectorAll('#rbContainer .rb-row')];
  const existing = appState.config.giftActions || [];
  const updated = rows.map((r, i) => {
    const base = existing[i] || { enabled: true, triggerType: 'gift', emoji: '🎁', perGift: true, gapMs: 150, firedCount: 0 };
    const cmdOrMacro = r.querySelector('.rb-cmd').value.trim();
    const isMacro = /^(MOUSE|SHIELD|WAIT|TYPE|CHEAT|SPACE|CTRL|ALT|SHIFT|[A-Z0-9]+:\d+)/i.test(cmdOrMacro);
    return {
      ...base,
      giftName: r.querySelector('.rb-gift').value.trim() || 'Rose',
      coins: Math.max(1, Number(r.querySelector('.rb-coins').value) || 1),
      side: r.querySelector('.rb-side').value || 'neutral',
      actionLabel: r.querySelector('.rb-label').value.trim() || 'Custom Alert',
      sound: r.querySelector('.rb-sound').value || 'chime',
      ttsText: r.querySelector('.rb-tts').value.trim(),
      command: isMacro ? (base.command || '') : cmdOrMacro,
      macroKey: isMacro ? cmdOrMacro : ''
    };
  });
  await api('/api/config', { giftActions: updated });
  renderEditors(appState.config);
  toast('All rules saved live!');
};

window.saveInspectorGiftRules = async () => {
  const rows = [...document.querySelectorAll('#inspGiftRules .row')];
  const existing = appState.config.giftActions || [];
  const updated = rows.map((r, i) => {
    const inputs = r.querySelectorAll('input');
    return {
      ...(existing[i] || {}),
      emoji: inputs[0].value.trim() || '🌹',
      giftName: inputs[1].value.trim() || 'Rose',
      actionLabel: inputs[2].value.trim() || 'Action'
    };
  });
  await api('/api/config', { giftActions: updated });
  renderEditors(appState.config);
  toast('Rules updated live!');
};

window.saveInspectorRain = async () => {
  const emojiRain = {
    emojis: document.getElementById('inspRainEmojis').value.trim() || '🌹 ❤️ 🍩 🌌 🔥',
    count: Number(document.getElementById('inspRainCount').value) || 14,
    size: Number(document.getElementById('inspRainSize').value) || 44,
    speed: Number(document.getElementById('inspRainSpeed').value) || 1
  };
  await api('/api/config', { emojiRain });
  toast('Emoji Rain updated live!');
  document.getElementById('previewFrame').src = `${currentPreviewUrl}?preview=1&v=${Date.now()}`;
};

window.saveInspectorTts = async () => {
  await api('/api/config', {
    tts: {
      enabled: document.getElementById('inspTtsOn').checked,
      readGifts: document.getElementById('inspTtsGifts').checked,
      readChat: document.getElementById('inspTtsChat').checked,
      readFollows: document.getElementById('inspTtsFollows').checked
    }
  });
  toast('Voice settings updated live!');
};

window.saveInspectorWheel = async () => {
  const rows = [...document.querySelectorAll('#inspWheelSlices .row')];
  const existing = appState.config.wheel.slices || [];
  const slices = rows.map((r, i) => {
    const inputs = r.querySelectorAll('input');
    return { ...(existing[i] || {}), color: inputs[0].value, label: inputs[1].value.trim() || 'Slice' };
  });
  const triggerGift = document.getElementById('inspWheelGift').value.trim();
  await api('/api/config', { wheel: { triggerGift, slices } });
  toast('Wheel slices updated live!');
};

window.saveInspectorGoals = async () => {
  await api('/api/config', {
    goals: {
      coins: { label: document.getElementById('inspGoalCoinLbl').value.trim() || 'Coin Goal', target: Number(document.getElementById('inspGoalCoinTgt').value) || 500 },
      likes: { label: document.getElementById('inspGoalLikeLbl').value.trim() || 'Like Goal', target: Number(document.getElementById('inspGoalLikeTgt').value) || 5000 },
      follows: { label: document.getElementById('inspGoalFolLbl').value.trim() || 'Follower Goal', target: Number(document.getElementById('inspGoalFolTgt').value) || 50 }
    }
  });
  toast('Goals updated live!');
};

window.addZtGiftRow = () => {
  const list = document.getElementById('inspZtGiftList');
  if (!list) return;
  const row = document.createElement('div');
  row.setAttribute('data-zt-row', 'new');
  row.style.cssText = 'display:grid;grid-template-columns:minmax(0,1fr) 44px 66px 76px 52px 24px;gap:4px;margin-bottom:5px;align-items:center';
  row.innerHTML = `
    <input type="text" value="Finger Heart" placeholder="Gift" style="width:100%;padding:4px 5px;font-size:11px" />
    <input type="number" value="5" min="1" style="width:100%;padding:4px 4px;font-size:11px" />
    <select style="width:100%;padding:4px 2px;font-size:10.5px"><option value="forward">Push +</option><option value="back">Back −</option></select>
    <select style="width:100%;padding:4px 2px;font-size:10.5px"><option value="sportscar">Sports Car</option><option value="bike">Nitro Bike</option><option value="monster">Monster</option><option value="hypercar">Hypercar</option><option value="suv">SUV</option><option value="bus">Bus</option><option value="bulldozer">Dozer</option><option value="tank">Tank</option></select>
    <input type="number" value="100" min="10" step="10" style="width:100%;padding:4px 4px;font-size:11px" />
    <button class="btn btn-sm btn-red" style="padding:3px 0" onclick="this.parentElement.remove()">✕</button>
  `;
  list.appendChild(row);
};

window.saveInspectorZt = async () => {
  const rows = [...document.querySelectorAll('#inspZtGiftList [data-zt-row]')];
  const gifts = rows.map((r) => {
    const inputs = r.querySelectorAll('input');
    const selects = r.querySelectorAll('select');
    return {
      name: inputs[0].value.trim() || 'Rose',
      coins: Math.max(1, Number(inputs[1].value) || 1),
      dir: selects[0].value === 'back' ? 'back' : 'forward',
      vehicle: selects[1].value || 'car',
      amount: Math.max(10, Number(inputs[2].value) || 60)
    };
  });
  await api('/api/config', {
    zombieTsunami: {
      title: document.getElementById('inspZtTitle')?.value.trim() || 'GOAL FLAG RACE',
      goal: Math.max(100, Number(document.getElementById('inspZtGoal')?.value) || 1000),
      winGoal: Math.max(1, Number(document.getElementById('inspZtWinGoal')?.value) || 5),
      autoRestart: !!document.getElementById('inspZtAuto')?.checked,
      showLegend: document.getElementById('inspZtLegend')?.checked !== false,
      soundEnabled: document.getElementById('inspZtSound')?.checked !== false,
      gifts
    }
  });
  toast('Goal Flag Race rules & vehicles synced live!');
};

window.saveInspectorJar = async () => {
  const newCount = Number(document.getElementById('inspJarCount')?.value);
  await api('/api/config', {
    jar: {
      title: document.getElementById('inspJarTitle').value.trim() || 'GIFT JAR',
      capacity: Number(document.getElementById('inspJarCap').value) || 50,
      fps: Number(document.getElementById('inspJarFps')?.value) === 30 ? 30 : 60,
      liquidFill: document.getElementById('inspJarLiquid')?.checked !== false
    }
  });
  if (!isNaN(newCount) && newCount >= 0) {
    await api('/api/jar/set', { count: newCount });
  }
  toast('Gift Jar updated live!');
};

window.editLbEntry = async (kind, action, rowEl) => {
  const inputs = rowEl.querySelectorAll('input');
  const origKey = inputs[0].dataset.edGname || inputs[0].dataset.edTname || inputs[0].value;
  await api('/api/leaderboard/edit', {
    kind,
    action,
    username: origKey,
    nickname: inputs[0].value.trim(),
    value: Number(inputs[1].value) || 0
  });
  toast('Leaderboard updated!');
  setTimeout(() => renderModalInspector('leaderboard'), 150);
};

window.deleteLbEntry = async (kind, username) => {
  await api('/api/leaderboard/edit', { kind, action: 'delete', username });
  toast('Removed entry!');
  setTimeout(() => renderModalInspector('leaderboard'), 150);
};

window.addLbEntry = async (kind) => {
  const name = document.getElementById(kind === 'tapper' ? 'addTapperName' : 'addGifterName').value.trim();
  const value = Number(document.getElementById(kind === 'tapper' ? 'addTapperTaps' : 'addGifterCoins').value) || 0;
  if (!name || value <= 0) return toast('Enter name and amount > 0');
  await api('/api/leaderboard/edit', { kind, action: 'set', username: name, nickname: name, value });
  toast('Added to leaderboard!');
  setTimeout(() => renderModalInspector('leaderboard'), 150);
};

window.clearLb = async (kind) => {
  await api('/api/leaderboard/edit', { kind, action: 'clear' });
  toast('Cleared!');
  setTimeout(() => renderModalInspector('leaderboard'), 150);
};

window.saveInspectorLastX = async () => {
  await api('/api/lastx/set', { slot: 'gifter', nickname: document.getElementById('lxGifter').value.trim(), detail: '🌹 Gift' });
  await api('/api/lastx/set', { slot: 'follower', nickname: document.getElementById('lxFollower').value.trim(), detail: 'New Follower' });
  await api('/api/lastx/set', { slot: 'sharer', nickname: document.getElementById('lxSharer').value.trim(), detail: 'Shared LIVE' });
  await api('/api/lastx/set', { slot: 'liker', nickname: document.getElementById('lxLiker').value.trim(), detail: '❤️ Taps' });
  toast('Last X updated live!');
};

window.saveInspectorWin = async () => {
  const title = document.getElementById('inspWinTitle')?.value.trim() || 'WIN GOAL';
  const curWin = Number(document.getElementById('inspWinCurrent')?.value);
  const mode = document.getElementById('inspWinMode').value;
  const target = Number(document.getElementById('inspWinTarget').value) || 30;
  const joinDelta = Number(document.getElementById('inspWinJoin').value) || 1;
  const heartMeDelta = Number(document.getElementById('inspWinHeart').value) || 5;
  const followDelta = Number(document.getElementById('inspWinFollow').value) || -1;
  await api('/api/config', {
    win: { title, mode, target, joinDelta, checkinDelta: joinDelta, heartMeDelta, followDelta }
  });
  if (!isNaN(curWin)) {
    await api('/api/win', { set: curWin });
  }
  toast('Saved +/- Win rules & score!');
};

window.setTimerPreset = async (totalSec) => {
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const hEl = document.getElementById('inspTimeH');
  const mEl = document.getElementById('inspTimeM');
  const sEl = document.getElementById('inspTimeS');
  if (hEl) hEl.value = hrs;
  if (mEl) mEl.value = mins;
  if (sEl) sEl.value = secs;
  const minCfgEl = document.getElementById('cfgTimerInitMin');
  if (minCfgEl) minCfgEl.value = Math.round(totalSec / 60);

  await api('/api/config', { timer: { initialSeconds: totalSec, tapOffset: 0 } });
  await api('/api/timer', { action: 'reset', seconds: totalSec });
  toast(`Timer set to ${TikPulse.formatTime(totalSec)}!`);
};

window.applyCustomTimerTime = async () => {
  const h = Math.max(0, Number(document.getElementById('inspTimeH')?.value) || 0);
  const m = Math.max(0, Number(document.getElementById('inspTimeM')?.value) || 0);
  const s = Math.max(0, Number(document.getElementById('inspTimeS')?.value) || 0);
  const totalSec = Math.max(1, h * 3600 + m * 60 + s);
  await window.setTimerPreset(totalSec);
};

window.saveInspectorTimer = async () => {
  const tapVal = parseFloat(document.getElementById('inspTimerTap').value);
  const h = Math.max(0, Number(document.getElementById('inspTimeH')?.value) || 0);
  const m = Math.max(0, Number(document.getElementById('inspTimeM')?.value) || 0);
  const s = Math.max(0, Number(document.getElementById('inspTimeS')?.value) || 0);
  const totalSec = h * 3600 + m * 60 + s;
  const timerPatch = {
    title: document.getElementById('inspTimerTitle').value.trim() || 'SUBATHON TIMER',
    secondsPerTap: isNaN(tapVal) ? -0.5 : tapVal,
    secondsPerCoin: Number(document.getElementById('inspTimerCoin').value) || 0,
    secondsPerFollow: Number(document.getElementById('inspTimerFol').value) || 0
  };
  if (totalSec > 0) timerPatch.initialSeconds = totalSec;
  await api('/api/config', { timer: timerPatch });
  toast('Timer rules saved!');
};

// Connect / Disconnect (with Pre-Stream Standby Mode so you can set up before clicking Go LIVE!)
let clientStandbyTimer = null;
let clientStandbyUser = '';

function setStandbyUi(username) {
  clientStandbyUser = username;
  const dot = document.getElementById('statusDot');
  const sbDot = document.getElementById('sbDot');
  const text = document.getElementById('statusText');
  if (dot) dot.className = 'dot connecting';
  if (sbDot) sbDot.className = 'dot connecting';
  if (text) text.textContent = `Standby @${username}`;
  const sbTitle = document.getElementById('sbStatusTitle');
  const sbSub = document.getElementById('sbStatusSub');
  if (sbTitle) sbTitle.textContent = `Standby: @${username}`;
  if (sbSub) sbSub.textContent = `Auto-connects when you press Go LIVE`;
  const discBtn = document.getElementById('disconnectBtn');
  if (discBtn) discBtn.style.display = 'inline-flex';
}

document.getElementById('connectBtn').onclick = async () => {
  const raw = document.getElementById('usernameInput').value.trim() || 'rondavidin';
  const username = raw.replace(/^@/, '').trim();
  document.getElementById('usernameInput').value = `@${username}`;
  await api('/api/config', { tiktokUsername: username });

  toast(`Arming @${username}...`);
  const res = await api('/api/connect', { username });
  if (res.ok && res.state?.connected) {
    clearInterval(clientStandbyTimer);
    clientStandbyUser = '';
    toast(`Connected LIVE to @${username}!`);
  } else if (res.error && res.error.includes('Permission required')) {
    clearInterval(clientStandbyTimer);
    clientStandbyUser = '';
    toast(res.error);
  } else {
    // User is setting up before clicking Go LIVE in TikTok LIVE Studio -> Enter Standby Auto-Connect mode!
    setStandbyUi(username);
    toast(`@${username} saved on Standby! Will auto-connect when you click Go LIVE.`);
    clearInterval(clientStandbyTimer);
    clientStandbyTimer = setInterval(async () => {
      if (!clientStandbyUser || appState?.connected) {
        clearInterval(clientStandbyTimer);
        return;
      }
      const r = await api('/api/connect', { username: clientStandbyUser });
      if (r.ok && r.state?.connected) {
        clearInterval(clientStandbyTimer);
        clientStandbyUser = '';
        toast(`LIVE detected! Connected to @${username}!`);
      }
    }, 8000);
  }
};

document.getElementById('disconnectBtn').onclick = async () => {
  clearInterval(clientStandbyTimer);
  clientStandbyUser = '';
  await api('/api/disconnect');
  toast('Disconnected');
};

// Simulator
const TEST_VIEWERS = ['VIP_Legend', 'SilentHunter', 'RoseQueen', 'PyramidSlayer', 'OutlawKing'];
let testViewerIdx = 0;

window.simRandomGifter = () => {
  const username = TEST_VIEWERS[testViewerIdx % TEST_VIEWERS.length];
  testViewerIdx++;
  const coins = [5, 15, 30, 99, 250][testViewerIdx % 5];
  return api('/api/simulate/gift', { username, repeatCount: 1, giftName: 'Rose', diamondCount: coins, emoji: '🌹' });
};

window.simGift = (giftName, diamondCount, emoji) =>
  api('/api/simulate/gift', { username: 'VIP_Viewer', repeatCount: 1, giftName, diamondCount, emoji });
window.simFollow = () => api('/api/simulate/follow', { username: 'NewFollower' });
window.simLike = (likeCount) => api('/api/simulate/like', { username: 'TapHero', likeCount });
window.spinWheel = () => api('/api/wheel/spin', { triggeredBy: 'VIP_Viewer' });
window.resetJar = () => api('/api/jar/reset');
window.timerCmd = (action, seconds) => api('/api/timer', { action, seconds });
window.resetGoals = () => api('/api/goals/reset');

window.resetAllStats = async () => {
  await api('/api/config', { statsResetAt: Date.now() });
  await api('/api/goals/reset');
  await api('/api/jar/reset');
  toast('Reset Top Gifters, Streak, Goals & Jar to 0!');
};

function detectActivePreset(cfg) {
  const firstCmd = String(cfg?.giftActions?.[0]?.command || '').toLowerCase();
  if (firstCmd.startsWith('ffs_')) return 'ffs';
  if (firstCmd.startsWith('zh_')) return 'zh';
  if (firstCmd.startsWith('sc2_')) return 'sc2';
  if (firstCmd.startsWith('l4d2_')) return 'l4d2';
  if (firstCmd.includes('sh2')) return 'sh2';
  if (firstCmd === 'spawn_cowboy' || firstCmd === 'spawn_wolf') return 'rdr2';
  return 'pz';
}

let macroFilterType = 'all';
window.setMacroFilterType = (t) => {
  macroFilterType = t;
  document.querySelectorAll('#macroTypeTabs .coin-tab').forEach((b) => b.classList.toggle('active', b.dataset.mtype === t));
  renderEditors(appState?.config);
};

window.fireDirectMacro = async (key) => {
  const k = String(key || '').trim().toUpperCase();
  if (!k) return toast('Enter a Macro Key first (e.g. 1, SPACE, MINUS)');
  const targetWindow = document.getElementById('macroTargetWindow')?.value || 'BlueStacks';
  const res = await api('/api/macros/test', { key: k, targetWindow });
  toast(res && res.ok ? `Sent [${k}] → ${targetWindow}` : `Invalid key: ${k}`);
};

window.exportMacroRules = () => {
  const list = readGiftActions();
  const blob = new Blob([JSON.stringify(list, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'omay-macro-rules.json';
  a.click();
  toast('Exported omay-macro-rules.json!');
};

function updateActivePresetButtons(cfg) {
  const active = detectActivePreset(cfg);
  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.classList.toggle('btn-blue', btn.dataset.preset === active);
  });
}

// Main Settings & Macros Table Editors
function renderEditors(cfg) {
  if (!cfg) return;
  sanitizeBrokenEmojis(cfg);
  updateActivePresetButtons(cfg);

  // Macros Armed & Target Window UI sync
  const armBtn = document.getElementById('macroArmBtn');
  const armDot = document.getElementById('macroArmDot');
  const armTxt = document.getElementById('macroArmText');
  const armed = !!(cfg.macros && cfg.macros.armed);
  if (armBtn && armDot && armTxt) {
    armBtn.classList.toggle('armed', armed);
    armDot.className = armed ? 'dot live' : 'dot';
    armTxt.textContent = armed ? 'Macros Armed' : 'Macros Disarmed';
  }
  const targetSel = document.getElementById('macroTargetWindow');
  if (targetSel && cfg.macros?.targetWindow) {
    targetSel.value = cfg.macros.targetWindow;
  }

  // Games & Macros Table
  const macrosBody = document.getElementById('giftActionsTable');
  if (macrosBody) {
    const allRules = cfg.giftActions || [];
    const q = (document.getElementById('macroFilterInput')?.value || '').trim().toLowerCase();
    document.getElementById('badgeMacros').textContent = allRules.length;
    macrosBody.innerHTML = allRules.map((a, i) => {
      const tType = a.triggerType || 'gift';
      if (macroFilterType !== 'all' && tType !== macroFilterType) return '';
      if (q && !(a.giftName || '').toLowerCase().includes(q) && !(a.actionLabel || '').toLowerCase().includes(q) && !(a.macroKey || '').toLowerCase().includes(q)) return '';
      const imgHtml = tType === 'likes' ? '❤️' : tType === 'follow' ? '👤' : (window.TikPulse?.giftIconHtml ? TikPulse.giftIconHtml(a.giftName, a.emoji, 28) : (a.emoji || '🎁'));
      const simCall = tType === 'likes'
        ? `simLike(${a.everyLikes || 100})`
        : tType === 'follow'
          ? `simFollow()`
          : `simGift('${TikPulse.escapeHtml(a.giftName).replace(/'/g, "\\'")}', ${a.coins || 1}, '${TikPulse.escapeHtml(a.emoji || '🌹').replace(/'/g, "\\'")}')`;
      return `
        <tr data-macro-row="${i}" data-trigger-type="${tType}">
          <td style="width:46px;text-align:center">
            <input type="checkbox" ${a.enabled !== false ? 'checked' : ''} style="width:16px;height:16px;cursor:pointer" />
          </td>
          <td>
            <div style="display:flex;align-items:center;gap:8px">
              <div style="cursor:pointer;display:grid;place-items:center;width:30px;height:30px" title="Click to pick from TikTok Catalog" onclick="openGiftCatalogModal(${i})">${imgHtml}</div>
              <input type="text" value="${TikPulse.escapeHtml(a.emoji || '🌹')}" style="width:38px;text-align:center" />
              <input type="text" value="${TikPulse.escapeHtml(a.giftName)}" style="width:135px;font-weight:700" />
            </div>
          </td>
          <td><input type="text" value="${TikPulse.escapeHtml(a.actionLabel)}" style="width:190px" /></td>
          <td><input type="text" value="${TikPulse.escapeHtml(a.command || '')}" style="width:125px;font-family:Consolas,monospace" /></td>
          <td><input type="text" value="${TikPulse.escapeHtml(a.macroKey || '')}" placeholder="1..9" style="width:76px;text-align:center;font-family:Consolas,monospace;font-weight:800;color:var(--cyan)" /></td>
          <td style="font-family:Consolas,monospace;color:var(--text-dim);text-align:center">${Number(a.firedCount) || 0}x</td>
          <td>
            <div style="display:flex;gap:5px">
              <button class="btn btn-sm" onclick="fireDirectMacro(this.closest('tr').querySelectorAll('input')[5].value)" title="Press this key directly">⌨ Key</button>
              <button class="btn btn-sm btn-blue" onclick="${simCall}" title="Simulate trigger">▶ Sim</button>
              <button class="btn btn-sm btn-red" onclick="removeGiftAction(${i})">🗑</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  const wheelEl = document.getElementById('wheelTriggerGift');
  if (wheelEl && cfg.wheel) wheelEl.value = cfg.wheel.triggerGift || '';
  const wheelListEl = document.getElementById('wheelSlicesList');
  if (wheelListEl && cfg.wheel) {
    wheelListEl.innerHTML = (cfg.wheel.slices || []).map((s, i) => `
    <div class="row">
      <input type="color" value="${s.color || '#2563eb'}" style="width:34px;height:32px;border:none;background:none;padding:0" />
      <input type="text" value="${TikPulse.escapeHtml(s.label)}" style="flex:1" />
      <input type="text" value="${TikPulse.escapeHtml(s.action || '')}" style="width:120px" />
      <button class="btn btn-sm btn-red" onclick="removeWheelSlice(${i})">✕</button>
    </div>
  `).join('');
  }

  if (cfg.timer) {
    document.getElementById('cfgTimerInitMin').value = Math.round((cfg.timer.initialSeconds || 1800) / 60);
    document.getElementById('cfgTimerSecTap').value = cfg.timer.secondsPerTap ?? -0.5;
    document.getElementById('cfgTimerSecCoin').value = cfg.timer.secondsPerCoin ?? 2;
    document.getElementById('cfgTimerSecFollow').value = cfg.timer.secondsPerFollow ?? 10;
  }
  if (cfg.goals) {
    document.getElementById('cfgGoalCoins').value = cfg.goals.coins?.target ?? 500;
    document.getElementById('cfgGoalLikes').value = cfg.goals.likes?.target ?? 5000;
    document.getElementById('cfgGoalFollows').value = cfg.goals.follows?.target ?? 50;
  }
  if (cfg.jar) {
    document.getElementById('cfgJarCap').value = cfg.jar.capacity || 50;
  }
  if (cfg.sounds) {
    document.getElementById('cfgSoundsOn').checked = !!cfg.sounds.enabled;
  }
  if (cfg.tts) {
    document.getElementById('cfgTtsOn').checked = !!cfg.tts.enabled;
    document.getElementById('cfgTtsGifts').checked = !!cfg.tts.readGifts;
    document.getElementById('cfgTtsChat').checked = !!cfg.tts.readChat;
    document.getElementById('cfgTtsFollows').checked = !!cfg.tts.readFollows;
  }
}

function readWheelSlices() {
  return [...document.querySelectorAll('#wheelSlicesList .row')].map((row) => {
    const inputs = row.querySelectorAll('input');
    return { color: inputs[0].value, label: inputs[1].value.trim() || 'Slice', action: inputs[2].value.trim() };
  });
}

window.addWheelSlice = () => {
  const slices = readWheelSlices();
  slices.push({ color: '#3b82f6', label: 'New Action', action: '' });
  appState.config.wheel.slices = slices;
  renderEditors(appState.config);
};

window.removeWheelSlice = (idx) => {
  const slices = readWheelSlices();
  slices.splice(idx, 1);
  appState.config.wheel.slices = slices;
  renderEditors(appState.config);
};

window.saveWheelConfig = async () => {
  await api('/api/config', {
    wheel: {
      triggerGift: document.getElementById('wheelTriggerGift').value.trim(),
      slices: readWheelSlices()
    }
  });
  toast('Wheel saved!');
};

function readGiftActions() {
  const existing = [...(appState?.config?.giftActions || [])];
  document.querySelectorAll('#giftActionsTable tr').forEach((row) => {
    const idx = Number(row.dataset.macroRow);
    const inputs = row.querySelectorAll('input');
    if (Number.isNaN(idx) || inputs.length < 6) return;
    const gName = inputs[2].value.trim() || 'Rose';
    const cat = getActiveGiftCatalog().find((c) => (c.name || '').toLowerCase() === gName.toLowerCase());
    existing[idx] = {
      ...(existing[idx] || {}),
      enabled: inputs[0].checked,
      triggerType: row.dataset.triggerType || existing[idx]?.triggerType || 'gift',
      emoji: inputs[1].value.trim() || '🌹',
      giftName: gName,
      coins: existing[idx]?.coins || cat?.coins || 1,
      actionLabel: inputs[3].value.trim() || 'Spawn Action',
      command: inputs[4].value.trim(),
      macroKey: inputs[5].value.trim().toUpperCase()
    };
  });
  return existing;
}

function ensureAppConfig() {
  if (!appState) appState = { config: {} };
  if (!appState.config) appState.config = {};
  if (!appState.config.wheel) appState.config.wheel = {};
  if (!Array.isArray(appState.config.giftActions)) appState.config.giftActions = [];
  return appState.config;
}

window.addGiftAction = (triggerType = 'gift') => {
  const cfg = ensureAppConfig();
  const list = readGiftActions();
  if (triggerType === 'likes') {
    list.push({ enabled: true, triggerType: 'likes', everyLikes: 100, emoji: '❤️', giftName: 'Every 100 Likes', coins: 0, actionLabel: 'Like Milestone Macro', command: '', macroKey: 'MINUS', firedCount: 0 });
  } else if (triggerType === 'follow') {
    list.push({ enabled: true, triggerType: 'follow', emoji: '👤', giftName: 'New Follower', coins: 0, actionLabel: 'New Follower Macro', command: '', macroKey: 'EQUALS', firedCount: 0 });
  } else {
    list.push({ enabled: true, triggerType: 'gift', emoji: '🌹', giftName: 'Rose', coins: 1, actionLabel: '🧟 Spawn 3x Zombies', command: 'pz_walker', macroKey: '1', firedCount: 0 });
  }
  cfg.giftActions = list;
  renderEditors(cfg);
  toast('Added new rule — click Save Rules to keep it!');
};

window.removeGiftAction = (idx) => {
  const cfg = ensureAppConfig();
  const list = readGiftActions();
  list.splice(idx, 1);
  cfg.giftActions = list;
  renderEditors(cfg);
  toast('Removed gift rule — click Save Rules to keep it!');
};

window.saveInspectorZhMenu = async () => {
  const existing = [...(appState?.config?.giftActions || [])];
  document.querySelectorAll('[data-insp-zh]').forEach((row) => {
    const i = Number(row.dataset.inspZh);
    const inputs = row.querySelectorAll('input');
    const sel = row.querySelector('select');
    if (existing[i] && inputs.length >= 4) {
      existing[i] = {
        ...existing[i],
        emoji: inputs[0].value.trim() || '🎁',
        giftName: inputs[1].value.trim() || existing[i].giftName,
        coins: Number(inputs[2].value) || 1,
        actionLabel: inputs[3].value.trim() || existing[i].actionLabel,
        side: sel ? sel.value : 'help'
      };
    }
  });
  const res = await api('/api/config', { giftActions: existing });
  if (res && res.config) appState.config = res.config;
  renderEditors(appState.config);
  toast('C&C Zero Hour Menu saved!');
};

window.saveGiftActions = async () => {
  const cfg = ensureAppConfig();
  const list = readGiftActions();
  cfg.giftActions = list;
  const res = await api('/api/config', { giftActions: list });
  if (res && res.config) appState.config = res.config;
  renderEditors(appState.config);
  toast('Gift rules saved!');
};

window.toggleMacroArm = async () => {
  const cur = !!(appState?.config?.macros?.armed);
  const res = await api('/api/macros/arm', { armed: !cur });
  if (res && res.macros) {
    ensureAppConfig().macros = res.macros;
    renderEditors(appState.config);
    toast(res.macros.armed ? 'Macros ARMED — Ready for BlueStacks!' : 'Macros Disarmed (Safe Mode)');
  }
};

window.updateMacroTarget = async (targetWindow) => {
  const res = await api('/api/macros/arm', { targetWindow });
  if (res && res.macros) {
    ensureAppConfig().macros = res.macros;
    toast(`Macro Target set to ${res.macros.targetWindow}`);
  }
};

window.testMacroKey = async () => {
  const key = (document.getElementById('macroTestKey')?.value || '1').trim().toUpperCase();
  const targetWindow = document.getElementById('macroTargetWindow')?.value || 'BlueStacks';
  const res = await api('/api/macros/test', { key, targetWindow });
  toast(res && res.ok ? `Sent key [${key}] to ${targetWindow}` : `Invalid macro key: ${key}`);
};

window.loadGamePreset = async (game) => {
  const presets = {
    digging: {
      targetWindow: 'Active Window',
      giftActions: [
        { enabled: true, side: 'help',  triggerType: 'gift', emoji: '🍦', giftName: 'Ice Cream Cone', coins: 1,    actionLabel: '0.45m Small Scoop',  command: 'dig_blast_1',    macroKey: '', perGift: true, gapMs: 150, firedCount: 0 },
        { enabled: true, side: 'help',  triggerType: 'gift', emoji: '❤️', giftName: 'Finger Heart',  coins: 5,    actionLabel: '0.85m Shovel Burst', command: 'dig_blast_5',    macroKey: '', perGift: true, gapMs: 150, firedCount: 0 },
        { enabled: true, side: 'help',  triggerType: 'gift', emoji: '💙', giftName: 'Heart Gaze',    coins: 10,   actionLabel: '1.25m Power Drill',  command: 'dig_blast_10',   macroKey: '', perGift: true, gapMs: 200, firedCount: 0 },
        { enabled: true, side: 'help',  triggerType: 'gift', emoji: '💎', giftName: 'Perfume',       coins: 20,   actionLabel: '12s Troll Shield',   command: 'dig_shield_12',  macroKey: 'SHIELD:12', perGift: true, gapMs: 150, firedCount: 0 },
        { enabled: true, side: 'help',  triggerType: 'gift', emoji: '🎩', giftName: 'Cap',           coins: 99,   actionLabel: '2.5m Dynamite!',     command: 'dig_blast_99',   macroKey: '', perGift: true, gapMs: 250, firedCount: 0 },
        { enabled: true, side: 'help',  triggerType: 'gift', emoji: '💥', giftName: 'Boxing Gloves', coins: 299,  actionLabel: '3.3m Crater + 15s',  command: 'dig_blast_299',  macroKey: 'SHIELD:15', perGift: true, gapMs: 250, firedCount: 0 },
        { enabled: true, side: 'help',  triggerType: 'gift', emoji: '💵', giftName: 'Money Gun',     coins: 500,  actionLabel: '3.8m Blast + 30s',   command: 'dig_shield_60',  macroKey: 'SHIELD:30', perGift: true, gapMs: 250, firedCount: 0 },
        { enabled: true, side: 'help',  triggerType: 'gift', emoji: '🎆', giftName: 'Fireworks',     coins: 1000, actionLabel: '4.4m MEGA + 45s!',   command: 'dig_blast_1000', macroKey: 'SHIELD:45', perGift: true, gapMs: 300, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🌹', giftName: 'Rose',          coins: 1,    actionLabel: '+0.45m Dirt Clump',  command: 'dig_fill_1',     macroKey: '', perGift: true, gapMs: 150, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '😜', giftName: 'Overreact',     coins: 5,    actionLabel: '+0.85m Dirt Pile',   command: 'dig_fill_5',     macroKey: '', perGift: true, gapMs: 150, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🌺', giftName: 'Rosa',          coins: 10,   actionLabel: '+1.25m Rock Fill',   command: 'dig_fill_10',    macroKey: '', perGift: true, gapMs: 200, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🍩', giftName: 'Doughnut',      coins: 30,   actionLabel: '+1.85m Mudslide',    command: 'dig_fill_30',    macroKey: '', perGift: true, gapMs: 200, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '💖', giftName: 'Hand Hearts',   coins: 100,  actionLabel: '+2.5m Cave-In!',     command: 'dig_fill_100',   macroKey: '', perGift: true, gapMs: 250, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🐶', giftName: 'Corgi',         coins: 299,  actionLabel: '+3.3m Avalanche!',   command: 'dig_fill_299',   macroKey: '', perGift: true, gapMs: 250, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🕊️', giftName: 'Swan',          coins: 500,  actionLabel: '+3.8m Landslide!',   command: 'dig_fill_500',   macroKey: '', perGift: true, gapMs: 250, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🌌', giftName: 'Galaxy',        coins: 1000, actionLabel: 'Shaft Refill+Top!',  command: 'dig_fill_1000',  macroKey: '', perGift: true, gapMs: 300, firedCount: 0 }
      ],
      slices: [
        { label: '2.5m Drill Burst', color: '#10b981', action: 'dig_blast_5' },
        { label: '8m Mega Dynamite!', color: '#0ea5e9', action: 'dig_blast_99' },
        { label: '12s Troll Shield', color: '#22c55e', action: 'dig_shield_12' },
        { label: '+3.2m Boulders!', color: '#f97316', action: 'dig_fill_10' },
        { label: '+4.8m Mudslide!', color: '#ef4444', action: 'dig_fill_30' },
        { label: '+10m Avalanche!', color: '#9333ea', action: 'dig_fill_299' }
      ]
    },
    climbing: {
      giftActions: [
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🌹', giftName: 'Rose', coins: 1, actionLabel: 'Slip Left Hand', command: 'climb_slip_left', macroKey: 'MOUSE:SLIP_LEFT:300', perGift: true, gapMs: 150, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🎮', giftName: 'GG', coins: 1, actionLabel: 'Slip Right Hand', command: 'climb_slip_right', macroKey: 'MOUSE:SLIP_RIGHT:300', perGift: true, gapMs: 150, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '⚡', giftName: 'TikTok', coins: 1, actionLabel: 'Micro Jerk', command: 'climb_micro_jerk', macroKey: 'MOUSE:SHAKE:500', perGift: true, gapMs: 150, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '❤️', giftName: 'Finger Heart', coins: 5, actionLabel: 'Arm Yank Left', command: 'climb_yank_left', macroKey: 'MOUSE:YANK_LEFT:300', perGift: true, gapMs: 150, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '😜', giftName: 'Overreact', coins: 5, actionLabel: 'Arm Yank Right', command: 'climb_yank_right', macroKey: 'MOUSE:YANK_RIGHT:300', perGift: true, gapMs: 150, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🌺', giftName: 'Rosa', coins: 10, actionLabel: 'Crazy Arm Spin', command: 'climb_spin', macroKey: 'MOUSE:SPIN:1400', perGift: true, gapMs: 200, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🔥', giftName: 'Friendship Necklace', coins: 10, actionLabel: 'Double Slip', command: 'climb_double_slip', macroKey: 'MOUSE:SLIP_LEFT:250>WAIT:250>MOUSE:SLIP_RIGHT:250', perGift: true, gapMs: 200, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🍩', giftName: 'Doughnut', coins: 30, actionLabel: 'Drop BOTH Hands', command: 'climb_drop_both', macroKey: 'MOUSE:DROP_BOTH:700', perGift: true, gapMs: 200, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '💖', giftName: 'Hand Hearts', coins: 100, actionLabel: 'Mouse Quake', command: 'climb_shake', macroKey: 'MOUSE:SHAKE:2000', perGift: true, gapMs: 200, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🎉', giftName: 'Confetti', coins: 100, actionLabel: 'Spin + Yank', command: 'climb_spin_yank', macroKey: 'MOUSE:SPIN:1200>MOUSE:YANK_LEFT:300', perGift: true, gapMs: 200, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🐶', giftName: 'Corgi', coins: 299, actionLabel: 'YEET Downward', command: 'climb_yeet', macroKey: 'MOUSE:YEET_DOWN:850', perGift: true, gapMs: 200, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🌌', giftName: 'Galaxy', coins: 1000, actionLabel: 'MEGA Spin+Drop', command: 'climb_mega', macroKey: 'MOUSE:SPIN:2400>MOUSE:DROP_BOTH:900', perGift: true, gapMs: 250, firedCount: 0 },
        { enabled: true, side: 'help',  triggerType: 'gift', emoji: '🧡', giftName: 'Heart Me', coins: 1, actionLabel: '3s Mini Shield', command: 'climb_shield_3', macroKey: 'SHIELD:3', perGift: true, gapMs: 150, firedCount: 0 },
        { enabled: true, side: 'help',  triggerType: 'gift', emoji: '🍦', giftName: 'Ice Cream Cone', coins: 1, actionLabel: '4s Chill Shield', command: 'climb_shield_4', macroKey: 'SHIELD:4', perGift: true, gapMs: 150, firedCount: 0 },
        { enabled: true, side: 'help',  triggerType: 'gift', emoji: '💙', giftName: 'Heart Gaze', coins: 10, actionLabel: '7s Troll Shield', command: 'climb_shield_7', macroKey: 'SHIELD:7', perGift: true, gapMs: 150, firedCount: 0 },
        { enabled: true, side: 'help',  triggerType: 'gift', emoji: '💎', giftName: 'Perfume', coins: 20, actionLabel: '12s Troll Shield', command: 'climb_shield_12', macroKey: 'SHIELD:12', perGift: true, gapMs: 150, firedCount: 0 },
        { enabled: true, side: 'help',  triggerType: 'gift', emoji: '✨', giftName: 'Love-you', coins: 25, actionLabel: '15s Safe Climb', command: 'climb_shield_15', macroKey: 'SHIELD:15', perGift: true, gapMs: 150, firedCount: 0 },
        { enabled: true, side: 'help',  triggerType: 'gift', emoji: '🎩', giftName: 'Cap', coins: 99, actionLabel: '22s Armor Shield', command: 'climb_shield_22', macroKey: 'SHIELD:22', perGift: true, gapMs: 150, firedCount: 0 },
        { enabled: true, side: 'help',  triggerType: 'gift', emoji: '💵', giftName: 'Money Gun', coins: 500, actionLabel: '35s GOD Shield', command: 'climb_shield_35', macroKey: 'SHIELD:35', perGift: true, gapMs: 150, firedCount: 0 },
        { enabled: true, side: 'help',  triggerType: 'gift', emoji: '🦁', giftName: 'Lion', coins: 29999, actionLabel: '60s IMMORTAL', command: 'climb_shield_60', macroKey: 'SHIELD:60', perGift: true, gapMs: 150, firedCount: 0 }
      ],
      slices: [
        { label: 'Slip Left Hand', color: '#ef4444', action: 'climb_slip_left' },
        { label: 'Drop BOTH Hands!', color: '#dc2626', action: 'climb_drop_both' },
        { label: 'Crazy Arm Spin!', color: '#f97316', action: 'climb_spin' },
        { label: 'Mouse Quake!', color: '#9333ea', action: 'climb_shake' },
        { label: '12s Troll Shield', color: '#0ea5e9', action: 'climb_shield_12' },
        { label: '25s GOD Shield', color: '#10b981', action: 'climb_shield_25' }
      ]
    },
    ffs: {
      giftActions: [
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '🌹', giftName: 'Rose', coins: 1, actionLabel: 'Espresso Shot (3s Sprint)', command: 'ffs_sprint', macroKey: '', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '❤️', giftName: 'Heart Me', coins: 5, actionLabel: 'Busboy Sweep (Trash Clear)', command: 'ffs_clean', macroKey: '', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '🌺', giftName: 'Rosa', coins: 10, actionLabel: 'VIP Tip (+$500 Cash)', command: 'ffs_cash', macroKey: '', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '💎', giftName: 'Perfume', coins: 20, actionLabel: 'Chill Customers (6s Freeze)', command: 'ffs_patience_up', macroKey: '', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '🎉', giftName: 'Confetti', coins: 100, actionLabel: 'Spawn AI Worker + Boost', command: 'ffs_helper', macroKey: '', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '🏅', giftName: 'Gold Medal', coins: 200, actionLabel: 'Freeze the Clock (15s)', command: 'ffs_freeze', macroKey: '', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '🎆', giftName: 'Fireworks', coins: 1000, actionLabel: 'Golden Shift (30s God Chef)', command: 'ffs_god_chef', macroKey: '', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🎮', giftName: 'GG', coins: 1, actionLabel: 'Butterfingers (180° Spin)', command: 'ffs_spin', macroKey: '', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🫰', giftName: 'Finger Heart', coins: 5, actionLabel: 'Slip on Grease (2s Spin)', command: 'ffs_grease_spin', macroKey: '', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🔥', giftName: 'Friendship Necklace', coins: 10, actionLabel: 'Lights Out (10s) + Alarm', command: 'ffs_blackout', macroKey: '', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🍩', giftName: 'Doughnut', coins: 20, actionLabel: 'Time Warp (4s 2x Speed)', command: 'ffs_time_warp', macroKey: '', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🎩', giftName: 'Hat & Mustache', coins: 100, actionLabel: 'Moon Gravity (6s Float)', command: 'ffs_moon_gravity', macroKey: '', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🌀', giftName: 'Pinwheel', coins: 200, actionLabel: 'Sticky Slow (8s) + Roast', command: 'ffs_slow', macroKey: '', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🌌', giftName: 'Galaxy', coins: 1000, actionLabel: 'Kitchen Apocalypse (10s)', command: 'ffs_chaos', macroKey: '', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '🛑', giftName: 'Panic Reset', coins: 0, actionLabel: 'Reset All Kitchen States', command: 'ffs_reset', macroKey: '', perGift: false, gapMs: 120, firedCount: 0 }
      ],
      slices: [
        { label: '🟢 +$500 Cash Tip', color: '#10b981', action: 'ffs_cash' },
        { label: '🟢 Cook Boost (10s)', color: '#0ea5e9', action: 'ffs_cook_boost' },
        { label: '🟢 Auto-Cook Grill', color: '#f59e0b', action: 'ffs_cook' },
        { label: '🔴 Yeet Chef!', color: '#ef4444', action: 'ffs_yeet' },
        { label: '🔴 Lights Out (12s)', color: '#9333ea', action: 'ffs_blackout' },
        { label: '🔴 Burn All Food!', color: '#dc2626', action: 'ffs_burn' }
      ]
    },
    zh: {
      giftActions: [
        // HELP MY ARMY (Standard C&C Zero Hour Control Groups & Hotkeys!)
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '🌹', giftName: 'Rose', coins: 1, actionLabel: '🟢 Train Infantry Squad (Grp 1)', command: 'zh_infantry', macroKey: '1', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '❤️', giftName: 'Finger Heart', coins: 5, actionLabel: '🟢 Build Heavy Tank (Grp 2)', command: 'zh_tank', macroKey: '2', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '💙', giftName: 'Heart Gaze', coins: 10, actionLabel: '🟢 Build Aurora / Mig Jet (Grp 3)', command: 'zh_air', macroKey: '3', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '🌍', giftName: 'Live Up Earth', coins: 15, actionLabel: '🟢 Deploy General Power!', command: 'zh_power', macroKey: '4', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '💎', giftName: 'Perfume', coins: 20, actionLabel: '🟢 Overlord / Paladin Tank', command: 'zh_overlord', macroKey: '5', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '🐶', giftName: 'Corgi', coins: 299, actionLabel: '🟢 Select All & Attack Move (Q)', command: 'zh_attack', macroKey: 'Q', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '💵', giftName: 'Money Gun', coins: 500, actionLabel: '🟢 Select Superweapon (Grp 9)', command: 'zh_super', macroKey: '9', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '🌌', giftName: 'Galaxy', coins: 1000, actionLabel: '🟢 Nuke + Full Army Rush!', command: 'zh_nuke', macroKey: '9', perGift: true, gapMs: 120, firedCount: 0 },
        // TROLL ME (Enemy Stronger Buffs & Hard-to-Kill Boss Spawns via F7–F12 / INI + Map Triggers!)
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🎮', giftName: 'GG', coins: 1, actionLabel: '🔴 Spawn GLA Angry Mob (AK-47)', command: 'zh_enemy_mob', macroKey: 'F7', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '😜', giftName: 'Overreact', coins: 5, actionLabel: '🔴 Spawn 2x Enemy Flame Tanks', command: 'zh_enemy_flame', macroKey: 'F8', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🌺', giftName: 'Rosa', coins: 10, actionLabel: '🔴 Buff Enemy AI (+$5k & Armor!)', command: 'zh_enemy_buff', macroKey: 'F9', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🐉', giftName: 'Tiny Dino', coins: 15, actionLabel: '🔴 Spawn GLA Bomb Truck Ambush!', command: 'zh_enemy_bomb', macroKey: 'F10', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🔥', giftName: 'Rage Mode', coins: 20, actionLabel: '🔴 Spawn 3-Star HEROIC Overlord!', command: 'zh_enemy_overlord', macroKey: 'F11', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '💥', giftName: 'Boxing Gloves', coins: 299, actionLabel: '🔴 Enemy Juggernaut Tank (5x HP!)', command: 'zh_enemy_juggernaut', macroKey: '7', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🕊️', giftName: 'Swan', coins: 699, actionLabel: '🔴 Upgrade ALL Enemies to Heroic!', command: 'zh_enemy_heroic_all', macroKey: '8', perGift: true, gapMs: 120, firedCount: 0 },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '💎', giftName: 'Diamond', coins: 1000, actionLabel: '🔴 BOSS: 4x Emperor Tanks + Scud!', command: 'zh_enemy_boss_wave', macroKey: 'F12', perGift: true, gapMs: 120, firedCount: 0 }
      ],
      slices: [
        { label: '🟢 Friendly Overlord Tank', color: '#10b981', action: 'zh_overlord' },
        { label: '🟢 Launch Superweapon!', color: '#f59e0b', action: 'zh_super' },
        { label: '🔴 3-Star HEROIC Overlord!', color: '#ef4444', action: 'zh_enemy_overlord' },
        { label: '🔴 Enemy Juggernaut (5x HP)', color: '#dc2626', action: 'zh_enemy_juggernaut' },
        { label: '🔴 Upgrade Enemies Heroic!', color: '#db2777', action: 'zh_enemy_heroic_all' },
        { label: '🔴 4x Emperor Boss Wave!', color: '#9333ea', action: 'zh_enemy_boss_wave' }
      ]
    },
    pz: {
      giftActions: [
        { emoji: '🌹', giftName: 'Rose', coins: 1, actionLabel: '🧟 Spawn 3x Zombies', command: 'pz_walker' },
        { emoji: '🎮', giftName: 'GG', coins: 1, actionLabel: '🚨 Crawlers + House Alarm', command: 'pz_crawler' },
        { emoji: '🍺', giftName: 'TikTok', coins: 1, actionLabel: '🤡 100% Drunk Vision + Panic', command: 'pz_drunk' },
        { emoji: '❤️', giftName: 'Finger Heart', coins: 5, actionLabel: '🚓 Armored Police Horde', command: 'pz_sprinter' },
        { emoji: '🌺', giftName: 'Rosa', coins: 10, actionLabel: '🤡 Disarm My Weapon + Tired', command: 'pz_disarm' },
        { emoji: '🍩', giftName: 'Doughnut', coins: 30, actionLabel: '🚒 10x Firefighter Horde', command: 'pz_horde' },
        { emoji: '👗', giftName: 'Hand Hearts', coins: 100, actionLabel: '🤡 Strip My Armor & Clothes', command: 'pz_strip' },
        { emoji: '🦊', giftName: 'Sunglasses', coins: 199, actionLabel: '🦊 16x Spiffo Mascot Horde', command: 'pz_spiffo' },
        { emoji: '🌌', giftName: 'Galaxy', coins: 1000, actionLabel: '🚁 Helicopter + 20x Military', command: 'pz_helicopter' },
        { emoji: '🦁', giftName: 'Lion', coins: 29999, actionLabel: '☠️ 40x Boss Horde Apocalypse', command: 'pz_apocalypse' },
        { emoji: '🍦', giftName: 'Ice Cream Cone', coins: 1, actionLabel: '⚔️ Give Katana + .44 Magnum', command: 'pz_katana' },
        { emoji: '🧡', giftName: 'Heart Me', coins: 1, actionLabel: '🍔 Burger Feast + Stamina', command: 'pz_feast' },
        { emoji: '⚒️', giftName: 'Love-you', coins: 25, actionLabel: '⚒️ Fire Axe + Sledge + Molotov', command: 'pz_axe' },
        { emoji: '🎩', giftName: 'Cap', coins: 99, actionLabel: '🛡️ Military Armor + Backpack', command: 'pz_armor' },
        { emoji: '🦢', giftName: 'Paper Crane', coins: 99, actionLabel: '💥 Give Shotgun + Full Heal', command: 'pz_shotgun' },
        { emoji: '🐶', giftName: 'Corgi', coins: 299, actionLabel: '🔥 Give M16 + Katana + Cure', command: 'pz_m16' },
        { emoji: '☢️', giftName: 'Money Gun', coins: 500, actionLabel: '☢️ NUKE All Zombies + Heal', command: 'pz_nuke' }
      ],
      slices: [
        { label: 'Helicopter + Military Horde', color: '#991b1b', action: 'pz_helicopter' },
        { label: 'Strip Armor & Clothes!', color: '#db2777', action: 'pz_strip' },
        { label: 'Disarm Equipped Weapon!', color: '#e11d48', action: 'pz_disarm' },
        { label: '100% Drunk Vision!', color: '#d97706', action: 'pz_drunk' },
        { label: '16x Spiffo Mascot Horde', color: '#ea580c', action: 'pz_spiffo' },
        { label: 'Give Katana + Magnum', color: '#16a34a', action: 'pz_katana' },
        { label: 'Military Armor + Backpack', color: '#0284c7', action: 'pz_armor' },
        { label: '☢️ NUKE All Zombies + Heal', color: '#9333ea', action: 'pz_nuke' }
      ]
    },
    sc2: {
      targetWindow: 'StarCraft II',
      giftActions: [
        // 10 ANGELS (Helper Gifts — 1 to 1,000 Coins)
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '🌹', giftName: 'Rose', coins: 1, actionLabel: '😇 Emergency Idle Worker', command: 'sc2_angel_worker', macroKey: 'F1', perGift: false },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '❤️', giftName: 'Finger Heart', coins: 5, actionLabel: '😇 Base Camera Snap', command: 'sc2_angel_base', macroKey: 'BACKSPACE', perGift: false },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '🌺', giftName: 'Rosa', coins: 10, actionLabel: '😇 +5,000 Minerals', command: 'sc2_angel_minerals', macroKey: 'CHEAT:SpectralTiger', perGift: false },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '💎', giftName: 'Perfume', coins: 20, actionLabel: '😇 +5,000 Vespene Gas', command: 'sc2_angel_gas', macroKey: 'CHEAT:RealMenDrillDeep', perGift: false },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '🍩', giftName: 'Doughnut', coins: 30, actionLabel: '😇 Double Resource Drop (+5k/+5k)', command: 'sc2_angel_double', macroKey: 'CHEAT:WhoRunBartertown', perGift: false },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '🎩', giftName: 'Cap', coins: 99, actionLabel: '😇 No Supply Cap (200 Limit Off)', command: 'sc2_angel_supply', macroKey: 'CHEAT:Bunker55AliveInside', perGift: false },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '🦊', giftName: 'Sunglasses', coins: 199, actionLabel: '😇 Instant Max Upgrades', command: 'sc2_angel_upgrades', macroKey: 'CHEAT:IAmIronMan', perGift: false },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '🐶', giftName: 'Corgi', coins: 299, actionLabel: '😇 Hyper Speed Build (Instant)', command: 'sc2_angel_fastbuild', macroKey: 'CHEAT:CatFoodForPrawnGuns', perGift: false },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '☢️', giftName: 'Money Gun', coins: 500, actionLabel: '😇 Zero Ability Cooldowns', command: 'sc2_angel_cooldowns', macroKey: 'CHEAT:HanShotFirst', perGift: false },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '🌌', giftName: 'Galaxy', coins: 1000, actionLabel: '😇 GOD MODE + Free Army', command: 'sc2_angel_godmode', macroKey: 'CHEAT:TerribleTerribleDamage > WAIT:160 > CHEAT:MoreDotsMoreDots', perGift: false },
        // 10 DEVILS (Troll / Sabotage Gifts — 1 to 29,999 Coins)
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🍦', giftName: 'Ice Cream Cone', coins: 1, actionLabel: '😈 Army Halt! (Stop All Units)', command: 'sc2_devil_halt', macroKey: 'F2 > WAIT:70 > S', perGift: false },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🎮', giftName: 'GG', coins: 1, actionLabel: '😈 Freeze Position (Hold Army)', command: 'sc2_devil_hold', macroKey: 'F2 > WAIT:70 > H', perGift: false },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🍺', giftName: 'TikTok', coins: 1, actionLabel: '😈 Camera Whiplash', command: 'sc2_devil_whiplash', macroKey: 'SPACE > WAIT:140 > BACKSPACE', perGift: false },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🧡', giftName: 'Heart Me', coins: 1, actionLabel: '😈 Workers Go on Strike!', command: 'sc2_devil_strike', macroKey: 'CTRL+F1 > WAIT:70 > S', perGift: false },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '⚒️', giftName: 'Love-you', coins: 25, actionLabel: '😈 Scramble Hotkeys (1-3)', command: 'sc2_devil_wipegroups', macroKey: 'CTRL+F1 > WAIT:70 > CTRL+1 > WAIT:50 > CTRL+2 > WAIT:50 > CTRL+3', perGift: false },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🕊️', giftName: 'Paper Crane', coins: 99, actionLabel: '😈 Cancel Production (5x Esc)', command: 'sc2_devil_cancel', macroKey: 'ESC > WAIT:50 > ESC > WAIT:50 > ESC > WAIT:50 > ESC > WAIT:50 > ESC', perGift: false },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '👗', giftName: 'Hand Hearts', coins: 100, actionLabel: '😈 Blind Menu Popup (F10)', command: 'sc2_devil_menu', macroKey: 'F10', perGift: false },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🎉', giftName: 'Confetti', coins: 100, actionLabel: '😈 Patrol Chaos (F2 -> P)', command: 'sc2_devil_patrol', macroKey: 'F2 > WAIT:70 > P', perGift: false },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '👑', giftName: 'Crown', coins: 500, actionLabel: '😈 Attack-Move Chaos (F2 -> A)', command: 'sc2_devil_amove', macroKey: 'F2 > WAIT:70 > A', perGift: false },
        { enabled: true, side: 'troll', triggerType: 'gift', emoji: '🦁', giftName: 'Lion', coins: 29999, actionLabel: '😈 THE APOCALYPSE (Instant Defeat)', command: 'sc2_devil_apocalypse', macroKey: 'CHEAT:LetsJustBugOutAndCallItEven', perGift: false },
        // Extra Gift Tester Gifts (so all 25 gifts work!)
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '💎', giftName: 'Diamond', coins: 1000, actionLabel: '😇 Unlock All Tech Tree', command: 'sc2_angel_tech', macroKey: 'CHEAT:SoSayWeAll', perGift: false },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '🎆', giftName: 'Fireworks', coins: 1088, actionLabel: '😇 Reveal Full Map', command: 'sc2_angel_map', macroKey: 'CHEAT:TookTheRedPill', perGift: false },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '🐳', giftName: 'Whale', coins: 2150, actionLabel: '😇 Mega Resources (+5k/+5k)', command: 'sc2_angel_whale', macroKey: 'CHEAT:WhoRunBartertown', perGift: false },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '🏎️', giftName: 'Sports Car', coins: 7000, actionLabel: '😇 Instant Build + Free Units', command: 'sc2_angel_car', macroKey: 'CHEAT:CatFoodForPrawnGuns > WAIT:160 > CHEAT:MoreDotsMoreDots', perGift: false },
        { enabled: true, side: 'help', triggerType: 'gift', emoji: '🌌', giftName: 'TikTok Universe', coins: 44999, actionLabel: '😇 Instant Victory!', command: 'sc2_angel_victory', macroKey: 'CHEAT:WhatIsBestInLife', perGift: false }
      ],
      slices: [
        { label: '😇 +5,000 Minerals', color: '#0284c7', action: 'sc2_angel_minerals' },
        { label: '😈 Army Halt!', color: '#dc2626', action: 'sc2_devil_halt' },
        { label: '😇 Max Upgrades', color: '#16a34a', action: 'sc2_angel_upgrades' },
        { label: '😈 Freeze Position', color: '#b91c1c', action: 'sc2_devil_hold' },
        { label: '😇 Hyper Speed Build', color: '#2563eb', action: 'sc2_angel_fastbuild' },
        { label: '😈 Wipe Hotkeys 1-3', color: '#991b1b', action: 'sc2_devil_wipegroups' },
        { label: '😇 Zero Cooldowns', color: '#06b6d4', action: 'sc2_angel_cooldowns' },
        { label: '😈 Cancel Queue 5x', color: '#7c2d12', action: 'sc2_devil_cancel' },
        { label: '😇 GOD MODE', color: '#eab308', action: 'sc2_angel_godmode' },
        { label: '😈 Blind Menu (F10)', color: '#7e22ce', action: 'sc2_devil_menu' }
      ]
    },
    l4d2: {
      giftActions: [
        { emoji: '🌹', giftName: 'Rose', coins: 1, actionLabel: 'Spawn Hunter + Zombies', command: 'l4d2_hunter' },
        { emoji: '🍦', giftName: 'Ice Cream Cone', coins: 1, actionLabel: '🔫 Drop Magnum + Katana', command: 'l4d2_magnum' },
        { emoji: '🎮', giftName: 'GG', coins: 1, actionLabel: 'Spawn Boomer + Smoker', command: 'l4d2_boomer' },
        { emoji: '❤️', giftName: 'Finger Heart', coins: 5, actionLabel: 'Spawn Charger + Jockey', command: 'l4d2_charger' },
        { emoji: '🍩', giftName: 'Doughnut', coins: 30, actionLabel: 'Spawn Crying Witch', command: 'l4d2_witch' },
        { emoji: '🦢', giftName: 'Paper Crane', coins: 99, actionLabel: '💥 Drop AK-47 + Shotgun', command: 'l4d2_ak47' },
        { emoji: '🐶', giftName: 'Corgi', coins: 299, actionLabel: '🔥 Drop M60 + Chainsaw', command: 'l4d2_m60' },
        { emoji: '🌌', giftName: 'Galaxy', coins: 1000, actionLabel: 'Spawn TANK BOSS + Horde', command: 'l4d2_tank' }
      ],
      slices: [
        { label: 'TANK BOSS + Horde', color: '#991b1b', action: 'l4d2_tank' },
        { label: 'Crying Witch', color: '#dc2626', action: 'l4d2_witch' },
        { label: 'Hunter + Zombies', color: '#b45309', action: 'l4d2_hunter' },
        { label: 'Charger + Jockey', color: '#7c2d12', action: 'l4d2_charger' },
        { label: 'Boomer + Smoker', color: '#4d7c0f', action: 'l4d2_boomer' },
        { label: 'Drop Magnum + Katana', color: '#16a34a', action: 'l4d2_magnum' },
        { label: 'Drop AK-47 + Shotgun', color: '#2563eb', action: 'l4d2_ak47' },
        { label: 'Drop M60 + Chainsaw', color: '#9333ea', action: 'l4d2_m60' }
      ]
    },
    sh2: {
      giftActions: [
        { emoji: '🌹', giftName: 'Rose', coins: 1, actionLabel: 'Spawn Lying Figure', command: 'spawn_sh2_lying_figure' },
        { emoji: '🍦', giftName: 'Ice Cream Cone', coins: 1, actionLabel: '🔫 Give 9mm Handgun', command: 'give_sh2_handgun' },
        { emoji: '🎮', giftName: 'GG', coins: 1, actionLabel: '🔦 Flashlight Blackout', command: 'sh2_flashlight_off' },
        { emoji: '❤️', giftName: 'Finger Heart', coins: 5, actionLabel: 'Spawn Mannequin', command: 'spawn_sh2_mannequin' },
        { emoji: '🍩', giftName: 'Doughnut', coins: 30, actionLabel: 'Spawn Bubble Head Nurse', command: 'spawn_sh2_nurse' },
        { emoji: '🦢', giftName: 'Paper Crane', coins: 99, actionLabel: '💥 Give 12-Gauge Shotgun', command: 'give_sh2_shotgun' },
        { emoji: '🐶', giftName: 'Corgi', coins: 299, actionLabel: '🎯 Give Hunting Rifle', command: 'give_sh2_rifle' },
        { emoji: '🌌', giftName: 'Galaxy', coins: 1000, actionLabel: 'Spawn Pyramid Head (Boss)', command: 'spawn_sh2_pyramid_head' }
      ],
      slices: [
        { label: 'Pyramid Head Boss', color: '#991b1b', action: 'spawn_sh2_pyramid_head' },
        { label: 'Bubble Head Nurse', color: '#dc2626', action: 'spawn_sh2_nurse' },
        { label: 'Flashlight Blackout', color: '#1e293b', action: 'sh2_flashlight_off' },
        { label: 'Mannequin Ambush', color: '#b45309', action: 'spawn_sh2_mannequin' },
        { label: 'Lying Figure', color: '#7c2d12', action: 'spawn_sh2_lying_figure' },
        { label: 'Otherworld Siren', color: '#ef4444', action: 'sh2_siren' },
        { label: 'Steel Pipe Only', color: '#475569', action: 'sh2_pipe_only' },
        { label: 'No Healing 60s', color: '#6d28d9', action: 'sh2_no_heal' }
      ]
    },
    rdr2: {
      giftActions: [
        { emoji: '🌹', giftName: 'Rose', coins: 1, actionLabel: 'Spawn Cowboy', command: 'spawn_cowboy' },
        { emoji: '❤️', giftName: 'Finger Heart', coins: 5, actionLabel: 'Spawn Wolf', command: 'spawn_wolf' },
        { emoji: '🎮', giftName: 'GG', coins: 1, actionLabel: 'Drop Weapon', command: 'drop_weapon' },
        { emoji: '🍩', giftName: 'Doughnut', coins: 30, actionLabel: 'Spawn Grizzly Bear', command: 'spawn_bear' },
        { emoji: '🌌', giftName: 'Galaxy', coins: 1000, actionLabel: 'Ambush Squad + Lightning', command: 'spawn_ambush' }
      ],
      slices: [
        { label: 'Spawn Cowboy', color: '#fe2c55', action: 'spawn_cowboy' },
        { label: 'Spawn Grizzly Bear', color: '#ff8c00', action: 'spawn_bear' },
        { label: 'Drop Weapon', color: '#8b5cf6', action: 'drop_weapon' },
        { label: 'Ambush Squad', color: '#ec4899', action: 'spawn_ambush' },
        { label: 'Lightning Strike', color: '#eab308', action: 'chaos_lightning' },
        { label: 'Shoutout!', color: '#22c55e', action: 'shoutout' }
      ]
    }
  };
  const p = presets[game] || presets.pz;
  const cfg = ensureAppConfig();
  cfg.giftActions = p.giftActions;
  cfg.wheel.slices = p.slices;
  renderEditors(cfg);
  const res = await api('/api/config', {
    giftActions: p.giftActions,
    wheel: { slices: p.slices },
    ...(p.targetWindow ? { macros: { targetWindow: p.targetWindow } } : {})
  });
  if (res && res.config) {
    appState.config = res.config;
    renderEditors(appState.config);
  }
  toast(game === 'pz' ? 'Loaded Project Zomboid Zombies & Weapons!' : game === 'sc2' ? 'Loaded StarCraft II (18 Tactical Choices + Wheel)!' : game === 'l4d2' ? 'Loaded Left 4 Dead 2 Zombies & Guns!' : game === 'sh2' ? 'Loaded Silent Hill 2 Monsters & Wheel!' : game === 'ffs' ? 'Loaded Fast Food Sim!' : game === 'zh' ? 'Loaded C&C Zero Hour!' : 'Loaded RDR2 Outlaw Macros & Wheel!');
};

window.saveTimerGoals = async () => {
  const tapVal = parseFloat(document.getElementById('cfgTimerSecTap').value);
  const initSec = Math.max(60, Number(document.getElementById('cfgTimerInitMin').value) * 60);
  await api('/api/config', {
    timer: {
      initialSeconds: initSec,
      secondsPerTap: isNaN(tapVal) ? -0.5 : tapVal,
      secondsPerCoin: Number(document.getElementById('cfgTimerSecCoin').value) || 0,
      secondsPerFollow: Number(document.getElementById('cfgTimerSecFollow').value) || 0
    },
    goals: {
      coins: { target: Number(document.getElementById('cfgGoalCoins').value) || 500 },
      likes: { target: Number(document.getElementById('cfgGoalLikes').value) || 5000 },
      follows: { target: Number(document.getElementById('cfgGoalFollows').value) || 50 }
    },
    jar: { capacity: Number(document.getElementById('cfgJarCap').value) || 50 }
  });
  await api('/api/timer', { action: 'reset', seconds: initSec });
  toast('Timer, Goals & Jar saved!');
};

window.saveAudioConfig = async () => {
  await api('/api/config', {
    sounds: { enabled: document.getElementById('cfgSoundsOn').checked },
    tts: {
      enabled: document.getElementById('cfgTtsOn').checked,
      readGifts: document.getElementById('cfgTtsGifts').checked,
      readChat: document.getElementById('cfgTtsChat').checked,
      readFollows: document.getElementById('cfgTtsFollows').checked
    }
  });
  toast('Audio & Voice settings saved!');
};

function pushActivityRow(text, tag = 'EVENT') {
  const list = document.getElementById('activityFeedList');
  if (!list) return;
  const row = document.createElement('div');
  row.style.cssText = 'display:flex;justify-content:space-between;padding:8px 12px;background:#0c0e13;border:1px solid var(--border);border-radius:7px;font-size:12px';
  const time = new Date().toLocaleTimeString();
  row.innerHTML = `<span><b>[${tag}]</b> ${TikPulse.escapeHtml(text)}</span><span style="color:var(--text-muted)">${time}</span>`;
  list.prepend(row);
  while (list.children.length > 35) list.lastChild.remove();
}

function getEffectiveTimerSeconds(s) {
  const base = Number(s?.timer?.remainingSeconds) || 0;
  if (base <= 0 || s?.timer?.expired) return 0;
  return Math.max(0, Number(base.toFixed(2)));
}

function updateStats(s) {
  appState = s;
  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setTxt('statViewers', s.viewerCount || 0);
  setTxt('statCoins', (s.totalCoins || 0).toLocaleString());
  setTxt('statLikes', (s.totalLikes || 0).toLocaleString());
  setTxt('statFollows', s.totalFollows || 0);
  setTxt('statJar', `${s.jarCount || 0}/${s.config.jar.capacity}`);
  const inspJarCount = document.getElementById('inspJarCount');
  if (inspJarCount && document.activeElement !== inspJarCount) {
    inspJarCount.value = s.jarCount || 0;
  }
  const fmt = TikPulse.formatTime(getEffectiveTimerSeconds(s), true);
  setTxt('statTimer', fmt);
  setTxt('topTimerBadge', fmt);

  const dot = document.getElementById('statusDot');
  const sbDot = document.getElementById('sbDot');
  const text = document.getElementById('statusText');
  if (!s.connected && (s.standby || clientStandbyUser)) {
    setStandbyUi(clientStandbyUser || s.username || 'rondavidin');
    return;
  }
  const liveClass = s.connected ? ' live' : s.connecting ? ' connecting' : '';
  if (dot) dot.className = 'dot' + liveClass;
  if (sbDot) sbDot.className = 'dot' + liveClass;
  if (text) text.textContent = s.connected ? `LIVE @${s.username}` : s.connecting ? 'Connecting...' : 'Offline';

  setTxt('sbStatusTitle', s.connected ? `LIVE: @${s.username}` : 'Ready to Set Up');
  setTxt('sbStatusSub', s.username ? `Account: @${s.username}` : 'Private Local App (Only You)');
  if (!document.getElementById('usernameInput').value) {
    document.getElementById('usernameInput').value = `@${s.username || 'rondavidin'}`;
  }
  const discBtn = document.getElementById('disconnectBtn');
  if (discBtn) discBtn.style.display = s.connected ? 'inline-flex' : 'none';
}

function sanitizeBrokenEmojis(cfg) {
  if (!cfg || !Array.isArray(cfg.giftActions)) return false;
  const map = { '🫰': '❤️', '🪙': '💰', '🏺': '🎁', '🪐': '🌌', '🦝': '🦊', '🦺': '🛡️', '🪓': '⚒️', '🧢': '🎩', '🪖': '🎩', '🥀': '🌺', '👙': '👗', '🫶': '💖', '🩵': '💙', '🪄': '✨', '🧴': '💎', '🥶': '❄️', '🤪': '😜', '🦖': '🐉', '🥊': '💥', '🤎': '❤️', '🎖️': '⭐', '🦋': '✨', '🦢': '🕊️' };
  let fixed = false;
  cfg.giftActions.forEach((a) => {
    if (map[a.emoji]) {
      a.emoji = map[a.emoji];
      fixed = true;
    }
    if (a.actionLabel) {
      let lbl = a.actionLabel;
      for (const [bad, good] of Object.entries(map)) {
        lbl = lbl.split(bad).join(good);
      }
      if (lbl !== a.actionLabel) {
        a.actionLabel = lbl;
        fixed = true;
      }
    }
  });
  return fixed;
}

renderOverlayGallery();
renderGiftCatalog();
loadStreamers();

// Immediate REST bootstrap so Games & Spawns, Timer & Goals, and Stats never appear blank
fetch('/api/state')
  .then((r) => r.json())
  .then((s) => {
    if (!s || !s.config) return;
    sanitizeBrokenEmojis(s.config);
    updateStats(s);
    if (!editorsLoaded) {
      renderEditors(s.config);
      editorsLoaded = true;
    }
    if (currentPreviewId) renderModalInspector(currentPreviewId);
  })
  .catch(() => {});

let editorsLoaded = false;
let wsConnected = false;

function updateWsHealth(connected, wsClients) {
  wsConnected = connected;
  const dot = document.getElementById('wsHealthDot');
  const txt = document.getElementById('wsHealthText');
  const pill = document.getElementById('wsHealthPill');
  if (!dot || !txt) return;
  if (connected) {
    dot.className = 'dot live';
    dot.style.background = '';
    const count = Number(wsClients) || 1;
    const overlays = Math.max(0, count - 1);
    txt.textContent = overlays > 0 ? `WS OK · ${overlays} overlay${overlays === 1 ? '' : 's'}` : 'WS OK';
    if (pill) pill.style.borderColor = 'rgba(34, 197, 94, 0.35)';
  } else {
    dot.className = 'dot connecting';
    dot.style.background = 'var(--red)';
    txt.textContent = 'Reconnecting...';
    if (pill) pill.style.borderColor = 'rgba(239, 68, 68, 0.45)';
  }
}

TikPulse.connect({
  onOpen() {
    updateWsHealth(true, appState?.wsClients);
  },
  onClose() {
    updateWsHealth(false, 0);
  },
  async init(s) {
    updateWsHealth(true, s?.wsClients);
    // Only initialize defaults if giftActions or timer config is completely missing
    if (!s.config?.giftActions?.length || !s.config?.timer?.secondsPerTap) {
      await window.loadGamePreset('pz');
      await api('/api/config', {
        tiktokUsername: 'rondavidin',
        timer: { initialSeconds: 7200, secondsPerTap: -0.5, secondsPerCoin: 2, secondsPerFollow: 10, tapOffset: 0 }
      });
      return;
    }
    if (sanitizeBrokenEmojis(s.config)) {
      api('/api/config', { giftActions: s.config.giftActions });
    }
    updateStats(s);
    if (!editorsLoaded) {
      renderEditors(s.config);
      editorsLoaded = true;
    }
  },
  state(s) {
    sanitizeBrokenEmojis(s.config);
    updateStats(s);
    updateSessionAnalytics();
    updateWsHealth(true, s?.wsClients);
  },
  health(h) {
    updateWsHealth(true, h?.wsClients);
  },
  streamers(data) {
    streamersState = { ...streamersState, ...data };
    renderStreamers();
  },
  timer(t) {
    if (t.delta && t.delta < 0) window._serverHasNegativeTap = true;
    if (appState) appState.timer = t;
    const fmt = TikPulse.formatTime(getEffectiveTimerSeconds(appState), true);
    const sEl = document.getElementById('statTimer');
    const tEl = document.getElementById('topTimerBadge');
    if (sEl) sEl.textContent = fmt;
    if (tEl) tEl.textContent = fmt;
  },
  viewers(v) {
    const vEl = document.getElementById('statViewers');
    if (vEl) vEl.textContent = v.viewerCount;
  },
  gift(g) {
    pushActivityRow(`${g.emoji} ${g.nickname} sent ${g.giftName} x${g.repeatCount} (${g.totalCoins} coins)`, 'GIFT');
    const rule = (appState?.config?.giftActions || []).find(a => String(a.giftName || '').toLowerCase() === String(g.giftName || '').toLowerCase());
    appendLiveEventLog(`${g.nickname} • ${g.giftName} ×${g.repeatCount} (${g.totalCoins}c)${rule ? ' → ' + rule.actionLabel : ''}`, rule?.side || '');
    updateSessionAnalytics();
  },
  follow(f) {
    pushActivityRow(`${f.nickname} followed the stream`, 'FOLLOW');
    appendLiveEventLog(`${f.nickname} followed the stream`, 'help');
    updateSessionAnalytics();
  },
  tap_milestone(m) {
    pushActivityRow(`🎉 ${m.nickname} hit ${Number(m.taps || 0).toLocaleString()} taps -> ${m.reward}`, 'MILESTONE');
    toast(`🎉 ${m.nickname} hit ${m.everyTaps} taps! (${m.reward})`);
  },
  async like(l) {
    pushActivityRow(`${l.nickname} tapped +${l.likeCount} likes`, 'TAP');
  },
  chat(c) { pushActivityRow(`${c.nickname}: ${c.comment}`, 'CHAT'); }
});
