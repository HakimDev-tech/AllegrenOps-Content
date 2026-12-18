# J1 Short audio assets

Generated locally by `pnpm audio:j1:short`.

- Independent Pocket TTS narration segments are created from `voiceover.json`.
- 150 ms pauses are inserted between segments.
- The master is concatenated, converted to 48 kHz mono PCM and loudness-normalized.
- `timing.generated.ts` is regenerated from ffprobe-measured segment durations and controls Remotion scene boundaries.
- `captions.generated.srt` is generated with the same measured segment timings.
- EBU R128 results are saved to `public/J1/short/voice-loudnorm.txt`.

Generated WAVs, SRT and temporary manifests are ignored by Git. Full listening QA is mandatory.
