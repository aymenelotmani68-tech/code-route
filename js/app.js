// Fichier généré par tools/build.py à partir des modules de js/. Ne pas modifier à la main.
// ----- js/ui.js -----
// Petits outils d'interface : création d'éléments, icônes, feuilles, notifications.
function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;            // réservé au contenu de l'appli (SVG, textes maison)
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat(Infinity)) {
    if (kid === null || kid === undefined || kid === false) continue;
    el.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  }
  return el;
}

const P = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5zM4 21.5A2.5 2.5 0 0 1 6.5 19H20v3H6.5"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
  warn: '<path d="M12 3 2 20h20zM12 10v4M12 17.5v.01"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  chev: '<path d="M9 5l7 7-7 7"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  play: '<path d="M7 4.5v15l12-7.5z"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  cards: '<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
  flame: '<path d="M12 22c4 0 7-3 7-7 0-4.5-4-7-4.5-11-2.5 2-3.5 4.5-3.5 6.5C9.5 9 8.5 7.5 8 6.5 6 8.5 5 11 5 14.5 5 18.5 8 22 12 22z"/>',
  lesson: '<path d="M3 6l9-3 9 3-9 3zM6 8v5c0 1.7 2.7 3 6 3s6-1.3 6-3V8"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V5a1 1 0 0 1 1-1h11"/>',
  share: '<path d="M12 3v12M7 8l5-5 5 5M5 13v7h14v-7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M5 20h14"/>',
};
function icon(name, cls = 'icon') {
  const s = `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ''}</svg>`;
  const t = document.createElement('template'); t.innerHTML = s; return t.content.firstChild;
}

let toastTimer;
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

function openSheet(build) {
  const root = document.getElementById('sheet-root');
  const close = () => { root.innerHTML = ''; document.removeEventListener('keydown', onKey); };
  const onKey = e => { if (e.key === 'Escape') close(); };
  const back = h('div', { class: 'sheet-back', onclick: close });
  const sheet = h('div', { class: 'sheet', role: 'dialog', 'aria-modal': 'true' }, h('div', { class: 'grab' }));
  sheet.append(build(close));
  root.replaceChildren(back, sheet);
  document.addEventListener('keydown', onKey);
  return close;
}

// Jauge façon compteur de vitesse (élément visuel principal de l'accueil)
function gauge(pct, label) {
  const p = Math.max(0, Math.min(100, pct));
  const a0 = Math.PI, a = Math.PI + (p / 100) * Math.PI;
  const R = 62, cx = 75, cy = 80;
  const pt = (ang, r = R) => [cx + r * Math.cos(ang), cy + r * Math.sin(ang)];
  const arc = (from, to, r = R) => { const [x1, y1] = pt(from, r), [x2, y2] = pt(to, r); return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`; };
  let ticks = '';
  for (let i = 0; i <= 10; i++) {
    const g = Math.PI + (i / 10) * Math.PI; const [x1, y1] = pt(g, R - 14), [x2, y2] = pt(g, R - (i % 5 ? 18 : 22));
    ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--text-3)" stroke-width="${i % 5 ? 1.2 : 2}" stroke-linecap="round"/>`;
  }
  const [nx, ny] = pt(a, R - 20);
  const s = `<svg class="gauge" viewBox="0 0 150 96" role="img" aria-label="${label} : ${Math.round(p)} %">
    <path d="${arc(a0, a0 + Math.PI * .5)}" stroke="var(--red)" stroke-width="10" fill="none" stroke-linecap="round" opacity=".9"/>
    <path d="${arc(a0 + Math.PI * .5, a0 + Math.PI * .8)}" stroke="var(--amber)" stroke-width="10" fill="none" opacity=".9"/>
    <path d="${arc(a0 + Math.PI * .8, a0 + Math.PI)}" stroke="var(--green)" stroke-width="10" fill="none" stroke-linecap="round" opacity=".9"/>
    ${ticks}
    <line x1="${cx}" y1="${cy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="var(--text)" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="6" fill="var(--text)"/>
  </svg>`;
  const t = document.createElement('template'); t.innerHTML = s.trim(); return t.content.firstChild;
}

function svgNode(markup) {
  const t = document.createElement('template'); t.innerHTML = markup.trim(); return t.content.firstChild;
}

const fmtDate = ts => new Date(ts).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
const fmtShort = ts => new Date(ts).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const plural = (n, one, many) => `${n} ${n > 1 ? many : one}`;
function shuffle(a) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }

// ----- js/store.js -----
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
const state = defaults();
const storageReady = () => mode !== 'mem';

function req(r) { return new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }
const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('délai dépassé')), ms))]);
const lsGet = k => { try { const v = localStorage.getItem(LS + k); return v === null ? undefined : JSON.parse(v); } catch (e) { return undefined; } };
const lsSet = (k, v) => { try { localStorage.setItem(LS + k, JSON.stringify(v)); return true; } catch (e) { return false; } };
const lsClear = () => { try { [...KEYS, 'savedAt'].forEach(k => localStorage.removeItem(LS + k)); } catch (e) {} };
const apply = (k, v) => { if (v === undefined) return; state[k] = (k === 'settings') ? { ...defaults().settings, ...(v || {}) } : v; };

async function openStore() {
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
function save(...keys) {
  keys.forEach(k => pending.add(k));
  clearTimeout(timer);
  timer = setTimeout(flush, 120);
}
async function flush() {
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

function exportData() {
  const out = {}; KEYS.forEach(k => out[k] = state[k]);
  return JSON.stringify({ app: 'feu-vert', version: 1, savedAt: new Date().toISOString(), data: out });
}
function importData(text) {
  const obj = JSON.parse(text);
  if (!obj || obj.app !== 'feu-vert' || !obj.data) throw new Error('Ce fichier ne vient pas de Feu vert.');
  const d = defaults();
  KEYS.forEach(k => { state[k] = obj.data[k] !== undefined ? obj.data[k] : d[k]; });
  save(...KEYS);
}
function resetAll() {
  const d = defaults();
  KEYS.forEach(k => { state[k] = d[k]; });
  state.settings.onboarded = true;
  save(...KEYS);
}

// ----- js/media.js -----
// Illustrations dessinées pour l'appli (originales) : panneaux français et schémas de situation.
const RED = '#c8202a', BLUE = '#1f4fa3', YEL = '#f6c32b', ROAD = '#59626d', GRASS = '#9cc98a', WHITE = '#fff', INK = '#111';

const wrap = (w, h, body, bg = '#dfe7ef') =>
  `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img"><rect width="${w}" height="${h}" fill="${bg}"/>${body}</svg>`;

// ---------- Panneaux (dessinés d'après les formes et couleurs réglementaires) ----------
function speed(v, x = 60, y = 60, r = 52) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}" stroke="#ccd" stroke-width="1"/>
  <circle cx="${x}" cy="${y}" r="${r - 6}" fill="${WHITE}" stroke="${RED}" stroke-width="12"/>
  <text x="${x}" y="${y + r * .27}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${String(v).length > 2 ? r * .62 : r * .78}" fill="${INK}">${v}</text>`;
}
function stop(x = 60, y = 60, r = 52) {
  const pts = [...Array(8)].map((_, i) => { const a = Math.PI / 8 + i * Math.PI / 4; return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
  const pts2 = [...Array(8)].map((_, i) => { const a = Math.PI / 8 + i * Math.PI / 4; return `${(x + (r - 5) * Math.cos(a)).toFixed(1)},${(y + (r - 5) * Math.sin(a)).toFixed(1)}`; }).join(' ');
  return `<polygon points="${pts}" fill="${WHITE}"/><polygon points="${pts2}" fill="${RED}"/>
  <text x="${x}" y="${y + r * .2}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${r * .56}" fill="${WHITE}">STOP</text>`;
}
function tri(x, y, s, down = false, inner = '') {
  // triangle équilatéral bordé de rouge ; pointe en haut (danger) ou en bas (cédez le passage)
  const hgt = s * Math.sqrt(3) / 2;
  const P = down ? [[x - s / 2, y - hgt / 2], [x + s / 2, y - hgt / 2], [x, y + hgt / 2]] : [[x, y - hgt / 2], [x + s / 2, y + hgt / 2], [x - s / 2, y + hgt / 2]];
  const k = .74, cxp = x, cyp = down ? y - hgt / 6 : y + hgt / 6;
  const Q = P.map(([a, b]) => [cxp + (a - cxp) * k, cyp + (b - cyp) * k]);
  const f = A => A.map(p => p.map(n => n.toFixed(1)).join(',')).join(' ');
  return `<polygon points="${f(P)}" fill="${RED}" stroke="${WHITE}" stroke-width="3" stroke-linejoin="round"/><polygon points="${f(Q)}" fill="${WHITE}"/>${inner}`;
}
const AB1 = (x = 60, y = 62, s = 104) => tri(x, y, s, false, `<g stroke="${INK}" stroke-width="7" stroke-linecap="butt"><line x1="${x - 13}" y1="${y - 2}" x2="${x + 13}" y2="${y + 24}"/><line x1="${x + 13}" y1="${y - 2}" x2="${x - 13}" y2="${y + 24}"/></g>`);
const AB2 = (x = 60, y = 62, s = 104) => tri(x, y, s, false, `<rect x="${x - 5}" y="${y - 8}" width="10" height="36" fill="${INK}"/><rect x="${x - 17}" y="${y + 8}" width="34" height="5" fill="${INK}"/>`);
const AB3 = (x = 60, y = 52, s = 104) => tri(x, y, s, true);
function AB6(x = 60, y = 60, r = 50, fin = false) {
  const d = (rr) => `${x},${y - rr} ${x + rr},${y} ${x},${y + rr} ${x - rr},${y}`;
  let stripes = '';
  if (fin) for (let i = -2; i <= 2; i++) stripes += `<line x1="${x - 30 + i * 9}" y1="${y + 30 + i * 9 - 18}" x2="${x + 30 + i * 9 - 18}" y2="${y - 30 + i * 9}" stroke="${INK}" stroke-width="3.2"/>`;
  return `<polygon points="${d(r)}" fill="${WHITE}" stroke="#999" stroke-width="1"/><polygon points="${d(r - 9)}" fill="${YEL}"/>${fin ? `<clipPath id="cl"><polygon points="${d(r - 9)}"/></clipPath><g clip-path="url(#cl)">${stripes}</g>` : ''}`;
}
const discA = (x = 60, y = 60, r = 50) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}" stroke="#bbb" stroke-width="1.5"/><text x="${x}" y="${y + r * .42}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${r * 1.25}" fill="${RED}">A</text>`;
const noEntry = (x = 60, y = 60, r = 50) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${RED}" stroke="${WHITE}" stroke-width="3"/><rect x="${x - r * .7}" y="${y - r * .15}" width="${r * 1.4}" height="${r * .3}" fill="${WHITE}"/>`;

// ---------- Panneaux supplémentaires (pictogrammes simplifiés, dessinés pour l'appli) ----------
const DT = (inner) => tri(60, 62, 104, false, `<g fill="none" stroke="${INK}" stroke-width="6.5" stroke-linecap="butt" stroke-linejoin="round">${inner}</g>`);
const DTF = (inner) => tri(60, 62, 104, false, inner);
const ring = (fill, border, w = 12) => `<circle cx="60" cy="60" r="52" fill="${WHITE}" stroke="#ccd" stroke-width="1"/><circle cx="60" cy="60" r="${52 - w / 2}" fill="${fill}" stroke="${border}" stroke-width="${w}"/>`;
const ban = (inner, fill = WHITE) => ring(fill, RED) + inner;
const finSign = (inner) => `<circle cx="60" cy="60" r="52" fill="${WHITE}" stroke="${INK}" stroke-width="2.5"/>${inner}<g stroke="${INK}" stroke-width="2.6"><line x1="22" y1="86" x2="86" y2="22"/><line x1="28" y1="92" x2="92" y2="28"/><line x1="34" y1="98" x2="98" y2="34"/></g>`;
const blueDisc = (inner) => `<circle cx="60" cy="60" r="52" fill="${WHITE}" stroke="#ccd" stroke-width="1"/><circle cx="60" cy="60" r="49" fill="${BLUE}"/>${inner}`;
const blueSq = (inner) => `<rect x="8" y="8" width="104" height="104" rx="8" fill="${WHITE}" stroke="#ccd" stroke-width="1"/><rect x="13" y="13" width="94" height="94" rx="5" fill="${BLUE}"/>${inner}`;
const head = (x, y, dir, c = INK, sz = 9) => { const d = { up: `${x},${y - sz} ${x - sz},${y + sz * .3} ${x + sz},${y + sz * .3}`, down: `${x},${y + sz} ${x - sz},${y - sz * .3} ${x + sz},${y - sz * .3}`, left: `${x - sz},${y} ${x + sz * .3},${y - sz} ${x + sz * .3},${y + sz}`, right: `${x + sz},${y} ${x - sz * .3},${y - sz} ${x - sz * .3},${y + sz}` }[dir]; return `<polygon points="${d}" fill="${c}"/>`; };
const frontCar = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M-13 9 V0 L-8 -10 H8 L13 0 V9 Z" fill="${c}"/><rect x="-13" y="9" width="6" height="5" fill="${c}"/><rect x="7" y="9" width="6" height="5" fill="${c}"/><rect x="-6" y="-7" width="12" height="6" fill="${WHITE}" opacity=".85"/></g>`;
const walker = (x, y, k = 1, c = INK) => `<g transform="translate(${x} ${y}) scale(${k})" stroke="${c}" stroke-width="3.4" stroke-linecap="round" fill="none"><circle cx="2" cy="-17" r="3.6" fill="${c}" stroke="none"/><line x1="1" y1="-12" x2="-2" y2="0"/><line x1="-2" y1="0" x2="-7" y2="11"/><line x1="-2" y1="0" x2="5" y2="10"/><line x1="0" y1="-9" x2="-7" y2="-3"/><line x1="0" y1="-9" x2="7" y2="-4"/></g>`;
const bike = (x, y, c = INK, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})" fill="none" stroke="${c}" stroke-width="2.6"><circle cx="-11" cy="4" r="7"/><circle cx="11" cy="4" r="7"/><path d="M-11 4 L-3 -7 L7 -7 L11 4 M-3 -7 L0 4 L7 -7 M-5 -10 H0 M5 -11 L7 -7"/></g>`;
const lightBox = (on, blink = false) => { const col = { r: RED, o: '#f0a400', v: '#21a35a' }; const dim = { r: '#4a2426', o: '#4a3b1f', v: '#1d3a2a' }; const c = k => on === k ? col[k] : dim[k];
  return `<rect x="40" y="6" width="40" height="108" rx="10" fill="#1b1f24"/><circle cx="60" cy="27" r="12" fill="${c('r')}"/><circle cx="60" cy="60" r="12" fill="${c('o')}"/><circle cx="60" cy="93" r="12" fill="${c('v')}"/>${blink ? `<g stroke="#f0a400" stroke-width="3" stroke-linecap="round"><line x1="22" y1="60" x2="32" y2="60"/><line x1="88" y1="60" x2="98" y2="60"/><line x1="26" y1="46" x2="34" y2="51"/><line x1="94" y1="46" x2="86" y2="51"/><line x1="26" y1="74" x2="34" y2="69"/><line x1="94" y1="74" x2="86" y2="69"/></g>` : ''}`; };

const medTri = (bg, n) => `<polygon points="60,10 108,96 12,96" fill="${bg}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><g transform="translate(60 72)"><path d="M-17 8 V0 L-11 -9 H11 L17 0 V8 Z" fill="${INK}"/><rect x="-17" y="8" width="7" height="5" fill="${INK}"/><rect x="10" y="8" width="7" height="5" fill="${INK}"/></g><text x="60" y="116" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="15" fill="#56606e">Niveau ${n}</text>`;

// ---------- Éléments de scène vue du dessus ----------
const car = (x, y, rot, color, label = '') => `<g transform="translate(${x} ${y}) rotate(${rot})">
  <rect x="-11" y="-20" width="22" height="40" rx="6" fill="${color}" stroke="rgba(0,0,0,.35)" stroke-width="1"/>
  <rect x="-8" y="-12" width="16" height="9" rx="2" fill="rgba(255,255,255,.75)"/><rect x="-8" y="6" width="16" height="7" rx="2" fill="rgba(255,255,255,.45)"/>
  ${label ? `<text x="0" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#111" transform="rotate(${-rot} 0 34)">${label}</text>` : ''}</g>`;
