# Construit data/content.json à partir de tools/content.py, en contrôlant chaque leçon et chaque question,
# puis génère sw.js (liste des fichiers mis en cache et numéro de version).
import hashlib, json, pathlib, re, sys
from collections import Counter

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'tools'))
import content as C

errors = []
def err(msg): errors.append(msg)

media_js = (ROOT / 'js' / 'media.js').read_text()
SCENES = set(re.findall(r"^\s+'([a-z0-9-]+)': \(\) =>", media_js, re.M))
SIGNS = set(re.findall(r"^\s+'?([a-z0-9-]+)'?: \(\) => wrap\(120", media_js, re.M))
def media_ok(key):
    if not key: return True
    kind, _, name = key.partition(':')
    if kind == 'scene': return name in SCENES
    if kind == 'sign': return name in SIGNS
    if kind == 'speed': return name.isdigit()
    return False

themes = {t['id']: t for t in C.THEMES}
if len(themes) != 10: err(f'{len(themes)} thèmes au lieu de 10')

for sid, s in C.SOURCES.items():
    for k in ('name', 'publisher', 'url', 'date'):
        if not s.get(k): err(f'source {sid} : champ {k} manquant')
    if not s['url'].startswith('https://'): err(f'source {sid} : lien non https')

for rid, r in C.RULES.items():
    if r['source'] not in C.SOURCES: err(f'règle {rid} : source inconnue {r["source"]}')
    if r['theme'] not in themes: err(f'règle {rid} : thème inconnu')
    if len(r['text']) < 20: err(f'règle {rid} : texte trop court')

lessons = {}
for l in C.LESSONS:
    if l['id'] in lessons: err(f'leçon en double {l["id"]}')
    if l['theme'] not in themes: err(f'leçon {l["id"]} : thème inconnu')
    for r in l['rules']:
        if r not in C.RULES: err(f'leçon {l["id"]} : règle inconnue {r}')
    for b in l['blocks']:
        if b['t'] == 'fig' and not media_ok(b['media']): err(f'leçon {l["id"]} : illustration inconnue {b["media"]}')
        if b['t'] == 'signs':
            for m, cap in b['items']:
                if not media_ok(m): err(f'leçon {l["id"]} : panneau inconnu {m}')
                if not cap: err(f'leçon {l["id"]} : légende manquante pour {m}')
        if b['t'] == 'table' and any(len(row) != len(b['head']) for row in b['rows']): err(f'leçon {l["id"]} : tableau mal formé')
    lessons[l['id']] = dict(l, quiz=[], num=len(lessons) + 1)

LETTERS = 'ABCD'
questions = []
count = Counter()
seen_text = set()
for q in C.QUESTIONS:
    ch = q['chapter']
    if ch not in lessons: err(f'question « {q["text"][:40]} » : chapitre inconnu {ch}'); continue
    count[ch] += 1
    qid = f'{ch}-{count[ch]:02d}'
    where = f'question {qid}'
    if q['rule'] not in C.RULES: err(f'{where} : règle inconnue {q["rule"]}')
    if q['text'] in seen_text and not q.get('media'): err(f'{where} : énoncé en double')
    seen_text.add(q['text'])
    ans = q['answers']
    if not 2 <= len(ans) <= 4: err(f'{where} : {len(ans)} réponses')
    texts = [a[1] for a in ans]
    if len(set(texts)) != len(texts): err(f'{where} : réponses identiques')
    correct = [LETTERS[i] for i, a in enumerate(ans) if a[0]]
    if not correct: err(f'{where} : aucune bonne réponse')
    if len(correct) == len(ans): err(f'{where} : toutes les réponses sont bonnes')
    for a in ans:
        if len(a[2]) < 8: err(f'{where} : explication manquante pour « {a[1]} »')
    if not media_ok(q.get('media')): err(f'{where} : illustration inconnue {q["media"]}')
    if q['difficulty'] not in (1, 2, 3): err(f'{where} : difficulté invalide')
    rule_theme = C.RULES.get(q['rule'], {}).get('theme')
    lesson_theme = lessons[ch]['theme']
    if q['rule'] in lessons[ch]['rules'] or rule_theme == lesson_theme or True:
        pass
    if q['rule'] not in lessons[ch]['rules']: err(f'{where} : la règle {q["rule"]} n’est pas présentée dans la leçon {ch}')
    item = dict(id=qid, theme=lesson_theme, chapter=ch, difficulty=q['difficulty'], trap=q['trap'], text=q['text'],
                answers=texts, correct=correct, explain={LETTERS[i]: a[2] for i, a in enumerate(ans)}, rule=q['rule'])
    if q.get('media'): item['media'] = q['media']
    questions.append(item)
    if len(lessons[ch]['quiz']) < 6: lessons[ch]['quiz'].append(qid)

for l in lessons.values():
    if len(l['quiz']) < 3: err(f'leçon {l["id"]} : seulement {len(l["quiz"])} questions de validation')

