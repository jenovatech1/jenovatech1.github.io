# AGENTS.md

## Cursor Cloud specific instructions

This repo is a single, static GitHub Pages site (`jenovatech1.github.io`). It contains only `index.html`, `styles.css`, `logo.png`, and `LICENSE.md`. There is no package manager, build step, backend, database, or automated test suite — so there is nothing to install and no lint/build/test commands.

Run it in development by serving the repo root over HTTP and opening `index.html`:

- `python3 -m http.server 8000` (then open `http://localhost:8000/index.html`)

Non-obvious caveats:
- The header/card CTA links to `seedsafe-site/index.html`, `seedsafe-site/recovery.html`, and `project-feed/index.html` will 404 locally. Those are separate projects that only exist on the deployed GitHub Pages site, not in this repo — this is expected, not a bug.
- The footer copyright year is populated at runtime by an inline `<script>` that sets `#y` to the current year, so it only shows when the page is opened in a browser (not when reading the raw HTML).
- Google Fonts and some project logos load from remote CDNs; the page still renders fine offline via system-font fallbacks.
