# J1 Reel audio assets

Generated locally by `pnpm audio:j1:reel`.

- `hook.wav`, `evidence.wav`, `matrix.wav`, `review.wav`, `local.wav`, `preview.wav`: independent Pocket TTS segments.
- `pause.wav`: generated 160 ms silence inserted between narration segments.
- `voice.wav`: concatenated and mastered narration used by Remotion.
- `voice-loudnorm.txt`: EBU R128 measurement report, generated during the build.
- `concat.txt`: temporary FFmpeg concat manifest.

The files are reproducible build artefacts and are intentionally not committed. Do not mark the audio as accepted until a human has listened to every segment and the full master.
