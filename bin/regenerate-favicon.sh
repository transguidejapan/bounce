#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
SOURCE_SVG="$ROOT_DIR/assets/images/logo.svg"
OUTPUT_ICO="$ROOT_DIR/favicon.ico"
TMP_PNG="$(mktemp /tmp/transguide-favicon.XXXXXX.png)"

cleanup() {
	rm -f "$TMP_PNG"
}

trap cleanup EXIT

rsvg-convert -w 256 -h 256 "$SOURCE_SVG" > "$TMP_PNG"
magick "$TMP_PNG" -background none -define icon:auto-resize=16,32,48,64,128,256 "$OUTPUT_ICO"

echo "Wrote $OUTPUT_ICO"
