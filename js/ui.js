// Petits outils d'interface : création d'éléments, icônes, feuilles, notifications.
export function h(tag, attrs, ...kids) {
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
export function icon(name, cls = 'icon') {
  const s = `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ''}</svg>`;
  const t = document.createElement('template'); t.innerHTML = s; return t.content.firstChild;
}

let toastTimer;
export function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

export function openSheet(build) {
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
export function gauge(pct, label) {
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

export function svgNode(markup) {
  const t = document.createElement('template'); t.innerHTML = markup.trim(); return t.content.firstChild;
}

export const fmtDate = ts => new Date(ts).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
export const fmtShort = ts => new Date(ts).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const plural = (n, one, many) => `${n} ${n > 1 ? many : one}`;
export function shuffle(a) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
