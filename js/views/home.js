// Accueil : programme du jour, préparation, derniers résultats, points forts et faibles.
import { h, icon, gauge, dayKey, plural } from '../ui.js';
import { C, idx, dailyPlan, readiness, totals, streak, weakThemes, themeMastery, daysToExam, dueErrors } from '../engine.js';
import { state } from '../store.js';
import { setTabs } from '../main.js';

const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;

export function homeView() {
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
