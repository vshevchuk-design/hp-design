#!/bin/bash
# shot.sh <set> <slug> <state> <width> <out.png> [height] — headless screenshot of a built mockup (set = arm-admin | advisor | analytics | settings; server at the repo root on :8791)
d=$(mktemp -d); w=$4; h=${6:-1400}; b="http://localhost:8791/exports/page-mockups"
u="$b/$1/$2.html#state=$3"; if [ "$w" -lt 500 ]; then u="$b/arm-admin/src/frame.html?w=$w&h=$h&u=../$1/$2.html%23state=$3"; fi
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --user-data-dir="$d" --window-size=$([ "$w" -lt 500 ] && echo 500 || echo $w),$h --virtual-time-budget=3000 --screenshot="$5" "$u" >/dev/null 2>&1; rm -rf "$d"; ls -la "$5"
