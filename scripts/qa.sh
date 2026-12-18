#!/usr/bin/env bash
set -euo pipefail
DAY="${1:?Usage: bash scripts/qa.sh J1}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
for f in reel short; do
  FILE="out/$DAY-$f.mp4"
  test -s "$FILE" || { echo "Missing $FILE" >&2; exit 1; }
  if [ "$f" = "reel" ]; then MAX=30; else MAX=25; fi
  echo "=== $FILE ==="
  VIDEO_META="$(ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,width,height,r_frame_rate,pix_fmt -of default=noprint_wrappers=1 "$FILE")"
  AUDIO_META="$(ffprobe -v error -select_streams a:0 -show_entries stream=codec_name,sample_rate,channels -of default=noprint_wrappers=1 "$FILE")"
  DURATION="$(ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$FILE")"
  printf '%s\n%s\nDuration: %ss\n' "$VIDEO_META" "$AUDIO_META" "$DURATION"
  echo "$VIDEO_META" | grep -q 'codec_name=h264' || { echo "Expected H.264 video" >&2; exit 1; }
  echo "$VIDEO_META" | grep -q 'width=1080' || { echo "Expected 1080 width" >&2; exit 1; }
  echo "$VIDEO_META" | grep -q 'height=1920' || { echo "Expected 1920 height" >&2; exit 1; }
  echo "$VIDEO_META" | grep -q 'r_frame_rate=30/1' || { echo "Expected 30 fps" >&2; exit 1; }
  echo "$VIDEO_META" | grep -q 'pix_fmt=yuv420p' || { echo "Expected yuv420p" >&2; exit 1; }
  echo "$AUDIO_META" | grep -q 'codec_name=aac' || { echo "Expected AAC audio" >&2; exit 1; }
  echo "$AUDIO_META" | grep -q 'sample_rate=48000' || { echo "Expected 48 kHz audio" >&2; exit 1; }
  awk -v d="$DURATION" -v m="$MAX" 'BEGIN { exit !(d <= m) }' || { echo "Runtime exceeds $MAX seconds" >&2; exit 1; }
  ffmpeg -hide_banner -i "$FILE" -af ebur128=peak=true -f null - 2>&1 | tail -n 18
done
echo "Automated media probes passed. Manual full playback, captions, loudness review and phone-size visual QA remain mandatory."
