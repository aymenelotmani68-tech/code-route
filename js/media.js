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

// ---------- Éléments de scène vue du dessus ----------
const car = (x, y, rot, color, label = '') => `<g transform="translate(${x} ${y}) rotate(${rot})">
  <rect x="-11" y="-20" width="22" height="40" rx="6" fill="${color}" stroke="rgba(0,0,0,.35)" stroke-width="1"/>
  <rect x="-8" y="-12" width="16" height="9" rx="2" fill="rgba(255,255,255,.75)"/><rect x="-8" y="6" width="16" height="7" rx="2" fill="rgba(255,255,255,.45)"/>
  ${label ? `<text x="0" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#111" transform="rotate(${-rot} 0 34)">${label}</text>` : ''}</g>`;
const arrow = (x1, y1, x2, y2, c = '#111') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="3" stroke-dasharray="6 5" marker-end="url(#ah)"/>`;
const defs = `<defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#111"/></marker></defs>`;
const label = (x, y, t, size = 14, c = '#111', anchor = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="-apple-system, Segoe UI, Arial, sans-serif" font-size="${size}" font-weight="${w}" fill="${c}">${t}</text>`;

function crossroads(extra = '') {
  return `${defs}<rect width="360" height="240" fill="${GRASS}"/>
  <rect x="140" y="0" width="80" height="240" fill="${ROAD}"/><rect x="0" y="80" width="360" height="80" fill="${ROAD}"/>
  <g stroke="${WHITE}" stroke-width="3" stroke-dasharray="14 12"><line x1="180" y1="0" x2="180" y2="74"/><line x1="180" y1="166" x2="180" y2="240"/><line x1="0" y1="120" x2="134" y2="120"/><line x1="226" y1="120" x2="360" y2="120"/></g>
  <rect x="8" y="8" width="102" height="62" rx="8" fill="#e9eef3"/><rect x="250" y="8" width="102" height="62" rx="8" fill="#e9eef3"/><rect x="8" y="170" width="102" height="62" rx="8" fill="#e9eef3"/><rect x="250" y="170" width="102" height="62" rx="8" fill="#e9eef3"/>${extra}`;
}

const SCENES = {
  'priorite-droite': () => wrap(360, 240, crossroads(`${car(200, 200, 0, BLUE, 'Vous')}${car(300, 100, -90, RED)}${arrow(200, 176, 200, 132)}${arrow(276, 100, 236, 100)}`)),
  'stop-carrefour': () => wrap(360, 240, crossroads(`${car(200, 205, 0, BLUE, 'Vous')}<rect x="226" y="164" width="40" height="8" fill="${WHITE}"/><g transform="translate(250 190) scale(.32)">${stop()}</g>${car(70, 140, 90, '#7a8796')}`)),
  'distance-2s': () => wrap(360, 200, `${defs}<rect width="360" height="200" fill="${GRASS}"/><rect x="0" y="60" width="360" height="80" fill="${ROAD}"/>
    <g stroke="${WHITE}" stroke-width="3" stroke-dasharray="18 14"><line x1="0" y1="100" x2="360" y2="100"/></g>
    ${car(80, 120, 90, BLUE, '')}${car(270, 120, 90, '#7a8796')}
    <line x1="102" y1="160" x2="248" y2="160" stroke="#111" stroke-width="2"/><line x1="102" y1="152" x2="102" y2="168" stroke="#111" stroke-width="2"/><line x1="248" y1="152" x2="248" y2="168" stroke="#111" stroke-width="2"/>
    ${label(175, 185, 'au moins 2 secondes', 16)}${label(80, 46, 'Vous', 13)}`),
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
    ${label(220, 115, 'Poids lourd', 13)}${label(180, 212, 'zones rouges : le chauffeur ne vous voit pas', 12, '#111')}`),
  'vehicule-prioritaire': () => wrap(360, 200, `<rect width="360" height="200" fill="${GRASS}"/><rect x="0" y="40" width="360" height="120" fill="${ROAD}"/>
    <g stroke="${WHITE}" stroke-width="3" stroke-dasharray="18 14"><line x1="0" y1="100" x2="360" y2="100"/></g>
    ${car(250, 128, 90, BLUE, '')}<g transform="translate(90 128) rotate(90)"><rect x="-12" y="-22" width="24" height="44" rx="6" fill="#fff" stroke="#333"/><rect x="-12" y="-2" width="24" height="6" fill="${BLUE}"/><rect x="-9" y="-8" width="8" height="5" fill="${BLUE}"/><rect x="1" y="-8" width="8" height="5" fill="${RED}"/></g>
    ${label(90, 175, 'Gyrophare + sirène', 13)}${label(250, 175, 'Vous', 13)}`),
  'bus-arret': () => wrap(360, 200, `${defs}<rect width="360" height="200" fill="#d9dde3"/><rect x="0" y="50" width="360" height="110" fill="${ROAD}"/><rect x="0" y="160" width="360" height="40" fill="#c4cad2"/>
    <g transform="translate(130 132)"><rect x="-70" y="-20" width="140" height="40" rx="6" fill="#2f8f6a" stroke="#1d5a42"/><rect x="-60" y="-14" width="110" height="12" fill="rgba(255,255,255,.7)"/><circle cx="-74" cy="-14" r="4" fill="${YEL}"/></g>
    ${car(300, 90, 90, BLUE)}${label(130, 185, 'Arrêt de bus · agglomération', 13)}${label(300, 66, 'Vous', 13, WHITE)}`),
  'telephone': () => wrap(360, 200, `<rect width="360" height="200" fill="#eef2f6"/><circle cx="180" cy="100" r="70" fill="none" stroke="${RED}" stroke-width="10"/>
    <rect x="160" y="62" width="40" height="76" rx="8" fill="#222"/><rect x="165" y="70" width="30" height="56" rx="3" fill="#7fb0ff"/><line x1="130" y1="150" x2="230" y2="50" stroke="${RED}" stroke-width="10"/>`),
  'somnolence': () => wrap(360, 200, `<rect width="360" height="200" fill="#eef2f6"/><circle cx="110" cy="100" r="56" fill="#fff" stroke="${BLUE}" stroke-width="6"/>
    <line x1="110" y1="100" x2="110" y2="62" stroke="#111" stroke-width="5" stroke-linecap="round"/><line x1="110" y1="100" x2="138" y2="100" stroke="#111" stroke-width="5" stroke-linecap="round"/>
    ${label(250, 85, 'Pause', 22, BLUE)}${label(250, 112, 'toutes les 2 h', 16)}${label(250, 136, '10 à 20 minutes', 16)}`),
  'ceinture': () => wrap(360, 200, `<rect width="360" height="200" fill="#eef2f6"/><circle cx="180" cy="60" r="22" fill="#f2b33d"/><path d="M135 190 q0 -90 45 -100 q45 10 45 100 z" fill="${BLUE}"/>
    <line x1="150" y1="95" x2="215" y2="185" stroke="#222" stroke-width="12" stroke-linecap="round"/><line x1="140" y1="160" x2="222" y2="160" stroke="#222" stroke-width="12" stroke-linecap="round"/>`),
  'eco': () => wrap(360, 200, `<rect width="360" height="200" fill="#e8f3ea"/><path d="M110 150 q-10 -80 80 -100 q20 90 -80 100 z" fill="#2e9d5b"/><path d="M110 150 q40 -40 70 -90" stroke="#1d6b3c" stroke-width="4" fill="none"/>
    ${label(260, 96, 'Levez', 22, '#1d6b3c')}${label(260, 124, 'le pied', 22, '#1d6b3c')}`),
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
};

// Clés : 'scene:priorite-droite', 'sign:stop', 'speed:80'
export function media(key) {
  if (!key) return '';
  const [kind, name] = key.split(':');
  if (kind === 'scene' && SCENES[name]) return SCENES[name]();
  if (kind === 'sign' && SIGNS[name]) return SIGNS[name]();
  if (kind === 'speed') return wrap(120, 120, speed(name), 'transparent');
  return '';
}
// Version « question » : un panneau seul est posé sur un fond neutre plus large
export function questionMedia(key) {
  if (!key) return '';
  const [kind] = key.split(':');
  if (kind === 'scene') return media(key);
  const inner = media(key).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  return `<svg viewBox="0 0 360 180" xmlns="http://www.w3.org/2000/svg" role="img"><rect width="360" height="180" fill="#dfe7ef"/><g transform="translate(120 20) scale(1.15)">${inner}</g></svg>`;
}
