"""Records listening scripts with Google Chirp 3 HD, one voice per speaker. Meant for Google Cloud Shell,
which signs the requests with the owner's own login, so there is no key to keep anywhere.

  python3 tools/audio/build_chirp.py listen-interview-a2 [name …]     # these scripts
  python3 tools/audio/build_chirp.py --last 10                        # the last 10 of the pending drafts

Output: chirp-out/<name>.mp3. Free up to 1 million characters a month; only Chirp 3 HD voices are used.
"""
import base64, glob, io, json, os, re, shutil, subprocess, sys, urllib.request, wave

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
PROJECT = os.environ.get('CHIRP_PROJECT', 'lesson-follow-up')
VOICES = {'f1': 'Aoede', 'f2': 'Leda', 'm1': 'Charon', 'm2': 'Orus'}
SPEED = {'a1': 0.85, 'a2': 0.9, 'b1': 0.95, 'b2': 1.0, 'c1': 1.0}
RATE = 24000
LIMIT = 200_000  # characters in one run, far below the free million


def scripts():
    """name -> [(voice key, text)], in file order."""
    out, cur = {}, None
    files = sorted(glob.glob(f'{ROOT}/tools/roads/*-listenings.txt')) + sorted(glob.glob(f'{ROOT}/tools/roads/*listenings.draft'))
    for f in files:
        for line in open(f, encoding='utf-8'):
            head = re.match(r'# (\S+) \|', line)
            said = re.match(r'\S+/([fm][12]): (.+)', line)
            if head:
                cur = out.setdefault(head[1], [])
            elif said and cur is not None:
                cur.append((said[1], said[2].strip()))
    return {k: v for k, v in out.items() if v}


def say(text, voice, speed, token):
    body = {'input': {'text': text},
            'voice': {'languageCode': 'en-GB', 'name': f'en-GB-Chirp3-HD-{VOICES[voice]}'},
            'audioConfig': {'audioEncoding': 'LINEAR16', 'sampleRateHertz': RATE, 'speakingRate': speed}}
    req = urllib.request.Request('https://texttospeech.googleapis.com/v1/text:synthesize', json.dumps(body).encode(),
                                 {'Authorization': f'Bearer {token}', 'x-goog-user-project': PROJECT,
                                  'Content-Type': 'application/json'})
    with urllib.request.urlopen(req, timeout=60) as r:
        data = base64.b64decode(json.load(r)['audioContent'])
    with wave.open(io.BytesIO(data)) as w:
        return w.readframes(w.getnframes())


def silence(seconds):
    return b'\0\0' * int(RATE * seconds)


def main(args):
    everything = scripts()
    if args[:1] == ['--last']:
        pending = [n for n in everything if not os.path.exists(f'{ROOT}/practice/audio/{n}.mp3')]
        names = pending[-int(args[1]):]
    else:
        names = args
    unknown = [n for n in names if n not in everything]
    if not names or unknown:
        sys.exit(f'Unknown script: {unknown}' if unknown else __doc__)
    chars = sum(len(t) for n in names for _, t in everything[n])
    if chars > LIMIT:
        sys.exit(f'{chars} characters is more than the {LIMIT} allowed in one run.')
    token = subprocess.check_output(['gcloud', 'auth', 'print-access-token'], text=True).strip()
    os.makedirs('chirp-out', exist_ok=True)
    for name in names:
        pcm = silence(0.4)
        for voice, text in everything[name]:
            pcm += say(text, voice, SPEED[name[-2:]], token) + silence(0.45)
        path = f'chirp-out/{name}.wav'
        with wave.open(path, 'wb') as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(RATE)
            w.writeframes(pcm)
        if shutil.which('ffmpeg'):
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', path, '-af', 'loudnorm=I=-18:TP=-2', '-ar', str(RATE),
                            '-b:a', '64k', path[:-3] + 'mp3'], check=True)
            os.remove(path)
        print(name, round(len(pcm) / 2 / RATE), 's')
    print(f'{chars} characters sent')


if __name__ == '__main__':
    main(sys.argv[1:])
