"""Recorded voices for digital-lesson listening blocks that had only the browser voice (12 Dec 2026).
Run from the repo root:  python tools/audio/build_lessons.py   (see kk.py for the model files)
For each block below it writes digital/lessons/<lesson>/<file>.mp3 and adds  tts: "<file>.mp3"  to the block in
digital/lessons/<lesson>.js. lesson.js plays the file and falls back to the browser voice if it can't load.
A segment is (voice, text, pause after in seconds). Single capital letters are read as letter names."""
import os, re, subprocess, json, sys
sys.path.insert(0, os.path.dirname(__file__))
import kk
import numpy as np

def blocks(lesson):
    js = ("global.window={};require('./digital/lessons/%s.js');const L=window.LESSONS['%s'];let n=0,o={};"
          "L.parts.forEach(p=>p.blocks.forEach(b=>{n++;o['b'+n]=b;}));console.log(JSON.stringify(o))") % (lesson, lesson)
    return json.loads(subprocess.check_output(['node', '-e', js]))

def sentences(text):
    return [s.strip() for s in re.findall(r'[^.!?]+[.!?]+["”]?', text) if s.strip()]

def spelled(lang, text):
    """dictation: every comma becomes a full stop, so each letter gets its own short pause"""
    return kk.ph(text, lang).replace(',', '.')

def render(segs, path, speed=0.92):
    parts = []
    for voice, text, pause, *opt in segs:
        lang = kk.VOICES[voice][1]
        p = spelled(lang, text) if opt and opt[0] == 'spell' else kk.ph(text, lang)
        parts.append(kk.say(p, voice, speed))
        parts.append(kk.silence(pause))
    kk.save_mp3(np.concatenate(parts), path, 48)

def plan_dispatch(B):
    P = {}
    # b8: one person reads the report, a pause after each sentence
    P['b8'] = [('emma', s, 0.7) for s in sentences(B['b8']['text'])]
    # b16: ten letters
    t = B['b16']['text']
    P['b16'] = [('emma', s, 0.35 if s.startswith('Number') else 1.4) for s in sentences(t)]
    # b18: dictation, item number then the spelling with pauses
    seg = []
    for m in re.finditer(r'(One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten)\. (.*?)(?= (?:One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten)\. |$)', B['b18']['text']):
        seg.append(('george', m.group(1) + '.', 0.5))
        seg.append(('george', m.group(2), 2.5, 'spell'))
    P['b18'] = seg
    # b27: three callers, a different person each time
    seg = []
    callers = ['bella', 'michael', 'heart']
    for i, m in enumerate(re.finditer(r'(Call \w+\.) (.*?)(?= Call \w+\.|$)', B['b27']['text'])):
        seg.append(('emma', m.group(1), 0.6))
        body = m.group(2).replace('4471', 'forty-four seventy-one').replace('4472', 'forty-four seventy-two')
        for s in sentences(body):
            seg.append((callers[i], s, 0.45, 'spell') if re.search(r'\b[A-Z],', s) else (callers[i], s, 0.45))
        seg[-1] = seg[-1][:2] + (2.0,) + seg[-1][3:]
    P['b27'] = seg
    # b38: the warehouse calls three times (the same man)
    seg = []
    for m in re.finditer(r'(Call \w+\.) (.*?)(?= Call \w+\.|$)', B['b38']['text']):
        seg.append(('emma', m.group(1), 0.6))
        for s in sentences(m.group(2).replace('15:00', 'fifteen hundred')):
            seg.append(('fenrir', s, 0.5))
        seg[-1] = seg[-1][:2] + (2.0,)
    P['b38'] = seg
    return P

PLANS = {'dispatch-desk': plan_dispatch}

def main():
    for lesson, plan in PLANS.items():
        B = blocks(lesson)
        src_path = f'digital/lessons/{lesson}.js'
        src = open(src_path).read()
        for bid, segs in plan(B).items():
            b = B[bid]
            fn = f'voice-{bid}.mp3'
            render(segs, f'digital/lessons/{lesson}/{fn}')
            if not b.get('tts'):
                key = '{ type: "listen", title: ' + json.dumps(b['title'], ensure_ascii=False)
                assert src.count(key) == 1, (bid, key)
                src = src.replace(key, key + ', tts: "' + fn + '"')
            print(lesson, bid, fn, flush=True)
        open(src_path, 'w').write(src)

if __name__ == '__main__':
    main()