const arrow = (x1, y1, x2, y2, c = '#111') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="3" stroke-dasharray="6 5" marker-end="url(#ah)"/>`;
const defs = `<defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#111"/></marker></defs>`;
const label = (x, y, t, size = 14, c = '#111', anchor = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="-apple-system, Segoe UI, Arial, sans-serif" font-size="${size}" font-weight="${w}" fill="${c}">${t}</text>`;

const tag = (x, y, w, lines) => `<rect x="${x}" y="${y}" width="${w}" height="${lines.length * 18 + 10}" rx="8" fill="#ffffff" opacity=".92"/>${lines.map((t, i) => label(x + 10, y + 21 + i * 18, t, 13, '#15191f', 'start')).join('')}`;
function crossroads(extra = '') {
  return `${defs}<rect width="360" height="240" fill="${GRASS}"/>
  <rect x="140" y="0" width="80" height="240" fill="${ROAD}"/><rect x="0" y="80" width="360" height="80" fill="${ROAD}"/>
  <g stroke="${WHITE}" stroke-width="3" stroke-dasharray="14 12"><line x1="180" y1="0" x2="180" y2="74"/><line x1="180" y1="166" x2="180" y2="240"/><line x1="0" y1="120" x2="134" y2="120"/><line x1="226" y1="120" x2="360" y2="120"/></g>
  <rect x="8" y="8" width="102" height="62" rx="8" fill="#e9eef3"/><rect x="250" y="8" width="102" height="62" rx="8" fill="#e9eef3"/><rect x="8" y="170" width="102" height="62" rx="8" fill="#e9eef3"/><rect x="250" y="170" width="102" height="62" rx="8" fill="#e9eef3"/>${extra}`;
}

const SCENES = {
  'priorite-droite': () => wrap(360, 240, crossroads(`${car(200, 200, 0, BLUE, 'Toi')}${car(300, 100, -90, RED)}${arrow(200, 176, 200, 132)}${arrow(276, 100, 236, 100)}`)),
  'stop-carrefour': () => wrap(360, 240, crossroads(`${car(200, 205, 0, BLUE, 'Toi')}<rect x="226" y="164" width="40" height="8" fill="${WHITE}"/><g transform="translate(250 190) scale(.32)">${stop()}</g>${car(70, 140, 90, '#7a8796')}`)),
  'distance-2s': () => wrap(360, 200, `${defs}<rect width="360" height="200" fill="${GRASS}"/><rect x="0" y="60" width="360" height="80" fill="${ROAD}"/>
    <g stroke="${WHITE}" stroke-width="3" stroke-dasharray="18 14"><line x1="0" y1="100" x2="360" y2="100"/></g>
    ${car(80, 120, 90, BLUE, '')}${car(270, 120, 90, '#7a8796')}
    <line x1="102" y1="160" x2="248" y2="160" stroke="#111" stroke-width="2"/><line x1="102" y1="152" x2="102" y2="168" stroke="#111" stroke-width="2"/><line x1="248" y1="152" x2="248" y2="168" stroke="#111" stroke-width="2"/>
    ${label(175, 185, 'au moins 2 secondes', 16)}${label(80, 46, 'Toi', 13)}`),
  'autoroute-traits': () => wrap(360, 220, `<rect width="360" height="220" fill="${GRASS}"/><rect x="80" y="0" width="200" height="220" fill="${ROAD}"/>
    <g stroke="${WHITE}" stroke-width="3"><line x1="84" y1="0" x2="84" y2="220"/><line x1="276" y1="0" x2="276" y2="220"/><line x1="180" y1="0" x2="180" y2="220" stroke-dasharray="20 16"/></g>
    ${[30, 75, 120, 165, 210].map(y => `<path d="M100 ${y} l28 -14 l28 14" fill="none" stroke="${WHITE}" stroke-width="5"/>`).join('')}
    ${car(130, 52, 0, '#7a8796')}${car(130, 140, 0, BLUE)}${label(300, 60, '1 trait :', 13, '#111', 'start')}${label(300, 76, 'danger', 13, RED, 'start')}${label(300, 150, '2 traits :', 13, '#111', 'start')}${label(300, 166, 'sécurité', 13, '#138a4f', 'start')}`),
  'cycliste': () => wrap(360, 210, `${defs}<rect width="360" height="210" fill="${GRASS}"/><rect x="0" y="40" width="360" height="130" fill="${ROAD}"/>
    <g stroke="${WHITE}" stroke-width="3" stroke-dasharray="18 14"><line x1="0" y1="105" x2="360" y2="105"/></g>
    <g transform="translate(250 145)"><circle cx="-12" cy="0" r="9" fill="none" stroke="#111" stroke-width="3"/><circle cx="12" cy="0" r="9" fill="none" stroke="#111" stroke-width="3"/><path d="M-12 0 L0 -10 L12 0 M0 -10 L-4 -20" stroke="#111" stroke-width="3" fill="none"/><circle cx="-2" cy="-26" r="5" fill="#f2b33d"/></g>
    ${car(150, 92, 90, BLUE, '')}<line x1="150" y1="112" x2="150" y2="136" stroke="${YEL}" stroke-width="3"/>${label(165, 128, '1 m en ville · 1,50 m hors ville', 13, WHITE, 'start')}`),
  'feux-portee': () => wrap(360, 200, `<rect width="360" height="200" fill="#1b2330"/><rect x="0" y="60" width="360" height="80" fill="#3c4450"/>
    <path d="M60 100 L150 80 L150 120 Z" fill="${YEL}" opacity=".55"/><path d="M60 100 L330 74 L330 126 Z" fill="${YEL}" opacity=".18"/>
    ${car(40, 100, 90, BLUE)}${label(150, 160, 'croisement ≈ 30 m', 13, '#fff')}${label(300, 160, 'route ≈ 100 m', 13, '#fff')}`),
  'verres': () => wrap(360, 200, `<rect width="360" height="200" fill="#eef2f6"/>
    <path d="M40 60 h50 l-6 100 h-38 z" fill="#f4c542" stroke="#9a7b1c" stroke-width="2"/><rect x="40" y="56" width="50" height="14" rx="5" fill="#fff"/>
    <path d="M155 60 q25 40 0 60 h50 q-25 -20 0 -60 z" fill="none" stroke="#6b2a3a" stroke-width="2"/><path d="M158 85 q22 30 -1 36 h45 q-22 -6 -1 -36 z" fill="#8e2235"/><line x1="180" y1="121" x2="180" y2="160" stroke="#6b2a3a" stroke-width="3"/><line x1="160" y1="160" x2="200" y2="160" stroke="#6b2a3a" stroke-width="3"/>
    <path d="M270 110 h44 l-4 50 h-36 z" fill="#c98b2b" opacity=".8" stroke="#7a5212" stroke-width="2"/>
    ${label(65, 185, 'bière 25 cl', 13)}${label(180, 185, 'vin 10 cl', 13)}${label(292, 185, 'alcool fort 3 cl', 13)}${label(180, 30, '≈ 10 g d’alcool pur chacun', 16)}`),
  'gilet-triangle': () => wrap(360, 200, `<rect width="360" height="200" fill="${GRASS}"/><rect x="0" y="40" width="360" height="90" fill="${ROAD}"/><rect x="0" y="130" width="360" height="22" fill="#b7bdc4"/>
    <g stroke="${WHITE}" stroke-width="3"><line x1="0" y1="128" x2="360" y2="128"/></g>${car(300, 141, 90, BLUE)}
    <g transform="translate(110 132)">${`<polygon points="0,-22 19,11 -19,11" fill="none" stroke="${RED}" stroke-width="6"/>`}</g>
    <line x1="112" y1="175" x2="280" y2="175" stroke="#111" stroke-width="2"/>${label(196, 194, 'au moins 30 m', 13)}
    <g transform="translate(250 160)"><path d="M-8 -14 h16 l4 22 h-24 z" fill="#d7f20c" stroke="#7a8a00"/><circle cx="0" cy="-20" r="5" fill="#f2b33d"/></g>`),
  'angle-mort': () => wrap(360, 220, `<rect width="360" height="220" fill="${GRASS}"/><rect x="0" y="30" width="360" height="160" fill="${ROAD}"/>
    <path d="M150 70 L40 30 L40 110 Z" fill="${RED}" opacity=".35"/><path d="M150 150 L40 190 L40 110 Z" fill="${RED}" opacity=".35"/><path d="M290 110 L360 70 L360 150 Z" fill="${RED}" opacity=".35"/><path d="M150 120 L150 190 L270 190 L270 120 Z" fill="${RED}" opacity=".3"/>
    <rect x="150" y="80" width="140" height="60" rx="4" fill="#e9edf2" stroke="#333"/><rect x="290" y="84" width="34" height="52" rx="5" fill="#cfd6de" stroke="#333"/>
    ${label(220, 115, 'Poids lourd', 13)}${label(180, 212, 'zones rouges : le chauffeur ne te voit pas', 12, '#111')}`),
  'vehicule-prioritaire': () => wrap(360, 200, `<rect width="360" height="200" fill="${GRASS}"/><rect x="0" y="40" width="360" height="120" fill="${ROAD}"/>
    <g stroke="${WHITE}" stroke-width="3" stroke-dasharray="18 14"><line x1="0" y1="100" x2="360" y2="100"/></g>
    ${car(250, 128, 90, BLUE, '')}<g transform="translate(90 128) rotate(90)"><rect x="-12" y="-22" width="24" height="44" rx="6" fill="#fff" stroke="#333"/><rect x="-12" y="-2" width="24" height="6" fill="${BLUE}"/><rect x="-9" y="-8" width="8" height="5" fill="${BLUE}"/><rect x="1" y="-8" width="8" height="5" fill="${RED}"/></g>
    ${label(90, 175, 'Gyrophare + sirène', 13)}${label(250, 175, 'Toi', 13)}`),
  'bus-arret': () => wrap(360, 200, `${defs}<rect width="360" height="200" fill="#d9dde3"/><rect x="0" y="40" width="360" height="120" fill="${ROAD}"/><line x1="0" y1="100" x2="360" y2="100" stroke="${WHITE}" stroke-width="3" stroke-dasharray="18 14"/><rect x="0" y="160" width="360" height="40" fill="#c4c9d0"/><rect x="196" y="168" width="70" height="24" rx="4" fill="#ffffff" stroke="#8a94a3"/>${label(231, 185, 'Arrêt', 12, '#111')}<rect x="170" y="112" width="120" height="40" rx="6" fill="#2e8b57" stroke="#1d5a42"/><rect x="180" y="118" width="96" height="12" rx="3" fill="rgba(255,255,255,.7)"/>${label(230, 147, 'BUS', 12, '#ffffff')}<circle cx="290" cy="115" r="5" fill="#f0a400"/>${car(80, 132, 90, BLUE)}${arrow(298, 128, 336, 108)}${tag(10, 6, 250, ['Agglomération : le bus signale', 'son départ, laisse-le partir'])}`),
  'telephone': () => wrap(360, 200, `<rect width="360" height="200" fill="#eef2f6"/><circle cx="180" cy="100" r="70" fill="none" stroke="${RED}" stroke-width="10"/>
    <rect x="160" y="62" width="40" height="76" rx="8" fill="#222"/><rect x="165" y="70" width="30" height="56" rx="3" fill="#7fb0ff"/><line x1="130" y1="150" x2="230" y2="50" stroke="${RED}" stroke-width="10"/>`),
  'somnolence': () => wrap(360, 200, `<rect width="360" height="200" fill="#eef2f6"/><circle cx="110" cy="100" r="56" fill="#fff" stroke="${BLUE}" stroke-width="6"/>
    <line x1="110" y1="100" x2="110" y2="62" stroke="#111" stroke-width="5" stroke-linecap="round"/><line x1="110" y1="100" x2="138" y2="100" stroke="#111" stroke-width="5" stroke-linecap="round"/>
    ${label(250, 85, 'Pause', 22, BLUE)}${label(250, 112, 'toutes les 2 h', 16)}${label(250, 136, '10 à 20 minutes', 16)}`),
  'ceinture': () => wrap(360, 200, `<rect width="360" height="200" fill="#eef2f6"/><circle cx="180" cy="60" r="22" fill="#f2b33d"/><path d="M135 190 q0 -90 45 -100 q45 10 45 100 z" fill="${BLUE}"/>
    <line x1="150" y1="95" x2="215" y2="185" stroke="#222" stroke-width="12" stroke-linecap="round"/><line x1="140" y1="160" x2="222" y2="160" stroke="#222" stroke-width="12" stroke-linecap="round"/>`),
  'ligne-continue': () => wrap(360, 180, `<rect width="360" height="180" fill="${GRASS}"/><rect x="0" y="40" width="360" height="100" fill="${ROAD}"/><line x1="0" y1="90" x2="360" y2="90" stroke="${WHITE}" stroke-width="4"/>${car(90, 115, 90, BLUE, '')}${car(250, 65, -90, '#7a8796')}${label(180, 165, 'Ligne continue : ni franchir, ni chevaucher', 14)}`),
  'ligne-mixte': () => wrap(360, 180, `<rect width="360" height="180" fill="${GRASS}"/><rect x="0" y="40" width="360" height="100" fill="${ROAD}"/><line x1="0" y1="86" x2="360" y2="86" stroke="${WHITE}" stroke-width="4"/><line x1="0" y1="94" x2="360" y2="94" stroke="${WHITE}" stroke-width="4" stroke-dasharray="20 14"/>${car(90, 117, 90, BLUE, '')}${label(90, 158, 'Toi : côté discontinu', 13)}${car(260, 63, -90, '#7a8796')}${label(260, 28, 'Côté continu : interdit', 13)}`),
  'fleches-rabattement': () => wrap(360, 180, `<rect width="360" height="180" fill="${GRASS}"/><rect x="0" y="40" width="360" height="100" fill="${ROAD}"/><line x1="0" y1="90" x2="250" y2="90" stroke="${WHITE}" stroke-width="4" stroke-dasharray="26 12"/><line x1="250" y1="90" x2="360" y2="90" stroke="${WHITE}" stroke-width="4"/><g fill="${WHITE}"><path d="M120 70 l22 -8 v5 h14 v6 h-14 v5 z" transform="rotate(205 140 70)"/><path d="M190 70 l22 -8 v5 h14 v6 h-14 v5 z" transform="rotate(205 210 70)"/></g>${label(180, 165, 'Flèches de rabattement : la ligne va devenir continue', 13)}`),
  'depassement': () => wrap(360, 200, `${defs}<rect width="360" height="200" fill="${GRASS}"/><rect x="0" y="45" width="360" height="110" fill="${ROAD}"/><line x1="0" y1="100" x2="360" y2="100" stroke="${WHITE}" stroke-width="3" stroke-dasharray="18 14"/>${car(220, 128, 90, '#7a8796')}${car(120, 74, 90, BLUE, '')}${arrow(60, 128, 100, 82)}${arrow(146, 74, 280, 74)}${label(120, 40, 'Tu dépasses par la gauche', 13)}${label(180, 182, 'Avant : vérifier que c’est sans danger, et avertir', 13)}`),
  'stationnement-passage': () => wrap(360, 200, `<rect width="360" height="200" fill="#d9dde3"/><rect x="0" y="50" width="360" height="110" fill="${ROAD}"/><g fill="${WHITE}">${[0,1,2,3,4,5].map(i => `<rect x="${150 + i * 0}" y="${56 + i * 17}" width="60" height="10"/>`).join('')}</g>${car(180, 125, 90, '#c45a2a', '')}<g stroke="${RED}" stroke-width="10" stroke-linecap="round"><line x1="150" y1="95" x2="210" y2="155"/><line x1="210" y1="95" x2="150" y2="155"/></g>${label(180, 188, 'Sur un passage piéton : très gênant, 135 €', 14)}`),
  'insertion-autoroute': () => wrap(360, 220, `${defs}<rect width="360" height="220" fill="${GRASS}"/><rect x="0" y="30" width="360" height="110" fill="${ROAD}"/><line x1="0" y1="85" x2="360" y2="85" stroke="${WHITE}" stroke-width="3" stroke-dasharray="20 14"/><path d="M0 214 L90 140 H300 L270 172 H110 L40 220 H0 Z" fill="${ROAD}"/><line x1="96" y1="140" x2="296" y2="140" stroke="${WHITE}" stroke-width="3" stroke-dasharray="10 8"/>${car(250, 112, 90, '#7a8796')}${car(150, 156, 90, BLUE, '')}${arrow(176, 152, 226, 128)}${label(180, 22, 'Sur la bretelle, tu cèdes le passage', 13)}${label(205, 200, 'Voie d’accélération', 12, '#1d2a12')}`),
  'distance-arret': () => { const rows = [[50, 14, 14], [80, 22, 35], [110, 30, 67], [130, 36, 93]]; const k = 1.7;
    return wrap(360, 220, `<rect width="360" height="220" fill="#eef2f6"/>${rows.map(([v, r, f], i) => { const y = 34 + i * 44; return `${label(66, y + 17, v + ' km/h', 13, '#15191f', 'end')}<rect x="74" y="${y}" width="${r * k}" height="24" rx="4" fill="#f0a400"/><rect x="${74 + r * k}" y="${y}" width="${f * k}" height="24" rx="4" fill="${RED}"/>${label(80 + (r + f) * k, y + 17, (r + f) + ' m', 13, '#15191f', 'start')}`; }).join('')}<rect x="74" y="200" width="12" height="10" fill="#f0a400"/>${label(90, 209, 'réaction (1 s)', 12, '#15191f', 'start', 600)}<rect x="200" y="200" width="12" height="10" fill="${RED}"/>${label(216, 209, 'freinage', 12, '#15191f', 'start', 600)}`); },
  'montagne': () => wrap(360, 200, `${defs}<rect width="360" height="200" fill="#c9d6c2"/><path d="M0 200 L120 60 L200 120 L280 30 L360 110 V200 Z" fill="#9aa88f"/><path d="M-10 170 L370 70 L370 110 L-10 210 Z" fill="${ROAD}"/><line x1="-10" y1="190" x2="370" y2="90" stroke="${WHITE}" stroke-width="2" stroke-dasharray="12 10"/>${car(110, 150, 75, BLUE, '')}${car(250, 118, 255, '#7a8796')}${tag(12, 10, 300, ['Bleu : tu montes', 'Gris : il descend, il s’arrête le premier'])}`),
  'tunnel': () => wrap(360, 200, `<rect width="360" height="200" fill="#2a2f36"/><path d="M40 200 V90 Q180 -10 320 90 V200 Z" fill="#14171b"/><path d="M110 200 L160 90 H200 L250 200 Z" fill="#3c4450"/><g fill="#f6e08a" opacity=".9"><circle cx="150" cy="80" r="4"/><circle cx="210" cy="80" r="4"/><circle cx="180" cy="62" r="4"/></g><path d="M165 168 L120 120 H240 L195 168 Z" fill="#f6e08a" opacity=".22"/>${car(180, 175, 0, BLUE, '')}${label(180, 24, 'Feux de croisement, même si le tunnel est éclairé', 13, '#ffffff')}`),
  'passage-niveau': () => wrap(360, 200, `<rect width="360" height="200" fill="${GRASS}"/><rect x="140" y="0" width="80" height="200" fill="${ROAD}"/><rect x="0" y="84" width="360" height="32" fill="#8c7b66"/><g stroke="#3b3b3b" stroke-width="4"><line x1="0" y1="92" x2="360" y2="92"/><line x1="0" y1="108" x2="360" y2="108"/></g><rect x="96" y="130" width="70" height="8" fill="${RED}"/><rect x="110" y="130" width="10" height="8" fill="${WHITE}"/><rect x="134" y="130" width="10" height="8" fill="${WHITE}"/><circle cx="96" cy="134" r="6" fill="#333"/>${car(200, 168, 0, BLUE, '')}${tag(12, 10, 336, ['Barrières qui se ferment : on ne s’engage pas'])}`),
  'pas': () => wrap(360, 170, `<rect width="360" height="170" fill="#eef2f6"/>${[['1', 'Protéger', '#e08e00', 'Gilet, triangle,', 'feux de détresse'], ['2', 'Alerter', '#c8202a', '15, 17, 18', 'ou 112'], ['3', 'Secourir', '#138a4f', 'Gestes', 'adaptés']].map(([n, t, c, a, b], i) => { const x = 62 + i * 118; return `<circle cx="${x}" cy="56" r="34" fill="${c}"/>${label(x, 68, n, 34, '#ffffff')}${label(x, 116, t, 16)}${label(x, 136, a, 12, '#56606e', 'middle', 600)}${label(x, 152, b, 12, '#56606e', 'middle', 600)}`; }).join('')}<g fill="#8a94a3"><path d="M108 50 l12 6 -12 6z"/><path d="M226 50 l12 6 -12 6z"/></g>`),
  'trottinette': () => wrap(360, 180, `<rect width="360" height="180" fill="${GRASS}"/><rect x="0" y="54" width="360" height="72" fill="${ROAD}"/><line x1="0" y1="90" x2="360" y2="90" stroke="${WHITE}" stroke-width="3" stroke-dasharray="18 14"/><rect x="0" y="126" width="360" height="34" fill="#a8523e"/><line x1="0" y1="126" x2="360" y2="126" stroke="${WHITE}" stroke-width="3"/>${label(14, 148, 'Piste cyclable', 12, '#ffffff', 'start')}<g transform="translate(210 143)"><rect x="-20" y="-4" width="40" height="8" rx="4" fill="#15191f"/><line x1="18" y1="-11" x2="18" y2="11" stroke="#15191f" stroke-width="4" stroke-linecap="round"/><circle cx="-2" cy="0" r="8" fill="#f0a400" stroke="#15191f" stroke-width="2"/></g>${car(90, 108, 90, BLUE)}${tag(10, 6, 262, ['Trottinette : piste cyclable si elle', 'existe, 25 km/h au maximum'])}`),
  'portiere': () => wrap(360, 200, `${defs}<rect width="360" height="200" fill="#c4c9d0"/><rect x="0" y="44" width="360" height="124" fill="${ROAD}"/><line x1="0" y1="98" x2="360" y2="98" stroke="${WHITE}" stroke-width="3" stroke-dasharray="18 14"/><rect x="226" y="108" width="40" height="32" rx="5" fill="${RED}" opacity=".35"/>${car(250, 150, 90, BLUE)}<line x1="260" y1="139" x2="247" y2="124" stroke="#173b7a" stroke-width="5" stroke-linecap="round"/><g transform="translate(165 124)"><line x1="-16" y1="0" x2="16" y2="0" stroke="#15191f" stroke-width="4" stroke-linecap="round"/><line x1="12" y1="-7" x2="12" y2="7" stroke="#15191f" stroke-width="3" stroke-linecap="round"/><circle cx="-1" cy="0" r="7" fill="#f0a400" stroke="#15191f" stroke-width="2"/></g>${label(165, 152, 'Cycliste', 12, '#ffffff')}${arrow(186, 124, 220, 124, '#f6c32b')}${tag(10, 6, 286, ['Ouvrir sa portière devant un cycliste :', 'c’est dangereux, donc interdit'])}`),
  'pneu-usure': () => wrap(360, 190, `<rect width="360" height="190" fill="#eef2f6"/>${label(180, 26, 'Pneu vu en coupe', 14)}<rect x="30" y="44" width="300" height="80" rx="6" fill="#2b2f36"/>${[80, 165, 250].map(x => `<rect x="${x}" y="44" width="30" height="58" fill="#eef2f6"/>`).join('')}<rect x="165" y="90" width="30" height="12" fill="#f0a400"/><line x1="180" y1="102" x2="180" y2="140" stroke="#f0a400" stroke-width="2.5"/>${label(180, 158, 'Témoin d’usure : à son niveau, il ne reste que 1,6 mm', 12)}${label(180, 178, 'Moins de 1,6 mm dans les rainures : interdit', 12, RED)}`),
  'critair': () => wrap(360, 160, `${defs}<rect width="360" height="160" fill="#eef2f6"/>${label(180, 24, 'Les 6 vignettes Crit’Air', 14)}${[['', '#2e9e4f', 'Électrique', '#fff'], ['1', '#7b3fa0', 'Violette', '#fff'], ['2', '#f2c400', 'Jaune', '#111'], ['3', '#f08a00', 'Orange', '#111'], ['4', '#7a1f2b', 'Bordeaux', '#fff'], ['5', '#8a8f98', 'Grise', '#fff']].map(([n, c, t, tc], i) => { const x = 35 + i * 58; return `<circle cx="${x}" cy="64" r="24" fill="${c}"/>${n ? label(x, 73, n, 24, tc) : ''}${label(x, 106, t, 11, '#2b2f36', 'middle', 600)}`; }).join('')}<line x1="40" y1="124" x2="316" y2="124" stroke="#56606e" stroke-width="2.5" marker-end="url(#ah)"/>${label(180, 146, 'Du moins polluant au plus polluant', 12, '#56606e', 'middle', 600)}`),
  'eco': () => wrap(360, 200, `<rect width="360" height="200" fill="#e8f3ea"/><path d="M110 150 q-10 -80 80 -100 q20 90 -80 100 z" fill="#2e9d5b"/><path d="M110 150 q40 -40 70 -90" stroke="#1d6b3c" stroke-width="4" fill="none"/>
    ${label(260, 96, 'Lève', 22, '#1d6b3c')}${label(260, 124, 'le pied', 22, '#1d6b3c')}`),
};

const SIGNS = {
  stop: () => wrap(120, 120, stop(), 'transparent'),
  cedez: () => wrap(120, 110, AB3(), 'transparent'),
  ab1: () => wrap(120, 120, AB1(), 'transparent'),
  ab2: () => wrap(120, 120, AB2(), 'transparent'),
  ab6: () => wrap(120, 120, AB6(), 'transparent'),
  ab7: () => wrap(120, 120, AB6(60, 60, 50, true), 'transparent'),
  'disque-a': () => wrap(120, 120, discA(), 'transparent'),
  'sens-interdit': () => wrap(120, 120, noEntry(), 'transparent'),

  // Danger (A)
  a1a: () => wrap(120, 120, DT(`<path d="M55 96 V78 Q55 62 74 60"/>`), 'transparent'),
  a1b: () => wrap(120, 120, DT(`<path d="M65 96 V78 Q65 62 46 60"/>`), 'transparent'),
  a1c: () => wrap(120, 120, DT(`<path d="M52 98 C52 82 70 84 68 70 C66 58 54 62 54 52"/>`), 'transparent'),
  a2b: () => wrap(120, 120, DTF(`<path d="M34 93 H86 V91 Q60 64 34 91 Z" fill="${INK}"/>`), 'transparent'),
  a3: () => wrap(120, 120, DT(`<path d="M47 98 V86 L54 76 V56 M73 98 V86 L66 76 V56"/>`), 'transparent'),
  a13a: () => wrap(120, 120, DTF(`${walker(51, 80, .95)}${walker(69, 84, .75)}`), 'transparent'),
  a13b: () => wrap(120, 120, DTF(`${walker(60, 78, .95)}<g fill="${INK}"><rect x="40" y="92" width="7" height="4"/><rect x="51" y="92" width="7" height="4"/><rect x="62" y="92" width="7" height="4"/><rect x="73" y="92" width="7" height="4"/></g>`), 'transparent'),
  a14: () => wrap(120, 120, DTF(`<rect x="55.5" y="54" width="9" height="27" rx="3" fill="${INK}"/><circle cx="60" cy="89" r="5" fill="${INK}"/>`), 'transparent'),
  a17: () => wrap(120, 120, DTF(`<rect x="51" y="50" width="18" height="46" rx="4" fill="${INK}"/><circle cx="60" cy="58" r="5" fill="${RED}"/><circle cx="60" cy="73" r="5" fill="#f0a400"/><circle cx="60" cy="88" r="5" fill="#21a35a"/>`), 'transparent'),
  a18: () => wrap(120, 120, DTF(`<g stroke="${INK}" stroke-width="5"><line x1="51" y1="96" x2="51" y2="64"/><line x1="69" y1="52" x2="69" y2="84"/></g>${head(51, 60, 'up', INK, 8)}${head(69, 88, 'down', INK, 8)}`), 'transparent'),
  a21: () => wrap(120, 120, DTF(bike(60, 80)), 'transparent'),
  // Interdiction (B), fin d'interdiction
  b0: () => wrap(120, 120, ban(''), 'transparent'),
  b2a: () => wrap(120, 120, ban(`<path d="M70 92 V64 Q70 52 58 52 H50" fill="none" stroke="${INK}" stroke-width="9"/>${head(44, 52, 'left', INK, 11)}<line x1="27" y1="27" x2="93" y2="93" stroke="${RED}" stroke-width="9"/>`), 'transparent'),
  b2c: () => wrap(120, 120, ban(`<path d="M46 92 V56 Q46 40 60 40 Q74 40 74 56 V64" fill="none" stroke="${INK}" stroke-width="8"/>${head(74, 74, 'down', INK, 11)}<line x1="27" y1="27" x2="93" y2="93" stroke="${RED}" stroke-width="9"/>`), 'transparent'),
  b3: () => wrap(120, 120, ban(`${frontCar(45, 60, RED)}${frontCar(75, 60, INK)}`), 'transparent'),
  b6a1: () => wrap(120, 120, ring(BLUE, RED) + `<clipPath id="b6c"><circle cx="60" cy="60" r="40"/></clipPath><line x1="25" y1="25" x2="95" y2="95" stroke="${RED}" stroke-width="10" clip-path="url(#b6c)"/>`, 'transparent'),
  b6d: () => wrap(120, 120, ring(BLUE, RED) + `<clipPath id="b6d"><circle cx="60" cy="60" r="40"/></clipPath><g stroke="${RED}" stroke-width="10" clip-path="url(#b6d)"><line x1="25" y1="25" x2="95" y2="95"/><line x1="95" y1="25" x2="25" y2="95"/></g>`, 'transparent'),
  b31: () => wrap(120, 120, finSign(''), 'transparent'),
  b33: () => wrap(120, 120, finSign(`<text x="60" y="76" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="42" fill="#8a9099">70</text>`), 'transparent'),
  b34: () => wrap(120, 120, finSign(`<g opacity=".55">${frontCar(45, 60, '#555')}${frontCar(75, 60, '#555')}</g>`), 'transparent'),
  // Obligation (B21, B25) et indication (C)
  b21a1: () => wrap(120, 120, blueDisc(`<line x1="38" y1="38" x2="74" y2="74" stroke="${WHITE}" stroke-width="10"/><polygon points="86,86 62,82 82,62" fill="${WHITE}"/>`), 'transparent'),
  b21c1: () => wrap(120, 120, blueDisc(`<path d="M50 92 V58 H72" fill="none" stroke="${WHITE}" stroke-width="10" stroke-linejoin="miter"/>${head(80, 58, 'right', WHITE, 12)}`), 'transparent'),
  b25: () => wrap(120, 120, blueDisc(`<text x="60" y="76" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="44" fill="${WHITE}">30</text>`), 'transparent'),
  c1a: () => wrap(120, 120, blueSq(`<text x="60" y="88" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="72" fill="${WHITE}">P</text>`), 'transparent'),
  c12: () => wrap(120, 120, blueSq(`<rect x="53" y="44" width="14" height="52" fill="${WHITE}"/>${head(60, 38, 'up', WHITE, 17)}`), 'transparent'),
  c13a: () => wrap(120, 120, blueSq(`<rect x="51" y="44" width="18" height="54" fill="${WHITE}"/><rect x="34" y="28" width="52" height="16" fill="${RED}"/>`), 'transparent'),
  c20a: () => wrap(120, 120, blueSq(`<polygon points="60,22 98,92 22,92" fill="${WHITE}"/>${walker(60, 74, .9)}<g fill="${INK}"><rect x="40" y="85" width="7" height="4"/><rect x="51" y="85" width="7" height="4"/><rect x="62" y="85" width="7" height="4"/><rect x="73" y="85" width="7" height="4"/></g>`), 'transparent'),
  c207: () => wrap(120, 120, blueSq(`<path d="M30 100 L52 50 H68 L90 100 Z" fill="${WHITE}"/><line x1="60" y1="56" x2="60" y2="98" stroke="${BLUE}" stroke-width="4" stroke-dasharray="8 6"/><path d="M24 46 Q60 22 96 46" fill="none" stroke="${WHITE}" stroke-width="7"/><rect x="24" y="44" width="72" height="6" fill="${WHITE}"/>`), 'transparent'),

  // Passages à niveau
  a7: () => wrap(120, 120, DTF(`<g fill="${INK}"><rect x="40" y="70" width="40" height="6"/><rect x="40" y="82" width="40" height="6"/><rect x="42" y="64" width="5" height="30"/><rect x="73" y="64" width="5" height="30"/></g>`), 'transparent'),
  a8: () => wrap(120, 120, DTF(`<g fill="${INK}"><rect x="42" y="72" width="38" height="14" rx="2"/><rect x="66" y="60" width="12" height="14"/><rect x="47" y="64" width="6" height="9"/><circle cx="50" cy="90" r="4.5"/><circle cx="62" cy="90" r="4.5"/><circle cx="74" cy="90" r="4.5"/></g>`), 'transparent'),
  // Pictogrammes des boîtes de médicaments (niveaux 1, 2, 3)
  med1: () => wrap(120, 120, medTri('#f6c32b', '1'), 'transparent'),
  med2: () => wrap(120, 120, medTri('#f08a00', '2'), 'transparent'),
  med3: () => wrap(120, 120, medTri('#d8262e', '3'), 'transparent'),
  // Feux de circulation
  'feu-rouge': () => wrap(120, 120, lightBox('r'), 'transparent'),
  'feu-jaune': () => wrap(120, 120, lightBox('o'), 'transparent'),
  'feu-vert': () => wrap(120, 120, lightBox('v'), 'transparent'),
  'feu-jaune-clignotant': () => wrap(120, 120, lightBox('o', true), 'transparent'),
};

// Clés : 'scene:priorite-droite', 'sign:stop', 'speed:80'
function media(key) {
  if (!key) return '';
  const [kind, name] = key.split(':');
  if (kind === 'scene' && SCENES[name]) return SCENES[name]();
  if (kind === 'sign' && SIGNS[name]) return SIGNS[name]();
  if (kind === 'speed') return wrap(120, 120, speed(name), 'transparent');
  return '';
}
// Version « question » : un panneau seul est posé sur un fond neutre plus large
function questionMedia(key) {
  if (!key) return '';
  const [kind] = key.split(':');
  if (kind === 'scene') return media(key);
  const inner = media(key).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  return `<svg viewBox="0 0 360 180" xmlns="http://www.w3.org/2000/svg" role="img"><rect width="360" height="180" fill="#dfe7ef"/><g transform="translate(120 20) scale(1.15)">${inner}</g></svg>`;
}

// ----- js/engine.js -----
// Moteur d'apprentissage : répétition espacée, programme du jour, statistiques, examens blancs.



const C = { themes: [], lessons: [], questions: [], rules: {}, sources: {}, meta: {} };
const idx = { q: {}, lesson: {}, theme: {}, qByTheme: {}, qByChapter: {}, lessonsByTheme: {} };

function initContent(data) {
  Object.assign(C, data);
  for (const t of C.themes) { idx.theme[t.id] = t; idx.qByTheme[t.id] = []; idx.lessonsByTheme[t.id] = []; }
  for (const l of C.lessons) { idx.lesson[l.id] = l; (idx.lessonsByTheme[l.theme] ||= []).push(l); }
  for (const q of C.questions) {
    idx.q[q.id] = q;
    (idx.qByTheme[q.theme] ||= []).push(q.id);
    (idx.qByChapter[q.chapter] ||= []).push(q.id);
  }
}

const DAY = 86400000;
const INTERVALS = [0, 1, 3, 7, 14, 30];   // jours : lendemain, 3, 7, 14, 30 ; puis rappel à 60 jours
const startOfDay = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
const endOfToday = () => startOfDay() + DAY - 1;

function card(qid) { return state.cards[qid]; }

// Enregistre une réponse et fait avancer (ou reculer) la question dans les intervalles
function recordAnswer(qid, ok, ms, mode) {
  const c = state.cards[qid] || { box: 0, due: 0, seen: 0, ok: 0, ko: 0, last: 0 };
  c.seen++; c.last = Date.now();
  if (ok) {
    c.ok++;
    const wasMastered = c.box >= 5;
    c.box = Math.min(5, c.box + 1);
    let days = wasMastered ? 60 : INTERVALS[c.box];
    if (c.ko >= 3 && !wasMastered) days = Math.max(1, Math.round(days * 0.5)); // règle souvent ratée : rappels plus serrés
    c.due = startOfDay() + days * DAY;
  } else {
    c.ko++; c.box = 1;
    c.due = startOfDay() + DAY;              // revue dès le lendemain
  }
  state.cards[qid] = c;
  state.log.push({ q: qid, ok: ok ? 1 : 0, t: Date.now(), ms: Math.round(ms || 0), m: mode || '' });
  if (state.log.length > 20000) state.log.splice(0, state.log.length - 20000);
  const k = dayKey(); const d = state.days[k] || { n: 0, ok: 0, ms: 0, planDone: [] };
  d.n++; if (ok) d.ok++; d.ms += Math.min(ms || 0, 120000);
  state.days[k] = d;
  save('cards', 'log', 'days');
  return c;
}

function markPlanDone(item) {
  const k = dayKey(); const d = state.days[k] || { n: 0, ok: 0, ms: 0, planDone: [] };
  if (!d.planDone.includes(item)) d.planDone.push(item);
  state.days[k] = d; save('days');
}

// ---------- Erreurs ----------
function errorCards() {
  return Object.entries(state.cards).filter(([q, c]) => c.ko > 0 && idx.q[q]).map(([q, c]) => ({ q, ...c }));
}
function dueErrors() {
  const end = endOfToday();
  return errorCards().filter(c => c.box < 5 && c.due <= end).sort((a, b) => a.due - b.due || b.ko - a.ko).map(c => c.q);
}
function errorStatus(c) {
  if (c.box >= 4) return { label: 'Comprise', cls: 'green' };
  if (c.due <= endOfToday()) return { label: 'À revoir aujourd’hui', cls: 'red' };
  return { label: `En progrès · revue le ${new Date(c.due).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}`, cls: 'amber' };
}

// ---------- Maîtrise et statistiques ----------
function themeMastery(themeId) {
  const qs = idx.qByTheme[themeId] || [];
  if (!qs.length) return { pct: 0, seen: 0, total: 0, rate: null };
  let score = 0, seen = 0;
  for (const q of qs) { const c = state.cards[q]; if (c && c.seen) { seen++; score += Math.min(c.box, 4) / 4; } }
  const recent = state.log.filter(l => idx.q[l.q] && idx.q[l.q].theme === themeId).slice(-40);
  const rate = recent.length ? recent.reduce((s, l) => s + l.ok, 0) / recent.length : null;
  return { pct: Math.round(100 * score / qs.length), seen, total: qs.length, rate };
}
function totals() {
  const n = state.log.length, ok = state.log.reduce((s, l) => s + l.ok, 0);
  const ms = Object.values(state.days).reduce((s, d) => s + (d.ms || 0), 0);
  const seen = Object.keys(state.cards).filter(q => idx.q[q]).length;
  return { n, ok, rate: n ? ok / n : null, ms, seen, bank: C.questions.length };
}
function streak() {
  let s = 0; const d = new Date();
  if (!(state.days[dayKey(d)]?.n > 0)) d.setDate(d.getDate() - 1);   // aujourd'hui pas encore commencé : on compte jusqu'à hier
  while (state.days[dayKey(d)]?.n > 0) { s++; d.setDate(d.getDate() - 1); }
  return s;
}
function lastDays(n = 14) {
  const out = []; const d = new Date(); d.setDate(d.getDate() - (n - 1));
  for (let i = 0; i < n; i++) { const k = dayKey(d); out.push({ k, date: new Date(d), ...(state.days[k] || { n: 0, ok: 0, ms: 0 }) }); d.setDate(d.getDate() + 1); }
  return out;
}
// Estimation de préparation : examens récents, maîtrise par thème, part du programme vue. Ce n'est pas une garantie.
function readiness() {
  const themes = C.themes.filter(t => (idx.qByTheme[t.id] || []).length);
  const mastery = themes.length ? themes.reduce((s, t) => s + themeMastery(t.id).pct, 0) / themes.length : 0;
  const cov = C.questions.length ? 100 * totals().seen / C.questions.length : 0;
  const ex = state.exams.slice(-3);
  if (!ex.length) return { pct: Math.round(Math.min(60, 0.7 * mastery + 0.3 * cov)), noExam: true, mastery, cov };
  const exam = 100 * ex.reduce((s, e) => s + e.score / e.total, 0) / ex.length;
  return { pct: Math.round(0.5 * exam + 0.35 * mastery + 0.15 * cov), noExam: false, mastery, cov, exam };
}
function weakThemes(n = 3) {
  return C.themes.filter(t => (idx.qByTheme[t.id] || []).length)
    .map(t => ({ t, m: themeMastery(t.id) }))
    .sort((a, b) => (a.m.rate ?? -1) - (b.m.rate ?? -1) || a.m.pct - b.m.pct).slice(0, n);
}
function daysToExam() {
  const d = state.settings.examDate; if (!d) return null;
  return Math.ceil((new Date(d + 'T00:00:00').getTime() - startOfDay()) / DAY);
}

// ---------- Leçons ----------
function nextLessonToLearn() {
  // Comme un cours suivi de A à Z : la première leçon du parcours qui n'est pas encore validée
  return C.lessons.find(l => !state.lessons[l.id]?.passed) || null;
}
function lessonToReview() {
  const done = Object.entries(state.lessons).filter(([id, s]) => s.passed && idx.lesson[id]);
  if (!done.length) return null;
  done.sort((a, b) => (a[1].reviewed || a[1].passed) - (b[1].reviewed || b[1].passed));
  const [id, s] = done[0];
  return (Date.now() - (s.reviewed || s.passed) > 3 * DAY) ? idx.lesson[id] : null;
}

// ---------- Programme du jour ----------
function dailyPlan() {
  const minutes = state.settings.dailyMinutes || 15;
  const scale = minutes / 15;
  const left = daysToExam();
  const boost = left !== null && left <= 14 ? 1.5 : 1;   // examen proche : un peu plus de questions
  const nErr = Math.round(10 * scale * boost), nWeak = Math.round(10 * scale * boost), nNew = Math.round(10 * scale);
  const done = state.days[dayKey()]?.planDone || [];
  const items = [];
  const due = dueErrors();
  if (due.length) items.push({ id: 'err', kind: 'red', icon: 'warn', title: `${Math.min(due.length, nErr)} questions sur tes erreurs`, sub: 'Répétition espacée', href: `#/quiz/plan-erreurs/${Math.min(due.length, nErr)}` });
  const weak = weakThemes(1)[0];
  if (weak && state.log.length >= 10) items.push({ id: 'weak', kind: 'amber', icon: 'bolt', title: `${nWeak} questions : ${weak.t.short}`, sub: 'Ton thème le moins maîtrisé', href: `#/quiz/plan-faibles/${nWeak}` });
  const unseen = C.questions.filter(q => !state.cards[q.id]).length;
  if (unseen) items.push({ id: 'new', kind: 'blue', icon: 'plus', title: `${Math.min(unseen, nNew)} nouvelles questions`, sub: `${unseen} jamais vues`, href: `#/quiz/plan-nouvelles/${Math.min(unseen, nNew)}` });
  const learn = nextLessonToLearn();
  if (learn) items.push({ id: 'learn:' + learn.id, kind: 'green', icon: 'lesson', title: learn.title, sub: 'Leçon à apprendre', href: `#/lecon/${learn.id}` });
  const rev = lessonToReview();
  if (rev) items.push({ id: 'review:' + rev.id, kind: 'blue', icon: 'refresh', title: rev.title, sub: 'Leçon à revoir', href: `#/lecon/${rev.id}` });
  if (left !== null && left <= 21 && left >= 0) items.push({ id: 'exam', kind: 'red', icon: 'timer', title: 'Un examen blanc', sub: `Examen dans ${left} jour${left > 1 ? 's' : ''}`, href: '#/examen' });
  return items.map(it => ({ ...it, done: done.includes(it.id) }));
}

