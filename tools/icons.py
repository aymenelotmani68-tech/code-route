# Génère les icônes de l'appli (feu tricolore au vert sur fond bleu signalisation).
import subprocess, os, pathlib
OUT = pathlib.Path(__file__).resolve().parent.parent / 'icons'
OUT.mkdir(exist_ok=True)

def svg(scale):
    # scale : part de la hauteur occupée par le boîtier du feu
    W = 512; hh = W * scale; hw = hh * 0.42; x = (W - hw) / 2; y = (W - hh) / 2
    r = hw * 0.30; cx = W / 2
    ys = [y + hh * f for f in (0.20, 0.50, 0.80)]
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {W}">
<defs><radialGradient id="g" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#7dffb8"/><stop offset=".55" stop-color="#3fcf86"/><stop offset="1" stop-color="#1f9a5e"/></radialGradient>
<radialGradient id="halo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#3fcf86" stop-opacity=".55"/><stop offset="1" stop-color="#3fcf86" stop-opacity="0"/></radialGradient>
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a5fbd"/><stop offset="1" stop-color="#1a4590"/></linearGradient></defs>
<rect width="{W}" height="{W}" fill="url(#bg)"/>
<rect x="{x}" y="{y}" width="{hw}" height="{hh}" rx="{hw*0.32}" fill="#12161c"/>
<rect x="{x+6}" y="{y+6}" width="{hw-12}" height="{hh-12}" rx="{hw*0.29}" fill="none" stroke="#2b323c" stroke-width="4"/>
<circle cx="{cx}" cy="{ys[0]}" r="{r}" fill="#4a2426"/>
<circle cx="{cx}" cy="{ys[1]}" r="{r}" fill="#4a3b1f"/>
<circle cx="{cx}" cy="{ys[2]}" r="{r*2.1}" fill="url(#halo)"/>
<circle cx="{cx}" cy="{ys[2]}" r="{r}" fill="url(#g)"/>
<circle cx="{cx - r*0.35}" cy="{ys[2] - r*0.38}" r="{r*0.22}" fill="#fff" opacity=".55"/>
</svg>'''

def render(svgtext, size, name):
    src = OUT / f'_{name}.svg'
    src.write_text(svgtext)
    subprocess.run(['rsvg-convert', '-w', str(size), '-h', str(size), '-o', str(OUT / name), str(src)], check=True)
    src.unlink()

normal, mask = svg(0.74), svg(0.58)
render(normal, 192, 'icon-192.png')
render(normal, 512, 'icon-512.png')
render(mask, 512, 'icon-maskable-512.png')
render(normal, 180, 'apple-touch-icon.png')
print(sorted(os.listdir(OUT)))
