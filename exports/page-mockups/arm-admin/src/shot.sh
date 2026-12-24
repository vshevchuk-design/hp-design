#!/bin/bash
# shot.sh <slug> <state> <width> <out.png> [height] — headless screenshot of a built ARM Admin mockup (needs a server at the repo root on :8791)
d=$(mktemp -d); w=$3; h=${5:-1400}
# Chrome headless can't go below 500px wide, so narrow widths render inside an iframe
u="http://localhost:8791/exports/page-mockups/arm-admin/$1.html#state=$2"
if [ "$w" -lt 500 ]; then u="http://localhost:8791/exports/page-mockups/arm-admin/src/frame.html?w=$w&h=$h&u=$1.html%23state=$2"; fi
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --user-data-dir="$d" --window-size=$([ "$w" -lt 500 ] && echo 500 || echo $w),$h --virtual-time-budget=3000 --screenshot="$4" "$u" >/dev/null 2>&1; rm -rf "$d"; ls -la "$4"
