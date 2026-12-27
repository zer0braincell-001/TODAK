#!/usr/bin/env bash
# Membangun ulang semua gambar dari todak.px.js. Butuh Node 22.18+ dan git.
# Pakai: bash alat/gambar.sh          bangun dan bandingkan saja
#        bash alat/gambar.sh salin    bangun lalu timpa sprites/
set -euo pipefail
cd "$(dirname "$0")/.."; AKAR="$PWD"; PXL="${PXL:-$AKAR/.pxl}"; VERSI=21fee41f7ecce00bc868d7567f24ffd0f3acc8fa
if [ ! -d "$PXL" ]; then git clone -q https://github.com/crsolver/claude-pxl.git "$PXL"; git -C "$PXL" checkout -q "$VERSI"; fi
OUT="$AKAR/.pxl-out"; (cd "$PXL" && node bin/pxl.js build "$AKAR/todak.px.js" --out "$OUT" --no-preview)
beda=0; for f in sprites/*.png; do n=$(basename "$f"); for d in "$OUT" "$OUT/scenes" "$OUT/sprites"; do [ -f "$d/$n" ] || continue; if ! cmp -s "$f" "$d/$n"; then echo "berubah: $n"; beda=$((beda+1)); [ "${1:-}" = salin ] && cp "$d/$n" "$f"; fi; continue 2; done; echo "tidak ada di hasil build: $n"; done
echo "$beda gambar berbeda dari sprites/"
