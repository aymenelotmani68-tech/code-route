// Cours : les 10 thèmes officiels, leurs leçons, et la lecture d'une leçon.
import { h, icon, svgNode, toast } from '../ui.js';
import { media } from '../media.js';
import { C, idx, themeMastery, nextLessonToLearn } from '../engine.js';
import { state, save } from '../store.js';
import { setTabs, go } from '../main.js';
import { practiceView, sourceLine } from './quiz.js';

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
export function themeBadge(id) {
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

export function coursView() {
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

export function themeView(id) {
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

export function lessonView(id) {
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