// ---------- Sélection des questions selon le mode ----------
const unseenFirst = qs => [...shuffle(qs.filter(q => !state.cards[q])), ...shuffle(qs.filter(q => state.cards[q]))];
function pickQuestions(mode, arg, n) {
  const all = C.questions.map(q => q.id);
  const take = (list, k) => list.slice(0, k ?? list.length);
  switch (mode) {
    case 'plan-erreurs': return take(dueErrors(), n);
    case 'plan-faibles': { const w = weakThemes(1)[0]; return w ? take(shuffle(idx.qByTheme[w.t.id]).sort((a, b) => (state.cards[b]?.ko || 0) - (state.cards[a]?.ko || 0)), n) : []; }
    case 'plan-nouvelles': return take(shuffle(all.filter(q => !state.cards[q])), n);
    case 'theme': return take(unseenFirst(idx.qByTheme[arg] || []), n);
    case 'chapitre': return take(unseenFirst(idx.qByChapter[arg] || []), n);
    case 'lecon': return take((idx.lesson[arg]?.quiz || []).filter(q => idx.q[q]), n);
    case 'erreurs': { const due = dueErrors(); const other = errorCards().filter(c => !due.includes(c.q) && c.box < 5).sort((a, b) => b.ko - a.ko).map(c => c.q); return take([...due, ...other], n || 20); }
    case 'difficiles': return take(shuffle(all.filter(q => idx.q[q].difficulty >= 3 || (state.cards[q]?.ko || 0) >= 2)), n || 20);
    case 'pieges': return take(shuffle(all.filter(q => idx.q[q].trap)), n || 20);
    case 'panneaux': return take(shuffle(all.filter(q => /^(sign|speed):/.test(idx.q[q].media || ''))), n || 20);
    case 'priorites': return take(unseenFirst(idx.qByChapter['priorites'] || []), n || 20);
    case 'favoris': return take(shuffle(Object.keys(state.favs).filter(q => idx.q[q])), n);
    case 'rapide': { const d = dueErrors().slice(0, 4); return take([...d, ...shuffle(all.filter(q => !d.includes(q)))], 10); }
    case 'intensif': { const d = dueErrors(); const w = weakThemes(3).flatMap(x => idx.qByTheme[x.t.id]); return take([...new Set([...d, ...shuffle(w), ...shuffle(all)])], 30); }
    case 'libre': default: return take(unseenFirst(all), n || 20);
  }
}

