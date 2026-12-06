(function () {
  window.TikPulse = {
    connect(handlers = {}) {
      if (typeof handlers === 'function') {
        const fn = handlers;
        handlers = {
          init: (s) => fn({ type: 'state', data: s, payload: s }),
          onAny: (type, payload, raw) => fn({ type, data: payload, payload, raw })
        };
      }
      let ws;
      let retryDelay = 1000;
      let initialized = false;

      if (handlers.init && typeof fetch === 'function') {
        fetch('/api/state')
          .then((r) => (r.ok ? r.json() : null))
          .then((s) => {
            if (!initialized && s && s.config) {
              initialized = true;
              handlers.init(s);
            }
          })
          .catch(() => {});
      }

      function start() {
        const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
        ws = new WebSocket(`${proto}//${location.host}`);

        ws.onopen = () => {
          retryDelay = 1000;
          if (handlers.onOpen) handlers.onOpen();
        };

        ws.onmessage = (event) => {
          try {
            const msg = JSON.parse(event.data);
            if (msg.type === 'hot_reload') {
              location.reload();
              return;
            }
            if (msg.type === 'init') initialized = true;
            if (handlers[msg.type]) handlers[msg.type](msg.payload, msg);
            if (handlers.onAny) handlers.onAny(msg.type, msg.payload, msg);
          } catch (e) {
            console.error('[OMAY WS] Parse error', e);
          }
        };

        ws.onclose = () => {
          if (handlers.onClose) handlers.onClose();
          setTimeout(start, retryDelay);
          retryDelay = Math.min(5000, retryDelay + 1000);
        };
      }

      start();
      return () => ws && ws.close();
    },

    escapeHtml(str = '') {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },

    formatTime(totalSec = 0, showTenths = false) {
      const raw = Math.max(0, Number(totalSec) || 0);
      const s = Math.floor(raw);
      const tenths = Math.round((raw - s) * 10) % 10;
      const h = Math.floor(s / 3600);
      const m = Math.floor((s % 3600) / 60);
      const sec = s % 60;
      const pad = (n) => String(n).padStart(2, '0');
      const base = h > 0 ? `${pad(h)}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
      return showTenths ? `${base}.${tenths}` : base;
    },

    // Plays either an uploaded custom MP3/WAV for an overlay OR a built-in synth preset
    playOverlayAudio(overlayId, config, fallbackPreset = 'gift') {
      try {
        const ovCfg = config?.overlayAudio?.[overlayId] || {};
        if (ovCfg.enabled === false) return;
        const vol = ovCfg.volume ?? config?.sounds?.volume ?? 0.75;
        if (ovCfg.customUrl) {
          const audio = new Audio(ovCfg.customUrl);
          audio.volume = Math.max(0, Math.min(1, Number(vol) || 0.75));
          audio.play().catch(() => this.playSound(ovCfg.preset || fallbackPreset, vol));
          return;
        }
        this.playSound(ovCfg.preset || fallbackPreset, vol);
      } catch (_) {}
    },

    // Zero-dependency Web Audio synth with multiple presets:
    // 'gift' | 'big_gift' | 'win' | 'follow' | 'coin' | 'hype' | 'siren' | 'tick'
    playSound(type = 'gift', volume = 0.75) {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!this._ctx) this._ctx = new AudioCtx();
        const ctx = this._ctx;
        if (ctx.state === 'suspended') ctx.resume();

        const now = ctx.currentTime;
        const vol = Math.max(0, Math.min(1, Number(volume) ?? 0.75));

        if (type === 'tick') {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(950, now);
          osc.frequency.exponentialRampToValueAtTime(320, now + 0.03);
          gain.gain.setValueAtTime(vol * 0.25, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.04);
          return;
        }

        if (type === 'siren') {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(160, now);
          osc.frequency.exponentialRampToValueAtTime(440, now + 0.9);
          osc.frequency.exponentialRampToValueAtTime(180, now + 1.8);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(vol * 0.22, now + 0.25);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 1.8);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 1.85);
          return;
        }

        const presets = {
          gift: { wave: 'sine', notes: [523.25, 659.25, 783.99] },
          coin: { wave: 'sine', notes: [987.77, 1318.51] },
          follow: { wave: 'triangle', notes: [587.33, 880] },
          win: { wave: 'triangle', notes: [440, 554.37, 659.25, 880] },
          big_gift: { wave: 'sawtooth', notes: [523.25, 659.25, 783.99, 1046.5, 1318.5] },
          hype: { wave: 'square', notes: [330, 440, 659.25, 880, 1174.66] }
        };

        const p = presets[type] || presets.gift;
        p.notes.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = p.wave;
          const t = now + i * 0.075;
          osc.frequency.setValueAtTime(freq, t);
          g.gain.setValueAtTime(0.001, t);
          g.gain.linearRampToValueAtTime(vol * 0.22, t + 0.02);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.32);
        });
      } catch (_) {}
    },

    speak(text, ttsCfg = {}) {
      if (!('speechSynthesis' in window) || !text) return;
      try {
        const u = new SpeechSynthesisUtterance(text);
        u.rate = ttsCfg.rate || 1.05;
        u.pitch = ttsCfg.pitch || 1.0;
        u.volume = ttsCfg.volume ?? 0.9;
        window.speechSynthesis.speak(u);
      } catch (_) {}
    },

    // Crisp vector TikTok Gift Image Icons (never renders broken Windows 10 □ boxes!)
    giftIconHtml(giftName = '', fallbackEmoji = '🎁', size = 22) {
      const n = String(giftName || '').trim().toLowerCase();
      const s = Number(size) || 22;
      const wrap = (inner) =>
        `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 36 36" fill="none" style="flex-shrink:0;vertical-align:middle;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.55))">${inner}</svg>`;

      if (n === 'rose') {
        return wrap(`<circle cx="18" cy="14" r="9" fill="#e11d48" stroke="#fda4af" stroke-width="1.5"/><path d="M14 13c2-3 6-3 8 0-2 3-6 3-8 0z" fill="#fb7185"/><path d="M18 23v10M18 27l5-3M18 29l-5-3" stroke="#22c55e" stroke-width="2.5" stroke-linecap="round"/>`);
      }
      if (n === 'gg') {
        return wrap(`<rect x="4" y="10" width="28" height="17" rx="8" fill="#4f46e5" stroke="#a5b4fc" stroke-width="1.8"/><text x="18" y="22.5" text-anchor="middle" fill="#fde047" font-size="11.5" font-weight="900" font-family="Segoe UI">GG</text>`);
      }
      if (n.includes('universe')) {
        return wrap(`<circle cx="18" cy="18" r="10" fill="#6366f1" stroke="#c7d2fe" stroke-width="1.8"/><ellipse cx="18" cy="18" rx="15" ry="5.5" transform="rotate(-22 18 18)" fill="none" stroke="#25f4ee" stroke-width="2.2"/><circle cx="18" cy="18" r="3.5" fill="#fde047"/>`);
      }
      if (n.includes('tiktok')) {
        return wrap(`<rect x="5" y="5" width="26" height="26" rx="7" fill="#0f172a" stroke="#25f4ee" stroke-width="1.8"/><path d="M21 10v11a4 4 0 1 1-3-3.8" stroke="#fe2c55" stroke-width="3" stroke-linecap="round"/><path d="M21 10c1 2.5 3 4 5 4" stroke="#25f4ee" stroke-width="2.8" stroke-linecap="round"/>`);
      }
      if (n === 'finger heart') {
        return wrap(`<path d="M18 17c-2-3.5-7-3-7 1 0 4 7 8 7 8s7-4 7-8c0-4-5-4.5-7-1z" fill="#ef4444" stroke="#fecaca" stroke-width="1.5"/><path d="M14 26l4-5 4 5" stroke="#fcd34d" stroke-width="2.8" stroke-linecap="round"/>`);
      }
      if (n === 'rosa') {
        return wrap(`<circle cx="18" cy="18" r="11" fill="#ec4899" stroke="#fbcfe8" stroke-width="1.8"/><circle cx="18" cy="18" r="5.5" fill="#f43f5e"/><circle cx="18" cy="18" r="2.2" fill="#fde047"/>`);
      }
      if (n.includes('doughnut') || n.includes('donut')) {
        return wrap(`<circle cx="18" cy="18" r="12" fill="#d97706" stroke="#fde68a" stroke-width="1.5"/><circle cx="18" cy="18" r="10" fill="#ec4899"/><circle cx="18" cy="18" r="4.2" fill="#0f172a" stroke="#fde68a" stroke-width="1.5"/><line x1="12" y1="11" x2="14" y2="12" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><line x1="23" y1="13" x2="25" y2="15" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/><line x1="13" y1="24" x2="16" y2="25" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round"/>`);
      }
      if (n.includes('hand heart')) {
        return wrap(`<path d="M18 28s-11-6.5-11-14c0-4 3.2-6.8 6.5-6.8 2.1 0 3.6 1.1 4.5 2.7.9-1.6 2.4-2.7 4.5-2.7 3.3 0 6.5 2.8 6.5 6.8 0 7.5-11 14-11 14z" fill="#f43f5e" stroke="#fda4af" stroke-width="1.8"/><path d="M8 25c3 3 7 4 10 4s7-1 10-4" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"/>`);
      }
      if (n.includes('sunglass')) {
        return wrap(`<rect x="3" y="13" width="13" height="10" rx="3" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="1.8"/><rect x="20" y="13" width="13" height="10" rx="3" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="1.8"/><path d="M16 16h4M6 16l4-2M23 16l4-2" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`);
      }
      if (n.includes('galaxy')) {
        return wrap(`<ellipse cx="18" cy="18" rx="14" ry="7" transform="rotate(-24 18 18)" fill="rgba(139,92,246,0.45)" stroke="#38bdf8" stroke-width="2"/><circle cx="18" cy="18" r="6" fill="#a855f7" stroke="#f0abfc" stroke-width="1.5"/><circle cx="18" cy="18" r="2.5" fill="#fff"/>`);
      }
      if (n.includes('lion')) {
        return wrap(`<circle cx="18" cy="19" r="12" fill="#b45309" stroke="#fbbf24" stroke-width="2"/><circle cx="18" cy="19" r="8.5" fill="#f59e0b"/><path d="M13 10l2-4 3 3 3-3 2 4" fill="#fde047" stroke="#fff" stroke-width="1"/><circle cx="15" cy="18" r="1.5" fill="#1e293b"/><circle cx="21" cy="18" r="1.5" fill="#1e293b"/><polygon points="18,20 16,23 20,23" fill="#78350f"/>`);
      }
      if (n.includes('ice cream')) {
        return wrap(`<polygon points="13,18 23,18 18,32" fill="#d97706" stroke="#fde68a" stroke-width="1.5"/><circle cx="18" cy="14" r="6.5" fill="#f472b6" stroke="#fbcfe8" stroke-width="1.5"/><circle cx="18" cy="8" r="2" fill="#ef4444"/>`);
      }
      if (n === 'heart me') {
        return wrap(`<path d="M18 29s-11-6.5-11-14.2C7 10.5 10.2 8 13.5 8c2 0 3.6 1 4.5 2.5C18.9 9 20.5 8 22.5 8 25.8 8 29 10.5 29 14.8 29 22.5 18 29 18 29z" fill="#f97316" stroke="#fed7aa" stroke-width="1.8"/><text x="18" y="20" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="900" font-family="Segoe UI">FAN</text>`);
      }
      if (n.includes('love')) {
        return wrap(`<path d="M18 29s-11-6.5-11-14c0-4 3.2-6.8 6.5-6.8 2 0 3.6 1 4.5 2.6.9-1.6 2.5-2.6 4.5-2.6 3.3 0 6.5 2.8 6.5 6.8 0 7.5-11 14-11 14z" fill="#ec4899" stroke="#fbcfe8" stroke-width="1.8"/><path d="M7 22L29 10" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>`);
      }
      if (n === 'cap' || n.includes('hat')) {
        return wrap(`<path d="M8 21c0-6 4.5-10 10-10s10 4 10 10H8z" fill="#2563eb" stroke="#93c5fd" stroke-width="1.8"/><path d="M6 21h25c1.5 0 2 2 0 2.5H8z" fill="#1d4ed8" stroke="#bfdbfe" stroke-width="1.5"/><circle cx="18" cy="10" r="1.8" fill="#fde047"/>`);
      }
      if (n.includes('crane')) {
        return wrap(`<path d="M6 22l10-12 5 7 9-5-6 11 6 5-11-2-5 5-2-9-6 0z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.6" stroke-linejoin="round"/>`);
      }
      if (n.includes('corgi')) {
        return wrap(`<polygon points="9,14 12,6 16,12" fill="#d97706" stroke="#fde68a" stroke-width="1.5"/><polygon points="27,14 24,6 20,12" fill="#d97706" stroke="#fde68a" stroke-width="1.5"/><circle cx="18" cy="19" r="9.5" fill="#f59e0b" stroke="#fef3c7" stroke-width="1.6"/><ellipse cx="18" cy="22" rx="5.5" ry="4" fill="#fff"/><circle cx="15" cy="17" r="1.5" fill="#0f172a"/><circle cx="21" cy="17" r="1.5" fill="#0f172a"/><circle cx="18" cy="21" r="1.8" fill="#0f172a"/>`);
      }
      if (n.includes('money')) {
        return wrap(`<rect x="5" y="13" width="18" height="9" rx="2" fill="#ef4444" stroke="#fca5a5" stroke-width="1.6"/><path d="M8 22l-2 8h6l2-8" fill="#b91c1c"/><rect x="23" y="10" width="9" height="6" rx="1" fill="#22c55e" stroke="#bbf7d0" stroke-width="1.4"/><text x="14" y="20" text-anchor="middle" fill="#fde047" font-size="7.5" font-weight="900">$$$</text>`);
      }
      if (n.includes('perfume')) {
        return wrap(`<rect x="10" y="13" width="16" height="17" rx="4" fill="#ec4899" stroke="#fbcfe8" stroke-width="1.6"/><rect x="14" y="8" width="8" height="5" rx="1.5" fill="#facc15"/><circle cx="18" cy="21" r="3.5" fill="#fdf2f8" opacity="0.85"/>`);
      }
      if (n.includes('confetti')) {
        return wrap(`<polygon points="8,28 15,11 25,21" fill="#f59e0b" stroke="#fde68a" stroke-width="1.5"/><circle cx="24" cy="10" r="2.2" fill="#25f4ee"/><circle cx="29" cy="16" r="2" fill="#fe2c55"/><circle cx="19" cy="7" r="2" fill="#a855f7"/><path d="M22 14l6-4" stroke="#22c55e" stroke-width="2" stroke-linecap="round"/>`);
      }
      if (n.includes('crown')) {
        return wrap(`<path d="M6 26L8 12l6 6 4-8 4 8 6-6 2 14H6z" fill="#facc15" stroke="#fef08a" stroke-width="1.8" stroke-linejoin="round"/><rect x="6" y="26" width="24" height="3.5" rx="1.5" fill="#d97706"/>`);
      }
      if (n.includes('diamond')) {
        return wrap(`<polygon points="11,9 25,9 31,16 18,30 5,16" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.8" stroke-linejoin="round"/><path d="M5 16h26M11 9l7 7 7-7M18 16v14" stroke="#bae6fd" stroke-width="1.4"/>`);
      }
      if (n.includes('car') || n.includes('ferrari') || n.includes('lambo')) {
        return wrap(`<path d="M5 22l4-7h14l6 4 2 3v4H5v-4z" fill="#ef4444" stroke="#fca5a5" stroke-width="1.6" stroke-linejoin="round"/><circle cx="11" cy="26" r="3.2" fill="#0f172a" stroke="#e2e8f0" stroke-width="1.6"/><circle cx="25" cy="26" r="3.2" fill="#0f172a" stroke="#e2e8f0" stroke-width="1.6"/>`);
      }
      if (n.includes('whale')) {
        return wrap(`<path d="M6 20c0-6 5-10 12-10 6 0 10 3 11 8 1 0 3-2 3-4 1 3 0 6-2 7-2 5-8 6-14 6-6 0-10-3-10-7z" fill="#0284c7" stroke="#7dd3fc" stroke-width="1.6"/><circle cx="12" cy="18" r="1.5" fill="#fff"/>`);
      }
      if (n.includes('firework')) {
        return wrap(`<circle cx="18" cy="16" r="3" fill="#fde047"/><path d="M18 5v6M18 21v6M7 16h6M23 16h6M10 8l4 4M22 20l4 4M26 8l-4 4M14 20l-4 4" stroke="#fb7185" stroke-width="2" stroke-linecap="round"/>`);
      }
      if (n.includes('heart gaze') || n.includes('community heart')) {
        return wrap(`<path d="M18 29s-11-6.5-11-14c0-4 3.2-6.8 6.5-6.8 2 0 3.6 1 4.5 2.6.9-1.6 2.5-2.6 4.5-2.6 3.3 0 6.5 2.8 6.5 6.8 0 7.5-11 14-11 14z" fill="#38bdf8" stroke="#bae6fd" stroke-width="1.8"/><circle cx="14" cy="15" r="2" fill="#fff"/><circle cx="22" cy="15" r="2" fill="#fff"/>`);
      }
      if (n.includes('overreact')) {
        return wrap(`<circle cx="18" cy="18" r="12" fill="#84cc16" stroke="#d9f99d" stroke-width="1.8"/><circle cx="13.5" cy="15" r="3" fill="#fff"/><circle cx="13.5" cy="15" r="1.3" fill="#0f172a"/><circle cx="22.5" cy="15" r="2.2" fill="#fff"/><circle cx="22.5" cy="15" r="1" fill="#0f172a"/><path d="M12 22c2 3.5 10 3.5 12 0" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>`);
      }
      if (n.includes('rage')) {
        return wrap(`<path d="M18 5c4 5 9 8 9 15a9 9 0 1 1-18 0c0-7 5-10 9-15z" fill="#ef4444" stroke="#fca5a5" stroke-width="1.8"/><circle cx="14.5" cy="20" r="1.5" fill="#fde047"/><circle cx="21.5" cy="20" r="1.5" fill="#fde047"/>`);
      }
      if (n.includes('dino')) {
        return wrap(`<path d="M10 27V15c0-4 3.5-7 8-7h5v6h-4v3h3v4h-3v6H10z" fill="#22c55e" stroke="#bbf7d0" stroke-width="1.6" stroke-linejoin="round"/><circle cx="19" cy="11" r="1.3" fill="#0f172a"/>`);
      }
      if (n.includes('boxing')) {
        return wrap(`<rect x="8" y="9" width="20" height="14" rx="6" fill="#dc2626" stroke="#fca5a5" stroke-width="1.8"/><rect x="11" y="23" width="14" height="5" rx="1.5" fill="#f59e0b"/>`);
      }
      if (n.includes('swan')) {
        return wrap(`<path d="M9 24c0-4 4-6 9-6 5 0 9 2 9 6 0 3-4 5-9 5s-9-2-9-5z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/><path d="M14 18c-2-5 0-10 4-10 2 0 3 1.5 2 3" stroke="#f8fafc" stroke-width="2.6" stroke-linecap="round"/><polygon points="20,10 24,11 20,12" fill="#f97316"/>`);
      }
      if (n.includes('earth')) {
        return wrap(`<circle cx="18" cy="18" r="12" fill="#0284c7" stroke="#7dd3fc" stroke-width="1.8"/><path d="M12 11c3 1 4 4 2 7-1 2 1 5 4 6M22 10c-2 3 0 5 3 6" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/>`);
      }
      if (n.includes('fest') || n.includes('freestyle')) {
        return wrap(`<circle cx="18" cy="18" r="12" fill="#0f172a" stroke="#00f2ea" stroke-width="1.8"/><path d="M15 22v-9l8-2v9" stroke="#ff2a5f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="13.5" cy="22.5" r="2.2" fill="#00f2ea"/><circle cx="21.5" cy="20.5" r="2.2" fill="#00f2ea"/>`);
      }
      if (n.includes('fire') || n.includes('lightning')) {
        return wrap(`<polygon points="20,4 9,19 17,19 15,32 27,16 19,16" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.6" stroke-linejoin="round"/>`);
      }
      // Always render a clean vector Gift Box fallback so unknown emojis NEVER render as a broken □ box!
      return wrap(`<rect x="7" y="14" width="22" height="15" rx="3" fill="#6366f1" stroke="#c7d2fe" stroke-width="1.6"/><rect x="5" y="10" width="26" height="5" rx="2" fill="#ec4899" stroke="#fbcfe8" stroke-width="1.5"/><line x1="18" y1="10" x2="18" y2="29" stroke="#fde047" stroke-width="3"/><path d="M18 10c-3-4-7-3-6 0M18 10c3-4 7-3 6 0" stroke="#fde047" stroke-width="2" stroke-linecap="round"/>`);
    },

    // Crisp vector Project Zomboid Action Badge Icons (Zombie, Katana, Armor, Shotgun, M16, Nuke, Helicopter)
    actionIconHtml(command = '', label = '', size = 18) {
      const c = String(command || '').toLowerCase();
      const l = String(label || '').toLowerCase();
      const s = Number(size) || 18;
      const wrap = (inner) =>
        `<svg width="${s}" height="${s}" viewBox="0 0 28 28" fill="none" style="flex-shrink:0;vertical-align:middle;margin-right:4px">${inner}</svg>`;

      if (c.includes('armor') || l.includes('armor')) {
        return wrap(`<path d="M14 3l9 4v7c0 6-4 10-9 12-5-2-9-6-9-12V7l9-4z" fill="#0284c7" stroke="#7dd3fc" stroke-width="2"/>`);
      }
      if (c.includes('katana') || l.includes('katana')) {
        return wrap(`<path d="M5 23L23 5" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round"/><path d="M5 23l5-5" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>`);
      }
      if (c.includes('axe') || l.includes('axe')) {
        return wrap(`<path d="M6 23L20 7" stroke="#d97706" stroke-width="3" stroke-linecap="round"/><path d="M15 5l8 5-4 6-4-11z" fill="#ef4444" stroke="#fca5a5" stroke-width="1.5"/>`);
      }
      if (c.includes('shotgun') || c.includes('m16') || c.includes('ak47') || c.includes('m60') || c.includes('magnum')) {
        return wrap(`<rect x="4" y="11" width="18" height="5" rx="1.5" fill="#22c55e" stroke="#bbf7d0" stroke-width="1.5"/><path d="M6 16l-2 7h5l2-7" fill="#15803d"/>`);
      }
      if (c.includes('nuke') || l.includes('nuke')) {
        return wrap(`<circle cx="14" cy="14" r="10" fill="#eab308" stroke="#fef08a" stroke-width="1.8"/><circle cx="14" cy="14" r="3" fill="#0f172a"/>`);
      }
      if (c.includes('feast') || l.includes('burger')) {
        return wrap(`<ellipse cx="14" cy="11" rx="9" ry="5" fill="#d97706" stroke="#fde68a" stroke-width="1.5"/><rect x="5" y="14" width="18" height="3" rx="1.5" fill="#22c55e"/><rect x="6" y="18" width="16" height="4" rx="2" fill="#b45309"/>`);
      }
      if (c.includes('helicopter') || l.includes('helicopter')) {
        return wrap(`<line x1="4" y1="7" x2="24" y2="7" stroke="#fde047" stroke-width="2.5" stroke-linecap="round"/><rect x="8" y="10" width="12" height="9" rx="4" fill="#ef4444" stroke="#fca5a5" stroke-width="1.5"/>`);
      }
      return '';
    }
  };

  window.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(location.search);
    const bg = params.get('bg');
    if (bg === 'green') document.body.style.background = '#00ff00';
    else if (bg === 'dark') document.body.style.background = '#0b0d14';
  });
})();
