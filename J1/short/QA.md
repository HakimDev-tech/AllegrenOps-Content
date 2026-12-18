# J1 Short — QA checklist

**Status: SOURCE PACK WRITTEN. Audio generation, render and listening checks are pending.**

## Technical
- [ ] `pnpm typecheck` passes after measured timing generation.
- [ ] Composition `J1-Short` discovered by Remotion.
- [ ] H.264 / 1080×1920 / 30 fps / yuv420p.
- [ ] AAC audio at 48 kHz.
- [ ] Runtime ≤25 seconds; narration is not rushed or cut.
- [ ] Segment WAVs, master WAV and EBU R128 report exist.
- [ ] `timing.generated.ts` uses ffprobe-measured durations.

## Audio
- [ ] Listen to each segment and the complete final MP4.
- [ ] Natural pronunciation and consonant endings.
- [ ] Segment gaps sound natural; no audible edit clicks.
- [ ] Integrated loudness near −14 LUFS; true peak ≤ −1 dBTP.
- [ ] No music or ambience.

## Editorial / factual
- [ ] No fake product UI, customer proof or unsupported automatic-verification claim.
- [ ] England scope and operator responsibility are readable.
- [ ] “Technical preview / synthetic data only” warning is visible.
- [ ] Captions match the final voiceover.
- [ ] CTA links only to the evaluation product overview.

## Measurements
| Metric | Result |
|---|---|
| Runtime | Pending |
| Loudness / true peak | Pending |
| Audio listening | Pending |
| Visual phone-size inspection | Pending |
