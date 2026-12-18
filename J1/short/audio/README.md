# J1 Short audio assets

Generated locally by `pnpm audio:j1:short`.

- Independent Pocket TTS narration segments are created from `voiceover.json`.
- 150 ms pauses are inserted between segments.
- The master is concatenated, converted to 48 kHz mono PCM and loudness-normalized.
- `timing.generated.ts` is regenerated from ffprobe-measured segment durations and controls Remotion scene boundaries.

Generated WAVs and temporary manifests are ignored by Git. Full listening QA is mandatory.
