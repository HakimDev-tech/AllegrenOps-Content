#!/usr/bin/env bash
set -euo pipefail
FORMAT="${1:?Usage: bash scripts/build_audio.sh J1/reel|J1/short}"
case "$FORMAT" in
  J1/reel) MAX_SECONDS=29 ;;
  J1/short) MAX_SECONDS=24 ;;
  *) echo "Unsupported format: $FORMAT" >&2; exit 2 ;;
esac
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
VOICE="$FORMAT/voiceover.txt"
OUT="public/$FORMAT"
mkdir -p "$OUT"
for bin in ffmpeg ffprobe uvx; do command -v "$bin" >/dev/null || { echo "Missing dependency: $bin" >&2; exit 1; }; done
RAW="$OUT/voice-raw.wav"
MASTER="$OUT/voice.wav"
uvx --python 3.14 pocket-tts generate --text "$(cat "$VOICE")" --voice alba --quantize --output-path "$RAW"
ffmpeg -hide_banner -y -i "$RAW" -af "loudnorm=I=-14:TP=-1:LRA=6:linear=false,aresample=48000" -c:a pcm_s16le -ar 48000 -ac 1 "$MASTER"
ffmpeg -hide_banner -i "$MASTER" -af ebur128=peak=true -f null - 2> "$OUT/voice-loudnorm.txt"
DURATION="$(ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$MASTER")"
if ! awk -v d="$DURATION" -v m="$MAX_SECONDS" 'BEGIN { exit !(d <= m) }'; then
  echo "Narration is ${DURATION}s; maximum is ${MAX_SECONDS}s. Edit voiceover.txt and regenerate. Do not time-stretch." >&2
  exit 1
fi
echo "Generated $MASTER ($DURATION seconds). Listen before rendering/publishing."