// Examen blanc : 40 questions tirées au hasard, réparties entre les thèmes disponibles
function makeExam(total = 40) {
  const themes = C.themes.map(t => t.id).filter(t => (idx.qByTheme[t] || []).length);
  const pools = Object.fromEntries(themes.map(t => [t, shuffle(idx.qByTheme[t])]));
  const out = []; let guard = 0;
  while (out.length < Math.min(total, C.questions.length) && guard++ < 1000) {
    for (const t of shuffle(themes)) { const q = pools[t].pop(); if (q) out.push(q); if (out.length >= total) break; }
    if (themes.every(t => !pools[t].length)) break;
  }
  return shuffle(out);
}
function recordExam(items) {
  const themes = {};
  for (const it of items) { const th = idx.q[it.q].theme; themes[th] ||= [0, 0]; themes[th][1]++; if (it.ok) themes[th][0]++; }
  const score = items.filter(i => i.ok).length;
  const e = { id: 'ex' + Date.now(), t: Date.now(), score, total: items.length, themes, items };
  state.exams.push(e); if (state.exams.length > 60) state.exams.shift();
  save('exams');
  return e;
}

function isCorrect(q, picked) {
  const want = [...q.correct].sort().join(''); const got = [...picked].sort().join('');
  return want === got;
}

// ----- js/views/home.js -----
// Accueil : programme du jour, préparation, derniers résultats, points forts et faibles.





const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;

