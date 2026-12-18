#!/usr/bin/env bash
set -euo pipefail
COMP="${1:?Composition id required}"
OUTPUT="${2:?Output path required}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
mkdir -p "$(dirname "$OUTPUT")"
case "$COMP" in
  J1-Reel) AUDIO="J1/reel" ;;
  J1-Short) AUDIO="J1/short" ;;
  *) echo "Unsupported composition: $COMP" >&2; exit 2 ;;
esac
test -s "public/$AUDIO/voice.wav" || { echo "Missing voice.wav. Run pnpm audio:j1:reel or pnpm audio:j1:short first." >&2; exit 1; }
pnpm exec remotion render src/index.ts "$COMP" "$OUTPUT" --codec=h264 --pixel-format=yuv420p --crf=16 --x264-preset=slow --concurrency=1
ffmpeg -hide_banner -y -i "$OUTPUT" -c:v copy -af "loudnorm=I=-14:TP=-1:LRA=6:linear=false,aresample=48000" -c:a aac -b:a 256k -ar 48000 -ac 2 -movflags +faststart "${OUTPUT%.mp4}-mastered.mp4"
mv "${OUTPUT%.mp4}-mastered.mp4" "$OUTPUT"
echo "Rendered $OUTPUT. Inspect and listen to the entire file."
