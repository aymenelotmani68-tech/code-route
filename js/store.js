// Sauvegarde locale, tout reste sur le téléphone. IndexedDB d'abord ; si elle ne répond pas (cas vu sur iPhone),
// copie de secours dans localStorage, puis en mémoire seulement en dernier recours.
const DB_NAME = 'feu-vert';
const STORE = 'kv';
const KEYS = ['settings', 'cards', 'log', 'exams', 'lessons', 'favs', 'days', 'resume'];
const LS = 'feu-vert:';

const defaults = () => ({
  settings: { name: '', examDate: '', dailyMinutes: 15, theme: 'auto', onboarded: false, createdAt: Date.now() },
  cards: {},      // qid -> { box, due, seen, ok, ko, last }
  log: [],        // { q, ok, t, ms, m } (question, juste, horodatage, durée, mode)
  exams: [],      // { id, t, score, total, themes: {th: [ok, total]}, items: [{q, picked, ok}] }
  lessons: {},    // lessonId -> { read: ts, passed: ts, reviews: n }
  favs: {},       // qid -> true
  days: {},       // 'AAAA-MM-JJ' -> { n, ok, ms, planDone: [] }
  resume: null,   // { hash, label, i, list }
});

let db = null;
let mode = 'mem';   // 'idb', 'ls' (localStorage) ou 'mem'
export const state = defaults();
export const storageReady = () => mode !== 'mem';

function req(r) { return new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }
const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('délai dépassé')), ms))]);
const lsGet = k => { try { const v = localStorage.getItem(LS + k); return v === null ? undefined : JSON.parse(v); } catch (e) { return undefined; } };
const lsSet = (k, v) => { try { localStorage.setItem(LS + k, JSON.stringify(v)); return true; } catch (e) { return false; } };
const lsClear = () => { try { [...KEYS, 'savedAt'].forEach(k => localStorage.removeItem(LS + k)); } catch (e) {} };
const apply = (k, v) => { if (v === undefined) return; state[k] = (k === 'settings') ? { ...defaults().settings, ...(v || {}) } : v; };

export async function openStore() {
  let idbSavedAt = 0;
  try {
    db = await withTimeout(new Promise((res, rej) => {
      const r = indexedDB.open(DB_NAME, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(STORE);
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
      r.onblocked = () => rej(new Error('base bloquée'));
    }), 4000);
    // Toutes les lectures partent en même temps, dans la même transaction (sûr sur Safari)
    const os = db.transaction(STORE, 'readonly').objectStore(STORE);
    const vals = await withTimeout(Promise.all([...KEYS, 'savedAt'].map(k => req(os.get(k)))), 4000);
    KEYS.forEach((k, i) => { if (vals[i] !== undefined) apply(k, vals[i]); });
    idbSavedAt = vals[KEYS.length] || 0;
    mode = 'idb';
  } catch (e) {
    console.warn('IndexedDB indisponible', e);
    db = null;
  }
  const lsSavedAt = lsGet('savedAt') || 0;
  if (mode === 'idb') {
    // Une séance précédente a dû passer par la copie de secours : on la récupère si elle est plus récente
    if (lsSavedAt > idbSavedAt) { KEYS.forEach(k => { const v = lsGet(k); if (v !== undefined) apply(k, v); }); save(...KEYS); lsClear(); }
  } else if (lsSet('probe', 1)) {
    try { localStorage.removeItem(LS + 'probe'); } catch (e) {}
    mode = 'ls';
    if (lsSavedAt) KEYS.forEach(k => { const v = lsGet(k); if (v !== undefined) apply(k, v); });
  }
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) {}
}

const pending = new Set();
let timer = null;
export function save(...keys) {
  keys.forEach(k => pending.add(k));
  clearTimeout(timer);
  timer = setTimeout(flush, 120);
}
export async function flush() {
  if (!pending.size) return;
  const keys = [...pending]; pending.clear();
  if (mode === 'ls') { keys.forEach(k => lsSet(k, state[k])); lsSet('savedAt', Date.now()); return; }
  if (mode !== 'idb' || !db) return;
  try {
    const tx = db.transaction(STORE, 'readwrite');
    const os = tx.objectStore(STORE);
    for (const k of keys) os.put(JSON.parse(JSON.stringify(state[k])), k);
    os.put(Date.now(), 'savedAt');
    await new Promise((res, rej) => { tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
  } catch (e) { console.warn('Échec de sauvegarde', e); }
}
addEventListener('pagehide', flush);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });

export function exportData() {
  const out = {}; KEYS.forEach(k => out[k] = state[k]);
  return JSON.stringify({ app: 'feu-vert', version: 1, savedAt: new Date().toISOString(), data: out });
}
export function importData(text) {
  const obj = JSON.parse(text);
  if (!obj || obj.app !== 'feu-vert' || !obj.data) throw new Error('Ce fichier ne vient pas de Feu vert.');
  const d = defaults();
  KEYS.forEach(k => { state[k] = obj.data[k] !== undefined ? obj.data[k] : d[k]; });
  save(...KEYS);
}
export function resetAll() {
  const d = defaults();
  KEYS.forEach(k => { state[k] = d[k]; });
  state.settings.onboarded = true;
  save(...KEYS);
}
