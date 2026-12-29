"""Records the listenings of tools/roads/*-listenings.txt with the offline voices of kk.py (British).
Run:  KOKORO_DIR=/tmp/kdl python3 tools/audio/build_roads.py [name …]   (no name = only the missing ones)"""
# Listenings recorded in Google AI Studio (Gemini TTS) are kept: never name them here, or they are replaced by the offline voices.
import json, os, subprocess, sys
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
import kk
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
kk.VOICES.update(isabella=('bf_isabella', 'en-gb', 'Isabella', 'British'), fable=('bm_fable', 'en-gb', 'Fable', 'British'))
WHO = {'f1': 'emma', 'f2': 'isabella', 'm1': 'george', 'm2': 'fable'}
SPEED = {'a1': 0.82, 'a2': 0.86, 'b1': 0.92, 'b2': 0.96, 'c1': 0.98}
# Czech names the way Czechs say them (the English rules turn Jakub into "Jay-cub")
NAMES = {'Jakub': 'jˈakʊb', 'Marek': 'mˈaɹɛk', 'Pavel': 'pˈavɛl', 'Novák': 'nˈɒvɑːk'}
def sound(text):
    out = kk.ph(text, 'en-gb')
    for n, p in NAMES.items():
        if n in text:
            out = out.replace(kk.ph(n, 'en-gb').replace('ˈ', ''), p).replace(kk.ph(n, 'en-gb'), p)
    return out
scripts = json.loads(subprocess.check_output(['node', '-e', "console.log(JSON.stringify(require('./tools/roads/build.js').scripts))"], cwd=ROOT))
for name, lines in scripts.items():
    out = os.path.join(ROOT, 'practice', 'audio', name + '.mp3')
    if (sys.argv[1:] and name not in sys.argv[1:]) or (not sys.argv[1:] and os.path.exists(out)):
        continue
    parts = [kk.silence(0.4)]
    for who, text in lines:
        parts += [kk.say(sound(text.replace('’', "'")), WHO[who], SPEED[name[-2:]]), kk.silence(0.45)]
    a = np.concatenate(parts)
    kk.save_mp3(a, out, 56)
    if '-v' in os.environ.get('SHOW', ''): print([sound(t.replace('’', "'")) for _, t in lines if any(n in t for n in NAMES)])
    print(name, round(len(a) / kk.SR), 's', os.path.getsize(out) // 1024, 'KB', flush=True)
