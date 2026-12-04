"""Build Little Lamp into one self-contained index.html.
Finds every emoji used in the source, takes its 3D picture from the
Fluent Emoji 3D set (MIT licence), shrinks it, and embeds it."""
import base64, io, json, os, re, sys
from PIL import Image

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, 'src')
ASSETS = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/pkgs/fe3d/package/assets'
SIZE = 192

def read(p):
    with open(os.path.join(SRC, p), encoding='utf-8') as f:
        return f.read()

story_files = sorted(f for f in os.listdir(SRC) if f.startswith('stories') and f.endswith('.js'))
stories = 'var STORIES=[];\n' + '\n'.join(read(f) for f in story_files)
app = read('app.js')
tpl = read('template.html')
text = (stories + app).replace('️', '')

icons = {}
missing = set()
names = os.listdir(ASSETS)
for fn in names:
    code = fn[:-5]
    try:
        ch = ''.join(chr(int(c, 16)) for c in code.split('-'))
    except ValueError:
        continue
    key = ch.replace('️', '')
    if len(key) == 1 and ord(key) < 0x2000 and not key.isspace() and ord(key) < 0x80:
        continue  # skip plain ascii (digits, #, *)
    if key in text and key not in icons:
        im = Image.open(os.path.join(ASSETS, fn)).convert('RGBA').resize((SIZE, SIZE), Image.LANCZOS)
        buf = io.BytesIO(); im.save(buf, 'WEBP', quality=82, method=6)
        icons[key] = 'data:image/webp;base64,' + base64.b64encode(buf.getvalue()).decode()

# report emoji used but without a 3D picture
used = set(re.findall(r'[\U0001F000-\U0001FAFF☀-➿⭐⬆↔-↪⌚-⏿](?:\U0001F3FB|\U0001F3FC|\U0001F3FD|\U0001F3FE|\U0001F3FF)?(?:‍[\U0001F000-\U0001FAFF☀-➿](?:\U0001F3FD)?)*', text))
for u in sorted(used):
    if u not in icons:
        missing.add(u)

aidx_path = '/home/claude/tts/out/index.json'
aidx = {k: v['t'] for k, v in json.load(open(aidx_path)).items()} if os.path.exists(aidx_path) else {}
out = tpl.replace('/*@@ICONS@@*/', 'var ICONS=' + json.dumps(icons, ensure_ascii=False) + ';var AUDIO_INDEX=' + json.dumps(aidx) + ';')
out = out.replace('/*@@STORIES@@*/', stories).replace('/*@@APP@@*/', app)
os.makedirs(os.path.join(ROOT, 'dist'), exist_ok=True)
with open(os.path.join(ROOT, 'dist', 'index.html'), 'w', encoding='utf-8') as f:
    f.write(out)
import shutil
os.makedirs(os.path.join(ROOT, 'dist', 'audio'), exist_ok=True)
for k in aidx:
    shutil.copy(f'/home/claude/tts/out/{k}.mp3', os.path.join(ROOT, 'dist', 'audio', k + '.mp3'))
print('audio files:', len(aidx))
print('icons:', len(icons), ' size KB:', round(len(out.encode()) / 1024))
if missing:
    print('no 3D picture for:', ' '.join(sorted(missing)), [hex(ord(c)) for m in missing for c in m])
