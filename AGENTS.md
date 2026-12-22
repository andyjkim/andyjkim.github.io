# AGENTS.md

Rules for working on this site (static GitHub Pages site, andyjkim.com).

## Design

- Keep it minimal: no new sections, effects, or animations unless explicitly asked.
- Dark theme only, driven by the `:root` variables in `assets/css/main.css`.
- One accent colour only: `--accent` (#7c9cff). Never add a second accent.

## Workflow

- Preview changes before committing (e.g. `python -m http.server 8000` in the repo root, or open `index.html` directly).
- Commit, then run `git push` as a separate command.