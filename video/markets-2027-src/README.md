Before rendering:
- Fonts: put `thmanyah-sans-{Medium,Bold,Black}.woff2` in `public/fonts/`. They are not committed because the Thmanyah licence does not allow redistributing the files.
- Voice: `ffmpeg -i public/m_vo.mp3 -af "volume=16dB,alimiter=limit=0.85:level=false:attack=3:release=80" -ar 48000 public/m_vo.wav`

Render: `npx remotion render src/index.tsx M out.mp4 --gl=swangle`
