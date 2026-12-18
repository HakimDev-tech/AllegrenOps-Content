# AllergenOps — Content Production Library

A reproducible Remotion production workspace for HK Labs / AllergenOps organic marketing content.

## Brand architecture
- **HK Labs** is the parent studio.
- **AllergenOps** is one product in the HK Labs portfolio.
- Product content uses the AllergenOps name; the studio credit remains HK Labs.

## Current campaign pack
- `J1/reel`: original vertical Reel, 1080×1920 at 30 fps.
- `J1/short`: separate vertical Short, 1080×1920 at 30 fps.
- Each format has its own script, segmented voiceover, measured timing manifest, Remotion composition, storyboard, publication metadata and QA checklist.

## Requirements
- Node.js 20+ and pnpm
- FFmpeg + ffprobe
- uv (for Pocket TTS)
- Python 3.14 available to uv

## Build from Git Bash
```bash
pnpm install
pnpm audio:j1:reel
pnpm audio:j1:short
pnpm typecheck
pnpm render:j1:reel
pnpm render:j1:short
pnpm qa:j1
```

Outputs:
- Master narration: `public/J1/{reel,short}/voice.wav`
- Measured narration segments: `public/J1/{reel,short}/audio/*.wav`
- Frame-synchronized captions: `J1/{reel,short}/captions.generated.srt` (generated locally)
- Frame-accurate timing manifests: `J1/{reel,short}/timing.generated.ts`
- MP4 renders: `out/J1-reel.mp4`, `out/J1-short.mp4`

The voiceover source of truth is each format's `voiceover.json`. The build script synthesizes each segment separately with Pocket TTS `alba`, measures durations with ffprobe, inserts measured pauses, writes the master WAV and regenerates Remotion scene offsets. Scene changes therefore follow the actual synthesized audio, not estimated timestamps.

Generated audio and video are intentionally ignored by Git, matching the CutScript Content repository convention. The generated timing manifests remain tracked so the source compiles before the first local audio build; each audio build replaces the fallback timings with measured values.

## Audio standard
48 kHz mono PCM master; target approximately −14 LUFS integrated and true peak ≤ −1 dBTP. Narration only: no music or ambience. Listen to every segment and the complete final MP4. A successful render is not listening QA.

## Publication status
The current AllergenOps build is an evaluation-only technical preview and is **not cleared for paid distribution**. All J1 content is preview-awareness material, not a sales launch. Use synthetic data only; do not use live food-business records. Do not publish price, checkout, Lifetime, support or refund claims.

See `COMMERCIAL_STATUS.md` before publishing and each format folder for its full production and QA requirements.
