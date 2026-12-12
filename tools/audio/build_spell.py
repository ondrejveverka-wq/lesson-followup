"""Recorded voices for the Listen-and-write exercises (practice/exercises-spelling.js, type 'spell'). 12 Dec 2026.
Run from the repo root:  python tools/audio/build_spell.py   (see kk.py for the model files)
Writes
  practice/audio/spell/<voice>/<a..z | 0..100>.mp3   one clip per letter and number; letters/numbers exercises join them
  practice/audio/spell/<slug>/<n>.mp3 and <n>s.mp3   whole sentences for codes / calls / names (normal and slow)
  practice/spell-audio.js                            window.SPELL_AUDIO, the list the player uses
Items are fixed (seeded), so the build gives the same files every time."""
import json, os, random, re, subprocess, sys
sys.path.insert(0, os.path.dirname(__file__))
import kk

OUT = 'practice/audio/spell'
CLIP_VOICES = ['emma', 'george', 'heart', 'michael']
ITEM_VOICES = ['emma', 'heart', 'george', 'bella', 'michael', 'fenrir']
PER_EX = 40
ABC = 'ABCDEFGHJKLMNPRSTUVWXYZ'
ONLY = set(sys.argv[1:])  # optional: only these parts, e.g. clips spell-codes-orders

# Czech surnames said the Czech way (an English mouth), not "Ku-SEE-ra"
CZ = {
    'Novak': 'nˈɔvaːk', 'Svoboda': 'svˈɔbɔda', 'Dvorak': 'dvˈɔʒaːk', 'Cerny': 'tʃˈɛɹniː', 'Kucera': 'kˈʊtʃɛɹa',
    'Vesely': 'vˈɛsɛliː', 'Horak': 'hˈɔɹaːk', 'Nemec': 'nˈɛmɛts', 'Pokorny': 'pˈɔkɔɹniː', 'Marek': 'mˈaɹɛk',
    'Hajek': 'hˈaːjɛk', 'Jelinek': 'jˈɛliːnɛk', 'Kral': 'kɹˈaːl', 'Benes': 'bˈɛnɛʃ', 'Fiala': 'fˈɪjala',
    'Zeman': 'zˈɛman', 'Kolar': 'kˈɔlaːʒ', 'Vanek': 'vˈaːnjɛk', 'Urban': 'ˈʊɹban', 'Blaha': 'blˈaha',
    'Kriz': 'kɹʒˈiːʃ', 'Bartos': 'bˈaɹtɔʃ',
}

def want(part):
    return not ONLY or part in ONLY

def exercises():
    js = "global.window={};require('./practice/exercises-spelling.js');console.log(JSON.stringify(window.EXERCISES))"
    return json.loads(subprocess.check_output(['node', '-e', js]))

def code_from(pat, rnd, abc):
    o = ''
    for c in pat:
        o += rnd.choice(abc) if c == 'L' else str(rnd.randrange(10)) if c == '#' else str(rnd.randrange(1, 10)) if c == 'N' else str(rnd.randrange(10, 100)) if c == 'D' else c
    return o

def code_ph(code, mode, slow, lang):
    """same reading as spellSay() in app.js: 'num' = H12 is "H, twelve"; 'digits' = one by one"""
    runs = re.findall(r'[A-Z]+|[0-9]+', code)
    sep = '. ' if slow else ', '
    out = []
    for r in runs:
        if r.isalpha():
            out.append(sep.join(kk.letter(c, lang) for c in r))
        elif mode == 'digits' or len(r) > 3 or str(int(r)) != r:
            out.append((', ' if slow else ' ').join(kk.number(int(c), lang) for c in r))
        else:
            out.append(kk.number(int(r), lang))
    return sep.join(out)

def frame_ph(frame, codes_ph, lang):
    bits = frame.split('{code}')
    s = ''
    for i, t in enumerate(bits):
        if t.strip():
            s += ' ' + kk.ph(t, lang)
        if i < len(codes_ph):
            s += ' ' + codes_ph[i]
    s = re.sub(r'\s+([,.;:!?])', r'\1', s).strip()
    return s if re.search(r'[.!?]$', s) else s + '.'

