#!/bin/sh
# Several recordings of the site in one file, with a soft double tone before each one (exam parts with five short conversations).
# Usage: tools/audio/join.sh five-saturday listen-pancake-night-a2 listen-football-ankle-a2 ...   -> practice/audio/five-saturday.mp3
# The same line then goes into tools/roads/*-listenings.txt:  join: five-saturday listen-pancake-night-a2 ...
set -e
cd "$(dirname "$0")/../../practice/audio"; out=$1; shift; i=""; f=""; n=0
for x in "$@"; do
  i="$i -i $x.mp3"
  f="$f sine=f=660:d=0.18:r=44100,volume=0.5,afade=t=out:st=0.06:d=0.12[a$n];sine=f=880:d=0.3:r=44100,volume=0.5,afade=t=out:st=0.1:d=0.2,apad=pad_dur=0.9[b$n];[$n:a]aresample=44100,aformat=channel_layouts=mono,loudnorm=I=-18:TP=-2,aresample=44100,apad=pad_dur=2.2[c$n];"
  n=$((n+1))
done
k=0; l=""; while [ $k -lt $n ]; do l="$l[a$k][b$k][c$k]"; k=$((k+1)); done
ffmpeg -v error -y $i -filter_complex "$f$l""concat=n=$((n*3)):v=0:a=1[o]" -map "[o]" -ac 1 -ar 44100 -b:a 72k "$out.mp3"
ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$out.mp3"
