const express = require('express');
const http = require('http');
const path = require('path');
const fs = require('fs');
const os = require('os');
const { spawn } = require('child_process');
const { WebSocketServer } = require('ws');
const { TikTokLiveConnection, WebcastPushConnection } = require('tiktok-live-connector');
const { GiftJar } = require('./gift-jar');
const TikTokConnClass = TikTokLiveConnection || WebcastPushConnection;

const ROOT = __dirname;
const CONFIG_PATH = path.join(ROOT, 'config.json');
const DEFAULT_CONFIG_PATH = path.join(ROOT, 'config.default.json');
const STREAMERS_PATH = path.join(ROOT, 'streamers.json');
const GIFT_CATALOG_PATH = path.join(ROOT, 'gift-catalog.json');
const OWNER_USERNAME = 'rondavidin';

const BUILTIN_TIKTOK_GIFTS = [
  { name: 'A Shard of Hope', coins: 1, emoji: '🛡️' },
  { name: 'Bibingka', coins: 1, emoji: '🍰' },
  { name: 'Blow a kiss', coins: 1, emoji: '💋' },
  { name: 'Blue Lightning', coins: 1, emoji: '⚡' },
  { name: 'Cake Slice', coins: 1, emoji: '🍰' },
  { name: 'Club Cheers', coins: 1, emoji: '🍻' },
  { name: 'coldy', coins: 1, emoji: '❄️' },
  { name: 'Community Heart', coins: 1, emoji: '❤️' },
  { name: 'Eye for an Eye', coins: 1, emoji: '👁️' },
  { name: 'Fire', coins: 1, emoji: '🔥' },
  { name: 'Freestyle', coins: 1, emoji: '🎹' },
  { name: 'GG', coins: 1, emoji: '🎮' },
  { name: 'Glow Stick', coins: 1, emoji: '✨' },
  { name: 'Go Popular', coins: 1, emoji: '📣' },
  { name: 'Halloween mood', coins: 1, emoji: '👻' },
  { name: 'Heart Me', coins: 1, emoji: '🧡' },
  { name: 'Ice Cream Cone', coins: 1, emoji: '🍦' },
  { name: 'LIVE FEST 26', coins: 1, emoji: '🎵' },
  { name: 'Rose', coins: 1, emoji: '🌹' },
  { name: 'TikTok', coins: 1, emoji: '🎵' },
  { name: 'Thumbs Up', coins: 1, emoji: '👍' },
  { name: 'Coffee', coins: 1, emoji: '☕' },
  { name: 'Finger Heart', coins: 5, emoji: '❤️' },
  { name: 'Overreact', coins: 5, emoji: '😜' },
  { name: 'Panda', coins: 5, emoji: '🐼' },
  { name: 'Super Popular', coins: 9, emoji: '🌟' },
  { name: 'Heart Gaze', coins: 10, emoji: '💙' },
  { name: 'Rosa', coins: 10, emoji: '🌺' },
  { name: 'Friendship Necklace', coins: 10, emoji: '📿' },
  { name: 'Tiny Dino', coins: 10, emoji: '🐉' },
  { name: 'Live Up Earth', coins: 15, emoji: '🌍' },
  { name: 'Perfume', coins: 20, emoji: '💎' },
  { name: 'Rage Mode', coins: 20, emoji: '🔥' },
  { name: 'Love-you', coins: 25, emoji: '⚒️' },
  { name: 'Doughnut', coins: 30, emoji: '🍩' },
  { name: 'Butterfly', coins: 88, emoji: '✨' },
  { name: 'Cap', coins: 99, emoji: '🎩' },
  { name: 'Paper Crane', coins: 99, emoji: '🕊️' },
  { name: 'Hat and Mustache', coins: 99, emoji: '🎩' },
  { name: 'Hand Hearts', coins: 100, emoji: '💖' },
  { name: 'Confetti', coins: 100, emoji: '🎉' },
  { name: 'Star', coins: 100, emoji: '⭐' },
  { name: 'Sunglasses', coins: 199, emoji: '🕶️' },
  { name: 'Hearts', coins: 199, emoji: '💕' },
  { name: 'Corgi', coins: 299, emoji: '🐶' },
  { name: 'Boxing Gloves', coins: 299, emoji: '💥' },
  { name: 'Money Gun', coins: 500, emoji: '💵' },
  { name: 'Crown', coins: 500, emoji: '👑' },
  { name: 'Swan', coins: 699, emoji: '🕊️' },
  { name: 'Train', coins: 899, emoji: '🚂' },
  { name: 'Galaxy', coins: 1000, emoji: '🌌' },
  { name: 'Diamond', coins: 1000, emoji: '💎' },
  { name: 'Fireworks', coins: 1088, emoji: '🎆' },
  { name: 'Whale', coins: 2150, emoji: '🐳' },
  { name: 'Motorcycle', coins: 2988, emoji: '🏍️' },
  { name: 'Meteor Shower', coins: 3000, emoji: '☄️' },
  { name: 'Private Jet', coins: 4888, emoji: '✈️' },
  { name: 'Sports Car', coins: 7000, emoji: '🏎️' },
  { name: 'Interstellar', coins: 10000, emoji: '🚀' },
  { name: 'Falcon', coins: 10999, emoji: '🦅' },
  { name: 'Castle', coins: 20000, emoji: '🏰' },
  { name: 'Lion', coins: 29999, emoji: '🦁' },
  { name: 'TikTok Universe', coins: 44999, emoji: '🌌' }
];

function loadGiftCatalog() {
  const map = new Map();
  BUILTIN_TIKTOK_GIFTS.forEach((g) => map.set(g.name.toLowerCase(), { ...g }));
  if (fs.existsSync(GIFT_CATALOG_PATH)) {
    try {
      const saved = JSON.parse(fs.readFileSync(GIFT_CATALOG_PATH, 'utf8'));
      if (Array.isArray(saved)) {
        saved.forEach((g) => {
          if (!g || !g.name) return;
          const k = String(g.name).trim().toLowerCase();
          const prev = map.get(k) || {};
          map.set(k, {
            id: g.id || prev.id || null,
            name: g.name,
            coins: Number(g.coins ?? g.diamond_count ?? prev.coins) || 1,
            emoji: g.emoji || prev.emoji || '🎁',
            imgUrl: g.imgUrl || prev.imgUrl || ''
          });
        });
      }
    } catch (_) {}
  }
  return Array.from(map.values()).sort((a, b) => (a.coins - b.coins) || a.name.localeCompare(b.name));
}

async function syncTikTokGiftCatalog(conn) {
  if (!conn || typeof conn.fetchAvailableGifts !== 'function') return null;
  try {
    const raw = await conn.fetchAvailableGifts();
    if (!Array.isArray(raw) || raw.length === 0) return null;
    const normalized = raw
      .filter((g) => g && g.name)
      .map((g) => ({
        id: g.id || null,
        name: g.name,
        coins: Number(g.diamond_count ?? g.coins) || 1,
        emoji: '🎁',
        imgUrl: g.image?.url_list?.[0] || g.icon?.url_list?.[0] || ''
      }));
    fs.writeFileSync(GIFT_CATALOG_PATH, JSON.stringify(normalized, null, 2));
    console.log(`[GiftCatalog] Synced ${normalized.length} TikTok gifts!`);
    return loadGiftCatalog();
  } catch (err) {
    console.warn('[GiftCatalog] Sync skipped:', err?.message || err);
    return null;
  }
}

function loadConfig() {
  const defaults = JSON.parse(fs.readFileSync(DEFAULT_CONFIG_PATH, 'utf8'));
  if (!fs.existsSync(CONFIG_PATH)) {
    fs.writeFileSync(CONFIG_PATH, JSON.stringify(defaults, null, 2));
    return defaults;
  }
  try {
    const saved = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
    return deepMerge(defaults, saved);
  } catch (err) {
    console.error('[Config] Failed to parse config.json, using defaults:', err.message);
    return defaults;
  }
}

let _saveConfigTimer = null;
let _pendingConfig = null;
function flushConfigNow() {
  if (!_pendingConfig) return;
  try {
    const tmp = CONFIG_PATH + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(_pendingConfig, null, 2));
    fs.renameSync(tmp, CONFIG_PATH);
  } catch (_) {
    try { fs.writeFileSync(CONFIG_PATH, JSON.stringify(_pendingConfig, null, 2)); } catch (__) {}
  }
  _pendingConfig = null;
}
function saveConfig(cfg) {
  _pendingConfig = cfg;
  if (_saveConfigTimer) clearTimeout(_saveConfigTimer);
  _saveConfigTimer = setTimeout(() => {
    _saveConfigTimer = null;
    flushConfigNow();
  }, 250);
}
process.on('beforeExit', flushConfigNow);
process.on('SIGINT', () => { flushConfigNow(); process.exit(0); });
process.on('SIGTERM', () => { flushConfigNow(); process.exit(0); });

// Auto-prune stale .cmd files in game-queue so folder never bloats
function pruneStaleQueueFiles(maxAgeMs = 90_000) {
  try {
    const dir = (config && config.gameBridge && config.gameBridge.queueDir) || path.join(ROOT, 'game-queue');
    if (!fs.existsSync(dir)) return 0;
    const now = Date.now();
    let removed = 0;
    for (const name of fs.readdirSync(dir)) {
      if (!name.endsWith('.cmd') && !name.endsWith('.tmp')) continue;
      const full = path.join(dir, name);
      try {
        const st = fs.statSync(full);
        if (now - st.mtimeMs > maxAgeMs) {
          fs.unlinkSync(full);
          removed++;
        }
      } catch (_) {}
    }
    return removed;
  } catch (_) { return 0; }
}
setTimeout(() => pruneStaleQueueFiles(90_000), 3000);
setInterval(() => pruneStaleQueueFiles(90_000), 180_000);

