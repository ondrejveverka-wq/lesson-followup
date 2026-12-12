"""Shared Kokoro helpers for the recorded voices (12 Dec 2026).
Kokoro-82M is an open text-to-speech model that runs offline. Model files (not in the repo, ~350 MB):
  https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
  https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
  pip install kokoro-onnx soundfile ; set KOKORO_DIR to the folder with both files (default /tmp/kdl). Needs ffmpeg.
Lone letters are spoken from fixed phonemes, so "A" is always "ay" and never "uh"."""
import os, re, subprocess, tempfile
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

D = os.environ.get('KOKORO_DIR', '/tmp/kdl')
K = Kokoro(os.path.join(D, 'kokoro-v1.0.onnx'), os.path.join(D, 'voices-v1.0.bin'))
SR = 24000

# voice id on the site -> Kokoro voice, language, name shown to the student
VOICES = {
    'emma':    ('bf_emma', 'en-gb', 'Emma', 'British'),
    'george':  ('bm_george', 'en-gb', 'George', 'British'),
    'heart':   ('af_heart', 'en-us', 'Grace', 'American'),
    'michael': ('am_michael', 'en-us', 'Michael', 'American'),
    'bella':   ('af_bella', 'en-us', 'Bella', 'American'),
    'fenrir':  ('am_fenrir', 'en-us', 'Frank', 'American'),
}

_cache = {}
def ph(text, lang):
    """phonemes for plain text; single capital letters are read as letter names"""
    out = []
    for part in re.split(r'(\b[A-Z]\b)', text):
        if not part:
            continue
        if re.fullmatch(r'[A-Z]', part):
            out.append(letter(part, lang))
        elif re.fullmatch(r'[\s,.;:!?]+', part):
            out.append(part.strip() if part.strip() else ' ')
        else:
            key = (part, lang)
            if key not in _cache:
                _cache[key] = K.tokenizer.phonemize(part, lang)
            lead = re.match(r'^\s*([,.;:!?]*)\s*', part).group(1)
            out.append((' ' + lead + ' ' if lead else ' ') + _cache[key] + ' ')
    s = ''.join(out)
    s = re.sub(r'\s+([,.;:!?])', r'\1', s)
    return re.sub(r'\s+', ' ', s).strip()

def letter(c, lang):
    return K.tokenizer.phonemize(c, lang)

def number(n, lang):
    return K.tokenizer.phonemize(str(n), lang)

def say(phonemes, voice, speed=1.0):
    kv, lang = VOICES[voice][0], VOICES[voice][1]
    a, sr = K.create(phonemes, voice=kv, speed=speed, lang=lang, is_phonemes=True)
    return a

def silence(sec):
    return np.zeros(int(SR * sec), dtype=np.float32)

def save_mp3(audio, path, kbps=40):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    pad = silence(0.08)
    audio = np.concatenate([pad, audio, pad])
    with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as t:
        sf.write(t.name, audio, SR)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', t.name, '-ac', '1', '-ar', str(SR),
                    '-codec:a', 'libmp3lame', '-b:a', f'{kbps}k', path], check=True)
    os.unlink(t.name)
