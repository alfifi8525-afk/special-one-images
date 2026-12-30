#!/bin/bash
# npm install first. Needs in public/fonts: thmanyah-sans-{Medium,Bold,Black}.woff2, thmanyah-display-{Bold,Black}.woff2 (never commit fonts)
# Needs in public/fz: av.png (round group picture), plate.png (node plate.js), n{500,100,50}{f,b}.jpg 1024x466, c1.jpg c2.jpg 512x512
# n*.jpg and c*.jpg come from: python3 assets.py <photo>
set -e; mkdir -p out; B=$(find /opt/pw-browsers -name chrome-headless-shell -type f | head -1)
npx esbuild src/sfx.ts --bundle --platform=node --outfile=out/sfx.js --log-level=error; node out/sfx.js > out/sfx.json; python3 audio.py >/dev/null
ffmpeg -v error -y -i out/a_fx.wav -af "acompressor=threshold=-26dB:ratio=3:attack=4:release=140:makeup=4,volume=-1dB,alimiter=limit=0.8:level=false:attack=1:release=60" -ar 48000 out/a.wav
npx remotion bundle src/index.tsx --out-dir out/b --log=error
npx remotion render out/b M out/v.mp4 --codec h264 --crf 20 --concurrency 4 --gl=swangle --muted --overwrite --log=error --browser-executable=$B
ffmpeg -v error -y -i out/v.mp4 -i out/a.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart out/final.mp4
