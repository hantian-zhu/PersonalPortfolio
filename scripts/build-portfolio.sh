#!/usr/bin/env bash
set -euo pipefail
mkdir -p _site
cp -R zeekr-flow _site/zeekr-flow
for mapping in 'portfolio:.' 'temu:temu' 'allianz:allianz' 'social-unlock/app:social-unlock'; do
  app="${mapping%:*}"
  target="${mapping#*:}"
  if [[ ! -f "$app/package.json" ]]; then continue; fi
  (
    cd "$app"
    if [[ -f package-lock.json ]]; then
      npm ci
    else
      npm install --no-package-lock --no-audit --no-fund
    fi
    npm run build
    test -s dist/index.html
  )
  mkdir -p "_site/$target"
  cp -R "$app/dist/." "_site/$target/"
done

node --test zangmian/tests/assessment.test.cjs
node zangmian/build.cjs _site/zangmian
test -s _site/zangmian/index.html

mkdir -p _site/space-reservation
cp space-reservation/{index.html,style.css,app.js,reservation.js} _site/space-reservation/
test -s _site/space-reservation/index.html
