#!/usr/bin/env bash
# Build the upload-ready zip for Microsoft Edge Add-ons / Chrome Web Store.
set -euo pipefail
cd "$(dirname "$0")/.."

VERSION=$(python3 -c "import json; print(json.load(open('manifest.json'))['version'])")
OUT="dist/gemini-compact-v${VERSION}.zip"
mkdir -p dist
rm -f "$OUT"

zip -r -q "$OUT" \
  manifest.json \
  content.js \
  gemini-compact.css \
  popup.html \
  popup.css \
  popup.js \
  _locales \
  icons \
  -x '*.DS_Store'

echo "Built $OUT"
unzip -l "$OUT"