function homeView() {
  setTabs(true);
  const v = h('div', { class: 'view' });
  const name = state.settings.name;
  const hour = new Date().getHours();
  const hello = hour < 6 ? 'Bonne nuit' : hour < 18 ? 'Bonjour' : 'Bonsoir';
  v.append(h('p', { class: 'hello' }, new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })),
    h('div', { class: 'top', style: { marginTop: '0' } }, h('h1', null, `${hello}${name ? ' ' + name : ''}`)));

  if (isIOS && !standalone) v.append(h('a', { class: 'card link tight row', href: '#/installer', style: { marginBottom: '12px' } }, icon('download'), h('span', { class: 'grow small' }, h('b', null, 'Installe Feu vert sur ton iPhone'), h('br'), 'Pour l’ouvrir comme une vraie appli, même hors connexion.'), icon('chev')));

  // Reprendre là où on s'est arrêté
  if (state.resume) v.append(h('a', { class: 'card link row', href: state.resume.hash, style: { marginBottom: '12px', background: 'var(--blue)', color: '#fff' } }, icon('play'), h('span', { class: 'grow' }, h('b', null, 'Reprendre'), h('div', { class: 'small', style: { opacity: .85 } }, state.resume.label)), icon('chev')));

  // Préparation (jauge) + compte à rebours
  const r = readiness();
  const left = daysToExam();
  v.append(h('div', { class: 'card gauge-card' }, gauge(r.pct, 'Préparation'),
    h('div', null, h('div', { class: 'tiny' }, 'Ma préparation'), h('div', { class: 'num', style: { fontSize: '32px', fontWeight: 800, letterSpacing: '-.02em' } }, `${r.pct} %`),
      h('div', { class: 'small muted' }, r.noExam ? 'Estimation provisoire : fais un examen blanc pour l’affiner.' : 'D’après tes examens blancs récents et ta maîtrise des thèmes.'),
      left !== null ? h('div', { class: 'chip blue', style: { marginTop: '8px' } }, icon('calendar'), left > 0 ? `Examen dans ${plural(left, 'jour', 'jours')}` : left === 0 ? 'Examen aujourd’hui !' : 'Date d’examen passée') : h('a', { class: 'chip', href: '#/profil', style: { marginTop: '8px', textDecoration: 'none' } }, icon('calendar'), 'Ajouter ma date d’examen'))));

  const t = totals(), s = streak();
  v.append(h('div', { class: 'kpis', style: { marginTop: '10px' } },
    h('div', { class: 'kpi' }, h('b', { class: 'num' }, t.n), h('span', null, 'réponses')),
    h('div', { class: 'kpi' }, h('b', { class: 'num' }, t.rate === null ? '–' : `${Math.round(100 * t.rate)} %`), h('span', null, 'de réussite')),
    h('div', { class: 'kpi' }, h('b', { class: 'num', style: { color: s ? 'var(--amber)' : '' } }, s), h('span', null, s > 1 ? 'jours de suite' : 'jour de suite'))));

  // Programme du jour
  const plan = dailyPlan();
  v.append(h('h2', null, 'Mon programme du jour'));
  const pc = h('div', { class: 'card tight' });
  if (!plan.length) pc.append(h('p', { class: 'muted small', style: { margin: '6px 0' } }, 'Tout est fait pour aujourd’hui. Tu peux t’entraîner librement ou faire un examen blanc.'));
  plan.forEach(it => pc.append(h('a', { class: 'plan-item' + (it.done ? ' done' : ''), href: it.href, style: { color: 'inherit', textDecoration: 'none' } },
    h('span', { class: 'dot ' + it.kind }, icon(it.done ? 'check' : it.icon)), h('span', { class: 'grow' }, h('b', { style: { display: 'block', fontSize: '15.5px' } }, it.title), h('span', { class: 'small muted' }, it.done ? 'Fait' : it.sub)), icon('chev'))));
  v.append(pc);

  // Calendrier de la semaine
  const week = h('div', { class: 'week' });
  const d = new Date(); const dow = (d.getDay() + 6) % 7; d.setDate(d.getDate() - dow);
  const names = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  for (let i = 0; i < 7; i++) {
    const k = dayKey(d); const on = (state.days[k]?.n || 0) > 0; const today = k === dayKey();
    week.append(h('div', null, h('div', { class: 'd' }, names[i]), h('div', { class: 'c' + (on ? ' on' : '') + (today ? ' today' : '') }, d.getDate())));
    d.setDate(d.getDate() + 1);
  }
  v.append(h('h2', null, 'Ma semaine'), h('div', { class: 'card tight' }, week));

  // Points forts / faibles
  const ranked = C.themes.filter(th => (idx.qByTheme[th.id] || []).length).map(th => ({ th, m: themeMastery(th.id) })).filter(x => x.m.seen > 0);
  if (ranked.length >= 2) {
    const sorted = ranked.slice().sort((a, b) => (b.m.rate ?? 0) - (a.m.rate ?? 0));
    const strong = sorted.slice(0, 2), weak = sorted.slice(-2).reverse();
    v.append(h('h2', null, 'Points forts et points faibles'), h('div', { class: 'grid2' },
      h('div', { class: 'card tight' }, h('div', { class: 'chip green' }, 'Points forts'), ...strong.map(x => h('div', { class: 'small', style: { marginTop: '8px' } }, x.th.short, h('span', { class: 'muted num' }, ` · ${Math.round(100 * (x.m.rate ?? 0))} %`)))),
      h('div', { class: 'card tight' }, h('div', { class: 'chip red' }, 'À travailler'), ...weak.map(x => h('a', { class: 'small', href: `#/theme/${x.th.id}`, style: { display: 'block', marginTop: '8px', color: 'inherit' } }, x.th.short, h('span', { class: 'muted num' }, ` · ${Math.round(100 * (x.m.rate ?? 0))} %`))))));
  }

  // Derniers résultats
  const ex = state.exams.slice(-3).reverse();
  const due = dueErrors().length;
  v.append(h('h2', null, 'Mes derniers résultats'));
  const lr = h('div', { class: 'card tight' });
  if (!ex.length) lr.append(h('p', { class: 'small muted', style: { margin: '6px 0' } }, 'Pas encore d’examen blanc.'));
  ex.forEach(e => lr.append(h('a', { class: 'plan-item', href: `#/resultat/${e.id}`, style: { color: 'inherit', textDecoration: 'none' } }, h('span', { class: 'dot ' + (e.score >= Math.ceil(e.total * 35 / 40) ? 'green' : 'red') }, icon('timer')), h('span', { class: 'grow' }, h('b', { class: 'num' }, `${e.score}/${e.total}`), h('div', { class: 'small muted' }, new Date(e.t).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }))), icon('chev'))));
  v.append(lr, h('div', { class: 'grid2', style: { marginTop: '10px' } },
    h('a', { class: 'btn', href: '#/examen' }, icon('timer'), 'Examen blanc'),
    h('a', { class: 'btn soft', href: '#/erreurs' }, icon('warn'), due ? `${due} erreur${due > 1 ? 's' : ''}` : 'Mes erreurs')));
  return v;
}

// ----- js/views/cours.js -----
// Cours : les 10 thèmes officiels, leurs leçons, et la lecture d'une leçon.







// Pictogrammes de thème, dessinés comme des panneaux (forme + couleur + symbole blanc)
const GLYPH = {
  circulation: '<path d="M24 34V18M24 14l-6 7M24 14l6 7" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  conducteur: '<circle cx="24" cy="18" r="5" fill="#fff"/><path d="M14 35c1.5-6 5-9 10-9s8.5 3 10 9z" fill="#fff"/>',
  route: '<path d="M19 36l3-24h4l3 24z" fill="#fff"/><path d="M24 15v4M24 23v4M24 31v3" stroke="#1f4fa3" stroke-width="2"/>',
  usagers: '<circle cx="18" cy="15" r="3.5" fill="#fff"/><path d="M18 20v8l-4 7M18 28l4 7M14 23h8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="31" cy="29" r="5" fill="none" stroke="#fff" stroke-width="2.5"/>',
  divers: '<rect x="15" y="12" width="18" height="24" rx="2" fill="#fff"/><path d="M19 19h10M19 24h10M19 29h6" stroke="#1f4fa3" stroke-width="2"/>',
  secours: '<path d="M24 13v22M13 24h22" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
  vehicule: '<rect x="13" y="19" width="22" height="11" rx="3" fill="#fff"/><path d="M17 19l3-5h8l3 5" fill="#fff"/><circle cx="18" cy="31" r="3" fill="#fff"/><circle cx="30" cy="31" r="3" fill="#fff"/>',
  mecanique: '<circle cx="24" cy="24" r="7" fill="none" stroke="#fff" stroke-width="4"/><path d="M24 11v5M24 32v5M11 24h5M32 24h5M15 15l3.5 3.5M29.5 29.5 33 33M33 15l-3.5 3.5M18.5 29.5 15 33" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>',
  securite: '<path d="M24 12l10 4v8c0 6-4 10-10 12-6-2-10-6-10-12v-8z" fill="#fff"/>',
  environnement: '<path d="M14 33c0-11 7-18 20-19-1 13-8 19-19 19" fill="#fff"/>',
};
const SHAPE = { circulation: 'sq', conducteur: 'ci', route: 'sq', usagers: 'tri', divers: 'sq', secours: 'ci-red', vehicule: 'sq', mecanique: 'ci', securite: 'sq', environnement: 'ci-green' };
function themeBadge(id) {
  const s = SHAPE[id] || 'sq';
  const bg = s === 'ci-red' ? '#c8202a' : s === 'ci-green' ? '#138a4f' : s === 'tri' ? '#c8202a' : '#1f4fa3';
  const shape = s.startsWith('ci') ? `<circle cx="24" cy="24" r="22" fill="${bg}"/>` : s === 'tri' ? `<path d="M24 4 45 41H3z" fill="${bg}" stroke="${bg}" stroke-width="3" stroke-linejoin="round"/>` : `<rect x="2" y="2" width="44" height="44" rx="10" fill="${bg}"/>`;
  return svgNode(`<svg class="theme-badge" viewBox="0 0 48 48" aria-hidden="true">${shape}${GLYPH[id] || ''}</svg>`);
}

// Une ligne de leçon : numéro dans le parcours (ou coche si validée), titre, durée
function lessonRow(l) {
  const st = state.lessons[l.id];
  return h('a', { class: 'lesson-row', href: `#/lecon/${l.id}` },
    h('span', { class: 'state num' + (st?.passed ? ' ok' : '') }, st?.passed ? icon('check') : String(l.num)),
    h('span', { class: 'grow' }, h('b', { style: { display: 'block' } }, l.title), h('span', { class: 'small muted' }, `Leçon ${l.num} · ${l.minutes} min · ${l.quiz.length} questions`)),
    icon('chev'));
}

function coursView() {
  setTabs(true);
  const total = C.lessons.length, done = C.lessons.filter(l => state.lessons[l.id]?.passed).length;
  const next = nextLessonToLearn();
  const v = h('div', { class: 'view' }, h('div', { class: 'top' }, h('h1', null, 'Cours')));
  v.append(h('div', { class: 'card' },
    h('div', { class: 'row small' }, h('span', { class: 'grow' }, 'Mon parcours'), h('b', { class: 'num' }, `${done} / ${total} leçons validées`)),
    h('div', { class: 'lane green', style: { marginTop: '8px' } }, h('i', { style: { width: `${total ? 100 * done / total : 0}%` } })),
    next ? h('a', { class: 'btn block', href: `#/lecon/${next.id}`, style: { marginTop: '14px' } }, icon('play'), `Continuer : leçon ${next.num}`) : h('p', { class: 'small', style: { margin: '12px 0 0' } }, 'Toutes les leçons sont validées. Entraîne-toi avec les examens blancs.'),
    next ? h('div', { class: 'small muted', style: { marginTop: '8px', textAlign: 'center' } }, next.title) : null));
  for (const t of C.themes) {
    const ls = idx.lessonsByTheme[t.id] || [];
    const passed = ls.filter(l => state.lessons[l.id]?.passed).length;
    v.append(h('a', { class: 'theme-head', href: `#/theme/${t.id}` }, themeBadge(t.id),
      h('div', { class: 'grow' }, h('h2', null, t.name), h('div', { class: 'small muted' }, ls.length ? `${passed} sur ${ls.length} validée${passed > 1 ? 's' : ''}` : 'Leçons à venir')), icon('chev')));
    if (ls.length) { const c = h('div', { class: 'card tight' }); ls.forEach(l => c.append(lessonRow(l))); v.append(c); }
  }
  return v;
}

function themeView(id) {
  setTabs(true);
  const t = idx.theme[id]; if (!t) { go('#/cours'); return h('div'); }
  const ls = idx.lessonsByTheme[id] || [];
  const m = themeMastery(id);
  const v = h('div', { class: 'view' }, h('div', { class: 'top' }, h('button', { class: 'back', 'aria-label': 'Retour', onclick: () => go('#/cours') }, icon('back')), h('h1', null, t.name)));
  v.append(h('div', { class: 'card' }, h('div', { class: 'row' }, themeBadge(id), h('div', { class: 'grow small muted' }, t.desc)),
    m.total ? h('div', { style: { marginTop: '12px' } }, h('div', { class: 'row small' }, h('span', { class: 'grow' }, 'Maîtrise'), h('b', { class: 'num' }, `${m.pct} %`)), h('div', { class: 'lane', style: { marginTop: '6px' } }, h('i', { style: { width: `${m.pct}%` } }))) : null,
    m.total ? h('a', { class: 'btn block', href: `#/quiz/theme/${id}/20`, style: { marginTop: '14px' } }, icon('play'), 'M’entraîner sur ce thème') : null));
  if (ls.length) {
    v.append(h('h2', null, 'Leçons'));
    const c = h('div', { class: 'card tight' });
    ls.forEach(l => c.append(lessonRow(l)));
    v.append(c);
  }
  if (t.planned?.length) {
    v.append(h('h2', null, 'Prochaines leçons'));
    const p = h('div', { class: 'card tight' }, h('p', { class: 'tiny', style: { margin: '2px 0 4px' } }, 'En cours d’écriture et de vérification sur les textes officiels : elles arrivent dans les prochaines mises à jour.'));
    t.planned.forEach(x => p.append(h('div', { class: 'planned' }, icon('lesson'), x)));
    v.append(p);
  }
  return v;
}

function renderBlock(b) {
  switch (b.t) {
    case 'h': return h('h2', null, b.x);
    case 'p': return h('p', null, b.x);
    case 'ul': return h('ul', null, b.items.map(x => h('li', null, x)));
    case 'key': return h('div', { class: 'callout key' }, h('div', { class: 't' }, icon('check'), b.title || 'À retenir'), b.x ? h('div', null, b.x) : null, b.items ? h('ul', { style: { margin: '6px 0 0' } }, b.items.map(x => h('li', null, x))) : null);
    case 'warn': return h('div', { class: 'callout warn' }, h('div', { class: 't' }, icon('warn'), b.title || 'Piège classique'), h('div', null, b.x));
    case 'ex': return h('div', { class: 'callout ex' }, h('div', { class: 't' }, b.title || 'Exemple'), h('div', null, b.x));
    case 'fig': return h('figure', { class: 'figure', style: { margin: '12px 0' } }, svgNode(media(b.media)), b.caption ? h('figcaption', null, b.caption) : null);
    case 'signs': return h('div', { class: 'signs' }, b.items.map(([m, cap]) => h('figure', null, svgNode(media(m)), h('figcaption', null, cap))));
    case 'table': return h('div', { style: { overflowX: 'auto', margin: '12px 0' } }, h('table', { class: 'tbl' }, h('thead', null, h('tr', null, b.head.map(x => h('th', null, x)))), h('tbody', null, b.rows.map(r => h('tr', null, r.map(x => h('td', null, x)))))));
    default: return null;
  }
}

function lessonView(id) {
  const l = idx.lesson[id]; if (!l) { go('#/cours'); return h('div'); }
  setTabs(true);
  const st = state.lessons[id] || {};
  if (!st.read) { st.read = Date.now(); state.lessons[id] = st; save('lessons'); }
  const v = h('div', { class: 'view lesson-body' }, h('div', { class: 'top' }, h('button', { class: 'back', 'aria-label': 'Retour', onclick: () => go(`#/theme/${l.theme}`) }, icon('back')), h('div', { class: 'grow' }, h('div', { class: 'tiny' }, `Leçon ${l.num} · ${idx.theme[l.theme]?.name || ''}`), h('h1', { style: { fontSize: '24px' } }, l.title))));
  if (st.passed) v.append(h('div', { class: 'chip green' }, icon('check'), 'Leçon validée'));
  l.blocks.forEach(b => { const el = renderBlock(b); if (el) v.append(el); });
  const srcIds = [...new Set((l.rules || []).map(r => C.rules[r]?.source).filter(Boolean))];
  if (srcIds.length) v.append(h('div', { class: 'sources' }, h('b', null, 'Sources vérifiées'), ...srcIds.map(s => { const S = C.sources[s]; return h('div', null, h('a', { href: S.url, target: '_blank', rel: 'noopener' }, S.name), S.date ? ` · ${S.date}` : ''); })));
  v.append(h('div', { class: 'stack', style: { marginTop: '18px' } },
    h('button', { class: 'btn green block', onclick: () => startLessonQuiz(l) }, icon('play'), st.passed ? 'Refaire le quiz de la leçon' : `Valider la leçon (${l.quiz.length} questions)`),
    h('p', { class: 'tiny', style: { textAlign: 'center' } }, 'La leçon est validée à partir de 80 % de bonnes réponses.')));
  const i = C.lessons.indexOf(l), prev = C.lessons[i - 1], nxt = C.lessons[i + 1];
  v.append(h('div', { class: 'grid2', style: { marginTop: '14px' } },
    prev ? h('a', { class: 'btn ghost', href: `#/lecon/${prev.id}` }, icon('back'), `Leçon ${prev.num}`) : h('span'),
    nxt ? h('a', { class: 'btn ghost', href: `#/lecon/${nxt.id}` }, `Leçon ${nxt.num}`, icon('chev')) : h('span')));
  return v;
}

function startLessonQuiz(l) {
  const view = practiceView('lecon', l.id, undefined, {
    onDone: (results, stopped) => {
      if (stopped || !results.length) { go(`#/lecon/${l.id}`); return; }
      const ok = results.filter(r => r.ok).length; const pass = ok / results.length >= 0.8;
      const st = state.lessons[l.id] || {};
      if (pass) { if (st.passed) st.reviewed = Date.now(); else st.passed = Date.now(); }
      state.lessons[l.id] = st; save('lessons');
      toast(pass ? `Leçon validée : ${ok}/${results.length}` : `${ok}/${results.length} : relis la leçon et réessaie`);
      const nxt = C.lessons[C.lessons.indexOf(l) + 1];
      go(pass ? (nxt ? `#/lecon/${nxt.id}` : '#/cours') : `#/lecon/${l.id}`);
    }
  });
  document.getElementById('app').replaceChildren(view);
}

