#!/usr/bin/env bash
set -euo pipefail
FORMAT="${1:?Usage: bash scripts/build_audio.sh J1/reel|J1/short}"
case "$FORMAT" in J1/reel|J1/short) ;; *) echo "Unsupported format: $FORMAT" >&2; exit 2;; esac
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
python3 scripts/build_segment_audio.py "$FORMAT"
