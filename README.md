# AllergenOps — Content Production Library

A reproducible Remotion production workspace for HK Labs / AllergenOps organic marketing content.

## Brand architecture
- **HK Labs** is the parent studio.
- **AllergenOps** is one product in the HK Labs portfolio.
- Product content uses the AllergenOps name; the studio credit remains HK Labs.

## First campaign pack
- `J1/reel`: vertical Instagram Reel / YouTube Short-style product story (30 fps, 1080×1920).
- `J1/short`: separate vertical short with a different hook and narrative (30 fps, 1080×1920).

These are original motion-graphic explainers, not fabricated recordings of the application. Replace designated proof moments with genuine screen recordings only when they are captured from the shipping build.

## Requirements
- Node.js 20+ and pnpm
- FFmpeg + ffprobe
- uv (for Pocket TTS)
- Python 3.14 available to uv

## Build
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
- WAV narration: `public/J1/{reel,short}/voice.wav`
- MP4 renders: `out/J1-reel.mp4`, `out/J1-short.mp4`
- Audio measurement reports: `public/J1/{reel,short}/voice-loudnorm.txt`

Generated media and renders are intentionally ignored by Git, matching the CutScript Content repository convention. The scripts reproduce them locally.

## Audio standard
Pocket TTS voice `alba`; narration only; no music or ambience. Master to 48 kHz mono PCM, approximately −14 LUFS integrated and ≤ −1 dBTP. Always listen to the complete render: a successful command is not listening QA.

## Editorial / compliance guardrails
- AllergenOps supports allergen operations records; it is not a certification, legal opinion, or compliance guarantee.
- The current documented regulatory scope is **England**. Do not imply that the product has been validated against every country's allergen laws.
- Never invent customers, testimonials, savings, adoption figures, inspection outcomes, or product UI.
- Do not imply that a printable matrix is automatically correct: ingredient data and operational records must be maintained by the business.
- Do not show personal or customer data in captured footage.
- Use genuine product footage only for product-interface claims.

See each format folder for script, storyboard, metadata and QA gates.
