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
