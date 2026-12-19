#!/usr/bin/env bash
set -euo pipefail

# Replace with the YouTube URL you want to download
URL="https://www.youtube.com/watch?v=0sI0MbCt4f4t"

# Output directory (same folder as this script)
OUT_DIR="$(cd "$(dirname "$0")" && pwd)/downloads"
mkdir -p "$OUT_DIR"

# GitHub notes (yt-dlp#12482, #13574, #17395, #17475):
# - Old yt-dlp + android_vr often lands on legacy format 18, which 403s.
# - Prefer merged video+audio; avoid falling back to format 18.
# - web_safari can serve HLS that does not need a GVS PO token (for now).
# - Update first: pip install -U "yt-dlp[default]"
#   (or: yt-dlp --update-to nightly)
# Prefer conda/pip yt-dlp over an older /usr/local/bin copy
YT_DLP="$(command -v yt-dlp)"
if [[ -x "/Users/lukecheng/anaconda3/bin/yt-dlp" ]]; then
  YT_DLP="/Users/lukecheng/anaconda3/bin/yt-dlp"
fi

"$YT_DLP" \
  --no-update \
  --extractor-args "youtube:player_client=web_safari,web_embedded" \
  -f "bv*[ext=mp4]+ba[ext=m4a]/b[ext=mp4]/best" \
  --merge-output-format mp4 \
  -o "$OUT_DIR/%(title)s.%(ext)s" \
  "$URL"

echo "Done. File saved under: $OUT_DIR"
