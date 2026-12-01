// Examens blancs, modes de révision, carnet d'erreurs et cartes mémoire.
import { h, icon, fmtShort } from '../ui.js';
import { C, idx, dueErrors, errorCards, errorStatus, pickQuestions } from '../engine.js';
import { state } from '../store.js';
import { setTabs, go } from '../main.js';
import { showCorrection } from './quiz.js';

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

export function examensView() {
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

export function erreursView() {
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
export function flashView() {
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
