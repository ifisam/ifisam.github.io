#!/bin/sh
# Prints the English and German CV pages to PDF with headless Chrome.
# Run it after changing _data/cv or _data/cv_de, while the site is running locally:
#
#   bundle exec jekyll serve          # in one terminal
#   sh scripts/build-cv-pdf.sh        # in another
#
# Optional: pass the local site address, e.g.  sh scripts/build-cv-pdf.sh http://localhost:4002
set -e

BASE="${1:-http://localhost:4000}"
OUT="$(cd "$(dirname "$0")/.." && pwd)/assets/cv"

for app in "Google Chrome" "Google Chrome Canary" "Chromium" "Brave Browser"; do
  if [ -x "/Applications/$app.app/Contents/MacOS/$app" ]; then
    CHROME="/Applications/$app.app/Contents/MacOS/$app"
    break
  fi
done
CHROME="${CHROME:-$(command -v google-chrome || command -v chromium || true)}"
if [ -z "$CHROME" ]; then
  echo "No Chrome or Chromium found." >&2
  exit 1
fi

mkdir -p "$OUT"
print() {
  "$CHROME" --headless=new --disable-gpu --no-pdf-header-footer --run-all-compositor-stages-before-draw \
    --virtual-time-budget=3000 --print-to-pdf="$OUT/$2" "$BASE$1" 2>/dev/null
  echo "Wrote assets/cv/$2"
}
print /cv iftakharul-islam-cv.pdf
print /de/cv iftakharul-islam-lebenslauf.pdf
