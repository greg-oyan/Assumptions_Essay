# What Do You See?

What Do You See? is an interactive essay about five pictures of the past, from cave paintings to the Titanic, and how the picture can replace the evidence.

https://greg-oyan.github.io/Assumptions_Essay/

![What Do You See? interactive essay cover](docs/screenshot.png)

## What it does

- Walks through five historical case studies: Cave Paintings, Wild West, WWII Contribution, Titanic, and Renaissance.
- Prompts for your first impression before showing the evidence, then collects all five answers on a closing summary screen.
- Pairs each essay section with an interactive piece: layered cave overlays, image provenance reveals, IFOP wartime memory polls (slider, chart, and table), Titanic story eras, and a medieval timeline.
- Includes a printable [Teacher's Guide](https://greg-oyan.github.io/Assumptions_Essay/teachers.html), JSON export for answers and progress, light and dark themes, and keyboard navigation (`Ctrl/Cmd+K`, `?`).

## Why it matters

**Why it matters:** we rarely choose our mental pictures of history. This lets readers catch one of their own in the act.

## Status

- Live on GitHub Pages with all five interactive sections, the closing summary, the Teacher's Guide, and local-only browser storage working.
- Five [candidate modules](docs/candidates/README.md) are drafted and waiting on author approval before any new prose is published.
- Optional [anonymous classroom totals](docs/TOTALS_BACKEND.md) and [room mode](docs/ROOM_MODE.md) require self-hosting and are off by default.

## Run it locally

Serve the repository with Python 3 and open `http://localhost:8000/`:

```sh
git clone https://github.com/greg-oyan/Assumptions_Essay.git
cd Assumptions_Essay
python3 -m http.server 8000
```

To run the lint, unit tests, static build, audit, and Playwright suite (Node.js 22+ and Python 3):

```sh
npm ci
npx playwright install chromium
npm test
npm run build
npm audit --omit=dev
```

If you enable the optional [anonymous totals backend](docs/TOTALS_BACKEND.md), serve `dist/` rather than the repository root so the counts file is not publicly exposed.

## Limits, credits, and license

- **Limits:** Widget progress resets on reload. First-picture answers stay in your current browser and can be cleared or exported as JSON (nothing is sent anywhere; imports are not supported). One remote historical image and the external source links require an internet connection (a local fallback renders if the remote image fails), and fresh offline visits are not supported.
- **More documentation:** See [workspace structure and notes](docs/WORKSPACE.md), [image licenses and credits](licenses/README.md), and [citation metadata](CITATION.cff).
- **License:** Original written content is licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](license/CONTENT-LICENSE.md).
- **Author:** Created by [Greg Oyan](https://greg-oyan.github.io/).
