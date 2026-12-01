// Sauvegarde locale (IndexedDB), avec copie en mémoire. Tout reste sur le téléphone.
const DB_NAME = 'feu-vert';
const STORE = 'kv';
const KEYS = ['settings', 'cards', 'log', 'exams', 'lessons', 'favs', 'days', 'resume'];

const defaults = () => ({
  settings: { name: '', examDate: '', dailyMinutes: 15, theme: 'auto', onboarded: false, createdAt: Date.now() },
  cards: {},      // qid -> { box, due, seen, ok, ko, last }
  log: [],        // { q, ok, t, ms, m } (question, juste, horodatage, durée, mode)
  exams: [],      // { id, t, score, total, themes: {th: [ok, total]}, items: [{q, picked, ok}] }
  lessons: {},    // lessonId -> { read: ts, passed: ts, reviews: n }
  favs: {},       // qid -> true
  days: {},       // 'AAAA-MM-JJ' -> { n, ok, ms, planDone: [] }
  resume: null,   // { hash, label }
});

let db = null;
export const state = defaults();

function req(r) { return new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }

export async function openStore() {
  try {
    db = await new Promise((res, rej) => {
      const r = indexedDB.open(DB_NAME, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(STORE);
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    const tx = db.transaction(STORE, 'readonly');
    const os = tx.objectStore(STORE);
    for (const k of KEYS) {
      const v = await req(os.get(k));
      if (v !== undefined) state[k] = (k === 'settings') ? { ...state.settings, ...v } : v;
    }
  } catch (e) {
    console.warn('Sauvegarde indisponible, données gardées en mémoire', e);
    db = null;
  }
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
}

const pending = new Set();
let timer = null;
export function save(...keys) {
  keys.forEach(k => pending.add(k));
  clearTimeout(timer);
  timer = setTimeout(flush, 120);
}
export async function flush() {
  if (!db || !pending.size) { pending.clear(); return; }
  const keys = [...pending]; pending.clear();
  try {
    const tx = db.transaction(STORE, 'readwrite');
    const os = tx.objectStore(STORE);
    for (const k of keys) os.put(JSON.parse(JSON.stringify(state[k])), k);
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
