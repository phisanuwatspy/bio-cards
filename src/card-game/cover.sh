#!/bin/sh
# ถ่ายภาพปกกับไอคอนจาก cover.html (ต้องมี Microsoft Edge หรือ Chrome และต่อเน็ตเพื่อโหลดฟอนต์)
set -e
cd "$(dirname "$0")/../.."
B="/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"; [ -x "$B" ] || B="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
# หาพอร์ตว่างเอง ถ้าใช้เลขตายตัวแล้วชนกับเซิร์ฟเวอร์อื่น จะได้ภาพจากหน้าของเซิร์ฟเวอร์นั้นแทน
W=$(python3 -c "import socket;s=socket.socket();s.bind(('127.0.0.1',0));print(s.getsockname()[1])")
T=$(mktemp -d); python3 -m http.server "$W" --bind 127.0.0.1 >/dev/null 2>&1 & P=$!; trap 'kill $P; rm -rf "$T"' EXIT; sleep 1; kill -0 $P
shot(){ "$B" --headless=new --user-data-dir="$T/p$1" --no-first-run --hide-scrollbars --force-device-scale-factor="$4" --window-size="$2" --virtual-time-budget=8000 --screenshot="$T/$1.png" "http://127.0.0.1:$W/src/card-game/cover.html$3" >/dev/null 2>&1; }
shot og 1200,630 "" 1 & A=$!; shot ic 512,512 "#icon" 1 & C=$!; wait $A; wait $C
sips -s format jpeg -s formatOptions 88 "$T/og.png" --out card-game/cover.jpg >/dev/null
for n in 180 192; do sips -z $n $n "$T/ic.png" --out card-game/icon-$n.png >/dev/null; done
sips -g pixelWidth -g pixelHeight card-game/cover.jpg card-game/icon-192.png; ls -l card-game/cover.jpg card-game/icon-*.png
