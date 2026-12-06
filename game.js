/* LEXICO CHAIN — pure game logic (no DOM). Also runnable under node. */
(function (root) {
  'use strict';

  const TRAY_MAX = 12;
  const STRIKES_MAX = 3;

  // Can the tray letters (each usable once) spell `word`?
  function canForm(word, tray) {
    const pool = {};
    for (const c of tray) pool[c] = (pool[c] || 0) + 1;
    for (const c of word) {
      if (!pool[c]) return false;
      pool[c]--;
    }
    return true;
  }

  // Chain rule: word 1 is free; after that, word must start with the last
  // letter of the previous word.
  function chainOk(prevWord, word) {
    if (!prevWord) return true;
    return word[0] === prevWord[prevWord.length - 1];
  }

  // Returns {ok, reason} for a submit attempt.
  function validate(word, tray, prevWord, dict) {
    const w = (word || '').toLowerCase();
    if (w.length < 3) return { ok: false, reason: 'Min 3 letters' };
    if (!dict.has(w)) return { ok: false, reason: 'Not in dictionary' };
    if (!canForm(w, tray)) return { ok: false, reason: 'Letter not in tray' };
    if (!chainOk(prevWord, w)) {
      return { ok: false, reason: 'Must start with "' + prevWord.slice(-1).toUpperCase() + '"' };
    }
    return { ok: true };
  }

  // Score: length x 10, times chain multiplier, golden letters x2 each.
  function score(word, chainLen, goldCount) {
    const mult = Math.min(1 + 0.5 * (chainLen - 1), 4);
    return Math.round(word.length * 10 * mult) + goldCount * 25;
  }

  function chainMult(chainLen) {
    return Math.min(1 + 0.5 * (chainLen - 1), 4);
  }

  // Which letters to remove from the tray after playing `word`.
  // Greedy: remove golden copies first (caller marks golds with positions).
  function consume(trayObjs, word) {
    const remaining = trayObjs.slice();
    for (const ch of word) {
      let idx = remaining.findIndex(function (t) { return t.gold && t.ch === ch; });
      if (idx === -1) idx = remaining.findIndex(function (t) { return t.ch === ch; });
      remaining.splice(idx, 1);
    }
    return remaining;
  }

  // Word "used" letters choice for UI (map word letters to tray indices,
  // preferring golden tiles).
  function pickIndices(trayObjs, word) {
    const used = [];
    const taken = {};
    for (const ch of word) {
      let idx = -1;
      for (let i = 0; i < trayObjs.length; i++) {
        if (taken[i]) continue;
        if (trayObjs[i].ch !== ch) continue;
        if (trayObjs[i].gold && idx === -1) { idx = i; break; }
        if (idx === -1) idx = i;
      }
      if (idx === -1) return null;
      taken[idx] = true;
      used.push(idx);
    }
    return used;
  }

  const LEXICO = {
    TRAY_MAX: TRAY_MAX,
    STRIKES_MAX: STRIKES_MAX,
    canForm: canForm,
    chainOk: chainOk,
    validate: validate,
    score: score,
    chainMult: chainMult,
    consume: consume,
    pickIndices: pickIndices
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = LEXICO;
  else root.LEXICO = LEXICO;
})(typeof window !== 'undefined' ? window : globalThis);
