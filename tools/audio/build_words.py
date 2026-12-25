"""Recorded voice for the Word Drill (practice/drill.js): one short mp3 per word, practice/audio/words/<slug>.mp3.
slug = the word in lower case, every run of other characters turned into '-' (same rule as drill.js, function wslug).
Word list: node tools/drill/gen.js --words /tmp/dw.json   Needs the Kokoro files, see kk.py. Run: python3 tools/audio/build_words.py /tmp/dw.json"""
import json, re, sys, os
sys.path.insert(0, os.path.dirname(__file__))
import kk
words = json.load(open(sys.argv[1]))
out = os.path.join(os.path.dirname(__file__), '..', '..', 'practice', 'audio', 'words')
n = 0
for w in words:
    slug = re.sub(r'[^a-z0-9]+', '-', w.lower()).strip('-')
    path = os.path.join(out, slug + '.mp3')
    if not slug or os.path.exists(path):
        continue
    a = kk.say(kk.ph(w, 'en-gb'), 'emma', 0.9)
    kk.save_mp3(a, path, 32)
    n += 1
print(n, 'words recorded')
