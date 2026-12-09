#!/usr/bin/env bash
# Stamps assets/css and assets/js links with a content hash, so a new deploy
# can never be rendered against a browser-cached copy of the old stylesheet.
# Run before committing whenever CSS or JS changes.
set -euo pipefail
cd "$(dirname "$0")"
css=$(md5sum assets/css/temana.css | cut -c1-8)
app=$(md5sum assets/js/app.js      | cut -c1-8)
dat=$(md5sum assets/js/data.js     | cut -c1-8)
for f in *.html; do
  sed -i -E \
    -e "s#(assets/css/temana\.css)(\?v=[0-9a-f]+)?#\1?v=$css#g" \
    -e "s#(assets/js/app\.js)(\?v=[0-9a-f]+)?#\1?v=$app#g" \
    -e "s#(assets/js/data\.js)(\?v=[0-9a-f]+)?#\1?v=$dat#g" \
    "$f"
done
echo "stamped css=$css app=$app data=$dat"