function normalizeStreamerUsername(raw) {
  let u = String(raw || '').trim();
  const urlMatch = u.match(/tiktok\.com\/@([^/?#]+)/i);
  if (urlMatch) u = urlMatch[1];
  return u.replace(/^@+/, '').trim().toLowerCase();
}

function loadStreamers() {
  const fallback = { owner: OWNER_USERNAME, approved: [], pending: [] };
  if (!fs.existsSync(STREAMERS_PATH)) {
    fs.writeFileSync(STREAMERS_PATH, JSON.stringify(fallback, null, 2));
    return fallback;
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(STREAMERS_PATH, 'utf8'));
    return {
      owner: normalizeStreamerUsername(parsed.owner) || OWNER_USERNAME,
      approved: Array.isArray(parsed.approved) ? parsed.approved : [],
      pending: Array.isArray(parsed.pending) ? parsed.pending : []
    };
  } catch (err) {
    console.error('[Streamers] Failed to parse streamers.json:', err.message);
    return fallback;
  }
}

let streamersData = loadStreamers();

function saveStreamers() {
  fs.writeFileSync(STREAMERS_PATH, JSON.stringify(streamersData, null, 2));
}

function isStreamerAllowed(rawUsername) {
  const u = normalizeStreamerUsername(rawUsername);
  if (!u) return false;
  if (u === streamersData.owner) return true;
  return streamersData.approved.some((s) => normalizeStreamerUsername(s.username) === u && s.status === 'active');
}

function getStreamerStatus(rawUsername) {
  const u = normalizeStreamerUsername(rawUsername);
  if (!u) return 'none';
  if (u === streamersData.owner) return 'owner';
  const appEntry = streamersData.approved.find((s) => normalizeStreamerUsername(s.username) === u);
  if (appEntry) return appEntry.status === 'active' ? 'approved' : 'revoked';
  if (streamersData.pending.some((s) => normalizeStreamerUsername(s.username) === u)) return 'pending';
  return 'none';
}

function touchStreamerLastSeen(rawUsername) {
  const u = normalizeStreamerUsername(rawUsername);
  const entry = streamersData.approved.find((s) => normalizeStreamerUsername(s.username) === u);
  if (entry) {
    entry.lastSeen = Date.now();
    saveStreamers();
  }
}

function isLocalOwnerRequest(req) {
  if (req.headers['x-forwarded-for']) return false;
  const ip = String(req.ip || req.socket?.remoteAddress || '');
  return ip === '127.0.0.1' || ip === '::1' || ip === '::ffff:127.0.0.1';
}

function getLanJoinUrls(port) {
  const urls = [];
  const ifaces = os.networkInterfaces();
  for (const name of Object.keys(ifaces)) {
    for (const iface of ifaces[name] || []) {
      if (iface.family === 'IPv4' && !iface.internal) {
        urls.push(`http://${iface.address}:${port}/join`);
      }
    }
  }
  return urls;
}

function deepMerge(target, source) {
  const out = { ...target };
  for (const key of Object.keys(source || {})) {
    if (
      source[key] &&
      typeof source[key] === 'object' &&
      !Array.isArray(source[key]) &&
      target[key] &&
      typeof target[key] === 'object' &&
      !Array.isArray(target[key])
    ) {
      out[key] = deepMerge(target[key], source[key]);
    } else {
      out[key] = source[key];
    }
  }
  return out;
}

let config = loadConfig();
if (!config.jar) config.jar = { capacity: 50 };
if (!config.jar.fps) config.jar.fps = 60;
if (config.jar.liquidFill === undefined) config.jar.liquidFill = true;
if (!config.tapMilestone) {
  config.tapMilestone = { enabled: true, everyTaps: 1000, command: 'pz_feast', label: 'Burger Feast (1k Taps)' };
}
if (!config.macros) {
  config.macros = { armed: false, targetWindow: 'Active Window' };
}
if (!config.giftBoardPlus) {
  config.giftBoardPlus = {
    orientation: 'vertical',
    textPos: 'right',
    showName: false,
    items: [
      { giftName: 'Rose', emoji: '🌹', value: '+100', enabled: true },
      { giftName: 'Finger Heart', emoji: '❤️', value: '+250', enabled: true },
      { giftName: 'Heart Gaze', emoji: '💙', value: '+500', enabled: true },
      { giftName: 'Perfume', emoji: '💎', value: '+1000', enabled: true }
    ]
  };
}
if (!config.giftBoardMinus) {
  config.giftBoardMinus = {
    orientation: 'vertical',
    textPos: 'left',
    showName: false,
    items: [
      { giftName: 'LIVE FEST 26', emoji: '🎵', value: '-100', enabled: true },
      { giftName: 'Overreact', emoji: '😜', value: '-250', enabled: true },
      { giftName: 'Rosa', emoji: '🌺', value: '-500', enabled: true },
      { giftName: 'Rage Mode', emoji: '🔥', value: '-1000', enabled: true }
    ]
  };
}

// Persistent Windows Keyboard Macro Runner (Win32 keybd_event + Window Focus + Sequential Queue)
let macroWorker = null;
const macroQueue = [];
let macroQueueRunning = false;
const MACRO_VK_MAP = {
  SPACE: 0x20, SPACEBAR: 0x20, ENTER: 0x0D, RETURN: 0x0D, TAB: 0x09, ESC: 0x1B, ESCAPE: 0x1B, BACKSPACE: 0x08,
  MINUS: 0xBD, '-': 0xBD, EQUALS: 0xBB, '=': 0xBB, PLUS: 0xBB,
  LEFT: 0x25, UP: 0x26, RIGHT: 0x27, DOWN: 0x28,
  CTRL: 0x11, CONTROL: 0x11, ALT: 0x12, SHIFT: 0x10,
  F1: 0x70, F2: 0x71, F3: 0x72, F4: 0x73, F5: 0x74, F6: 0x75,
  F7: 0x76, F8: 0x77, F9: 0x78, F10: 0x79, F11: 0x7A, F12: 0x7B
};

function resolveSingleKeyVk(k) {
  const up = String(k || '').trim().toUpperCase();
  if (!up) return null;
  if (MACRO_VK_MAP[up]) return MACRO_VK_MAP[up];
  if (up.length === 1) {
    const code = up.charCodeAt(0);
    if ((code >= 48 && code <= 57) || (code >= 65 && code <= 90)) return code;
  }
  return null;
}

function resolveMacroSpec(keyStr) {
  const raw = String(keyStr || '').trim();
  if (!raw) return null;
  // Support multi-step sequences separated by '>' or ';'
  if (raw.includes('>') || raw.includes(';') || /^CHEAT:/i.test(raw) || /^TYPE:/i.test(raw) || /^MOUSE:/i.test(raw) || /^SHIELD:/i.test(raw) || /\+/.test(raw)) {
    return { sequence: raw };
  }
  const parts = raw.toUpperCase().split(':');
  const k = parts[0].trim();
  const holdMs = Math.max(45, Math.min(8000, Number(parts[1]) || 90));
  const vk = resolveSingleKeyVk(k);
  if (!vk) return null;
  return { vk, holdMs, extended: (vk >= 0x25 && vk <= 0x28) ? 1 : 0 };
}

function parseMacroSequenceSteps(seqStr) {
  const tokens = String(seqStr || '').split(/\s*(?:>|;)\s*/).map((s) => s.trim()).filter(Boolean);
  const steps = [];
  for (const tok of tokens) {
    const waitM = tok.match(/^WAIT\s*:\s*(\d+)$/i);
    if (waitM) {
      steps.push({ type: 'WAIT', ms: Math.max(20, Math.min(5000, Number(waitM[1]) || 50)) });
      continue;
    }
    const mouseM = tok.match(/^MOUSE\s*:\s*([A-Z_]+)(?:\s*:\s*(\d+))?$/i);
    if (mouseM) {
      steps.push({ type: 'MOUSE', action: mouseM[1].toUpperCase(), ms: Math.max(120, Math.min(15000, Number(mouseM[2]) || 1200)) });
      continue;
    }
    const shieldM = tok.match(/^SHIELD\s*:\s*(\d+)$/i);
    if (shieldM) {
      steps.push({ type: 'SHIELD', seconds: Math.max(1, Math.min(120, Number(shieldM[1]) || 5)) });
      continue;
    }
    const cheatM = tok.match(/^CHEAT\s*:\s*(.+)$/i);
    if (cheatM) {
      const text = cheatM[1].trim().replace(/[\r\n|]/g, '');
      steps.push({ type: 'KEY', vk: 0x0D, modVk: 0, holdMs: 35, ext: 0 });
      steps.push({ type: 'WAIT', ms: 75 });
      steps.push({ type: 'TYPE', text, delayMs: 8 });
      steps.push({ type: 'WAIT', ms: 50 });
      steps.push({ type: 'KEY', vk: 0x0D, modVk: 0, holdMs: 35, ext: 0 });
      continue;
    }
    const typeM = tok.match(/^TYPE\s*:\s*(.+)$/i);
    if (typeM) {
      steps.push({ type: 'TYPE', text: typeM[1].trim().replace(/[\r\n|]/g, ''), delayMs: 8 });
      continue;
    }
    // Check modifier combo like CTRL+F1, CTRL+1, ALT+F
    const parts = tok.split(':');
    const holdMs = Math.max(40, Math.min(8000, Number(parts[1]) || 65));
    const combo = parts[0].split('+').map((p) => p.trim().toUpperCase()).filter(Boolean);
    if (combo.length === 2) {
      const modVk = resolveSingleKeyVk(combo[0]);
      const vk = resolveSingleKeyVk(combo[1]);
      if (modVk && vk) {
        steps.push({ type: 'KEY', vk, modVk, holdMs, ext: (vk >= 0x25 && vk <= 0x28) ? 1 : 0 });
      }
    } else if (combo.length === 1) {
      const vk = resolveSingleKeyVk(combo[0]);
      if (vk) {
        steps.push({ type: 'KEY', vk, modVk: 0, holdMs, ext: (vk >= 0x25 && vk <= 0x28) ? 1 : 0 });
      }
    }
  }
  return steps;
}

function initMacroWorker() {
  if (process.platform !== 'win32' || macroWorker) return;
  const workerPath = path.join(__dirname, 'macro-worker.ps1');
  if (!fs.existsSync(workerPath)) {
    console.warn('[Macro] macro-worker.ps1 not found');
    return;
  }
  try {
    macroWorker = spawn('powershell.exe', ['-NoProfile', '-NoLogo', '-ExecutionPolicy', 'Bypass', '-File', workerPath], {
      stdio: ['pipe', 'pipe', 'pipe'],
      windowsHide: true
    });
    macroWorker.stdout.on('data', (d) => {
      const msg = d.toString().trim();
      if (msg === 'READY') console.log('[Macro] Win32 SendInput worker READY');
    });
    macroWorker.stderr.on('data', (d) => {
      const errTxt = d.toString().trim();
      if (errTxt) console.warn('[Macro] Worker stderr:', errTxt);
    });
    macroWorker.on('exit', () => { macroWorker = null; });
    macroWorker.on('error', (err) => { console.warn('[Macro] Worker error:', err.message); macroWorker = null; });
  } catch (err) {
    console.warn('[Macro] Worker init failed:', err.message);
  }
}

let gameToastWorker = null;
function initGameToastWorker() {
  if (process.platform !== 'win32' || gameToastWorker) return;
  const toastScript = path.join(__dirname, 'game-toast.ps1');
  if (!fs.existsSync(toastScript)) return;
  try {
    gameToastWorker = spawn('powershell.exe', ['-NoProfile', '-NoLogo', '-STA', '-ExecutionPolicy', 'Bypass', '-File', toastScript], {
      stdio: ['pipe', 'ignore', 'ignore'],
      windowsHide: true
    });
    gameToastWorker.on('exit', () => { gameToastWorker = null; });
    gameToastWorker.on('error', () => { gameToastWorker = null; });
  } catch (err) {
    console.warn('[GameToast] Worker init failed:', err.message);
  }
}

function showInGameToast(side, topLine, bottomLine) {
  if (process.platform !== 'win32') return;
  initGameToastWorker();
  if (gameToastWorker && gameToastWorker.stdin && !gameToastWorker.stdin.destroyed) {
    const clean = (s) => String(s || '').replace(/[\r\n|]/g, ' ').trim();
    gameToastWorker.stdin.write(`${clean(side)}|${clean(topLine)}|${clean(bottomLine)}\n`);
  }
}

let climbingShieldUntil = 0;

function processMacroQueue() {
  if (macroQueueRunning || macroQueue.length === 0) return;
  macroQueueRunning = true;
  const job = macroQueue.shift();
  initMacroWorker();
  if (macroWorker && macroWorker.stdin && !macroWorker.stdin.destroyed) {
    const safeTarget = String(job.targetWindow || 'Active Window').replace(/[\r\n|]/g, '');
    if (safeTarget && safeTarget !== 'Active Window') {
      macroWorker.stdin.write(`FOCUS|${safeTarget}\n`);
    }
    let estMs = 60;
    for (const st of job.steps) {
      if (st.type === 'KEY') {
        macroWorker.stdin.write(`KEY|${st.vk}|${st.modVk || 0}|${st.holdMs}|${st.ext || 0}\n`);
        estMs += st.holdMs + 50;
      } else if (st.type === 'MOUSE') {
        macroWorker.stdin.write(`MOUSE|${st.action}|${st.ms || 1200}\n`);
        estMs += (st.ms || 1200) + 80;
      } else if (st.type === 'TYPE') {
        macroWorker.stdin.write(`TYPE|${st.text}|${st.delayMs || 8}\n`);
        estMs += st.text.length * ((st.delayMs || 8) + 8) + 30;
      } else if (st.type === 'WAIT') {
        macroWorker.stdin.write(`WAIT|${st.ms}\n`);
        estMs += st.ms;
      }
    }
    setTimeout(() => {
      macroQueueRunning = false;
      processMacroQueue();
    }, estMs + 180); // 180ms sequential buffer so SC2 chat boxes never overlap
  } else {
    macroQueueRunning = false;
  }
}

function clearMacroQueue(targetWindow = 'Active Window') {
  macroQueue.length = 0;
  initMacroWorker();
  if (macroWorker && macroWorker.stdin && !macroWorker.stdin.destroyed) {
    const safeTarget = String(targetWindow || 'Active Window').replace(/[\r\n|]/g, '');
    if (safeTarget && safeTarget !== 'Active Window') {
      macroWorker.stdin.write(`FOCUS|${safeTarget}\n`);
      macroWorker.stdin.write(`KEY|27|0|50|0\n`); // ESC for SC2 / RTS chat boxes
    }
    macroWorker.stdin.write(`MOUSE|RELEASE_ALL|0\n`); // Release any held mouse/movement keys
  }
}

function triggerWindowsMacro(macroKey, targetWindow = 'Active Window', force = false, isTroll = null) {
  const spec = resolveMacroSpec(macroKey);
  if (!spec) return false;
  const steps = spec.sequence
    ? parseMacroSequenceSteps(spec.sequence)
    : [{ type: 'KEY', vk: spec.vk, modVk: 0, holdMs: spec.holdMs, ext: spec.extended }];
  if (!steps.length) return false;

  // Handle Shield (works even if macros are armed or previewing)
  const shieldStep = steps.find((s) => s.type === 'SHIELD');
  if (shieldStep) {
    climbingShieldUntil = Math.max(Date.now(), climbingShieldUntil) + shieldStep.seconds * 1000;
    macroQueue.length = 0; // cancel pending trolls immediately
    if (typeof broadcast === 'function') {
      broadcast('climbingShield', { until: climbingShieldUntil, seconds: shieldStep.seconds });
    }
    return true;
  }

  // Block incoming trolls (mouse or keyboard) while Shield is active (allow helper HOLD_LEFT)
  const isBlockedTroll = isTroll === true || (isTroll === null && steps.some((s) => s.type === 'MOUSE' && s.action !== 'HOLD_LEFT'));
  if (!force && Date.now() < climbingShieldUntil && isBlockedTroll) {
    if (typeof broadcast === 'function') {
      broadcast('climbingBlocked', { action: macroKey, until: climbingShieldUntil });
    }
    return false;
  }

  if (!force && !config.macros?.armed) return false;
  macroQueue.push({ steps, targetWindow });
  processMacroQueue();
  return true;
}
// Sanitize any newer Unicode emojis (like 🫰, 🦝, 🦺, 🪓) saved in config.json that render as □ on Windows 10
const WIN10_SAFE_EMOJI = { '🫰': '❤️', '🪙': '💰', '🏺': '🎁', '🪐': '🌌', '🦝': '🦊', '🦺': '🛡️', '🪓': '⚒️', '🧢': '🎩', '🪖': '🎩', '🥀': '🌺', '👙': '👗', '🫶': '💖', '🩵': '💙', '🪄': '✨', '🧴': '💎', '🥶': '❄️', '🤪': '😜', '🦖': '🐉', '🥊': '💥', '🤎': '❤️', '🎖️': '⭐', '🦋': '✨', '🦢': '🕊️' };
if (Array.isArray(config.giftActions)) {
  let changed = false;
  config.giftActions.forEach((a) => {
    if (WIN10_SAFE_EMOJI[a.emoji]) {
      a.emoji = WIN10_SAFE_EMOJI[a.emoji];
      changed = true;
    }
    if (a.actionLabel) {
      let lbl = a.actionLabel;
      for (const [bad, good] of Object.entries(WIN10_SAFE_EMOJI)) {
        lbl = lbl.split(bad).join(good);
      }
      if (lbl !== a.actionLabel) {
        a.actionLabel = lbl;
        changed = true;
      }
    }
  });
  if (changed) saveConfig(config);
}
if (!config.gameBridge.queueDir || !fs.existsSync(path.dirname(config.gameBridge.queueDir))) {
  config.gameBridge.queueDir = path.join(ROOT, 'game-queue');
  saveConfig(config);
}
if (!fs.existsSync(config.gameBridge.queueDir)) {
  fs.mkdirSync(config.gameBridge.queueDir, { recursive: true });
}

// Live runtime state (persisted to live-session.json so Top Gifters & Jar never disappear on restart!)
const SESSION_PATH = path.join(ROOT, 'live-session.json');

const state = {
  connected: false,
  connecting: false,
  standby: false,
  username: (config.tiktokUsername && config.tiktokUsername !== 'rondavidln') ? config.tiktokUsername : 'rondavidin',
  roomId: null,
  sessionRoomId: null,
  viewerCount: 0,
  totalLikes: 0,
  totalCoins: 0,
  totalFollows: 0,
  jarCount: 0,
  jarCoins: 0,
  jarGifts: [],
  timer: {
    remainingSeconds: config.timer.initialSeconds,
    running: false,
    expired: false
  },
  lastX: {
    gifter: null,
    follower: null,
    sharer: null,
    liker: null
  },
  gifters: {}, // ONLY real coin gifters: username -> { username, nickname, avatar, coins, count, lastGift }
  tappers: {}, // Separate Tap-Tapers: username -> { username, nickname, avatar, taps }
  topStreak: null, // { username, nickname, giftName, repeatCount, coins }
  recentChat: [],
  recentEvents: [],
  likeBucket: 0,
  attendance: {},
  winScore: 0,
  highestWin: 0,
  biggestGift: null
};

const SIM_USERNAMES = new Set([
  'vip_viewer', 'cowboyfan99', 'testlive', 'vip_legend', 'silenthunter',
  'rosequeen', 'pyramidslayer', 'outlawking', 'taphero', 'tapmaster',
  'newoutlaw', 'newviewer', 'streamsharer', 'viewer123'
]);

const liveGiftJar = new GiftJar({ streakTtlMs: 60_000 });

function resetLiveStreamStats(newRoomId = null) {
  liveGiftJar.reset();
  state.sessionRoomId = newRoomId;
  state.gifters = {};
  state.tappers = {};
  state.topStreak = null;
  state.biggestGift = null;
  state.lastX = { gifter: null, follower: null, sharer: null, liker: null };
  state.recentChat = [];
  state.attendance = {};
  state.winScore = 0;
  state.highestWin = 0;
  state.totalCoins = 0;
  state.totalLikes = 0;
  state.totalFollows = 0;
  state.jarCount = 0;
  state.jarCoins = 0;
  state.jarGifts = [];
  config.goals.coins.current = 0;
  config.goals.likes.current = 0;
  config.goals.follows.current = 0;
  saveLiveSession();
  broadcast('jar_reset', {});
  broadcast('state', getPublicState());
}

function loadLiveSession() {
  try {
    if (!fs.existsSync(SESSION_PATH)) return;
    const saved = JSON.parse(fs.readFileSync(SESSION_PATH, 'utf8'));
    if (saved.roomId) state.sessionRoomId = String(saved.roomId);
    if (saved.gifters && typeof saved.gifters === 'object') {
      state.gifters = { ...saved.gifters };
      for (const k of Object.keys(state.gifters)) {
        const g = state.gifters[k];
        if (SIM_USERNAMES.has(k.toLowerCase()) || !g || g.lastGift === '🎁 Gift') {
          delete state.gifters[k];
        }
      }
    }
    if (saved.tappers && typeof saved.tappers === 'object') {
      state.tappers = { ...saved.tappers };
      for (const k of Object.keys(state.tappers)) {
        if (SIM_USERNAMES.has(k.toLowerCase()) || !state.tappers[k]) {
          delete state.tappers[k];
        }
      }
    }
    if (saved.topStreak && !SIM_USERNAMES.has(String(saved.topStreak.username || '').toLowerCase())) {
      state.topStreak = saved.topStreak;
    }
    if (saved.biggestGift && !SIM_USERNAMES.has(String(saved.biggestGift.username || '').toLowerCase())) {
      state.biggestGift = saved.biggestGift;
    }
    if (saved.lastX) {
      const cleanLast = (entry) => (entry && !SIM_USERNAMES.has(String(entry.username || '').toLowerCase())) ? entry : null;
      state.lastX = {
        gifter: state.lastX.gifter || cleanLast(saved.lastX.gifter),
        follower: state.lastX.follower || cleanLast(saved.lastX.follower),
        sharer: state.lastX.sharer || cleanLast(saved.lastX.sharer),
        liker: state.lastX.liker || cleanLast(saved.lastX.liker)
      };
    }
    if (typeof saved.totalCoins === 'number' && saved.totalCoins > state.totalCoins) state.totalCoins = saved.totalCoins;
    if (typeof saved.jarCount === 'number' && saved.jarCount > state.jarCount) state.jarCount = saved.jarCount;
    if (typeof saved.jarCoins === 'number' && saved.jarCoins > state.jarCoins) state.jarCoins = saved.jarCoins;
    if (Array.isArray(saved.jarGifts) && state.jarGifts.length === 0) state.jarGifts = saved.jarGifts.slice(-160);
    if (typeof saved.winScore === 'number' && state.winScore === 0) state.winScore = saved.winScore;
    if (typeof saved.highestWin === 'number' && state.highestWin === 0) state.highestWin = saved.highestWin;
    if (saved.attendance && typeof saved.attendance === 'object') {
      state.attendance = { ...saved.attendance, ...state.attendance };
      for (const k of Object.keys(state.attendance)) {
        if (SIM_USERNAMES.has(k.toLowerCase())) delete state.attendance[k];
      }
    }
  } catch (err) {
    console.warn('[Session] Failed to load live-session.json:', err.message);
  }
}

let saveSessionTimer = null;
let saveSessionInFlight = false;
let saveSessionDirty = false;

function buildLiveSessionPayload() {
  return JSON.stringify({
    roomId: state.roomId || state.sessionRoomId || null,
    totalCoins: state.totalCoins,
    totalLikes: state.totalLikes,
    totalFollows: state.totalFollows,
    jarCount: state.jarCount,
    jarCoins: state.jarCoins,
    jarGifts: state.jarGifts.slice(-160),
    gifters: state.gifters,
    tappers: state.tappers,
    topStreak: state.topStreak,
    biggestGift: state.biggestGift,
    lastX: state.lastX,
    winScore: state.winScore,
    highestWin: state.highestWin,
    attendance: state.attendance,
    updatedAt: Date.now()
  }, null, 2);
}

async function flushLiveSessionAsync() {
  if (saveSessionInFlight) {
    saveSessionDirty = true;
    return;
  }
  saveSessionInFlight = true;
  saveSessionDirty = false;
  try {
    await fs.promises.writeFile(SESSION_PATH, buildLiveSessionPayload());
  } catch (_) {
  } finally {
    saveSessionInFlight = false;
    if (saveSessionDirty) {
      saveLiveSession();
    }
  }
}

function saveLiveSession(immediate = false) {
  clearTimeout(saveSessionTimer);
  if (immediate) {
    flushLiveSessionAsync();
    return;
  }
  saveSessionTimer = setTimeout(flushLiveSessionAsync, 1500);
}

function flushLiveSessionSync() {
  clearTimeout(saveSessionTimer);
  try {
    fs.writeFileSync(SESSION_PATH, buildLiveSessionPayload());
  } catch (_) {}
}

process.on('SIGINT', () => { flushLiveSessionSync(); process.exit(0); });
process.on('SIGTERM', () => { flushLiveSessionSync(); process.exit(0); });

loadLiveSession();

// Win score: joining / attendance / gifts / follows can +Win or -Win
function applyWin(delta, who, reason) {
  const d = Number(delta) || 0;
  if (d === 0) return 0;
  state.winScore = Number((state.winScore + d).toFixed(2));
  if (Math.abs(state.winScore) >= Math.abs(state.highestWin)) {
    state.highestWin = state.winScore;
  }
  broadcast('win_change', { delta: d, who, reason, score: state.winScore, highestWin: state.highestWin });
  broadcast('state', getPublicState());
  return d;
}

function rollWinDelta(baseAmount, mode = 'random') {
  const amt = Math.abs(Number(baseAmount) || 1);
  if (mode === 'plus') return amt;
  if (mode === 'minus') return -amt;
  // Default 'random': 50/50 Plus or Minus Win!
  return Math.random() < 0.5 ? amt : -amt;
}

// Attendance: who has joined, sent Heart Me, or checked in this stream
function markAttendance({ username, nickname, avatar, via, forceDelta }) {
  const key = String(username || nickname || '').toLowerCase();
  if (!key) return;
  const displayName = nickname || username;
  const isNew = !state.attendance[key];
  const wasChecked = isNew ? false : !!state.attendance[key].checkedIn;

  const wc = config.win || {};
  const mode = wc.mode || 'random'; // 'random' (+/-), 'plus' (+), 'minus' (-)
  let appliedDelta = 0;

  if (typeof forceDelta === 'number') {
    appliedDelta = forceDelta;
  } else if (via === 'checkin' && !wasChecked) {
    appliedDelta = rollWinDelta(wc.checkinDelta ?? 1, mode);
  } else if (via === 'heartme') {
    appliedDelta = rollWinDelta(wc.heartMeDelta ?? 5, mode);
  } else if (via === 'join' && isNew) {
    appliedDelta = rollWinDelta(wc.joinDelta ?? 1, mode);
  }

  if (isNew) {
    state.attendance[key] = {
      username: username || displayName,
      nickname: displayName,
      avatar: avatar || '',
      via,
      checkedIn: via === 'checkin' || via === 'heartme',
      winDelta: appliedDelta,
      ts: Date.now()
    };
  } else {
    state.attendance[key].ts = Date.now();
    if (via === 'checkin' || via === 'heartme') state.attendance[key].checkedIn = true;
    if (appliedDelta !== 0) {
      state.attendance[key].winDelta = (state.attendance[key].winDelta || 0) + appliedDelta;
      state.attendance[key].lastDelta = appliedDelta;
    }
  }

  if (appliedDelta !== 0) {
    applyWin(appliedDelta, displayName, via === 'heartme' ? 'Heart Me Attendance' : via === 'checkin' ? 'Attendance !here' : 'Joined');
  }
  broadcast('attendance', { nickname: displayName, via, isNew, winDelta: appliedDelta });
  broadcast('state', getPublicState());
}

let tiktokConnection = null;

// Express + WebSocket Server
const app = express();
app.use(express.json({ limit: '20mb' }));
app.use((req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  next();
});
app.use(express.static(path.join(ROOT, 'public'), { etag: false, lastModified: false }));

const SOUNDS_DIR = path.join(ROOT, 'public', 'sounds');
if (!fs.existsSync(SOUNDS_DIR)) {
  fs.mkdirSync(SOUNDS_DIR, { recursive: true });
}

const server = http.createServer(app);
const wss = new WebSocketServer({ server });

function getPublicState() {
  const topGifters = Object.values(state.gifters)
    .filter((g) => g && g.coins > 0 && g.lastGift !== '🎁 Gift')
    .sort((a, b) => b.coins - a.coins)
    .slice(0, 50);

  const topTappers = Object.values(state.tappers || {})
    .filter((t) => t && t.taps > 0)
    .sort((a, b) => b.taps - a.taps)
    .slice(0, 10);

  return {
    connected: state.connected,
    connecting: state.connecting,
    standby: state.standby,
    username: state.username,
    roomId: state.roomId,
    viewerCount: state.viewerCount,
    totalLikes: state.totalLikes,
    totalCoins: state.totalCoins,
    totalFollows: state.totalFollows,
    jarCount: state.jarCount,
    jarCoins: state.jarCoins,
    jarGifts: state.jarGifts.slice(-160),
    timer: state.timer,
    lastX: state.lastX,
    topGifters,
    topTappers,
    topStreak: state.topStreak,
    recentChat: state.recentChat.slice(-25),
    recentEvents: state.recentEvents.slice(-30),
    winScore: state.winScore,
    highestWin: state.highestWin,
    biggestGift: state.biggestGift,
    attendance: Object.values(state.attendance).sort((a, b) => b.ts - a.ts).slice(0, 40),
    attendanceCount: Object.keys(state.attendance).length,
    checkedInCount: Object.values(state.attendance).filter((a) => a.checkedIn).length,
    wsClients: [...wss.clients].filter((c) => c.readyState === 1).length,
    config
  };
}

function broadcast(type, payload) {
  const msg = JSON.stringify({ type, payload, ts: Date.now() });
  for (const client of wss.clients) {
    if (client.readyState === 1) {
      client.send(msg);
    }
  }
}

function broadcastHealth() {
  broadcast('health', {
    wsClients: [...wss.clients].filter((c) => c.readyState === 1).length,
    uptimeSec: Math.round(process.uptime())
  });
}

wss.on('connection', (ws) => {
  ws.isAlive = true;
  ws.on('pong', () => { ws.isAlive = true; });
  ws.send(JSON.stringify({ type: 'init', payload: getPublicState(), ts: Date.now() }));
  broadcastHealth();
  ws.on('close', () => broadcastHealth());
});

setInterval(() => {
  for (const client of wss.clients) {
    if (client.isAlive === false) {
      client.terminate();
      continue;
    }
    client.isAlive = false;
    client.ping();
  }
}, 20000);

// Countdown Timer Loop (1 second tick) — stops permanently when it hits 00:00!
setInterval(() => {
  if (state.timer.running && state.timer.remainingSeconds > 0) {
    state.timer.remainingSeconds = Math.max(0, Number((state.timer.remainingSeconds - 1).toFixed(2)));
    if (state.timer.remainingSeconds <= 0) {
      state.timer.remainingSeconds = 0;
      state.timer.running = false;
      state.timer.expired = true;
      broadcast('state', getPublicState());
    }
    broadcast('timer', { ...state.timer, delta: 0 });
  }
}, 1000);

function addTimerSeconds(sec, reason, isManual = false) {
  const delta = Number(sec);
  if (!delta || isNaN(delta)) return;
  // Once the timer hits 00:00, lock it at 0 so viewer gifts/follows/taps cannot put time back onto it!
  if (!isManual && (state.timer.expired || state.timer.remainingSeconds <= 0)) {
    state.timer.remainingSeconds = 0;
    state.timer.running = false;
    state.timer.expired = true;
    return;
  }
  state.timer.remainingSeconds = Math.max(0, Number((state.timer.remainingSeconds + delta).toFixed(2)));
  if (state.timer.remainingSeconds <= 0) {
    state.timer.remainingSeconds = 0;
    state.timer.running = false;
    state.timer.expired = true;
    broadcast('state', getPublicState());
  } else if (isManual) {
    state.timer.expired = false;
  }
  broadcast('timer', { ...state.timer, delta: Number(delta.toFixed(2)), reason });
}

// Auto-detect Left 4 Dead 2 folder & sync VScript addon automatically!
const L4D2_CANDIDATES = [
  'D:\\Left.4.Dead.2.v2.2.4.3\\Left.4.Dead.2.v2.2.4.3\\left4dead2',
  'D:\\SteamLibrary\\steamapps\\common\\Left 4 Dead 2\\left4dead2',
  'C:\\Program Files (x86)\\Steam\\steamapps\\common\\Left 4 Dead 2\\left4dead2',
  'D:\\Left 4 Dead 2\\left4dead2',
  'C:\\Left 4 Dead 2\\left4dead2',
  'D:\\Steam\\steamapps\\common\\Left 4 Dead 2\\left4dead2',
  'E:\\SteamLibrary\\steamapps\\common\\Left 4 Dead 2\\left4dead2'
];

function findAndSyncL4D2() {
  const nutSource = path.join(ROOT, 'mods', 'l4d2', 'director_base_addon.nut');
  for (const dir of L4D2_CANDIDATES) {
    if (fs.existsSync(dir)) {
      try {
        const vscriptsDir = path.join(dir, 'scripts', 'vscripts');
        const emsDir = path.join(dir, 'ems');
        if (!fs.existsSync(vscriptsDir)) fs.mkdirSync(vscriptsDir, { recursive: true });
        if (!fs.existsSync(emsDir)) fs.mkdirSync(emsDir, { recursive: true });
        const destNut = path.join(vscriptsDir, 'director_base_addon.nut');
        if (fs.existsSync(nutSource) && !fs.existsSync(destNut)) {
          fs.copyFileSync(nutSource, destNut);
          console.log(`[L4D2] Auto-installed director_base_addon.nut into ${destNut}`);
        }
        return emsDir;
      } catch (e) {
        console.error('[L4D2] Sync warning:', e.message);
      }
    }
  }
  return null;
}

// Auto-detect Project Zomboid folder & sync Lua spawner automatically!
const PZ_INSTALL_CANDIDATES = [
  'D:\\Project Zomboid',
  'C:\\Program Files (x86)\\Steam\\steamapps\\common\\ProjectZomboid',
  'D:\\SteamLibrary\\steamapps\\common\\ProjectZomboid'
];

function findAndSyncPZ() {
  const luaSource = path.join(ROOT, 'mods', 'pz', 'OMAY_TikTokSpawner.lua');
  for (const dir of PZ_INSTALL_CANDIDATES) {
    if (fs.existsSync(dir)) {
      try {
        const clientLuaDir = path.join(dir, 'media', 'lua', 'client');
        if (fs.existsSync(clientLuaDir) && fs.existsSync(luaSource)) {
          const destLua = path.join(clientLuaDir, 'OMAY_TikTokSpawner.lua');
          if (!fs.existsSync(destLua)) {
            fs.copyFileSync(luaSource, destLua);
            console.log(`[PZ] Auto-installed OMAY_TikTokSpawner.lua into ${destLua}`);
          }
        }
      } catch (e) {
        console.error('[PZ] Sync warning:', e.message);
      }
    }
  }
  const pzLuaDir = path.join(os.homedir(), 'Zomboid', 'Lua');
  try {
    if (!fs.existsSync(pzLuaDir)) fs.mkdirSync(pzLuaDir, { recursive: true });
    return pzLuaDir;
  } catch (_) {
    return null;
  }
}

// Game Bridge Queue Writer (for Project Zomboid / Left 4 Dead 2 / Silent Hill 2 UE4SS / RDR2)
function writeGameCommand(command, meta = {}) {
  if (!config.gameBridge.enabled || !command) return;
  try {
    const dir = config.gameBridge.queueDir;
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    const senderClean = (meta.sender || 'Viewer').replace(/[\r\n|]/g, ' ');
    const giftClean = (meta.gift || '').replace(/[\r\n|]/g, ' ');
    const countClean = meta.count || 1;
    const lineStr = `${command}|${senderClean}|${giftClean}|${countClean}\n`;

    // 1. Write to Project Zomboid C:\Users\<user>\Zomboid\Lua\omay_pz_queue.txt (auto-detected!)
    const pzLuaDir = findAndSyncPZ();
    if (pzLuaDir) {
      const pzQueuePath = path.join(pzLuaDir, 'omay_pz_queue.txt');
      fs.appendFileSync(pzQueuePath, lineStr, 'utf8');
    }

    // 2. Write to Left 4 Dead 2 ems/omay_queue.txt (auto-detected!)
    // NOTE: Squirrel's StringToFile(...,"") leaves a single NUL byte, and FileToString
    // stops at the first NUL -> the queue would look empty forever. Strip NULs before appending.
    const l4d2Ems = findAndSyncL4D2();
    if (l4d2Ems) {
      const qPath = path.join(l4d2Ems, 'omay_queue.txt');
      let existing = '';
      try { existing = fs.readFileSync(qPath, 'latin1').replace(/\0/g, ''); } catch (_) {}
      fs.writeFileSync(qPath, existing + lineStr, 'latin1');
    }

    // 3. Append to sh2_queue.txt for direct io.open() reading in UE4SS Lua
    const queueFile = path.join(dir, 'sh2_queue.txt');
    fs.appendFileSync(queueFile, lineStr, 'utf8');

    // 4. Append to ffs_queue.txt for Fast Food Simulator UE4SS Lua
    if (String(command).startsWith('ffs_')) {
      const ffsQueueFile = path.join(dir, 'ffs_queue.txt');
      fs.appendFileSync(ffsQueueFile, lineStr, 'utf8');
    }

    // 5. Append to digging_queue.txt for A Game About Digging a Hole UE4SS Voxel Mod
    if (String(command).startsWith('dig_')) {
      const digQueueFile = path.join(dir, 'digging_queue.txt');
      fs.appendFileSync(digQueueFile, lineStr, 'utf8');
    }

    // 3. Also write atomic .cmd file for external script bridges
    const id = `cmd_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const tmpPath = path.join(dir, `${id}.tmp`);
    const finalPath = path.join(dir, `${id}.cmd`);
    const lines = [
      `action=${command}`,
      `sender=${senderClean}`,
      `gift=${giftClean}`,
      `count=${countClean}`
    ].join('\n');
    fs.writeFileSync(tmpPath, lines, 'utf8');
    fs.renameSync(tmpPath, finalPath);
  } catch (err) {
    console.error('[GameBridge] Write failed:', err.message);
  }
}

function pushEventLog(evt) {
  state.recentEvents.push(evt);
  if (state.recentEvents.length > 50) state.recentEvents.shift();
}

function pickGiftEmoji(giftName = '') {
  const raw = String(giftName || '').trim().toLowerCase();
  const matched = (config.giftActions || []).find((a) => (a.giftName || '').trim().toLowerCase() === raw);
  if (matched && matched.emoji) return WIN10_SAFE_EMOJI[matched.emoji] || matched.emoji;
  if (raw === 'rose') return '🌹';
  if (raw === 'rosa') return '🌺';
  if (raw === 'heart me') return '🧡';
  if (raw === 'hand hearts' || raw === 'hand heart') return '🫶';
  if (raw.includes('finger heart') || raw === 'heart') return '❤️';
  if (raw === 'gg') return '🎮';
  if (raw.includes('tiktok')) return '🍺';
  if (raw.includes('love')) return '💘';
  if (raw.includes('cap') || raw.includes('helmet')) return '🪖';
  if (raw.includes('sunglass')) return '🕶️';
  if (raw.includes('crane')) return '🦢';
  if (raw.includes('corgi')) return '🐶';
  if (raw.includes('money')) return '💵';
  if (raw.includes('doughnut') || raw.includes('donut')) return '🍩';
  if (raw.includes('galaxy')) return '🌌';
  if (raw.includes('lion')) return '🦁';
  if (raw.includes('universe')) return '🌌';
  if (raw.includes('fire')) return '🔥';
  if (raw.includes('crown')) return '👑';
  if (raw.includes('diamond')) return '💎';
  if (raw.includes('ice')) return '🍦';
  if (raw.includes('confetti')) return '🎉';
  return '🎁';
}

// Core Event Handlers (shared by real TikTok Live & Simulator)
function handleGift({ username, nickname, avatar, giftName, diamondCount, repeatCount, streakCount, emoji, isSimulated = false }) {
  const count = Math.max(1, Number(repeatCount) || 1);
  const realStreak = Math.max(count, Number(streakCount) || count);
  const unitCoins = Math.max(1, Number(diamondCount) || 1);
  const totalCoins = unitCoins * count;
  const displayName = nickname || username || 'Viewer';
  const giftEmoji = emoji || pickGiftEmoji(giftName);
  const key = (username || displayName).toLowerCase();
  const isFakeTest = isSimulated || SIM_USERNAMES.has(key);

  // Totals & Goals
  if (!isFakeTest) {
    state.totalCoins += totalCoins;
    config.goals.coins.current += totalCoins;
  }
  state.jarCount += count;
  state.jarCoins += totalCoins;
  const pushN = Math.min(count, 40);
  for (let i = 0; i < pushN; i++) {
    state.jarGifts.push({ giftName: giftName || 'Rose', emoji: giftEmoji });
  }
  if (state.jarGifts.length > 160) state.jarGifts = state.jarGifts.slice(-160);

  // Coin goal reward: only auto-fire when explicitly enabled and not a simulated test
  const coinGoal = config.goals.coins;
  if (!isFakeTest && coinGoal.autoCommand && coinGoal.current >= coinGoal.target) {
    coinGoal.current = coinGoal.current % Math.max(1, coinGoal.target);
    broadcast('goal_hit', { label: coinGoal.label, command: coinGoal.autoCommand });
  }

  // Leaderboard (only record real live viewers so 'VIP_Viewer' test clicks never hijack #1 Top Gifter!)
  if (!isFakeTest) {
    if (!state.gifters[key]) {
      state.gifters[key] = { username: username || displayName, nickname: displayName, avatar: avatar || '', coins: 0, count: 0, lastGift: `${giftEmoji} ${giftName}` };
    }
    state.gifters[key].nickname = displayName;
    state.gifters[key].coins += totalCoins;
    state.gifters[key].count += count;
    state.gifters[key].lastGift = `${giftEmoji} ${giftName}`;
    if (avatar) state.gifters[key].avatar = avatar;

    // Top Streak & Biggest Gift
    const streakTotalCoins = unitCoins * realStreak;
    if (!state.topStreak || realStreak > state.topStreak.repeatCount || (realStreak === state.topStreak.repeatCount && streakTotalCoins > state.topStreak.coins)) {
      state.topStreak = { username: username || displayName, nickname: displayName, avatar: avatar || '', giftName, repeatCount: realStreak, coins: streakTotalCoins, emoji: giftEmoji };
    }
    if (!state.biggestGift || totalCoins >= state.biggestGift.coins) {
      state.biggestGift = { username: username || displayName, nickname: displayName, avatar: avatar || '', giftName, coins: totalCoins, emoji: giftEmoji };
    }
    saveLiveSession();
  }

  // Attendance & Plus-or-Minus Win roll on Gift (real viewers only)
  if (!isFakeTest) {
    const gLower = (giftName || '').toLowerCase();
    const wc = config.win || {};
    const mode = wc.mode || 'random';
    let baseWinAmt = 1;
    if (totalCoins >= 500) baseWinAmt = 100;
    else if (totalCoins >= 99) baseWinAmt = 50;
    else if (totalCoins >= 10) baseWinAmt = 10;
    else if (gLower.includes('heart me') || gLower.includes('fan')) baseWinAmt = Number(wc.heartMeDelta ?? 5);
    else baseWinAmt = Number(wc.giftDelta ?? 1) * count;

    const giftWinDelta = rollWinDelta(baseWinAmt, mode);
    markAttendance({ username, nickname, avatar, via: gLower.includes('heart me') ? 'heartme' : 'checkin', forceDelta: giftWinDelta });

    // Last X
    state.lastX.gifter = { username: username || displayName, nickname: displayName, avatar: avatar || '', detail: `${giftEmoji} ${giftName} x${count}`, ts: Date.now() };
  }

  // Timer bonus (full secondsPerCoin * totalCoins with no 3600s cap)
  const bonusSec = totalCoins * (Number(config.timer.secondsPerCoin) || 0);
  if (bonusSec > 0) addTimerSeconds(bonusSec, `${displayName} sent ${giftName}`);

  // Match Gift Action (exact match first, then clean Project Zomboid fallback!)
  const gNorm = (giftName || '').trim().toLowerCase();
  const matchedAction = (config.giftActions || []).find(
    (a) => (a.giftName || '').trim().toLowerCase() === gNorm
  );
  let cmdToRun = matchedAction?.command;
  if (!cmdToRun) {
    if (gNorm === 'ice cream cone' || gNorm.includes('ice cream')) cmdToRun = 'pz_katana';
    else if (gNorm === 'heart me') cmdToRun = 'pz_feast';
    else if (gNorm === 'love-you' || gNorm === 'love you' || gNorm.includes('perfume')) cmdToRun = 'pz_axe';
    else if (gNorm === 'cap' || gNorm.includes('helmet')) cmdToRun = 'pz_armor';
    else if (gNorm === 'paper crane' || gNorm === 'hat and mustache') cmdToRun = 'pz_shotgun';
    else if (gNorm === 'corgi') cmdToRun = 'pz_m16';
    else if (gNorm === 'money gun') cmdToRun = 'pz_nuke';
    else if (gNorm === 'gg') cmdToRun = 'pz_crawler';
    else if (gNorm === 'tiktok') cmdToRun = 'pz_drunk';
    else if (gNorm === 'rosa') cmdToRun = 'pz_disarm';
    else if (gNorm === 'hand hearts' || gNorm === 'hand heart') cmdToRun = 'pz_strip';
    else if (gNorm === 'sunglasses') cmdToRun = 'pz_spiffo';
    else if (gNorm === 'lion' || gNorm.includes('universe') || totalCoins >= 2000) cmdToRun = 'pz_apocalypse';
    else if (gNorm === 'galaxy' || totalCoins >= 500) cmdToRun = 'pz_helicopter';
    else if (gNorm === 'doughnut' || gNorm === 'donut' || totalCoins >= 25) cmdToRun = 'pz_horde';
    else if (gNorm === 'finger heart' || totalCoins >= 5) cmdToRun = 'pz_sprinter';
    else cmdToRun = 'pz_walker';
  }
  writeGameCommand(cmdToRun, { sender: displayName, gift: giftName, count });

  // Always-on-top click-through In-Game Gift Popup
  const toastSide = matchedAction?.side === 'troll' ? 'troll' : 'help';
  const toastBadge = toastSide === 'troll' ? 'TROLL' : 'HELP';
  const toastAction = matchedAction?.actionLabel || cmdToRun;
  showInGameToast(
    toastSide,
    `[${toastBadge}] ${displayName} sent ${giftName}${count > 1 ? ' x' + count : ''}`,
    `-> ${toastAction}`
  );

  // Universal Keyboard Macro (for BlueStacks / Hungry Shark World / PC Games)
  if (matchedAction && matchedAction.enabled !== false && matchedAction.macroKey && config.macros?.armed) {
    const times = matchedAction.perGift !== false ? Math.min(count, 10) : 1;
    const gapMs = Math.max(40, Number(matchedAction.gapMs) || 120);
    for (let t = 0; t < times; t++) {
      setTimeout(() => {
        triggerWindowsMacro(matchedAction.macroKey, config.macros.targetWindow || 'BlueStacks', false, matchedAction.side === 'troll');
      }, t * gapMs);
    }
    matchedAction.firedCount = (Number(matchedAction.firedCount) || 0) + times;
    broadcast('macro_fired', {
      key: matchedAction.macroKey,
      giftName,
      sender: displayName,
      firedCount: matchedAction.firedCount,
      target: config.macros.targetWindow || 'BlueStacks',
      ts: Date.now()
    });
  }

  // Trigger Wheel?
  const wheelCfg = config.wheel || {};
  const triggerMatches =
    (wheelCfg.triggerGift && wheelCfg.triggerGift.toLowerCase() === (giftName || '').toLowerCase()) ||
    (wheelCfg.triggerGift === '*' && totalCoins >= (wheelCfg.minCoins || 1));

  const eventData = {
    kind: 'gift',
    username: username || displayName,
    nickname: displayName,
    avatar: avatar || '',
    giftName: giftName || 'Gift',
    emoji: giftEmoji,
    repeatCount: count,
    diamondCount: unitCoins,
    totalCoins,
    actionLabel: matchedAction ? matchedAction.actionLabel : null,
    ts: Date.now()
  };

  pushEventLog(eventData);
  broadcast('gift', eventData);
  broadcast('state', getPublicState());

  if (triggerMatches && wheelCfg.slices && wheelCfg.slices.length > 0) {
    triggerWheelSpin(displayName, giftName);
  }
}

function handleFollow({ username, nickname, avatar, isSimulated = false }) {
  const displayName = nickname || username || 'Viewer';
  const key = (username || displayName).toLowerCase();
  const isFakeTest = isSimulated || SIM_USERNAMES.has(key);
  if (!isFakeTest) {
    state.totalFollows += 1;
    config.goals.follows.current += 1;
    state.lastX.follower = { username: username || displayName, nickname: displayName, avatar: avatar || '', detail: 'New Follower', ts: Date.now() };

    // Follow ("Palow") Win change (default -1 Win or configurable)
    const followWin = Number(config.win?.followDelta ?? -1);
    if (followWin !== 0) {
      markAttendance({ username, nickname, avatar, via: 'join', forceDelta: followWin });
    }
  }

  if (config.timer.secondsPerFollow > 0) {
    addTimerSeconds(config.timer.secondsPerFollow, `${displayName} followed`);
  }

  // Fire any enabled Follow Macro rules (e.g. New Follower -> EQUALS)
  if (config.macros?.armed) {
    (config.giftActions || []).forEach((rule) => {
      if (rule.triggerType === 'follow' && rule.enabled !== false && rule.macroKey) {
        triggerWindowsMacro(rule.macroKey, config.macros.targetWindow || 'BlueStacks');
        rule.firedCount = (Number(rule.firedCount) || 0) + 1;
        broadcast('macro_fired', { key: rule.macroKey, giftName: 'New Follower', sender: displayName, firedCount: rule.firedCount, ts: Date.now() });
      }
    });
  }

  const eventData = { kind: 'follow', username: username || displayName, nickname: displayName, avatar: avatar || '', ts: Date.now() };
  pushEventLog(eventData);
  broadcast('follow', eventData);
  broadcast('state', getPublicState());
}

function handleLike({ username, nickname, avatar, likeCount, isSimulated = false }) {
  const count = Math.max(1, Number(likeCount) || 1);
  const displayName = nickname || username || 'Viewer';
  const key = (username || displayName).toLowerCase();
  const isFakeTest = isSimulated || SIM_USERNAMES.has(key);

  // Track Tap-Tapers separately from Coin Gifters (real viewers only)!
  const prevTotalLikes = state.totalLikes;
  if (!isFakeTest) {
    state.totalLikes += count;
    config.goals.likes.current += count;
    state.lastX.liker = { username: username || displayName, nickname: displayName, avatar: avatar || '', detail: `❤️ +${count} Taps`, ts: Date.now() };
    if (!state.tappers[key]) {
      state.tappers[key] = { username: username || displayName, nickname: displayName, avatar: avatar || '', taps: 0 };
    }
    const prevTaps = state.tappers[key].taps || 0;
    state.tappers[key].nickname = displayName;
    state.tappers[key].taps = prevTaps + count;
    if (avatar) state.tappers[key].avatar = avatar;
    saveLiveSession();

    // Fire any enabled Like Milestone Macro rules (e.g. Every 100 Likes -> MINUS)
    if (config.macros?.armed) {
      (config.giftActions || []).forEach((rule) => {
        if (rule.triggerType === 'likes' && rule.enabled !== false && rule.macroKey) {
          const every = Math.max(10, Number(rule.everyLikes) || 100);
          const hits = Math.floor(state.totalLikes / every) - Math.floor(prevTotalLikes / every);
          if (hits > 0) {
            triggerWindowsMacro(rule.macroKey, config.macros.targetWindow || 'BlueStacks');
            rule.firedCount = (Number(rule.firedCount) || 0) + 1;
            broadcast('macro_fired', { key: rule.macroKey, giftName: `Every ${every} Likes`, sender: displayName, firedCount: rule.firedCount, ts: Date.now() });
          }
        }
      });
    }

    // Tap-Taper Milestone Reward (e.g. spawn helper item every 1,000 taps!)
    const ms = config.tapMilestone || {};
    const step = Math.max(100, Number(ms.everyTaps) || 1000);
    if (ms.enabled !== false && Math.floor(state.tappers[key].taps / step) > Math.floor(prevTaps / step)) {
      const cmd = ms.command || 'pz_feast';
      const rewardLabel = ms.label || 'Burger Feast (1k Taps)';
      writeGameCommand(cmd, { sender: displayName, gift: `${step} Taps Milestone`, count: 1 });
      const msEvent = {
        kind: 'tap_milestone',
        username: username || displayName,
        nickname: displayName,
        taps: state.tappers[key].taps,
        everyTaps: step,
        reward: rewardLabel,
        command: cmd,
        ts: Date.now()
      };
      pushEventLog(msEvent);
      broadcast('tap_milestone', msEvent);
      console.log(`[TapMilestone] ${displayName} hit ${state.tappers[key].taps} taps -> spawned ${cmd}`);
    }
  }

  const perTap = Number(config.timer.secondsPerTap ?? -0.5);
  if (perTap !== 0 && !isNaN(perTap)) {
    const delta = Number((count * perTap).toFixed(2));
    addTimerSeconds(delta, `Tap-Tap x${count}`);
  }

  const eventData = { kind: 'like', username: username || displayName, nickname: displayName, avatar: avatar || '', likeCount: count, ts: Date.now() };
  broadcast('like', eventData);
  broadcast('state', getPublicState());
}

function handleShare({ username, nickname, avatar, isSimulated = false }) {
  const displayName = nickname || username || 'Viewer';
  const key = (username || displayName).toLowerCase();
  if (!isSimulated && !SIM_USERNAMES.has(key)) {
    state.lastX.sharer = { username: username || displayName, nickname: displayName, avatar: avatar || '', detail: 'Shared LIVE', ts: Date.now() };
  }
  const eventData = { kind: 'share', username: username || displayName, nickname: displayName, avatar: avatar || '', ts: Date.now() };
  pushEventLog(eventData);
  broadcast('share', eventData);
  broadcast('state', getPublicState());
}

function handleChat({ username, nickname, avatar, comment }) {
  const displayName = nickname || username || 'Viewer';
  const msg = {
    kind: 'chat',
    username: username || displayName,
    nickname: displayName,
    avatar: avatar || '',
    comment: String(comment || ''),
    ts: Date.now()
  };
  state.recentChat.push(msg);
  if (state.recentChat.length > 50) state.recentChat.shift();
  broadcast('chat', msg);
  // Chatting counts as attendance; typing !here (or !attend) checks the viewer in
  const isCheckin = /^\s*!(here|attend|present)\b/i.test(String(comment || ''));
  markAttendance({ username, nickname, avatar, via: isCheckin ? 'checkin' : 'chat' });
}

function triggerWheelSpin(triggeredBy = 'Streamer', reason = 'Manual Spin') {
  const slices = config.wheel.slices || [];
  if (slices.length === 0) return null;
  const winnerIndex = Math.floor(Math.random() * slices.length);
  const winner = slices[winnerIndex];
  const spinData = {
    winnerIndex,
    winner,
    triggeredBy,
    reason,
    extraRotations: 5 + Math.floor(Math.random() * 4),
    ts: Date.now()
  };
  if (winner.action) {
    writeGameCommand(winner.action, { sender: triggeredBy, gift: `Wheel: ${winner.label}`, count: 1 });
  }
  broadcast('wheel_spin', spinData);
  return spinData;
}

// Auto-detect active TikTok handle & roomId from local TikTok LIVE Studio app!
function detectLiveStudioSession() {
  const result = { username: null, roomId: null, isStudioLive: null };
  try {
    const appData = process.env.APPDATA || path.join(os.homedir(), 'AppData', 'Roaming');
    const svcPath = path.join(appData, 'TikTok LIVE Studio', 'TTStore', 'services.json');
    if (fs.existsSync(svcPath)) {
      const txt = fs.readFileSync(svcPath, 'utf8');
      const uMatch = txt.match(/"display_id"\s*:\s*"([^"]+)"/);
      if (uMatch && uMatch[1]) result.username = uMatch[1];
    }
    const logsDir = path.join(appData, 'TikTok LIVE Studio', 'logs');
    if (fs.existsSync(logsDir)) {
      const logFiles = fs.readdirSync(logsDir)
        .filter((f) => f.startsWith('LS-main') && f.endsWith('.log'))
        .map((f) => ({ name: f, mtime: fs.statSync(path.join(logsDir, f)).mtimeMs }))
        .sort((a, b) => a.mtime - b.mtime); // oldest to newest
      let latestRoomId = null;
      let endedRoomId = null;
      for (const lf of logFiles.slice(-3)) {
        const logTxt = fs.readFileSync(path.join(logsDir, lf.name), 'utf8');
        for (const line of logTxt.split(/\r?\n/)) {
          if (line.includes('collectKeyEvent,go_live') || line.includes('LiveChatMetadataMonitor')) {
            const rm = line.match(/room_?id['":\s]+(\d{15,})/i);
            if (rm) {
              latestRoomId = rm[1];
              if (latestRoomId !== endedRoomId) result.isStudioLive = true;
            }
          } else if (line.includes('collectKeyEvent,end_live')) {
            const rm = line.match(/room_?id['":\s]+(\d{15,})/i);
            if (rm) endedRoomId = rm[1];
            result.isStudioLive = false;
          }
        }
      }
      if (endedRoomId) deadRoomIds.add(String(endedRoomId));
      if (latestRoomId && latestRoomId !== endedRoomId && result.isStudioLive !== false) {
        result.roomId = latestRoomId;
      }
    }
  } catch (_) {}
  return result;
}

function extractUser(data = {}) {
  const u = data.user || data;
  const username = u.uniqueId || u.displayId || data.uniqueId || u.nickname || data.nickname || 'Viewer';
  const nickname = u.nickname || data.nickname || username;
  const avatar =
    u.profilePictureUrl ||
    data.profilePictureUrl ||
    (u.avatarThumb && Array.isArray(u.avatarThumb.urlList) && u.avatarThumb.urlList[0]) ||
    (u.avatarLarge && Array.isArray(u.avatarLarge.urlList) && u.avatarLarge.urlList[0]) ||
    '';
  return { username, nickname, avatar };
}

const GIFT_ID_MAP = {
  '5655': { name: 'Rose', coins: 1 },
  '5269': { name: 'TikTok', coins: 1 },
  '6064': { name: 'GG', coins: 1 },
  '5487': { name: 'Finger Heart', coins: 5 },
  '5827': { name: 'Ice Cream Cone', coins: 1 },
  '7934': { name: 'Heart Me', coins: 1 },
  '5585': { name: 'Rosa', coins: 10 },
  '5658': { name: 'Perfume', coins: 20 },
  '5879': { name: 'Doughnut', coins: 30 },
  '5659': { name: 'Paper Crane', coins: 99 },
  '5660': { name: 'Hand Hearts', coins: 100 },
  '5760': { name: 'Confetti', coins: 100 },
  '6267': { name: 'Corgi', coins: 299 },
  '7168': { name: 'Money Gun', coins: 500 },
  '5509': { name: 'Galaxy', coins: 1000 },
  '6070': { name: 'Fireworks', coins: 1088 },
  '6104': { name: 'Whale', coins: 2150 },
  '6562': { name: 'Sports Car', coins: 7000 },
  '6369': { name: 'Lion', coins: 29999 },
  '6427': { name: 'TikTok Universe', coins: 44999 }
};
const deadRoomIds = new Set();

// TikTok Live Connection
async function connectTikTok(rawUsername) {
  const studio = detectLiveStudioSession();
  let username = String(rawUsername || '').trim();
  const urlMatch = username.match(/tiktok\.com\/@([^/?#]+)/i);
  if (urlMatch) username = urlMatch[1];
  username = username.replace(/^@/, '').trim();
  // Auto-correct rondavidln -> rondavidin if TikTok LIVE Studio is signed into rondavidin
  if (!username || username.toLowerCase() === 'rondavidln') {
    username = studio.username || 'rondavidin';
  }

  // Permission Gate: only owner (@rondavidin) or approved active streamers can connect
  if (!isStreamerAllowed(username)) {
    const err = new Error(`Permission required: @${username} is not approved by @${streamersData.owner}. Request access at /join`);
    err.statusCode = 403;
    throw err;
  }
  touchStreamerLastSeen(username);

  // If already connected or connecting to this room/username, do not tear down the active socket!
  if ((state.connected || state.connecting) && tiktokConnection && state.username.toLowerCase() === username.toLowerCase()) {
    return { alreadyConnected: true };
  }

  await disconnectTikTok();
  state.connecting = true;
  state.username = username;
  config.tiktokUsername = username;
  saveConfig(config);
  broadcast('state', getPublicState());

  let connectedAt = 0;
  tiktokConnection = new TikTokConnClass(username, {
    processInitialData: false,
    enableExtendedGiftInfo: false
  });

  tiktokConnection.on('connected', (info) => {
    connectedAt = Date.now();
    resetReconnectBackoff();
    state.connected = true;
    state.connecting = false;
    state.standby = false;
    const newRoomId = String(info?.roomId || studio.roomId || '');
    // Automatically reset Top 5 Gifters, Jar, Streak & Attendance whenever a NEW LIVE room starts!
    if (newRoomId && state.sessionRoomId && newRoomId !== String(state.sessionRoomId)) {
      console.log(`[TikTok] New LIVE session detected (Room ${newRoomId} !== previous ${state.sessionRoomId}) -> Auto-resetting Top Gifters & Jar for fresh LIVE!`);
      resetLiveStreamStats(newRoomId);
    } else if (newRoomId && !state.sessionRoomId) {
      state.sessionRoomId = newRoomId;
      saveLiveSession();
    }
    state.roomId = newRoomId || null;
    console.log(`[TikTok] Connected LIVE to @${username} (Room ${state.roomId})`);
    broadcast('state', getPublicState());
    syncTikTokGiftCatalog(tiktokConnection).catch(() => {});
  });

  tiktokConnection.on('disconnected', (reason) => {
    if (connectedAt && Date.now() - connectedAt < 6000 && state.roomId) {
      deadRoomIds.add(String(state.roomId));
    }
    state.connected = false;
    state.connecting = false;
    console.log(`[TikTok] Disconnected from @${username} (${reason?.reason || 'closed'}) -> auto-reconnecting...`);
    state.standby = true;
    startStandbyLoop();
    broadcast('state', getPublicState());
  });

  tiktokConnection.on('error', (err) => {
    console.warn(`[TikTok] Stream error:`, err?.info || err?.message || err);
  });

  tiktokConnection.on('roomUser', (data) => {
    state.viewerCount = Number(data.viewerCount ?? data.total ?? data.totalUser ?? state.viewerCount) || 0;
    broadcast('viewers', { viewerCount: state.viewerCount });
  });

  tiktokConnection.on('gift', (data) => {
    const { username: uName, nickname, avatar } = extractUser(data);
    const giftObj = data.gift || data.giftDetails || {};
    const rawDescribe = giftObj.describe || data.describe || data.common?.describe || '';
    const describeGiftName = rawDescribe
      ? String(rawDescribe).replace(/^.*?\bsent\s+/i, '').replace(/\s+x\d+$/i, '').trim()
      : '';
    const giftIdStr = String(data.giftId || giftObj.id || '');
    const fallbackById = GIFT_ID_MAP[giftIdStr];

    const giftName =
      giftObj.name ||
      giftObj.giftName ||
      data.giftName ||
      data.extendedGiftInfo?.name ||
      describeGiftName ||
      fallbackById?.name ||
      'Rose';

    const matchedCfgGift = (config.giftActions || []).find(
      (a) => (a.giftName || '').trim().toLowerCase() === giftName.trim().toLowerCase()
    );
    const diamondCount =
      Number(giftObj.diamondCount) ||
      Number(data.diamondCount) ||
      Number(data.extendedGiftInfo?.diamond_count) ||
      fallbackById?.coins ||
      Number(matchedCfgGift?.coins) ||
      1;

    const rawRepeat = Math.max(1, Number(data.repeatCount ?? data.comboCount ?? giftObj.repeat_count ?? 1) || 1);
    const isRepeatEnd = Boolean(data.repeatEnd === 1 || data.repeatEnd === true || giftObj.repeat_end === 1);
    const giftType = Number(data.giftType ?? giftObj.giftType ?? giftObj.type ?? data.extendedGiftInfo?.type ?? (data.repeatEnd !== undefined || data.groupId !== undefined ? 1 : 0));
    const msgId = data.msgId ?? data.common?.msgId ?? null;
    const userId = data.userId ?? data.user?.userId ?? uName;

    const jarRes = liveGiftJar.handleGiftDetailed({
      msgId,
      userId,
      username: uName,
      nickname,
      giftId: giftIdStr || giftName,
      groupId: data.groupId ?? '',
      giftType,
      repeatCount: rawRepeat,
      repeatEnd: isRepeatEnd,
      diamondCount
    });
    if (!jarRes.accepted || jarRes.units <= 0) return;

    const deltaCount = jarRes.units;
    console.log(`[TikTok LIVE GIFT] ${nickname} (@${uName}) sent ${giftName} x${deltaCount} (total streak: ${rawRepeat}, ${diamondCount}c each)`);
    handleGift({
      username: uName,
      nickname,
      avatar,
      giftName,
      diamondCount,
      repeatCount: deltaCount,
      streakCount: rawRepeat
    });
  });

  tiktokConnection.on('follow', (data) => {
    const { username: uName, nickname, avatar } = extractUser(data);
    handleFollow({ username: uName, nickname, avatar });
  });

  tiktokConnection.on('social', (data) => {
    const dt = String(data.displayType || data.common?.displayText?.key || '').toLowerCase();
    const { username: uName, nickname, avatar } = extractUser(data);
    if (dt.includes('follow')) handleFollow({ username: uName, nickname, avatar });
    else if (dt.includes('share')) handleShare({ username: uName, nickname, avatar });
  });

  tiktokConnection.on('like', (data) => {
    const { username: uName, nickname, avatar } = extractUser(data);
    const likeCount = Number(data.likeCount ?? data.count ?? 1) || 1;
    handleLike({
      username: uName,
      nickname,
      avatar,
      likeCount
    });
  });

  tiktokConnection.on('share', (data) => {
    const { username: uName, nickname, avatar } = extractUser(data);
    handleShare({ username: uName, nickname, avatar });
  });

  tiktokConnection.on('member', (data) => {
    const { username: uName, nickname, avatar } = extractUser(data);
    markAttendance({
      username: uName,
      nickname,
      avatar,
      via: 'join'
    });
  });

  tiktokConnection.on('chat', (data) => {
    const { username: uName, nickname, avatar } = extractUser(data);
    const comment = data.comment ?? data.content ?? '';
    handleChat({
      username: uName,
      nickname,
      avatar,
      comment
    });
  });

  try {
    // If TikTok LIVE Studio explicitly logged end_live and has not logged a new go_live yet,
    // verify whether the streamer is actually live before opening a WebSocket to an old ended room!
    if (studio.isStudioLive === false && !studio.roomId) {
      const isOnline = await tiktokConnection.fetchIsLive().catch(() => false);
      if (!isOnline) {
        throw new Error('Waiting for Go LIVE in TikTok LIVE Studio (Standby)');
      }
    }
    let info;
    try {
      // Always fetch the REAL active live room from TikTok first so stale LIVE Studio logs never lock us onto an ended room!
      info = await tiktokConnection.connect();
    } catch (firstErr) {
      if (studio.roomId && !deadRoomIds.has(String(studio.roomId))) {
        info = await tiktokConnection.connect(studio.roomId);
      } else {
        throw firstErr;
      }
    }
    state.connected = true;
    state.connecting = false;
    state.standby = false;
    state.roomId = info?.roomId || studio.roomId || state.roomId;
    broadcast('state', getPublicState());
  } catch (err) {
    state.connected = false;
    state.connecting = false;
    const msg = String(err?.message || err || '');
    console.warn(`[TikTok] Connect warning for @${username}:`, msg);
    state.standby = true;
    startStandbyLoop();
    broadcast('state', getPublicState());
    return { standby: true };
  }
}

let standbyTimer = null;
let studioWatchInterval = null;
let reconnectAttempt = 0;

function resetReconnectBackoff() {
  reconnectAttempt = 0;
}

function startStandbyLoop() {
  clearTimeout(standbyTimer);
  clearInterval(studioWatchInterval);

  const scheduleNext = () => {
    if (!state.standby || state.connected || !state.username) return;
    // Exponential backoff: 3s -> 6s -> 12s -> 24s -> max 30s
    const delay = Math.min(30000, 3000 * Math.pow(2, Math.min(reconnectAttempt, 4)));
    standbyTimer = setTimeout(async () => {
      if (!state.standby || state.connected || state.connecting || !state.username) return;
      reconnectAttempt++;
      try {
        await connectTikTok(state.username);
      } catch (_) {}
      if (state.standby && !state.connected) scheduleNext();
    }, delay);
  };
  scheduleNext();

  // Instant recovery watcher: if TikTok LIVE Studio restarts with a new roomId, connect immediately!
  studioWatchInterval = setInterval(async () => {
    if (!state.standby || state.connected || state.connecting || !state.username) return;
    const studio = detectLiveStudioSession();
    if (studio?.roomId && !deadRoomIds.has(String(studio.roomId)) && String(studio.roomId) !== String(state.roomId || '')) {
      console.log(`[TikTok] New LIVE Studio room ${studio.roomId} detected -> instant reconnect!`);
      resetReconnectBackoff();
      clearTimeout(standbyTimer);
      try {
        await connectTikTok(studio.username || state.username);
      } catch (_) {
        scheduleNext();
      }
    }
  }, 1500);
}

process.on('uncaughtException', (err) => {
  console.error('[Server] Uncaught Exception (kept alive):', err?.message || err);
});
process.on('unhandledRejection', (err) => {
  console.error('[Server] Unhandled Rejection (kept alive):', err?.message || err);
});

async function disconnectTikTok() {
  clearTimeout(standbyTimer);
  clearInterval(studioWatchInterval);
  resetReconnectBackoff();
  state.standby = false;
  if (tiktokConnection) {
    try {
      tiktokConnection.disconnect();
    } catch (_) {}
    tiktokConnection = null;
  }
  state.connected = false;
  state.connecting = false;
  state.roomId = null;
  broadcast('state', getPublicState());
}

// REST API Endpoints
app.get('/api/state', (req, res) => res.json(getPublicState()));

app.post('/api/connect', async (req, res) => {
  try {
    await connectTikTok(req.body.username);
    res.json({ ok: true, state: getPublicState() });
  } catch (err) {
    res.status(err.statusCode || 400).json({ ok: false, error: err.message || 'Could not connect. Is the user currently LIVE?' });
  }
});

app.post('/api/disconnect', async (req, res) => {
  await disconnectTikTok();
  res.json({ ok: true, state: getPublicState() });
});

// Multi-Streamer Permission System (Owner-gated)
app.get('/join', (req, res) => {
  res.sendFile(path.join(ROOT, 'public', 'join.html'));
});

function broadcastStreamers() {
  broadcast('streamers', {
    owner: streamersData.owner,
    approved: streamersData.approved,
    pending: streamersData.pending
  });
}

app.get('/api/streamers', (req, res) => {
  if (!isLocalOwnerRequest(req)) {
    return res.status(403).json({ ok: false, error: 'Owner access only' });
  }
  res.json({
    ok: true,
    owner: streamersData.owner,
    approved: streamersData.approved,
    pending: streamersData.pending,
    lanUrls: getLanJoinUrls(PORT),
    port: PORT
  });
});

app.get('/api/streamers/status', (req, res) => {
  const username = normalizeStreamerUsername(req.query.username);
  if (!username) return res.status(400).json({ ok: false, error: 'Username is required' });
  res.json({
    ok: true,
    username,
    status: getStreamerStatus(username),
    owner: streamersData.owner
  });
});

app.post('/api/streamers/request', (req, res) => {
  const username = normalizeStreamerUsername(req.body?.username);
  const nickname = String(req.body?.nickname || '').trim().slice(0, 40);
  const note = String(req.body?.note || '').trim().slice(0, 140);
  if (!username) return res.status(400).json({ ok: false, error: 'Please enter a valid TikTok @username.' });

  const currentStatus = getStreamerStatus(username);
  if (currentStatus === 'owner' || currentStatus === 'approved') {
    return res.json({ ok: true, status: currentStatus, username, message: 'Already approved!' });
  }
  if (currentStatus === 'revoked') {
    return res.status(403).json({ ok: false, status: 'revoked', error: `Access for @${username} was revoked by @${streamersData.owner}.` });
  }
  if (currentStatus === 'pending') {
    return res.json({ ok: true, status: 'pending', username, message: `Request already pending approval from @${streamersData.owner}.` });
  }

  streamersData.pending.unshift({
    username,
    nickname: nickname || username,
    note,
    requestedAt: Date.now()
  });
  saveStreamers();
  broadcastStreamers();
  console.log(`[Streamers] New join request from @${username}`);
  res.json({ ok: true, status: 'pending', username, message: `Request sent! Waiting for @${streamersData.owner} to approve.` });
});

app.post('/api/streamers/approve', (req, res) => {
  if (!isLocalOwnerRequest(req)) return res.status(403).json({ ok: false, error: 'Owner access only' });
  const username = normalizeStreamerUsername(req.body?.username);
  if (!username) return res.status(400).json({ ok: false, error: 'Username required' });

  const idx = streamersData.pending.findIndex((s) => normalizeStreamerUsername(s.username) === username);
  const pendingEntry = idx >= 0 ? streamersData.pending.splice(idx, 1)[0] : null;
  const existing = streamersData.approved.find((s) => normalizeStreamerUsername(s.username) === username);
  if (existing) {
    existing.status = 'active';
    existing.approvedAt = Date.now();
  } else {
    streamersData.approved.unshift({
      username,
      nickname: pendingEntry?.nickname || String(req.body?.nickname || username),
      note: pendingEntry?.note || '',
      status: 'active',
      approvedAt: Date.now(),
      lastSeen: null
    });
  }
  saveStreamers();
  broadcastStreamers();
  console.log(`[Streamers] Approved @${username}`);
  res.json({ ok: true, approved: streamersData.approved, pending: streamersData.pending });
});

app.post('/api/streamers/deny', (req, res) => {
  if (!isLocalOwnerRequest(req)) return res.status(403).json({ ok: false, error: 'Owner access only' });
  const username = normalizeStreamerUsername(req.body?.username);
  streamersData.pending = streamersData.pending.filter((s) => normalizeStreamerUsername(s.username) !== username);
  saveStreamers();
  broadcastStreamers();
  res.json({ ok: true, approved: streamersData.approved, pending: streamersData.pending });
});

app.post('/api/streamers/add', (req, res) => {
  if (!isLocalOwnerRequest(req)) return res.status(403).json({ ok: false, error: 'Owner access only' });
  const username = normalizeStreamerUsername(req.body?.username);
  const nickname = String(req.body?.nickname || '').trim().slice(0, 40);
  if (!username) return res.status(400).json({ ok: false, error: 'Username required' });
  if (username === streamersData.owner) return res.json({ ok: true, approved: streamersData.approved, pending: streamersData.pending });

  streamersData.pending = streamersData.pending.filter((s) => normalizeStreamerUsername(s.username) !== username);
  const existing = streamersData.approved.find((s) => normalizeStreamerUsername(s.username) === username);
  if (existing) {
    existing.status = 'active';
    if (nickname) existing.nickname = nickname;
  } else {
    streamersData.approved.unshift({
      username,
      nickname: nickname || username,
      note: 'Added by owner',
      status: 'active',
      approvedAt: Date.now(),
      lastSeen: null
    });
  }
  saveStreamers();
  broadcastStreamers();
  res.json({ ok: true, approved: streamersData.approved, pending: streamersData.pending });
});

app.post('/api/streamers/revoke', async (req, res) => {
  if (!isLocalOwnerRequest(req)) return res.status(403).json({ ok: false, error: 'Owner access only' });
  const username = normalizeStreamerUsername(req.body?.username);
  const existing = streamersData.approved.find((s) => normalizeStreamerUsername(s.username) === username);
  if (existing) {
    existing.status = 'revoked';
    saveStreamers();
    broadcastStreamers();
    if (normalizeStreamerUsername(state.username) === username) {
      await disconnectTikTok();
    }
  }
  res.json({ ok: true, approved: streamersData.approved, pending: streamersData.pending });
});

app.post('/api/streamers/restore', (req, res) => {
  if (!isLocalOwnerRequest(req)) return res.status(403).json({ ok: false, error: 'Owner access only' });
  const username = normalizeStreamerUsername(req.body?.username);
  const existing = streamersData.approved.find((s) => normalizeStreamerUsername(s.username) === username);
  if (existing) {
    existing.status = 'active';
    saveStreamers();
    broadcastStreamers();
  }
  res.json({ ok: true, approved: streamersData.approved, pending: streamersData.pending });
});

app.post('/api/streamers/delete', async (req, res) => {
  if (!isLocalOwnerRequest(req)) return res.status(403).json({ ok: false, error: 'Owner access only' });
  const username = normalizeStreamerUsername(req.body?.username);
  streamersData.approved = streamersData.approved.filter((s) => normalizeStreamerUsername(s.username) !== username);
  streamersData.pending = streamersData.pending.filter((s) => normalizeStreamerUsername(s.username) !== username);
  saveStreamers();
  broadcastStreamers();
  if (normalizeStreamerUsername(state.username) === username) {
    await disconnectTikTok();
  }
  res.json({ ok: true, approved: streamersData.approved, pending: streamersData.pending });
});

app.post('/api/config', (req, res) => {
  if (req.body && req.body.statsResetAt) {
    state.gifters = {};
    state.topStreak = null;
    state.lastX = { gifter: null, follower: null, sharer: null, liker: null };
    state.recentChat = [];
    state.attendance = {};
    state.winScore = 0;
    state.highestWin = 0;
    state.biggestGift = null;
    state.totalCoins = 0;
    state.totalLikes = 0;
    state.totalFollows = 0;
    config.goals.coins.current = 0;
    config.goals.likes.current = 0;
    config.goals.follows.current = 0;
    saveLiveSession();
  }
  config = deepMerge(config, req.body || {});
  saveConfig(config);
  broadcast('state', getPublicState());
  res.json({ ok: true, config });
});

app.post('/api/session/reload', (req, res) => {
  loadLiveSession();
  broadcast('state', getPublicState());
  res.json({ ok: true, state: getPublicState() });
});

app.post('/api/timer', (req, res) => {
  const { action, seconds } = req.body || {};
  if (action === 'start') {
    if (state.timer.remainingSeconds > 0) {
      state.timer.expired = false;
      state.timer.running = true;
    }
  }
  if (action === 'pause') state.timer.running = false;
  if (action === 'reset') {
    state.timer.running = false;
    state.timer.expired = false;
    state.timer.remainingSeconds = Number(seconds) || config.timer.initialSeconds;
    config.timer.tapOffset = 0;
    saveConfig(config);
  }
  if (action === 'add') {
    addTimerSeconds(Number(seconds) || 60, 'Manual Add', true);
  }
  if (action === 'set') {
    const val = Math.max(0, Number(seconds) || 0);
    state.timer.remainingSeconds = val;
    if (val <= 0) {
      state.timer.running = false;
      state.timer.expired = true;
    } else {
      state.timer.expired = false;
    }
  }
  broadcast('timer', { ...state.timer, delta: 0 });
  broadcast('state', getPublicState());
  res.json({ ok: true, timer: state.timer });
});

app.post('/api/jar/reset', (req, res) => {
  liveGiftJar.reset();
  state.jarCount = 0;
  state.jarCoins = 0;
  state.jarGifts = [];
  saveLiveSession();
  broadcast('jar_reset', {});
  broadcast('state', getPublicState());
  res.json({ ok: true });
});

app.post('/api/jar/set', (req, res) => {
  const { count, delta } = req.body || {};
  if (typeof count === 'number') {
    state.jarCount = Math.max(0, Math.round(count));
    if (state.jarCount === 0) {
      liveGiftJar.reset();
      state.jarCoins = 0;
      state.jarGifts = [];
      broadcast('jar_reset', {});
    }
  } else if (typeof delta === 'number') {
    state.jarCount = Math.max(0, state.jarCount + Math.round(delta));
  }
  saveLiveSession();
  broadcast('state', getPublicState());
  res.json({ ok: true, jarCount: state.jarCount });
});

app.post('/api/leaderboard/edit', (req, res) => {
  const { kind, action, username, nickname, value } = req.body || {};
  const map = kind === 'tapper' ? state.tappers : state.gifters;
  if (action === 'clear') {
    if (kind === 'tapper') {
      state.tappers = {};
      state.totalLikes = 0;
    } else {
      state.gifters = {};
      state.topStreak = null;
      state.biggestGift = null;
    }
  } else if (action === 'delete' && username) {
    const k = String(username).toLowerCase();
    delete map[k];
  } else if (action === 'set') {
    const name = String(nickname || username || '').trim();
    const k = String(username || name).toLowerCase();
    const num = Math.max(0, Number(value) || 0);
    if (k) {
      if (num <= 0) {
        delete map[k];
      } else if (kind === 'tapper') {
        state.tappers[k] = {
          ...(state.tappers[k] || {}),
          username: state.tappers[k]?.username || name,
          nickname: name,
          taps: num
        };
      } else {
        state.gifters[k] = {
          ...(state.gifters[k] || {}),
          username: state.gifters[k]?.username || name,
          nickname: name,
          coins: num,
          count: state.gifters[k]?.count || 1,
          lastGift: state.gifters[k]?.lastGift && state.gifters[k]?.lastGift !== '🎁 Gift'
            ? state.gifters[k].lastGift
            : '🌹 Rose'
        };
      }
    }
  }
  saveLiveSession();
  broadcast('state', getPublicState());
  res.json({ ok: true, state: getPublicState() });
});

app.post('/api/lastx/set', (req, res) => {
  const { slot, nickname, detail } = req.body || {};
  if (slot && ['gifter', 'follower', 'sharer', 'liker'].includes(slot)) {
    state.lastX[slot] = nickname
      ? { username: nickname, nickname, avatar: '', detail: detail || '', ts: Date.now() }
      : null;
    saveLiveSession();
    broadcast('state', getPublicState());
  }
  res.json({ ok: true, lastX: state.lastX });
});

app.post('/api/goals/reset', (req, res) => {
  config.goals.coins.current = 0;
  config.goals.likes.current = 0;
  config.goals.follows.current = 0;
  saveConfig(config);
  broadcast('state', getPublicState());
  res.json({ ok: true });
});

// Upload custom MP3/WAV/OGG audio for any overlay
app.post('/api/upload-audio', (req, res) => {
  try {
    const { overlayId = 'default', fileName = 'sound.mp3', dataUrl = '' } = req.body || {};
    const match = String(dataUrl).match(/^data:audio\/[^;]+;base64,(.+)$/);
    if (!match) {
      return res.status(400).json({ ok: false, error: 'Invalid audio file format' });
    }
    const ext = (path.extname(fileName) || '.mp3').replace(/[^a-zA-Z0-9.]/g, '');
    const safeId = String(overlayId).replace(/[^a-zA-Z0-9_-]/g, '');
    const outName = `custom_${safeId}_${Date.now()}${ext}`;
    const outPath = path.join(SOUNDS_DIR, outName);
    fs.writeFileSync(outPath, Buffer.from(match[1], 'base64'));
    const publicUrl = `/sounds/${outName}`;

    if (!config.overlayAudio) config.overlayAudio = {};
    config.overlayAudio[safeId] = {
      ...(config.overlayAudio[safeId] || {}),
      enabled: true,
      customUrl: publicUrl,
      customName: fileName
    };
    saveConfig(config);
    broadcast('state', getPublicState());
    res.json({ ok: true, url: publicUrl, fileName });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.post('/api/wheel/spin', (req, res) => {
  const result = triggerWheelSpin(req.body?.triggeredBy || 'Dashboard', 'Test Spin');
  res.json({ ok: true, result });
});

// Built-in Simulator Endpoints
app.get('/api/gift-catalog', (req, res) => {
  const gifts = loadGiftCatalog();
  res.json({ ok: true, count: gifts.length, synced: fs.existsSync(GIFT_CATALOG_PATH), gifts });
});

app.post('/api/gift-catalog/sync', async (req, res) => {
  if (tiktokConnection && state.connected) {
    const synced = await syncTikTokGiftCatalog(tiktokConnection);
    if (synced) {
      return res.json({ ok: true, synced: true, count: synced.length, gifts: synced });
    }
  }
  const gifts = loadGiftCatalog();
  res.json({
    ok: true,
    synced: false,
    message: 'Connect LIVE to sync all 700+ regional PH gifts directly from TikTok!',
    count: gifts.length,
    gifts
  });
});

app.post('/api/macros/arm', (req, res) => {
  const { armed, targetWindow } = req.body || {};
  if (!config.macros) config.macros = { armed: false, targetWindow: 'BlueStacks' };
  if (typeof armed === 'boolean') config.macros.armed = armed;
  if (typeof targetWindow === 'string' && targetWindow.trim()) config.macros.targetWindow = targetWindow.trim();
  if (config.macros.armed) initMacroWorker();
  saveConfig(config);
  broadcast('state', getPublicState());
  res.json({ ok: true, macros: config.macros });
});

app.post('/api/macros/test', (req, res) => {
  const { key = '1', targetWindow } = req.body || {};
  const target = targetWindow || config.macros?.targetWindow || 'BlueStacks';
  const fired = triggerWindowsMacro(key, target, true);
  res.json({ ok: fired, key, target });
});

app.post('/api/macros/panic', (req, res) => {
  const target = req.body?.targetWindow || config.macros?.targetWindow || 'Active Window';
  clearMacroQueue(target);
  res.json({ ok: true, cleared: true, target });
});

app.get('/api/digging/depth', (req, res) => {
  try {
    const p = path.join(config.gameBridge.queueDir || path.join(ROOT, 'game-queue'), 'digging_depth.txt');
    if (fs.existsSync(p)) {
      const raw = fs.readFileSync(p, 'utf8').trim();
      const [depth, goal, shield] = raw.split('|').map((v) => Number(v) || 0);
      return res.json({ ok: true, depth, goal: goal || 100, shield });
    }
  } catch (_) {}
  res.json({ ok: false, depth: 0, goal: 100, shield: 0 });
});

app.post('/api/digging/cmd', (req, res) => {
  const { command } = req.body || {};
  if (command && String(command).startsWith('dig_')) {
    writeGameCommand(String(command), { sender: 'Streamer', gift: 'Control', count: 1 });
    return res.json({ ok: true });
  }
  res.status(400).json({ ok: false });
});

app.post('/api/queue/prune', (req, res) => {
  const removed = pruneStaleQueueFiles(0);
  res.json({ ok: true, removed });
});

app.post('/api/digging/hud', (req, res) => {
  const { action = 'open' } = req.body || {};
  const hudScript = path.join(ROOT, 'digging-hud.ps1');
  const pidFile = path.join(config.gameBridge.queueDir || path.join(ROOT, 'game-queue'), 'digging_hud.pid');
  if (action === 'close') {
    try {
      if (fs.existsSync(pidFile)) {
        const pid = Number(fs.readFileSync(pidFile, 'utf8').trim());
        if (pid) process.kill(pid);
      }
    } catch (_) {}
    return res.json({ ok: true, closed: true });
  }
  if (!fs.existsSync(hudScript)) return res.status(404).json({ ok: false, error: 'digging-hud.ps1 not found' });
  const child = spawn('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden', '-File', hudScript], {
    detached: true,
    stdio: 'ignore',
    windowsHide: true
  });
  child.unref();
  res.json({ ok: true, launched: true });
});

app.post('/api/simulate/gift', (req, res) => {
  const { username = 'CowboyFan99', giftName = 'Rose', diamondCount = 1, repeatCount = 1, emoji } = req.body || {};
  handleGift({ username, nickname: username, giftName, diamondCount, repeatCount, emoji, isSimulated: true });
  res.json({ ok: true });
});

app.post('/api/simulate/follow', (req, res) => {
  const { username = 'NewOutlaw' } = req.body || {};
  handleFollow({ username, nickname: username, isSimulated: true });
  res.json({ ok: true });
});

app.post('/api/simulate/like', (req, res) => {
  const { username = 'TapMaster', likeCount = 50 } = req.body || {};
  handleLike({ username, nickname: username, likeCount, isSimulated: true });
  res.json({ ok: true });
});

app.post('/api/win', (req, res) => {
  const { delta, set } = req.body || {};
  if (typeof set === 'number') {
    state.winScore = set;
    broadcast('state', getPublicState());
  } else if (Number(delta)) {
    applyWin(Number(delta), 'Streamer', 'manual');
  }
  res.json({ ok: true, score: state.winScore });
});

app.post('/api/simulate/join', (req, res) => {
  const { username = 'NewViewer' } = req.body || {};
  markAttendance({ username, nickname: username, via: 'join' });
  res.json({ ok: true });
});

app.post('/api/simulate/share', (req, res) => {
  const { username = 'StreamSharer' } = req.body || {};
  handleShare({ username, nickname: username, isSimulated: true });
  res.json({ ok: true });
});

app.post('/api/simulate/chat', (req, res) => {
  const { username = 'Viewer123', comment = 'Let’s go!! 🔥🌹' } = req.body || {};
  handleChat({ username, nickname: username, comment });
  res.json({ ok: true });
});

const PORT = config.port || 3333;

// Live Hot-Reload Watcher: automatically refreshes the PC app & OBS overlays whenever we edit or add files!
let reloadTimer = null;
const fileMtimes = new Map();
function watchForUpdates() {
  const publicDir = path.join(ROOT, 'public');
  try {
    fs.watch(publicDir, { recursive: true }, (eventType, filename) => {
      if (!filename) return;
      try {
        const fullPath = path.join(publicDir, filename);
        if (!fs.existsSync(fullPath)) return;
        const mtime = Math.floor(fs.statSync(fullPath).mtimeMs);
        const prev = fileMtimes.get(filename);
        fileMtimes.set(filename, mtime);
        if (prev !== undefined && prev === mtime) return;
      } catch (_) {}
      clearTimeout(reloadTimer);
      reloadTimer = setTimeout(() => {
        console.log(`[HotReload] File updated (${filename}) -> refreshing app & overlays`);
        broadcast('hot_reload', { filename });
      }, 250);
    });
  } catch (err) {
    console.warn('[HotReload] Watcher warning:', err.message);
  }
}

server.listen(PORT, () => {
  console.log(`\n==================================================`);
  console.log(`  OMAY PC App Server is running!`);
  console.log(`  App URL: http://localhost:${PORT}`);
  console.log(`  Live Auto-Update Watcher: ACTIVE`);
  console.log(`==================================================\n`);
  watchForUpdates();
  initMacroWorker();
  // Auto-connect to active TikTok LIVE Studio session on startup!
  setTimeout(() => {
    const studio = detectLiveStudioSession();
    connectTikTok(studio.username || config.tiktokUsername || 'rondavidin').catch(() => {});
  }, 600);
});

module.exports = { app, server, PORT };

