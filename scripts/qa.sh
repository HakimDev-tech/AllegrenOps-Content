#!/usr/bin/env bash
set -euo pipefail
DAY="${1:?Usage: bash scripts/qa.sh J1}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
for f in reel short; do
  FILE="out/$DAY-$f.mp4"
  test -s "$FILE" || { echo "Missing $FILE" >&2; exit 1; }
  echo "=== $FILE ==="
  ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate,sample_rate,channels -of default=noprint_wrappers=1 "$FILE"
  ffmpeg -hide_banner -i "$FILE" -af ebur128=peak=true -f null - 2>&1 | tail -n 18
done
echo "Automated probes complete. Manual full playback, captions and phone-size visual QA remain mandatory."