def clips():
    for v in CLIP_VOICES:
        lang = kk.VOICES[v][1]
        for c in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ':
            kk.save_mp3(kk.say(kk.letter(c, lang) + '.', v, 0.95), f'{OUT}/{v}/{c.lower()}.mp3', 48)
        for n in range(0, 101):
            kk.save_mp3(kk.say(kk.number(n, lang) + '.', v, 0.95), f'{OUT}/{v}/{n}.mp3', 48)
        print('clips', v, flush=True)

def items(slug, ex):
    g = ex['gen']
    rnd = random.Random(slug)
    voices = ITEM_VOICES[:]
    out = []
    if g['kind'] == 'names':
        names = g['names'][:]
        rnd.shuffle(names)
        names = (names + rnd.sample(g['names'], max(0, PER_EX - len(names))))[:PER_EX]
        for i, nm in enumerate(names):
            v = voices[i % len(voices)]; lang = kk.VOICES[v][1]
            f = g['frames'][i % len(g['frames'])]
            a, b = (f.split('{name}') + [''])[:2]
            name_ph = CZ.get(nm) or kk.ph(nm, lang)
            def full(slow):
                sp = ('. ' if slow else ', ').join(kk.letter(c, lang) for c in nm.upper())
                return (kk.ph(a, lang) + ' ' + name_ph + ' ' + (kk.ph(b, lang) if b.strip() else '')).strip().rstrip('.') + '. ' + sp + '.'
            out.append(dict(v=v, a=[nm.upper()], s=[nm], t=(a + nm + b + ' ' + '-'.join(nm.upper()) + '.').strip(), _ph=full))
    else:
        frames = g['frames'][:]
        rnd.shuffle(frames)
        for i in range(PER_EX):
            v = voices[i % len(voices)]; lang = kk.VOICES[v][1]
            f = frames[i % len(frames)]
            k = f.count('{code}') or 1
            codes = []
            while len(codes) < k:
                c = code_from(rnd.choice(g['patterns']), rnd, g.get('abc') or ABC)
                if c not in codes:
                    codes.append(c)
            bits = f.split('{code}')
            t = ''.join(b + (codes[j] if j < len(codes) else '') for j, b in enumerate(bits))
            def full(slow, f=f, codes=codes, lang=lang):
                return frame_ph(f, [code_ph(c, g.get('say', 'num'), slow, lang) for c in codes], lang)
            out.append(dict(v=v, a=[re.sub(r'[^A-Z0-9]', '', c.upper()) for c in codes], s=codes, t=re.sub(r'\s+', ' ', t).strip(), _ph=full))
    for i, it in enumerate(out):
        p = it.pop('_ph')
        kk.save_mp3(kk.say(p(False), it['v'], 0.95), f'{OUT}/{slug}/{i}.mp3')
        kk.save_mp3(kk.say(p(True), it['v'], 0.82), f'{OUT}/{slug}/{i}s.mp3')
        it['f'] = i
    print('items', slug, len(out), flush=True)
    return out

def main():
    exs = {k: v for k, v in exercises().items() if v.get('type') == 'spell'}
    if want('clips'):
        clips()
    man_path = 'practice/spell-audio.js'
    old = {}
    if os.path.exists(man_path):
        txt = open(man_path).read()
        old = json.loads(txt[txt.index('{'):txt.rindex('}') + 1]).get('items', {})
    its = dict(old)
    for slug, ex in exs.items():
        if ex['gen']['kind'] in ('codes', 'calls', 'names') and want(slug):
            its[slug] = items(slug, ex)
    man = {
        'base': 'audio/spell/',
        'voices': [{'id': v, 'name': kk.VOICES[v][2], 'accent': kk.VOICES[v][3]} for v in CLIP_VOICES],
        'items': its,
    }
    with open(man_path, 'w') as fh:
        fh.write('/* Recorded voices for the Listen-and-write exercises. GENERATED by tools/audio/build_spell.py, do not edit by hand.\n'
                 '   voices: clip sets for letters and numbers (audio/spell/<voice>/<a..z|0..100>.mp3).\n'
                 '   items[slug]: whole recorded sentences, f = file number (audio/spell/<slug>/<f>.mp3, slow = <f>s.mp3), v = voice,\n'
                 '   a = answers, s = how the answer is shown, t = what was said. */\n'
                 'window.SPELL_AUDIO = ' + json.dumps(man, ensure_ascii=False, separators=(',', ':')) + ';\n')

if __name__ == '__main__':
    main()