// ----- js/views/quiz.js -----
// Questionnaires : entraînement corrigé question par question, et examen blanc chronométré.






const LETTERS = ['A', 'B', 'C', 'D'];
const MODE_LABEL = {
  'plan-erreurs': 'Mes erreurs du jour', 'plan-faibles': 'Mon thème faible', 'plan-nouvelles': 'Nouvelles questions',
  libre: 'Entraînement libre', theme: 'Entraînement par thème', chapitre: 'Entraînement par chapitre', lecon: 'Quiz de la leçon',
  erreurs: 'Révision de mes erreurs', difficiles: 'Questions difficiles', pieges: 'Questions pièges', panneaux: 'Révision des panneaux',
  priorites: 'Révision des priorités', favoris: 'Mes favoris', rapide: 'Révision rapide (5 min)', intensif: 'Révision intensive',
};

function sourceLine(ruleId) {
  const r = C.rules[ruleId]; if (!r) return null;
  const s = C.sources[r.source];
  return h('div', { class: 'src' }, 'Source : ', s ? h('a', { href: s.url, target: '_blank', rel: 'noopener' }, s.name) : r.source, s?.date ? ` · ${s.date}` : '');
}

function questionBlock(q) {
  const box = h('div');
  if (q.media) box.append(h('div', { class: 'qmedia' }, svgNode(questionMedia(q.media))));
  box.append(h('div', { class: 'qtext' }, q.text));
  if (q.correct.length > 1) box.append(h('div', { class: 'qhint' }, `Plusieurs bonnes réponses (${q.correct.length})`));
  return box;
}

// Correction détaillée d'une question (réutilisée après l'examen et dans le carnet d'erreurs)
function correctionBlock(q, picked) {
  const ok = isCorrect(q, picked);
  const wrap = h('div');
  wrap.append(h('div', { class: 'verdict ' + (ok ? 'ok' : 'ko') }, icon(ok ? 'check' : 'x'), ok ? 'Bonne réponse' : (picked.length ? 'Mauvaise réponse' : 'Pas de réponse')));
  const ex = h('div', { class: 'explain' });
  q.answers.forEach((a, i) => {
    const k = LETTERS[i]; const good = q.correct.includes(k);
    ex.append(h('div', { class: 'e ' + (good ? 'good' : 'bad') }, h('b', null, `${k}. ${good ? 'Correct' : 'Faux'} :`), q.explain[k] || ''));
  });
  wrap.append(ex);
  const r = C.rules[q.rule];
  if (r) wrap.append(h('div', { class: 'rulebox' }, h('b', null, 'La règle : '), r.text, sourceLine(q.rule)));
  return wrap;
}

function answersList(q, picked, onPick, reveal) {
  const list = h('div', { class: 'answers', role: 'group', 'aria-label': 'Réponses' });
  q.answers.forEach((a, i) => {
    const k = LETTERS[i];
    let cls = 'ans';
    if (reveal) {
      const good = q.correct.includes(k), sel = picked.includes(k);
      if (good && sel) cls += ' ok'; else if (!good && sel) cls += ' ko'; else if (good) cls += ' missed';
    } else if (picked.includes(k)) cls += ' sel';
    list.append(h('button', { class: cls, disabled: reveal || null, 'aria-pressed': picked.includes(k) ? 'true' : 'false', onclick: () => onPick(k) }, h('span', { class: 'k' }, k), h('span', null, a)));
  });
  return list;
}

function confirmLeave(onYes) {
  openSheet(close => h('div', null,
    h('h3', null, 'Arrêter ici ?'),
    h('p', { class: 'muted' }, 'Tes réponses déjà données sont enregistrées.'),
    h('div', { class: 'stack' },
      h('button', { class: 'btn block', onclick: () => { close(); onYes(); } }, 'Arrêter'),
      h('button', { class: 'btn ghost block', onclick: close }, 'Continuer'))));
}

// ---------- Entraînement ----------
function practiceView(mode, arg, n, opts = {}) {
  const list = opts.list || pickQuestions(mode, arg, n ? Number(n) : undefined);
  const root = h('div', { class: 'view' });
  setTabs(false);
  if (!list.length) {
    root.append(h('div', { class: 'top' }, h('button', { class: 'back', 'aria-label': 'Retour', onclick: () => history.back() }, icon('back')), h('h1', null, MODE_LABEL[mode] || 'Entraînement')),
      h('div', { class: 'card empty' }, h('p', null, mode === 'favoris' ? 'Tu n’as pas encore de favoris : touche l’étoile sous une correction pour en ajouter.' : (mode.includes('erreurs') ? 'Aucune erreur à revoir pour l’instant. Bravo !' : 'Pas de question disponible ici pour le moment.')),
        h('a', { class: 'btn soft', href: '#/accueil' }, 'Retour à l’accueil')));
    return root;
  }
  let i = opts.start > 0 && opts.start < list.length ? opts.start : 0, picked = [], phase = 'answer', t0 = Date.now();
  const results = [];
  const hash = location.hash;

  const render = () => {
    const q = idx.q[list[i]];
    setAssistantContext(q, phase === 'feedback' ? picked : null);
    if (!opts.onDone) { state.resume = { hash, label: `${MODE_LABEL[mode] || 'Entraînement'} · question ${i + 1}/${list.length}`, i, list }; save('resume'); }
    const lane = h('div', { class: 'lane' }, h('i', { style: { width: `${100 * (i + (phase === 'feedback' ? 1 : 0)) / list.length}%` } }));
    const head = h('div', { class: 'qhead' }, h('button', { class: 'iconbtn', 'aria-label': 'Arrêter', onclick: () => confirmLeave(() => finish(true)) }, icon('x')), lane, h('span', { class: 'num small muted' }, `${i + 1}/${list.length}`));
    const body = h('div', { class: 'view' }, head, questionBlock(q), answersList(q, picked, k => {
      if (phase !== 'answer') return;
      if (q.correct.length > 1) picked = picked.includes(k) ? picked.filter(x => x !== k) : [...picked, k];
      else picked = [k];
      render();
    }, phase === 'feedback'));
    if (phase === 'answer') {
      body.append(h('div', { class: 'qfoot' }, h('button', { class: 'btn block', disabled: !picked.length || null, onclick: validate }, 'Valider')));
    } else {
      body.append(correctionBlock(q, picked));
      const lesson = C.lessons.find(l => (l.rules || []).includes(q.rule));
      const fav = !!state.favs[q.id];
      body.append(h('div', { class: 'row', style: { marginTop: '12px', flexWrap: 'wrap' } },
        lesson ? h('a', { class: 'btn soft', href: `#/lecon/${lesson.id}` }, icon('lesson'), 'Revoir la leçon') : null,
        C.meta?.assistantUrl ? h('button', { class: 'btn soft', onclick: () => openAssistant({ q, picked: picked.slice() }) }, icon('chat'), 'Demander à l’assistant') : null,
        h('button', { class: 'iconbtn' + (fav ? ' on' : ''), 'aria-label': fav ? 'Retirer des favoris' : 'Ajouter aux favoris', onclick: () => { if (fav) delete state.favs[q.id]; else state.favs[q.id] = true; save('favs'); toast(fav ? 'Retirée des favoris' : 'Ajoutée aux favoris'); render(); } }, icon('star'))));
      body.append(h('div', { class: 'qfoot' }, h('button', { class: 'btn block', onclick: next }, i + 1 < list.length ? 'Question suivante' : 'Voir mon bilan')));
    }
    root.replaceChildren(body);
    scrollTo({ top: 0 });
  };
  const validate = () => {
    const q = idx.q[list[i]]; const ok = isCorrect(q, picked);
    recordAnswer(q.id, ok, Date.now() - t0, mode);
    results.push({ q: q.id, picked: picked.slice(), ok });
    phase = 'feedback'; render();
  };
  const next = () => { i++; picked = []; phase = 'answer'; t0 = Date.now(); if (i >= list.length) finish(false); else render(); };
  const finish = (stopped) => {
    state.resume = null; save('resume');
    setAssistantContext(null);
    if (!stopped && mode.startsWith('plan-')) markPlanDone({ 'plan-erreurs': 'err', 'plan-faibles': 'weak', 'plan-nouvelles': 'new' }[mode]);
    if (opts.onDone) { opts.onDone(results, stopped); return; }
    if (!results.length) { go('#/accueil'); return; }
    root.replaceChildren(summary(results, mode, () => practiceView(mode, arg, n, { list: results.filter(r => !r.ok).map(r => r.q) })));
  };
  render();
  return root;
}

function summary(results, mode, retry) {
  const ok = results.filter(r => r.ok).length;
  const wrong = results.filter(r => !r.ok);
  setTabs(true);
  const v = h('div', { class: 'view' },
    h('div', { class: 'top' }, h('h1', null, 'Bilan')),
    h('div', { class: 'card score ' + (ok / results.length >= 0.875 ? 'pass' : 'fail') }, h('div', { class: 'big num pop' }, ok, h('small', null, ` / ${results.length}`)),
      h('p', { class: 'muted', style: { marginTop: '8px' } }, wrong.length ? `${wrong.length} erreur${wrong.length > 1 ? 's' : ''} ajoutée${wrong.length > 1 ? 's' : ''} à ton carnet. Tu les reverras demain.` : 'Aucune erreur, excellent !')));
  if (wrong.length) {
    v.append(h('h2', null, 'À retenir'));
    const c = h('div', { class: 'card tight' });
    wrong.forEach((r, j) => { const q = idx.q[r.q]; c.append(h('button', { class: 'corr', onclick: () => showCorrection(q, r.picked) }, h('span', { class: 'n ko' }, j + 1), h('span', { class: 'grow' }, q.text, h('div', { class: 'tiny' }, C.rules[q.rule]?.text || '')))); });
    v.append(c);
  }
  v.append(h('div', { class: 'stack', style: { marginTop: '18px' } },
    wrong.length ? h('button', { class: 'btn block', onclick: () => { const nv = retry(); document.getElementById('app').replaceChildren(nv); } }, icon('refresh'), 'Refaire mes erreurs maintenant') : null,
    h('a', { class: 'btn ghost block', href: '#/accueil' }, 'Retour à l’accueil')));
  return v;
}

function showCorrection(q, picked) {
  openSheet(close => h('div', null, questionBlock(q), answersList(q, picked || [], () => {}, true), correctionBlock(q, picked || []), h('button', { class: 'btn ghost block', style: { marginTop: '14px' }, onclick: close }, 'Fermer')));
}

// ---------- Examen blanc ----------
function examView() {
  setTabs(false);
  const list = makeExam(40);
  const total = list.length;
  const passMark = Math.ceil(total * 35 / 40);
  const root = h('div', { class: 'view' });
  let i = 0, picked = [], timer = null, left = 0, t0 = Date.now();
  const items = [];
  const tick = (el) => { if (!root.isConnected) { clearInterval(timer); return; } left--; el.textContent = `${left} s`; el.classList.toggle('low', left <= 5); if (left <= 0) submit(); };
  const render = () => {
    clearInterval(timer);
    const q = idx.q[list[i]];
    left = q.video ? 40 : 20; t0 = Date.now();
    const tEl = h('span', { class: 'qtimer num' }, `${left} s`);
    const lane = h('div', { class: 'lane' }, h('i', { style: { width: `${100 * i / total}%` } }));
    const v = h('div', { class: 'view' },
      h('div', { class: 'qhead' }, h('button', { class: 'iconbtn', 'aria-label': 'Abandonner', onclick: () => { confirmLeave(() => { clearInterval(timer); go('#/examens'); }); } }, icon('x')), lane, h('span', { class: 'num small muted' }, `${i + 1}/${total}`), tEl),
      questionBlock(q),
      answersList(q, picked, k => { if (q.correct.length > 1) picked = picked.includes(k) ? picked.filter(x => x !== k) : [...picked, k]; else picked = [k]; rerenderAnswers(); }, false),
      h('div', { class: 'qfoot' }, h('button', { class: 'btn block', onclick: submit }, 'Valider')));
    const rerenderAnswers = () => { const old = v.querySelector('.answers'); old.replaceWith(answersList(q, picked, k => { if (q.correct.length > 1) picked = picked.includes(k) ? picked.filter(x => x !== k) : [...picked, k]; else picked = [k]; rerenderAnswers(); }, false)); };
    root.replaceChildren(v); scrollTo({ top: 0 });
    timer = setInterval(() => tick(tEl), 1000);
  };
  const submit = () => {
    clearInterval(timer);
    const q = idx.q[list[i]]; const ok = isCorrect(q, picked);
    items.push({ q: q.id, picked: picked.slice(), ok });
    recordAnswer(q.id, ok, Date.now() - t0, 'examen');
    i++; picked = [];
    if (i >= total) { const e = recordExam(items); markPlanDone('exam'); go(`#/resultat/${e.id}`); } else render();
  };
  root.append(h('div', { class: 'top' }, h('button', { class: 'back', 'aria-label': 'Retour', onclick: () => history.back() }, icon('back')), h('h1', null, 'Examen blanc')),
    h('div', { class: 'card stack' },
      h('p', null, `${total} questions tirées au hasard dans ${C.questions.length} questions vérifiées.`),
      h('p', null, `20 secondes par question. Pas de correction avant la fin. Réussite à partir de ${passMark} bonnes réponses${total === 40 ? ', comme à l’examen' : ''}.`),
      total < 40 ? h('p', { class: 'small muted' }, `La banque de questions grandit : l’examen complet de 40 questions sera disponible dès 40 questions.`) : null,
      h('p', { class: 'small muted' }, 'Simulation originale : ce ne sont pas les questions officielles de l’examen.'),
      h('button', { class: 'btn green block', onclick: render }, icon('play'), 'Commencer')));
  return root;
}

function resultView(id) {
  setTabs(true);
  const e = state.exams.find(x => x.id === id);
  if (!e) { go('#/examens'); return h('div'); }
  const passMark = Math.ceil(e.total * 35 / 40);
  const pass = e.score >= passMark;
  const v = h('div', { class: 'view' }, h('div', { class: 'top' }, h('button', { class: 'back', 'aria-label': 'Retour', onclick: () => go('#/examens') }, icon('back')), h('h1', null, 'Résultat')),
    h('div', { class: 'card score ' + (pass ? 'pass' : 'fail') }, h('div', { class: 'big num pop' }, e.score, h('small', null, ` / ${e.total}`)),
      h('h3', { style: { marginTop: '10px' } }, pass ? 'Réussi' : 'Pas encore'),
      h('p', { class: 'muted' }, pass ? `Tu as au moins ${passMark} bonnes réponses.` : `Il fallait ${passMark} bonnes réponses : encore ${passMark - e.score} de plus.`)));
  v.append(h('h2', null, 'Par thème'));
  const th = h('div', { class: 'card' });
  for (const [t, [ok, tot]] of Object.entries(e.themes)) th.append(h('div', { class: 'theme-stat' }, h('div', null, h('div', { class: 'l' }, idx.theme[t]?.name || t), h('div', { class: 'lane ' + (ok === tot ? 'green' : '') }, h('i', { style: { width: `${100 * ok / tot}%` } }))), h('div', { class: 'num small', style: { textAlign: 'right' } }, `${ok}/${tot}`)));
  v.append(th, h('h2', null, 'Correction des questions'));
  const c = h('div', { class: 'card tight' });
  e.items.forEach((it, j) => { const q = idx.q[it.q]; if (!q) return; c.append(h('button', { class: 'corr', onclick: () => showCorrection(q, it.picked) }, h('span', { class: 'n ' + (it.ok ? 'ok' : 'ko') }, j + 1), h('span', { class: 'grow small' }, q.text))); });
  v.append(c, h('div', { class: 'stack', style: { marginTop: '18px' } }, h('a', { class: 'btn block', href: '#/examen' }, 'Nouvel examen blanc'), h('a', { class: 'btn ghost block', href: '#/erreurs' }, 'Voir mon carnet d’erreurs')));
  return v;
}

// ----- js/views/examens.js -----
// Examens blancs, modes de révision, carnet d'erreurs et cartes mémoire.






