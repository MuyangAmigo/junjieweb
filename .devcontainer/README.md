# Website development in Codespaces

Creation runs `bash .devcontainer/setup.sh` from the repository root. It checks
Node.js 22, runs the same install and export checks as GitHub Pages, then
installs headless Chromium and tests the language switch on the exported site.
The build needs network access for Google Fonts.

New VS Code terminals start in `site-next/`. Run `npm run dev` and open
`/junjieweb/en` on forwarded port 3000. Keep the port private.

To recheck edits from `site-next/`, run

```sh
npm run build && npm run verify:export && npm --prefix ../.devcontainer test
```

The browser test uses the latest build in `out/`. It serves that directory
on a temporary loopback port and shuts down when the check finishes.
To use an installed Chrome browser instead, set `PW_CHANNEL=chrome`.
