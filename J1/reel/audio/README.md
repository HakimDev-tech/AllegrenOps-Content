# J1 Reel audio assets

Generated locally by `pnpm audio:j1:reel`.

- Independent narration segments: `hook.wav`, `evidence.wav`, `matrix.wav`, `review.wav`, `local.wav`, `preview.wav`.
- `pause.wav`: generated 160 ms silence between segments.
- `voice.wav`: concatenated and mastered narration used by Remotion.
- `voice-loudnorm.txt`: EBU R128 measurement report.
- `concat.txt`: temporary FFmpeg concat manifest.
- `captions.generated.srt`: captions aligned to measured segment start/end times.

The WAVs, SRT and temporary manifest are reproducible local build artefacts and are intentionally not committed. Listen to every segment and the full master before acceptance.
