# J1 Reel — quality gate

**Status: SOURCE PACK WRITTEN. Audio generation, render and listening QA are pending. Do not mark as published-ready until every gate is completed.**

## Technical
- [ ] `pnpm install` completes successfully.
- [ ] `pnpm typecheck` passes after the measured timing file exists.
- [ ] Remotion composition appears as `J1-Reel`.
- [ ] H.264 MP4, 1080×1920, 30 fps, yuv420p.
- [ ] Audio AAC, 48 kHz.
- [ ] Duration does not exceed 30 seconds.
- [ ] Every segment WAV and `voice.wav` exists after audio build.
- [ ] `timing.generated.ts` contains ffprobe-measured segment offsets, not the checked-in fallback values.
- [ ] No black frames, missing assets or font substitution issues.

## Audio
- [ ] Listen to every individual segment and the complete master WAV.
- [ ] Natural English pronunciation and pacing; no clipped consonants.
- [ ] Segment boundaries and 160 ms pauses sound natural.
- [ ] No TTS artifacts, distortion or abrupt edits.
- [ ] Approximately −14 LUFS integrated; true peak ≤ −1 dBTP.
- [ ] Voiceover only; no music or ambience.

## Editorial / factual
- [ ] Hook readable within first second.
- [ ] No fabricated app interface or implied customer result.
- [ ] England reference profile is visible/readable.
- [ ] No certification, legal-advice or compliance-guarantee language.
- [ ] “Technical preview / synthetic data only” warning is legible.
- [ ] CTA points only to the evaluation product overview.
- [ ] Captions match the final audio exactly.

## Measured results
| Metric | Result |
|---|---|
| Runtime | Pending |
| Integrated loudness | Pending |
| True peak | Pending |
| Full listening check | Pending |
| Phone-size visual check | Pending |