const MODES = [
  ['rapide', 'bolt', 'Révision rapide', '10 questions, environ 5 minutes'],
  ['libre', 'play', 'Entraînement libre', '20 questions de tous les thèmes'],
  ['erreurs', 'warn', 'Révision de mes erreurs', 'Les règles que tu as ratées'],
  ['difficiles', 'flame', 'Questions difficiles', 'Les plus dures, et celles que tu rates souvent'],
  ['pieges', 'warn', 'Questions pièges', 'Les réponses qui ressemblent à la bonne'],
  ['panneaux', 'cards', 'Révision des panneaux', 'Formes, couleurs et sens des panneaux'],
  ['priorites', 'refresh', 'Révision des priorités', 'Priorité à droite, stop, cédez le passage…'],
  ['favoris', 'star', 'Mes favoris', 'Les questions marquées d’une étoile'],
  ['intensif', 'timer', 'Révision intensive', '30 questions avant l’examen : erreurs et points faibles'],
];

function examensView() {
  setTabs(true);
  const v = h('div', { class: 'view' }, h('div', { class: 'top' }, h('h1', null, 'Examens')));
  v.append(h('a', { class: 'card link', href: '#/examen', style: { background: 'var(--blue)', color: '#fff' } },
    h('div', { class: 'row' }, icon('timer'), h('div', { class: 'grow' }, h('h3', null, 'Examen blanc'), h('div', { class: 'small', style: { opacity: .85 } }, '40 questions · 20 s par question · réussite à 35')), icon('chev'))));
  v.append(h('p', { class: 'tiny', style: { marginTop: '8px' } }, `Chaque examen est tiré au hasard : tu peux en faire autant que tu veux. Ce sont des simulations originales, pas les questions officielles.`));

  v.append(h('h2', null, 'Modes de révision'));
  const c = h('div', { class: 'card tight' });
  for (const [m, ic, t, s] of MODES) {
    const n = m === 'erreurs' ? errorCards().filter(x => x.box < 5).length : m === 'favoris' ? Object.keys(state.favs).length : null;
    c.append(h('a', { class: 'plan-item', href: `#/quiz/${m}`, style: { color: 'inherit', textDecoration: 'none' } }, h('span', { class: 'dot blue' }, icon(ic)), h('span', { class: 'grow' }, h('b', { style: { display: 'block', fontSize: '15.5px' } }, t), h('span', { class: 'small muted' }, s)), n !== null ? h('span', { class: 'chip' }, n) : null, icon('chev')));
  }
  c.append(h('a', { class: 'plan-item', href: '#/flash', style: { color: 'inherit', textDecoration: 'none' } }, h('span', { class: 'dot green' }, icon('cards')), h('span', { class: 'grow' }, h('b', { style: { display: 'block', fontSize: '15.5px' } }, 'Cartes mémoire'), h('span', { class: 'small muted' }, 'Une règle par carte : retourne-la pour vérifier')), icon('chev')));
  v.append(c);

  v.append(h('h2', null, 'Historique des examens'));
  const hist = h('div', { class: 'card tight' });
  const ex = state.exams.slice().reverse();
  if (!ex.length) hist.append(h('p', { class: 'small muted', style: { margin: '6px 0' } }, 'Aucun examen blanc pour l’instant.'));
  ex.forEach(e => { const pass = e.score >= Math.ceil(e.total * 35 / 40); hist.append(h('a', { class: 'plan-item', href: `#/resultat/${e.id}`, style: { color: 'inherit', textDecoration: 'none' } }, h('span', { class: 'dot ' + (pass ? 'green' : 'red') }, icon(pass ? 'check' : 'x')), h('span', { class: 'grow' }, h('b', { class: 'num' }, `${e.score}/${e.total}`), h('span', { class: 'small muted' }, ` · ${new Date(e.t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}`)), icon('chev'))); });
  v.append(hist);
  return v;
}

function erreursView() {
  setTabs(true);
  const cards = errorCards().sort((a, b) => (a.box >= 4) - (b.box >= 4) || a.due - b.due || b.ko - a.ko);
  const due = dueErrors();
  const v = h('div', { class: 'view' }, h('div', { class: 'top' }, h('h1', null, 'Mes erreurs')));
  if (!cards.length) {
    v.append(h('div', { class: 'card empty' }, h('p', null, 'Ton carnet est vide. Chaque question ratée y sera rangée avec sa règle, puis reposée le lendemain, après 3, 7, 14 et 30 jours.'), h('a', { class: 'btn soft', href: '#/quiz/libre' }, 'Commencer un entraînement')));
    return v;
  }
  const learning = cards.filter(c => c.box < 4).length;
  v.append(h('div', { class: 'kpis' },
    h('div', { class: 'kpi' }, h('b', { class: 'num', style: { color: 'var(--red)' } }, due.length), h('span', null, 'à revoir aujourd’hui')),
    h('div', { class: 'kpi' }, h('b', { class: 'num', style: { color: 'var(--amber)' } }, learning), h('span', null, 'en cours')),
    h('div', { class: 'kpi' }, h('b', { class: 'num', style: { color: 'var(--green)' } }, cards.length - learning), h('span', null, 'comprises'))));
  v.append(h('div', { class: 'stack', style: { marginTop: '12px' } }, h('a', { class: 'btn block' + (due.length ? '' : ' soft'), href: '#/quiz/erreurs' }, icon('refresh'), due.length ? `Revoir mes ${due.length} erreur${due.length > 1 ? 's' : ''} du jour` : 'Réviser toutes mes erreurs')));

  // Regroupement par notion pour montrer la règle à retravailler
  v.append(h('h2', null, 'Mon carnet'));
  const list = h('div', { class: 'card tight' });
  cards.forEach(c => {
    const q = idx.q[c.q]; const st = errorStatus(c); const lesson = C.lessons.find(l => (l.rules || []).includes(q.rule));
    list.append(h('div', { class: 'plan-item', style: { alignItems: 'flex-start' } },
      h('span', { class: 'dot ' + st.cls }, icon(st.cls === 'green' ? 'check' : 'warn')),
      h('div', { class: 'grow' },
        h('button', { style: { all: 'unset', cursor: 'pointer', display: 'block', fontWeight: 650, fontSize: '15px' }, onclick: () => showCorrection(q, []) }, q.text),
        h('div', { class: 'small muted', style: { marginTop: '3px' } }, C.rules[q.rule]?.text || ''),
        h('div', { class: 'row', style: { marginTop: '6px', gap: '6px', flexWrap: 'wrap' } }, h('span', { class: 'chip ' + st.cls }, st.label), h('span', { class: 'chip' }, `${c.ko} erreur${c.ko > 1 ? 's' : ''}`), lesson ? h('a', { class: 'chip blue', href: `#/lecon/${lesson.id}`, style: { textDecoration: 'none' } }, 'Leçon') : null))));
  });
  v.append(list);
  return v;
}

// Cartes mémoire construites à partir des règles vérifiées
function flashView() {
  setTabs(true);
  const rules = Object.entries(C.rules).filter(([, r]) => r.front);
  let i = 0, flipped = false;
  const v = h('div', { class: 'view' });
  const render = () => {
    const [id, r] = rules[i]; const S = C.sources[r.source];
    const card = h('div', { class: 'flash' + (flipped ? ' flipped' : ''), onclick: () => { flipped = !flipped; render(); } },
      h('div', { class: 'inner' },
        h('div', { class: 'face' }, h('div', { class: 'tiny' }, idx.theme[r.theme]?.name || ''), h('h3', { style: { fontSize: '21px', lineHeight: 1.3 } }, r.front), h('div', { class: 'tiny', style: { marginTop: 'auto' } }, 'Touche la carte pour la retourner')),
        h('div', { class: 'face back' }, h('div', { style: { fontSize: '17px', lineHeight: 1.5 } }, r.text), S ? h('div', { class: 'tiny', style: { marginTop: 'auto' } }, `Source : ${S.name}`) : null)));
    v.replaceChildren(h('div', { class: 'top' }, h('button', { class: 'back', 'aria-label': 'Retour', onclick: () => go('#/examens') }, icon('back')), h('h1', null, 'Cartes mémoire'), h('span', { class: 'num muted small' }, `${i + 1}/${rules.length}`)), card,
      h('div', { class: 'grid2', style: { marginTop: '14px' } },
        h('button', { class: 'btn ghost', disabled: i === 0 || null, onclick: () => { i--; flipped = false; render(); } }, 'Précédente'),
        h('button', { class: 'btn', onclick: () => { i = (i + 1) % rules.length; flipped = false; render(); } }, 'Suivante')));
  };
  if (!rules.length) v.append(h('p', null, 'Pas encore de cartes.')); else render();
  return v;
}

// ----- js/views/profil.js -----
// Profil et statistiques, réglages, sauvegarde ; premier lancement ; installation ; sources.







const LOGO = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="18" y="4" width="28" height="56" rx="10" fill="#15191f"/><circle cx="32" cy="17" r="7" fill="#3a2224"/><circle cx="32" cy="32" r="7" fill="#3a3222"/><circle cx="32" cy="47" r="7" fill="#3fcf86"/><circle cx="32" cy="47" r="10" fill="#3fcf86" opacity=".25"/></svg>';

function fmtDuration(ms) {
  const min = Math.round(ms / 60000);
  if (min < 60) return `${min} min`;
  return `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, '0')}`;
}

function seg(options, value, onPick) {
  const box = h('div', { class: 'seg', role: 'radiogroup' });
  const draw = (cur) => box.replaceChildren(...options.map(([v, label]) => h('button', { class: v === cur ? 'on' : '', role: 'radio', 'aria-checked': v === cur ? 'true' : 'false', onclick: () => { onPick(v); draw(v); } }, label)));
  draw(value);
  return box;
}

function settingsFields() {
  const s = state.settings;
  return [
    h('div', { class: 'field' }, h('label', { for: 'f-name' }, 'Prénom'), h('input', { id: 'f-name', type: 'text', autocomplete: 'given-name', value: s.name || '', placeholder: 'Facultatif', oninput: e => { s.name = e.target.value.trim().slice(0, 30); save('settings'); } })),
    h('div', { class: 'field' }, h('label', { for: 'f-date' }, 'Date de mon examen du code'), h('input', { id: 'f-date', type: 'date', value: s.examDate || '', onchange: e => { s.examDate = e.target.value; save('settings'); } }), h('span', { class: 'tiny' }, 'Si tu la connais : le programme du jour s’intensifie les deux dernières semaines.')),
    h('div', { class: 'field' }, h('label', null, 'Temps de révision par jour'), seg([[10, '10 min'], [15, '15 min'], [20, '20 min'], [30, '30 min']], s.dailyMinutes || 15, v => { s.dailyMinutes = v; save('settings'); })),
  ];
}

