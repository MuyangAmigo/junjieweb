#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../site-next"

node --version
node -e 'if (process.versions.node.split(".")[0] !== "22") process.exit(1)'
npm ci
npm run build
npm run verify:export

# Keep the browser and test dependencies outside the Pages build.
cd ../.devcontainer
npm ci
./node_modules/.bin/playwright install --with-deps --only-shell chromium
npm test
