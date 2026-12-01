// Moteur d'apprentissage : répétition espacée, programme du jour, statistiques, examens blancs.
import { state, save } from './store.js';
import { dayKey, shuffle } from './ui.js';

export const C = { themes: [], lessons: [], questions: [], rules: {}, sources: {}, meta: {} };
export const idx = { q: {}, lesson: {}, theme: {}, qByTheme: {}, qByChapter: {}, lessonsByTheme: {} };

export function initContent(data) {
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

export function card(qid) { return state.cards[qid]; }

// Enregistre une réponse et fait avancer (ou reculer) la question dans les intervalles
export function recordAnswer(qid, ok, ms, mode) {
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

export function markPlanDone(item) {
  const k = dayKey(); const d = state.days[k] || { n: 0, ok: 0, ms: 0, planDone: [] };
  if (!d.planDone.includes(item)) d.planDone.push(item);
  state.days[k] = d; save('days');
}

// ---------- Erreurs ----------
export function errorCards() {
  return Object.entries(state.cards).filter(([q, c]) => c.ko > 0 && idx.q[q]).map(([q, c]) => ({ q, ...c }));
}
export function dueErrors() {
  const end = endOfToday();
  return errorCards().filter(c => c.box < 5 && c.due <= end).sort((a, b) => a.due - b.due || b.ko - a.ko).map(c => c.q);
}
export function errorStatus(c) {
  if (c.box >= 4) return { label: 'Comprise', cls: 'green' };
  if (c.due <= endOfToday()) return { label: 'À revoir aujourd’hui', cls: 'red' };
  return { label: `En progrès · revue le ${new Date(c.due).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}`, cls: 'amber' };
}

// ---------- Maîtrise et statistiques ----------
export function themeMastery(themeId) {
  const qs = idx.qByTheme[themeId] || [];
  if (!qs.length) return { pct: 0, seen: 0, total: 0, rate: null };
  let score = 0, seen = 0;
  for (const q of qs) { const c = state.cards[q]; if (c && c.seen) { seen++; score += Math.min(c.box, 4) / 4; } }
  const recent = state.log.filter(l => idx.q[l.q] && idx.q[l.q].theme === themeId).slice(-40);
  const rate = recent.length ? recent.reduce((s, l) => s + l.ok, 0) / recent.length : null;
  return { pct: Math.round(100 * score / qs.length), seen, total: qs.length, rate };
}
export function totals() {
  const n = state.log.length, ok = state.log.reduce((s, l) => s + l.ok, 0);
  const ms = Object.values(state.days).reduce((s, d) => s + (d.ms || 0), 0);
  const seen = Object.keys(state.cards).filter(q => idx.q[q]).length;
  return { n, ok, rate: n ? ok / n : null, ms, seen, bank: C.questions.length };
}
export function streak() {
  let s = 0; const d = new Date();
  if (!(state.days[dayKey(d)]?.n > 0)) d.setDate(d.getDate() - 1);   // aujourd'hui pas encore commencé : on compte jusqu'à hier
  while (state.days[dayKey(d)]?.n > 0) { s++; d.setDate(d.getDate() - 1); }
  return s;
}
export function lastDays(n = 14) {
  const out = []; const d = new Date(); d.setDate(d.getDate() - (n - 1));
  for (let i = 0; i < n; i++) { const k = dayKey(d); out.push({ k, date: new Date(d), ...(state.days[k] || { n: 0, ok: 0, ms: 0 }) }); d.setDate(d.getDate() + 1); }
  return out;
}
// Estimation de préparation : examens récents, maîtrise par thème, part du programme vue. Ce n'est pas une garantie.
export function readiness() {
  const themes = C.themes.filter(t => (idx.qByTheme[t.id] || []).length);
  const mastery = themes.length ? themes.reduce((s, t) => s + themeMastery(t.id).pct, 0) / themes.length : 0;
  const cov = C.questions.length ? 100 * totals().seen / C.questions.length : 0;
  const ex = state.exams.slice(-3);
  if (!ex.length) return { pct: Math.round(Math.min(60, 0.7 * mastery + 0.3 * cov)), noExam: true, mastery, cov };
  const exam = 100 * ex.reduce((s, e) => s + e.score / e.total, 0) / ex.length;
  return { pct: Math.round(0.5 * exam + 0.35 * mastery + 0.15 * cov), noExam: false, mastery, cov, exam };
}
export function weakThemes(n = 3) {
  return C.themes.filter(t => (idx.qByTheme[t.id] || []).length)
    .map(t => ({ t, m: themeMastery(t.id) }))
    .sort((a, b) => (a.m.rate ?? -1) - (b.m.rate ?? -1) || a.m.pct - b.m.pct).slice(0, n);
}
export function daysToExam() {
  const d = state.settings.examDate; if (!d) return null;
  return Math.ceil((new Date(d + 'T00:00:00').getTime() - startOfDay()) / DAY);
}

// ---------- Leçons ----------
export function nextLessonToLearn() {
  const weak = weakThemes(10).map(w => w.t.id);
  const order = [...weak, ...C.themes.map(t => t.id)];
  for (const th of order) for (const l of idx.lessonsByTheme[th] || []) if (!state.lessons[l.id]?.passed) return l;
  return null;
}
export function lessonToReview() {
  const done = Object.entries(state.lessons).filter(([id, s]) => s.passed && idx.lesson[id]);
  if (!done.length) return null;
  done.sort((a, b) => (a[1].reviewed || a[1].passed) - (b[1].reviewed || b[1].passed));
  const [id, s] = done[0];
  return (Date.now() - (s.reviewed || s.passed) > 3 * DAY) ? idx.lesson[id] : null;
}

// ---------- Programme du jour ----------
export function dailyPlan() {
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
export function pickQuestions(mode, arg, n) {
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
export function makeExam(total = 40) {
  const themes = C.themes.map(t => t.id).filter(t => (idx.qByTheme[t] || []).length);
  const pools = Object.fromEntries(themes.map(t => [t, shuffle(idx.qByTheme[t])]));
  const out = []; let guard = 0;
  while (out.length < Math.min(total, C.questions.length) && guard++ < 1000) {
    for (const t of shuffle(themes)) { const q = pools[t].pop(); if (q) out.push(q); if (out.length >= total) break; }
    if (themes.every(t => !pools[t].length)) break;
  }
  return shuffle(out);
}
export function recordExam(items) {
  const themes = {};
  for (const it of items) { const th = idx.q[it.q].theme; themes[th] ||= [0, 0]; themes[th][1]++; if (it.ok) themes[th][0]++; }
  const score = items.filter(i => i.ok).length;
  const e = { id: 'ex' + Date.now(), t: Date.now(), score, total: items.length, themes, items };
  state.exams.push(e); if (state.exams.length > 60) state.exams.shift();
  save('exams');
  return e;
}

export function isCorrect(q, picked) {
  const want = [...q.correct].sort().join(''); const got = [...picked].sort().join('');
  return want === got;
}