used_rules = {q['rule'] for q in questions}
for rid in C.RULES:
    if rid not in used_rules: print(f'  (info) règle sans question : {rid}')

if errors:
    print('ERREURS :'); [print(' -', e) for e in errors]; sys.exit(1)

data = dict(version=1, themes=C.THEMES, lessons=list(lessons.values()), questions=questions, rules=C.RULES, sources=C.SOURCES, meta=C.META)
out = ROOT / 'data' / 'content.json'
out.parent.mkdir(exist_ok=True)
out.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')))

# ---------- js/app.js : un seul fichier, pour que le téléphone ne mélange jamais deux versions ----------
ORDER = ['js/ui.js', 'js/store.js', 'js/media.js', 'js/engine.js', 'js/views/home.js', 'js/views/cours.js',
         'js/views/quiz.js', 'js/views/examens.js', 'js/views/profil.js', 'js/main.js']
found = sorted(str(p.relative_to(ROOT)) for p in (ROOT / 'js').rglob('*.js') if p.name != 'app.js')
if sorted(ORDER) != found: print('ERREUR : modules non listés dans ORDER', set(found) ^ set(ORDER)); sys.exit(1)
parts = []
for f in ORDER:
    src = (ROOT / f).read_text()
    src = re.sub(r'^import [^;]+;[ \t]*$', '', src, flags=re.M)
    src = re.sub(r'^export (?=(?:async )?function |const |let )', '', src, flags=re.M)
    if re.search(r'^\s*(import|export)\b', src, re.M): print(f'ERREUR : import/export restant dans {f}'); sys.exit(1)
    parts.append(f'// ----- {f} -----\n{src.strip()}\n')
bundle = '// Fichier généré par tools/build.py à partir des modules de js/. Ne pas modifier à la main.\n' + '\n'.join(parts)
(ROOT / 'js' / 'app.js').write_text(bundle)
import subprocess, tempfile
with tempfile.NamedTemporaryFile('w', suffix='.mjs', delete=False) as t: t.write(bundle)
chk = subprocess.run(['node', '--check', t.name], capture_output=True, text=True)
if chk.returncode: print('ERREUR de syntaxe dans js/app.js :\n' + chk.stderr[-1500:]); sys.exit(1)

# Numéro de version dans index.html (script et feuille de style)
h1 = hashlib.sha256()
for f in ['js/app.js', 'css/app.css', 'data/content.json']: h1.update((ROOT / f).read_bytes())
v = h1.hexdigest()[:10]
index = (ROOT / 'index.html').read_text()
index = re.sub(r'(js/app\.js|css/app\.css)\?v=[0-9a-z]+', lambda m: f'{m.group(1)}?v={v}', index)
(ROOT / 'index.html').write_text(index)

# ---------- sw.js ----------
files = ['./', 'index.html', 'manifest.webmanifest', 'css/app.css', 'js/app.js', 'data/content.json']
files += sorted(str(p.relative_to(ROOT)) for p in (ROOT / 'icons').glob('*.png'))
h = hashlib.sha256()
for f in files[1:]: h.update((ROOT / f).read_bytes())
version = h.hexdigest()[:10]
sw = f"""// Mode hors connexion : tous les fichiers de l'appli sont gardés sur le téléphone. Fichier généré par tools/build.py.
const CACHE = 'feu-vert-{version}';
const FILES = {json.dumps(files)};
self.addEventListener('install', e => {{
  // cache: 'reload' : on récupère les fichiers à jour sur le serveur, jamais une ancienne copie du navigateur
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, {{ cache: 'reload' }})))).then(() => self.skipWaiting()));
}});
self.addEventListener('activate', e => {{
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('feu-vert-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
}});
self.addEventListener('fetch', e => {{
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // On ne lit que le cache de cette version : jamais de mélange avec une version précédente
  e.respondWith(caches.open(CACHE).then(c => c.match(req, {{ ignoreSearch: true }}).then(hit => hit || fetch(req).then(res => {{
    if (res.ok) c.put(req, res.clone());
    return res;
  }}).catch(() => req.mode === 'navigate' ? c.match('./') : Response.error()))));
}});
"""
(ROOT / 'sw.js').write_text(sw)

by_theme = Counter(q['theme'] for q in questions)
print(f'OK : {len(C.THEMES)} thèmes, {len(lessons)} leçons, {len(questions)} questions, {len(C.RULES)} règles, {len(C.SOURCES)} sources')
print('   multi-réponses :', sum(len(q["correct"]) > 1 for q in questions), '· pièges :', sum(q['trap'] for q in questions), '· difficiles :', sum(q['difficulty'] == 3 for q in questions), '· avec illustration :', sum('media' in q for q in questions))
print('   par thème :', dict(by_theme))
print(f'   content.json {out.stat().st_size // 1024} Ko · sw.js version {version}')
