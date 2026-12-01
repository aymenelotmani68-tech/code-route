// Point d'entrée : démarrage, navigation par onglets, assistant, mode hors connexion.
import { h, icon, openSheet, toast } from './ui.js';
import { state, openStore, storageReady } from './store.js';
import { C, initContent, dueErrors, isCorrect } from './engine.js';
import { homeView } from './views/home.js';
import { coursView, themeView, lessonView } from './views/cours.js';
import { practiceView, examView, resultView } from './views/quiz.js';
import { examensView, erreursView, flashView } from './views/examens.js';
import { profilView, onboardingView, installView, sourcesView } from './views/profil.js';

export const VERSION = '1.1.0';
const app = document.getElementById('app');
const tabbar = document.getElementById('tabbar');
const TABS = [['accueil', 'home', 'Accueil'], ['cours', 'book', 'Cours'], ['examens', 'timer', 'Examens'], ['erreurs', 'warn', 'Mes erreurs'], ['profil', 'user', 'Profil']];
const GROUP = { accueil: 'accueil', cours: 'cours', theme: 'cours', lecon: 'cours', examens: 'examens', resultat: 'examens', flash: 'examens', erreurs: 'erreurs', profil: 'profil', installer: 'profil', sources: 'profil' };
const ARG_MODES = ['theme', 'chapitre', 'lecon'];

export function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }

export function setTabs(show) {
  tabbar.hidden = !show;
  app.classList.toggle('no-tabs', !show);
  document.body.classList.toggle('no-tabs', !show);
}

// ---------- Thème clair / sombre ----------
export function applyTheme() {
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
export function setAssistantContext(q, picked) { ctx = q && picked ? { q, picked } : null; fabAllowed = !q; renderFab(); }   // pendant une question, l'assistant passe par le bouton de la correction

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
export function openAssistant(c = null) {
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
