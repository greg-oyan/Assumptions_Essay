# Assumptions_Essay

Created by [Greg Oyan](https://greg-oyan.github.io/) · [Citation](CITATION.cff)

A public writing workspace and standalone interactive essay called `What Do You See?`

The core idea: we inherit pictures of the past, then mistake the picture for the evidence.

## Purpose

This repository is set up to support the full essay process, from early notes through polished drafts. It keeps raw thinking, source material, outlines, and finished writing in separate places so the work can evolve without becoming hard to follow.

## Project Structure

- `outline/` - argument maps, section plans, and structural experiments.
- `drafts/` - working drafts of the essay.
- `notes/` - loose ideas, observations, fragments, and revision notes.
- `research/` - source notes, reading logs, and evidence summaries.
- `references/` - bibliography files and citation material.
- `assets/` - images, diagrams, or other supporting media.
- `archive/` - retired drafts and older material kept for reference.
- `license/` - licensing notes for the writing and any future supporting code.
- `docs/` - build plans, product notes, and decisions for the interactive artifact.
- `index.html`, `styles.css`, `app.js` - the static interactive essay shell.

## App

Open `index.html` in a browser to run the current essay.

The app is intentionally static and data-driven so it can ship cleanly on GitHub Pages. Each section is powered by module data in `app.js`, with source notes and image metadata kept near the content they support.

Current structure:

- Cover
- Cave Paintings
- Wild West
- WWII Contribution
- Titanic
- Renaissance
- Closing screen

## Working Method

1. Capture raw ideas in `notes/`.
2. Move stronger threads into `outline/`.
3. Track readings and evidence in `research/`.
4. Build essay versions in `drafts/`.
5. Move replaced drafts into `archive/` when they are no longer active.

## Status

Full structural pass built. Remaining work is mostly Greg's voice pass, final source polish, and the real Substack URL.

## Who It's For

The interactive essay is for readers, students, and discussion groups exploring how familiar images shape their understanding of history.

## Preview

![The What Do You See? cover with a cave painting and a Begin button](assets/social/readme-preview.png)

## Running Locally & Tests

Serve the repository with Python 3 and open <http://localhost:8000/>:

```sh
python3 -m http.server 8000
```

For development checks, use Node.js 22.12 or later and Python 3:

```sh
npm ci
npx playwright install --with-deps chromium
npm test
npm run build
npm audit --omit=dev
```

The build copies the static site to `dist/`; no server-side runtime is needed. The Playwright suite starts its own local HTTP server.

If you opt into the [anonymous totals backend](docs/TOTALS_BACKEND.md), serve `dist/` rather than the repository root so the counts file is not publicly served.

## Limits

- Some historical images and source links require an internet connection. If a remote image fails to load, the essay uses a local placeholder. The page can still be read if connectivity drops after it loads; fresh offline visits are not supported.
- Widget progress lives only in the current tab and resets on reload. First-picture answers stay in this browser by default and can be cleared from the closing screen. **Export my progress (JSON)** includes widget progress and answers; **Export my answers (JSON)** downloads just the answers. Exporting does not send progress anywhere, and imports are not supported.
