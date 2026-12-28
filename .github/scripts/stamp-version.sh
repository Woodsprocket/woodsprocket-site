#!/usr/bin/env bash
# Adds ?v=VERSION to every page's links to the site's own stylesheet, scripts,
# games list and shared page pieces, replacing any version already there.
# Usage: stamp-version.sh VERSION   (run from the site's root folder)
set -euo pipefail
v="${1:?version needed}"
find . -name '*.html' -not -path './.git/*' -print0 | xargs -0 sed -i -E \
  -e "s#(href=\"/style\.css)(\?v=[^\"]*)?\"#\1?v=${v}\"#g" \
  -e "s#(src=\"/more-games\.js)(\?v=[^\"]*)?\"#\1?v=${v}\"#g" \
  -e "s#(data-games=\"/games\.json)(\?v=[^\"]*)?\"#\1?v=${v}\"#g" \
  -e "s#fetch\('/(nav|footer|pledge)\.html(\?v=[^']*)?'\)#fetch('/\1.html?v=${v}')#g"
echo "Stamped version ${v}"
