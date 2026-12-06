#!/usr/bin/env bash
# Print an HTML CV to PDF with headless Chrome.
# Usage: print_pdf.sh <input.html> <output.pdf>
set -euo pipefail

if [[ $# -ne 2 ]]; then
  echo "usage: print_pdf.sh <input.html> <output.pdf>" >&2
  exit 2
fi

input=$1
output=$2

if [[ ! -f "$input" ]]; then
  echo "error: $input not found" >&2
  exit 1
fi

chrome=""
for candidate in \
  "${CHROME:-}" \
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  "$(command -v google-chrome 2>/dev/null || true)" \
  "$(command -v chromium 2>/dev/null || true)"; do
  if [[ -n "$candidate" && -x "$candidate" ]]; then
    chrome=$candidate
    break
  fi
done

if [[ -z "$chrome" ]]; then
  echo "error: Chrome not found. Install Google Chrome or set CHROME=/path/to/chrome" >&2
  exit 1
fi

abs_input="$(cd "$(dirname "$input")" && pwd)/$(basename "$input")"
mkdir -p "$(dirname "$output")"
rm -f "$output"

# The time budget lets web fonts and icons load before printing.
"$chrome" --headless --disable-gpu --no-pdf-header-footer \
  --virtual-time-budget=15000 \
  --print-to-pdf="$output" "file://$abs_input" >/dev/null 2>&1

if [[ ! -s "$output" ]]; then
  echo "error: Chrome did not write $output" >&2
  exit 1
fi

echo "wrote $output ($(du -k "$output" | cut -f1) KB)"
