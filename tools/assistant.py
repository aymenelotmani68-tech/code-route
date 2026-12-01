# Génère la page de l'assistant (artifact Claude) avec les règles vérifiées de l'appli.
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
data = json.loads((ROOT / 'data' / 'content.json').read_text())
rules = [dict(t=r['text'], s=f"{data['sources'][r['source']]['name']}, {data['sources'][r['source']]['publisher']}, {data['sources'][r['source']]['date']}") for r in data['rules'].values()]
tpl = (ROOT / 'tools' / 'assistant_template.html').read_text()
blob = json.dumps(rules, ensure_ascii=False).replace('<', '\\u003c')
out = pathlib.Path(sys.argv[1])
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(tpl.replace('/*RULES*/[]', blob))
print(out, out.stat().st_size, 'octets,', len(rules), 'règles')
