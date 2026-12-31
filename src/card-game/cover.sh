#!/bin/sh
# ถ่ายภาพปกกับไอคอนจาก cover.html (ต้องมี Microsoft Edge หรือ Chrome และต่อเน็ตเพื่อโหลดฟอนต์)
set -e
cd "$(dirname "$0")/../.."
B="/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"; [ -x "$B" ] || B="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
T=$(mktemp -d); python3 -m http.server 8799 --bind 127.0.0.1 >/dev/null 2>&1 & P=$!; trap 'kill $P; rm -rf "$T"' EXIT; sleep 1
shot(){ "$B" --headless=new --user-data-dir="$T/p$1" --no-first-run --hide-scrollbars --force-device-scale-factor="$4" --window-size="$2" --virtual-time-budget=8000 --screenshot="$T/$1.png" "http://127.0.0.1:8799/src/card-game/cover.html$3" >/dev/null 2>&1; }
shot og 1200,630 "" 1 & A=$!; shot ic 512,512 "#icon" 1 & C=$!; wait $A; wait $C
sips -s format jpeg -s formatOptions 88 "$T/og.png" --out card-game/cover.jpg >/dev/null
for n in 180 192; do sips -z $n $n "$T/ic.png" --out card-game/icon-$n.png >/dev/null; done
sips -g pixelWidth -g pixelHeight card-game/cover.jpg card-game/icon-192.png; ls -l card-game/cover.jpg card-game/icon-*.png
