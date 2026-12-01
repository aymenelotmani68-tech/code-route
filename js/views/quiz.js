// Questionnaires : entraînement corrigé question par question, et examen blanc chronométré.
import { h, icon, svgNode, openSheet, toast } from '../ui.js';
import { questionMedia } from '../media.js';
import { C, idx, recordAnswer, isCorrect, makeExam, recordExam, markPlanDone, pickQuestions } from '../engine.js';
import { state, save } from '../store.js';
import { go, setTabs, setAssistantContext, openAssistant } from '../main.js';

const LETTERS = ['A', 'B', 'C', 'D'];
const MODE_LABEL = {
  'plan-erreurs': 'Mes erreurs du jour', 'plan-faibles': 'Mon thème faible', 'plan-nouvelles': 'Nouvelles questions',
  libre: 'Entraînement libre', theme: 'Entraînement par thème', chapitre: 'Entraînement par chapitre', lecon: 'Quiz de la leçon',
  erreurs: 'Révision de mes erreurs', difficiles: 'Questions difficiles', pieges: 'Questions pièges', panneaux: 'Révision des panneaux',
  priorites: 'Révision des priorités', favoris: 'Mes favoris', rapide: 'Révision rapide (5 min)', intensif: 'Révision intensive',
};

export function sourceLine(ruleId) {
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
export function correctionBlock(q, picked) {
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
export function practiceView(mode, arg, n, opts = {}) {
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

export function showCorrection(q, picked) {
  openSheet(close => h('div', null, questionBlock(q), answersList(q, picked || [], () => {}, true), correctionBlock(q, picked || []), h('button', { class: 'btn ghost block', style: { marginTop: '14px' }, onclick: close }, 'Fermer')));
}

// ---------- Examen blanc ----------
export function examView() {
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

export function resultView(id) {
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
