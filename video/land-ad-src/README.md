Fictional land ad (Remotion, 1080x1920, 30 fps, composition "M", entry src/index.tsx).
Needs: Thmanyah Sans woff2 (Medium, Bold, Black) in public/fonts (not included, licence), plus public/re/vo.wav and public/re/music.wav, made from vo_raw.mp3 and music.mp3:
- vo.wav: ffmpeg -i vo_raw.mp3 -af "volume=3dB,alimiter=limit=0.85:level=false:attack=3:release=80" -ar 48000 vo.wav
- music.wav: 6.5-28.825 s (first 2.95 s at 1.7x) crossfaded 60 ms into 43.165-52.4 s.
Render with --gl=swangle.
