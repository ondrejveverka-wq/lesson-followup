"""Recorded voice for the lesson "Beyond Christmas: Four Mystery Holidays" (15 Dec 2026).
Run from the repo root:  python tools/audio/build_christmas.py   (see kk.py for the model files)
Writes digital/lessons/beyond-christmas/mystery-all.mp3 (intro + four descriptions) and mystery-a..d.mp3 (one each)."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
import kk
import numpy as np

OUT = 'digital/lessons/beyond-christmas'
INTRO = "Four mystery holidays from around the world. Can you guess which is which?"
T = {
 'a': ("Mystery holiday number one.", "It lasts eight nights, and it begins with a story about a tiny jar of oil. More than two thousand years ago, a small group of fighters won back their temple in Jerusalem. They found oil for just one day, but the lamp kept burning for eight. Today, families light one more candle each night on a special candleholder with nine branches. They eat food fried in oil, like potato pancakes and jelly doughnuts, and children spin a four-sided top and play for chocolate coins."),
 'b': ("Mystery holiday number two.", "Across India, millions of tiny clay lamps are lit in doorways and windows. This festival lasts five days, usually in October or November. Families clean their homes from top to bottom to welcome Lakshmi, the goddess of wealth. They draw colourful patterns on the floor with coloured powder or rice flour, and they share sweets with their neighbours. For many Hindus, it remembers Prince Rama coming home. Sikhs and Jains celebrate it too, with their own stories."),
 'c': ("Mystery holiday number three.", "For one whole month, hundreds of millions of people eat and drink nothing between sunrise and sunset. Then, one evening, someone searches the sky for the new moon. If it appears, the fast is over, and tomorrow is a holiday! People put on their best clothes and pray together, often outdoors. Before the prayer, every family that can afford it must give food or money to people in need, so that everyone can celebrate. Then come the sweets. In some countries, this holiday is nicknamed the Sugar Feast. People greet each other with a short phrase that means, blessed festival."),
 'd': ("Mystery holiday number four.", "In this country, only about one person in a hundred is Christian, yet this is the biggest family holiday of the year, and it is not Christmas. At midnight on December thirty-first, temples ring their giant bells one hundred and eight times, once for each human desire that can cause suffering. On January first, families share a feast packed into beautiful boxes, where every dish means good luck, and children receive money in decorated envelopes. And Christmas? There, it's a date night, with strawberry cake and fried chicken!"),
}
V, LANG = 'emma', 'en-gb'

def clip(text, pause):
    return [kk.say(kk.ph(text, LANG), V, 0.92), kk.silence(pause)]

def render(parts, path):
    kk.save_mp3(np.concatenate(parts), path, 48)

os.makedirs(OUT, exist_ok=True)
allp = clip(INTRO, 2.0)
for k, (head, body) in T.items():
    allp += clip(head, 0.8) + clip(body, 2.0)
    render(clip(head, 0.8) + clip(body, 0.5), f'{OUT}/mystery-{k}.mp3')
render(allp[:-1], f'{OUT}/mystery-all.mp3')
print('done')
