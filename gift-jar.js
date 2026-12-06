'use strict';

/**
 * GiftJar - accurate gift counting for TikTok Live events
 * (shape matches tiktok-live-connector "gift" events).
 *
 * Fixes the usual causes of an inaccurate jar:
 *  1. Streakable gifts (giftType 1) fire an event for every tap of a combo.
 *     We add only the NEW part of the streak each time, so nothing is
 *     counted twice and the jar still updates live.
 *  2. The final "repeatEnd" event repeats the last count -> delta is 0, ignored.
 *  3. Duplicate deliveries (reconnects, retries) are dropped by msgId.
 *  4. Out-of-order / lower counts never subtract.
 *  5. Uses diamonds consistently (not coins, not gift count).
 */
class GiftJar {
  constructor({ goal = 0, streakTtlMs = 60_000, now = () => Date.now() } = {}) {
    this.goal = goal;
    this.streakTtlMs = streakTtlMs;
    this.now = now;
    this.totalDiamonds = 0;
    this.totalGifts = 0;
    this.byUser = new Map();      // userId -> { name, diamonds, gifts }
    this._seenMsgIds = new Set();
    this._streaks = new Map();    // key -> { count, ts }
    this._lastPrune = 0;
  }

  _streakKey(e) {
    return `${e.userId}:${e.giftId}:${e.groupId ?? ''}`;
  }

  _prune() {
    const t = this.now();
    if (t - this._lastPrune < 1000) return;   // at most once per second
    this._lastPrune = t;
    const cutoff = t - this.streakTtlMs;
    for (const [k, s] of this._streaks) {
      if (s.ts < cutoff) this._streaks.delete(k);
    }
    if (this._seenMsgIds.size > 5000) {
      this._seenMsgIds = new Set([...this._seenMsgIds].slice(-2500));
    }
  }

  /**
   * Processes a gift event and returns detailed delta info:
   * { accepted: boolean, units: number, diamonds: number }
   */
  handleGiftDetailed(e) {
    if (!e || !Number.isFinite(e.diamondCount) || e.diamondCount < 0) {
      return { accepted: false, units: 0, diamonds: 0 };
    }

    if (e.msgId != null) {
      const id = String(e.msgId);
      if (this._seenMsgIds.has(id)) {
        return { accepted: false, units: 0, diamonds: 0 };
      }
      this._seenMsgIds.add(id);
    }
    this._prune();

    const isStreakable = e.giftType === 1;
    const count = Math.max(1, Number(e.repeatCount) || 1);
    let units;

    if (isStreakable) {
      const key = this._streakKey(e);
      const prev = this._streaks.get(key)?.count ?? 0;
      units = count - prev;                       // only the new taps
      if (units <= 0) {
        if (e.repeatEnd && !e.groupId) this._streaks.delete(key);
        return { accepted: false, units: 0, diamonds: 0 };
      }
      if (e.repeatEnd && !e.groupId) {
        this._streaks.delete(key);
      } else {
        this._streaks.set(key, { count, ts: this.now() });
      }
    } else {
      units = count;
    }

    const diamonds = units * e.diamondCount;
    this.totalDiamonds += diamonds;
    this.totalGifts += units;

    const uid = e.userId ?? e.username ?? 'unknown';
    const u = this.byUser.get(uid) ?? { name: e.nickname ?? String(uid), diamonds: 0, gifts: 0 };
    if (e.nickname) u.name = e.nickname;
    u.diamonds += diamonds;
    u.gifts += units;
    this.byUser.set(uid, u);
    return { accepted: true, units, diamonds };
  }

  /** Returns the diamonds actually added by this event (0 if ignored). */
  handleGift(e) {
    return this.handleGiftDetailed(e).diamonds;
  }

  get progress() {
    return this.goal > 0 ? Math.min(1, this.totalDiamonds / this.goal) : 0;
  }

  top(n = 5) {
    return [...this.byUser.entries()]
      .map(([userId, v]) => ({ userId, ...v }))
      .sort((a, b) => b.diamonds - a.diamonds)
      .slice(0, n);
  }

  reset() {
    this.totalDiamonds = 0;
    this.totalGifts = 0;
    this.byUser.clear();
    this._streaks.clear();
    this._seenMsgIds.clear();
    this._lastPrune = 0;
  }
}

module.exports = { GiftJar };
