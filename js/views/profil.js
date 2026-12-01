// Profil et statistiques, réglages, sauvegarde ; premier lancement ; installation ; sources.
import { h, icon, gauge, toast, openSheet, svgNode } from '../ui.js';
import { C, idx, totals, streak, lastDays, readiness, themeMastery, errorCards } from '../engine.js';
import { state, save, exportData, importData, resetAll, flush } from '../store.js';
import { setTabs, go, applyTheme, openAssistant, VERSION } from '../main.js';
import { showCorrection } from './quiz.js';
import { themeBadge } from './cours.js';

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

export function profilView() {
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
export function onboardingView() {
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
export function installView() {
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
export function sourcesView() {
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
