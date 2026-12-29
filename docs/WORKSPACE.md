# Workspace Structure and Notes

Moved from the original `README.md` so the repository front page stays brief.

## Purpose

This repository supports the full essay process, from early notes through polished drafts. It keeps raw thinking, source material, outlines, and finished writing in separate places so the work can evolve without becoming hard to follow.

## Project Structure

- `outline/` - argument maps, section plans, and structural experiments.
- `drafts/` - working drafts of the essay.
- `notes/` - loose ideas, observations, fragments, and revision notes.
- `research/` - source notes, reading logs, and evidence summaries.
- `references/` - bibliography files and citation material.
- `assets/` - images, diagrams, or other supporting media.
- `archive/` - retired drafts and older material kept for reference.
- `license/` - licensing notes for the writing and any supporting code.
- `licenses/` - image license and credit manifest.
- `docs/` - build plans, product notes, and decisions for the interactive artifact.
- `index.html`, `teachers.html`, `styles.css`, `ux.css`, `app.js`, `ux.js`, `first-pictures.js`, `module-kit.js`, `room-mode.js` - the static interactive essay and Teacher's Guide.

## App Architecture

The app is intentionally static and data-driven so it can ship cleanly on GitHub Pages. Each section is powered by module data in `app.js`, with source notes and image metadata kept near the content they support.

Current sections:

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

## Who It's For

The interactive essay is for readers, students, and discussion groups exploring how familiar images shape their understanding of history.

## Additional Documentation

- [App plan](APP_PLAN.md)
- [Module kit](MODULE_KIT.md)
- [Candidate modules](candidates/README.md)
- [Anonymous totals backend](TOTALS_BACKEND.md)
- [Room mode](ROOM_MODE.md)