function profilView() {
  setTabs(true);
  const v = h('div', { class: 'view' }, h('div', { class: 'top' }, h('h1', null, 'Profil')));
  const t = totals(), r = readiness(), s = streak();

  // ----- Statistiques -----
  v.append(h('div', { class: 'card gauge-card' }, gauge(r.pct, 'Préparation'),
    h('div', null, h('div', { class: 'tiny' }, 'Préparation estimée'), h('div', { class: 'num', style: { fontSize: '30px', fontWeight: 800 } }, `${r.pct} %`),
      h('div', { class: 'small muted' }, r.noExam ? 'Plafonnée à 60 % tant que tu n’as pas fait d’examen blanc.' : 'Calculée à partir de tes examens blancs récents, de ta maîtrise des thèmes et de la part des questions vues.'))));
  v.append(h('p', { class: 'tiny', style: { margin: '8px 2px 0' } }, 'C’est une estimation calculée à partir de tes résultats dans l’appli, pas une garantie de réussite.'));
  v.append(h('div', { class: 'kpis', style: { marginTop: '10px' } },
    h('div', { class: 'kpi' }, h('b', { class: 'num' }, t.n), h('span', null, 'réponses')),
    h('div', { class: 'kpi' }, h('b', { class: 'num' }, t.rate === null ? '–' : `${Math.round(100 * t.rate)} %`), h('span', null, 'de réussite')),
    h('div', { class: 'kpi' }, h('b', { class: 'num' }, fmtDuration(t.ms)), h('span', null, 'de révision'))));
  v.append(h('div', { class: 'kpis', style: { marginTop: '10px' } },
    h('div', { class: 'kpi' }, h('b', { class: 'num' }, `${t.seen}/${t.bank}`), h('span', null, 'questions vues')),
    h('div', { class: 'kpi' }, h('b', { class: 'num' }, state.exams.length), h('span', null, 'examens blancs')),
    h('div', { class: 'kpi' }, h('b', { class: 'num' }, s), h('span', null, s > 1 ? 'jours de suite' : 'jour de suite'))));

  // Activité des 14 derniers jours
  const days = lastDays(14); const max = Math.max(5, ...days.map(d => d.n));
  const bars = h('div', { class: 'bars', role: 'img', 'aria-label': 'Questions répondues sur les 14 derniers jours' });
  const labels = h('div', { class: 'barlabels' });
  days.forEach(d => {
    bars.append(h('div', { class: 'b' + (d.n ? '' : ' zero'), style: { height: `${Math.max(3, 100 * d.n / max)}%` }, title: `${d.date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })} : ${d.n} réponses` }));
    labels.append(h('span', null, d.date.toLocaleDateString('fr-FR', { weekday: 'narrow' })));
  });
  v.append(h('h2', null, 'Mes 14 derniers jours'), h('div', { class: 'card' }, bars, labels));

  // Maîtrise par thème
  v.append(h('h2', null, 'Maîtrise par thème'));
  const tc = h('div', { class: 'card' });
  C.themes.forEach(th => {
    const m = themeMastery(th.id);
    tc.append(h('a', { class: 'theme-stat', href: `#/theme/${th.id}`, style: { color: 'inherit', textDecoration: 'none' } },
      h('div', null, h('div', { class: 'l' }, th.short), h('div', { class: 'lane' + (m.pct >= 80 ? ' green' : '') }, h('i', { style: { width: `${m.pct}%` } }))),
      h('div', { class: 'num small', style: { textAlign: 'right' } }, m.total ? `${m.pct} %` : '–')));
  });
  v.append(tc, h('p', { class: 'tiny', style: { margin: '8px 2px 0' } }, 'La maîtrise monte quand tu réponds juste plusieurs fois à la même question, à quelques jours d’intervalle.'));

  // Examens
  if (state.exams.length) {
    const ex = state.exams, avg = ex.reduce((a, e) => a + e.score / e.total, 0) / ex.length, best = Math.max(...ex.map(e => e.score)), passed = ex.filter(e => e.score >= Math.ceil(e.total * 35 / 40)).length;
    v.append(h('h2', null, 'Mes examens blancs'), h('a', { class: 'card link', href: '#/examens' }, h('div', { class: 'kpis' },
      h('div', { class: 'kpi' }, h('b', { class: 'num' }, `${Math.round(40 * avg)}/40`), h('span', null, 'en moyenne')),
      h('div', { class: 'kpi' }, h('b', { class: 'num' }, best), h('span', null, 'meilleur score')),
      h('div', { class: 'kpi' }, h('b', { class: 'num' }, `${passed}/${ex.length}`), h('span', null, 'réussis')))));
  }

  // Erreurs les plus fréquentes
  const frequent = errorCards().sort((a, b) => b.ko - a.ko).slice(0, 5);
  if (frequent.length) {
    v.append(h('h2', null, 'Mes erreurs les plus fréquentes'));
    const fc = h('div', { class: 'card tight' });
    frequent.forEach(c => { const q = idx.q[c.q]; fc.append(h('button', { class: 'corr', onclick: () => showCorrection(q, []) }, h('span', { class: 'n ko num' }, c.ko), h('span', { class: 'grow small' }, C.rules[q.rule]?.text || q.text))); });
    v.append(fc);
  }

  // ----- Réglages -----
  v.append(h('h2', null, 'Réglages'));
  const sc = h('div', { class: 'card' }, ...settingsFields(),
    h('div', { class: 'field' }, h('label', null, 'Apparence'), seg([['auto', 'Auto'], ['clair', 'Clair'], ['sombre', 'Sombre']], state.settings.theme || 'auto', val => { state.settings.theme = val; save('settings'); applyTheme(); })));
  v.append(sc);

  // ----- Données -----
  v.append(h('h2', null, 'Mes données'));
  const fileIn = h('input', { type: 'file', accept: 'application/json,.json', hidden: true, onchange: async e => {
    const f = e.target.files[0]; if (!f) return;
    try { importData(await f.text()); await flush(); toast('Sauvegarde restaurée'); applyTheme(); go('#/accueil'); }
    catch (err) { toast(err.message || 'Fichier illisible'); }
    e.target.value = '';
  } });
  v.append(h('div', { class: 'card tight' },
    h('button', { class: 'plan-item', style: { all: 'unset', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', width: '100%', cursor: 'pointer' }, onclick: exportBackup }, h('span', { class: 'dot blue' }, icon('download')), h('span', { class: 'grow' }, h('b', { style: { display: 'block' } }, 'Exporter une sauvegarde'), h('span', { class: 'small muted' }, 'Un fichier à garder, pour changer de téléphone')), icon('chev')),
    h('button', { class: 'plan-item', style: { all: 'unset', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', width: '100%', cursor: 'pointer', borderTop: '1px solid var(--line)' }, onclick: () => fileIn.click() }, h('span', { class: 'dot blue' }, icon('refresh')), h('span', { class: 'grow' }, h('b', { style: { display: 'block' } }, 'Restaurer une sauvegarde'), h('span', { class: 'small muted' }, 'Remplace la progression de ce téléphone')), icon('chev')),
    fileIn));
  v.append(h('p', { class: 'tiny', style: { margin: '8px 2px 0' } }, 'Ta progression reste sur ce téléphone, sans compte. Sur iPhone, installe l’appli sur l’écran d’accueil : dans Safari seul, les données d’un site peuvent être effacées après quelques jours sans visite.'));

  // ----- Aide -----
  v.append(h('h2', null, 'Aide et informations'));
  const links = [['#/installer', 'download', 'Installer l’appli sur mon téléphone'], ['#/sources', 'book', 'Sources et vérification des règles']];
  const hc = h('div', { class: 'card tight' });
  if (C.meta?.assistantUrl) hc.append(h('button', { class: 'plan-item', style: { all: 'unset', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', width: '100%', cursor: 'pointer' }, onclick: () => openAssistant(null) }, h('span', { class: 'dot green' }, icon('chat')), h('b', { class: 'grow' }, 'Assistant : pose une question ou envoie une capture'), icon('chev')));
  links.forEach(([href, ic, label]) => hc.append(h('a', { class: 'plan-item', href, style: { color: 'inherit', textDecoration: 'none' } }, h('span', { class: 'dot blue' }, icon(ic)), h('b', { class: 'grow' }, label), icon('chev'))));
  v.append(hc);

  v.append(h('div', { class: 'card', style: { marginTop: '12px' } },
    h('h3', null, 'Pas encore dans cette version'),
    h('ul', { class: 'small muted', style: { margin: '6px 0 0', paddingLeft: '18px' } },
      h('li', null, 'Les notifications de rappel : sur iPhone, elles demandent un serveur d’envoi que l’appli n’a pas.'),
      h('li', null, 'Les vraies vidéos de circulation : les situations sont dessinées.'),
      h('li', null, 'Deux leçons du programme : les voyants du tableau de bord, et les airbags et appuie-têtes. Elles attendent une source officielle vérifiable.'),
      h('li', null, `La banque de questions complète : ${C.questions.length} questions vérifiées pour l’instant, d’autres arrivent thème par thème.`))));

  v.append(h('p', { class: 'tiny', style: { textAlign: 'center', marginTop: '18px' } }, `Feu vert ${VERSION} · appli d’entraînement indépendante, sans lien avec l’État ni les centres d’examen. Questions originales, rédigées d’après les textes officiels.`),
    h('button', { class: 'btn ghost block', style: { marginTop: '6px', color: 'var(--red)' }, onclick: confirmReset }, 'Effacer ma progression'));
  return v;
}

async function exportBackup() {
  const json = exportData();
  const name = `feu-vert-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`;
  const file = new File([json], name, { type: 'application/json' });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'Sauvegarde Feu vert' }); return; }
  } catch (e) { if (e.name === 'AbortError') return; }
  const a = h('a', { href: URL.createObjectURL(file), download: name }); document.body.append(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  toast('Sauvegarde exportée');
}

function confirmReset() {
  openSheet(close => h('div', null,
    h('h3', null, 'Effacer toute ma progression ?'),
    h('p', { class: 'muted' }, 'Réponses, erreurs, examens et leçons validées seront supprimés de ce téléphone. Tes réglages sont gardés. Exporte une sauvegarde avant si tu veux pouvoir revenir en arrière.'),
    h('div', { class: 'stack' },
      h('button', { class: 'btn danger block', onclick: async () => { const keep = { ...state.settings }; resetAll(); Object.assign(state.settings, keep); save('settings'); await flush(); close(); toast('Progression effacée'); go('#/accueil'); } }, 'Tout effacer'),
      h('button', { class: 'btn ghost block', onclick: close }, 'Annuler'))));
}

// ---------- Premier lancement ----------
function onboardingView() {
  setTabs(false);
  return h('div', { class: 'view onboard' },
    h('div', { class: 'logo' }, svgNode(LOGO)),
    h('h1', null, 'Feu vert'),
    h('p', { class: 'muted', style: { fontSize: '17px' } }, 'Révise le code de la route un peu chaque jour : cours, questions corrigées, carnet d’erreurs et examens blancs.'),
    h('div', { class: 'card', style: { textAlign: 'left', marginTop: '18px' } }, ...settingsFields()),
    h('button', { class: 'btn green block', style: { marginTop: '16px' }, onclick: () => { state.settings.onboarded = true; save('settings'); go('#/accueil'); } }, 'C’est parti'),
    h('p', { class: 'tiny', style: { marginTop: '12px' } }, 'Aucun compte à créer : ta progression reste sur ce téléphone.'));
}

// ---------- Installation ----------
function installView() {
  setTabs(state.settings.onboarded);
  const step = (n, title, text) => h('div', { class: 'step' }, h('span', { class: 'n num' }, n), h('div', null, h('b', null, title), h('div', { class: 'small muted' }, text)));
  return h('div', { class: 'view' },
    h('div', { class: 'top' }, h('button', { class: 'back', 'aria-label': 'Retour', onclick: () => history.length > 1 ? history.back() : go('#/profil') }, icon('back')), h('h1', null, 'Installer l’appli')),
    h('p', { class: 'muted' }, 'Une fois installée, Feu vert s’ouvre depuis son icône, en plein écran, et marche même sans connexion.'),
    h('h2', null, 'Sur iPhone'),
    h('div', { class: 'card stack' },
      step(1, 'Ouvre le lien dans Safari', 'Pas dans une autre appli (Instagram, Snapchat…) : copie le lien et colle-le dans Safari.'),
      step(2, 'Touche le bouton Partager', 'Le carré avec une flèche vers le haut. Sur les iPhone récents, il est dans le menu « ••• » en bas de l’écran.'),
      step(3, 'Choisis « Sur l’écran d’accueil »', 'Fais défiler la liste si tu ne le vois pas tout de suite.'),
      step(4, 'Touche « Ajouter »', 'L’icône Feu vert apparaît avec tes applis. Ouvre toujours l’appli depuis cette icône.')),
    h('h2', null, 'Sur Android'),
    h('div', { class: 'card stack' },
      step(1, 'Ouvre le lien dans Chrome', ''),
      step(2, 'Touche le menu ⋮', 'En haut à droite.'),
      step(3, 'Choisis « Installer l’application »', 'Ou « Ajouter à l’écran d’accueil », selon la version.')),
    h('p', { class: 'tiny', style: { marginTop: '12px' } }, 'Les notifications de rappel ne sont pas encore disponibles : ouvre l’appli chaque jour pour garder ta série.'));
}

// ---------- Sources ----------
function sourcesView() {
  setTabs(state.settings.onboarded);
  const count = {};
  Object.values(C.rules).forEach(r => { count[r.source] = (count[r.source] || 0) + 1; });
  const v = h('div', { class: 'view' },
    h('div', { class: 'top' }, h('button', { class: 'back', 'aria-label': 'Retour', onclick: () => history.length > 1 ? history.back() : go('#/profil') }, icon('back')), h('h1', null, 'Sources')),
    h('p', { class: 'muted' }, 'Chaque règle utilisée dans les cours et les questions renvoie à un texte officiel, avec la date à laquelle il a été vérifié. Les règles changent parfois : en cas de doute, c’est le texte officiel qui fait foi.'));
  const c = h('div', { class: 'card tight' });
  Object.entries(C.sources).forEach(([id, s]) => c.append(h('div', { class: 'plan-item', style: { alignItems: 'flex-start' } }, h('span', { class: 'dot blue' }, icon('book')),
    h('div', { class: 'grow' }, h('a', { href: s.url, target: '_blank', rel: 'noopener', style: { fontWeight: 650 } }, s.name), h('div', { class: 'tiny' }, `${s.publisher || ''}${s.date ? ` · ${s.date}` : ''} · ${count[id] || 0} règle${(count[id] || 0) > 1 ? 's' : ''}`)))));
  v.append(c, h('p', { class: 'tiny', style: { marginTop: '12px' } }, 'Feu vert est une appli d’entraînement indépendante. Elle n’est liée ni à l’État, ni à l’ANTS, ni aux organismes qui font passer l’examen. Les questions sont originales : ce ne sont pas les questions officielles de l’examen.'));
  return v;
}

// ----- js/main.js -----
// Point d'entrée : démarrage, navigation par onglets, assistant, mode hors connexion.









const VERSION = '1.1.0';
const app = document.getElementById('app');
const tabbar = document.getElementById('tabbar');
const TABS = [['accueil', 'home', 'Accueil'], ['cours', 'book', 'Cours'], ['examens', 'timer', 'Examens'], ['erreurs', 'warn', 'Mes erreurs'], ['profil', 'user', 'Profil']];
const GROUP = { accueil: 'accueil', cours: 'cours', theme: 'cours', lecon: 'cours', examens: 'examens', resultat: 'examens', flash: 'examens', erreurs: 'erreurs', profil: 'profil', installer: 'profil', sources: 'profil' };
const ARG_MODES = ['theme', 'chapitre', 'lecon'];

function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }

function setTabs(show) {
  tabbar.hidden = !show;
  app.classList.toggle('no-tabs', !show);
  document.body.classList.toggle('no-tabs', !show);
}

// ---------- Thème clair / sombre ----------
function applyTheme() {
  const t = state.settings.theme, root = document.documentElement;
  if (t === 'clair') root.dataset.theme = 'light'; else if (t === 'sombre') root.dataset.theme = 'dark'; else delete root.dataset.theme;
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => {
    const dark = m.media.includes('dark');
    m.content = t === 'clair' ? '#F4F6F8' : t === 'sombre' ? '#14171B' : (dark ? '#14171B' : '#F4F6F8');
  });
}

// ---------- Assistant (page Claude séparée) ----------
let ctx = null;           // question corrigée affichée à l'écran
let fabAllowed = true;
const fab = h('button', { class: 'fab', hidden: true, 'aria-label': 'Assistant : poser une question', title: 'Assistant', onclick: () => openAssistant(ctx) }, icon('chat'));
document.body.append(fab);
function renderFab() { fab.hidden = !(C.meta?.assistantUrl && fabAllowed); document.body.classList.toggle('has-fab', !fab.hidden); }
function setAssistantContext(q, picked) { ctx = q && picked ? { q, picked } : null; fabAllowed = !q; renderFab(); }   // pendant une question, l'assistant passe par le bouton de la correction

function questionText(q, picked) {
  const L = ['A', 'B', 'C', 'D'];
  return [
    'Question de code de la route (entraînement) :', q.text, '',
    ...q.answers.map((a, i) => `${L[i]}. ${a}`), '',
    `Réponse attendue : ${q.correct.join(', ')}`,
    `Ma réponse : ${picked.length ? picked.join(', ') : 'aucune'}${isCorrect(q, picked) ? ' (juste)' : ''}`,
    C.rules[q.rule] ? `Règle : ${C.rules[q.rule].text}` : '', '',
    'Explique-moi simplement la règle et pourquoi chaque réponse est juste ou fausse.',
  ].join('\n');
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) {
    const ta = h('textarea', { style: { position: 'fixed', opacity: 0 } }); ta.value = text; document.body.append(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e2) {} ta.remove(); return ok;
  }
}
function openAssistant(c = null) {
  const url = C.meta?.assistantUrl; if (!url) return;
  const text = c ? questionText(c.q, c.picked) : '';
  openSheet(close => h('div', null,
    h('h3', null, 'Assistant'),
    h('p', { class: 'muted small' }, c ? 'Copie la question, ouvre l’assistant et colle-la : il t’explique la règle pas à pas.' : 'Pose ta question sur le code de la route, ou envoie la capture d’écran d’une question qui te bloque.'),
    c ? h('pre', { class: 'copybox' }, text) : null,
    h('div', { class: 'stack' },
      c ? h('button', { class: 'btn soft block', onclick: async () => toast(await copyText(text) ? 'Question copiée' : 'Copie impossible : sélectionne le texte') }, icon('copy'), 'Copier la question') : null,
      h('a', { class: 'btn block', href: url, target: '_blank', rel: 'noopener', onclick: () => { if (c) copyText(text); } }, icon('chat'), 'Ouvrir l’assistant'),
      h('p', { class: 'tiny' }, 'L’assistant s’ouvre dans Claude, avec ton compte Claude. Il peut se tromper : en cas de doute, la règle et sa source affichées dans l’appli font foi.'),
      h('button', { class: 'btn ghost block', onclick: close }, 'Fermer'))));
}

// ---------- Barre d'onglets ----------
function buildTabs() {
  const inner = h('div', { class: 'in' });
  for (const [id, ic, label] of TABS) inner.append(h('a', { href: `#/${id}`, 'data-tab': id }, icon(ic), h('span', null, label)));
  tabbar.replaceChildren(inner);
}
function updateTabs(group) {
  const due = dueErrors().length;
  tabbar.querySelectorAll('a').forEach(a => {
    const on = a.dataset.tab === group;
    a.classList.toggle('on', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    a.querySelector('.badge')?.remove();
    if (a.dataset.tab === 'erreurs' && due) a.append(h('span', { class: 'badge num' }, due > 99 ? '99+' : due));
  });
}

// ---------- Navigation ----------
function route() {
  document.getElementById('sheet-root').innerHTML = '';
  const [r = 'accueil', a, b, c] = (location.hash || '#/accueil').replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  ctx = null; fabAllowed = true;
  if (!state.settings.onboarded && !['installer', 'sources'].includes(r)) { show(onboardingView(), null); return; }
  let view;
  switch (r) {
    case '': case 'accueil': view = homeView(); break;
    case 'cours': view = coursView(); break;
    case 'theme': view = themeView(a); break;
    case 'lecon': view = lessonView(a); break;
    case 'quiz': {
      const mode = a || 'libre', hasArg = ARG_MODES.includes(mode);
      const res = state.resume;
      const opts = res && res.hash === location.hash && Array.isArray(res.list) ? { list: res.list, start: res.i || 0 } : {};
      view = practiceView(mode, hasArg ? b : undefined, hasArg ? c : b, opts); break;
    }
    case 'examen': fabAllowed = false; view = examView(); break;
    case 'resultat': view = resultView(a); break;
    case 'examens': view = examensView(); break;
    case 'flash': view = flashView(); break;
    case 'erreurs': view = erreursView(); break;
    case 'profil': view = profilView(); break;
    case 'installer': view = installView(); break;
    case 'sources': view = sourcesView(); break;
    default: view = homeView();
  }
  show(view, GROUP[r] ?? null);
}
function show(view, group) {
  app.replaceChildren(view);
  if (group) updateTabs(group);
  renderFab();
  scrollTo({ top: 0 });
}

// ---------- Démarrage ----------
async function boot() {
  window.__fvStep = 'ouverture de la sauvegarde';
  await openStore();
  applyTheme();
  window.__fvStep = 'chargement des cours';
  try {
    const res = await fetch('data/content.json', { cache: 'no-cache' });
    if (!res.ok) throw new Error(res.status);
    initContent(await res.json());
  } catch (e) {
    window.__fvBooted = true;
    app.replaceChildren(h('div', { class: 'card empty' }, h('h3', null, 'Les cours n’ont pas pu se charger'), h('p', null, 'Vérifie ta connexion, puis rouvre l’appli. Une fois chargée une première fois, elle marche hors connexion.'), h('button', { class: 'btn', onclick: () => location.reload() }, 'Réessayer')));
    return;
  }
  window.__fvStep = 'affichage';
  buildTabs();
  addEventListener('hashchange', route);
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);
  route();
  window.__fvBooted = true;
  if (!storageReady()) toast('Sauvegarde indisponible : ta progression ne sera pas gardée cette fois');
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    const hadController = !!navigator.serviceWorker.controller;   // premier lancement : pas de message de mise à jour
    navigator.serviceWorker.register('sw.js').then(reg => {
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        nw?.addEventListener('statechange', () => { if (nw.state === 'activated' && hadController) toast('Mise à jour installée : elle s’appliquera au prochain lancement'); });
      });
    }).catch(e => console.warn('Mode hors connexion indisponible', e));
  }
}
boot();
