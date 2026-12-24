# Assumption module kit

The original five modules remain in `app.js`. New modules can use the same essay renderer without adding a widget or changing the original text. Supply plain data to `window.AssumptionsModuleKit.registerAssumptionModule(data)` after `module-kit.js` and **before** `app.js` runs. For a real addition, put the data in a separate script and include it between those scripts in `index.html`; also copy the new script in the build command.

| Field | Shape |
| --- | --- |
| `id` | Unique lowercase kebab-case deep-link ID; the original module IDs, `cover`, and `final` are reserved |
| `title` | Nonempty plain text |
| `picture` | `{ url, alt, title, credit, license, sourceUrl }`; `url` is a local `assets/` image, `sourceUrl` is HTTP(S), and optional `fallback` is also a local asset |
| `question` | `{ prompt, options }`; options map three or four lowercase kebab-case IDs to plain-text labels |
| `evidence` | Nonempty array of plain-text paragraphs |
| `turn` | Plain-text closing line |
| `sources` | Nonempty array of `{ title, url, note }`; URLs must be HTTP(S) |
| `status` | `"proposed"` or `"published"` |

`validateAssumptionModule(data)` returns an array of validation messages (empty on success). `buildModuleFromKit(data)` maps valid data to the essay renderer's shape. Registration rejects invalid data and duplicate IDs. Published modules appear in navigation and the answers summary; their answers stay local because the optional totals server only accepts the original five module IDs.

This is a **sample schema fixture**, not a candidate or an essay addition:

```js
window.AssumptionsModuleKit.registerAssumptionModule({
  id: "sample-test-module",
  title: "Sample module",
  picture: {
    url: "assets/images/lascaux-painting.jpg",
    alt: "Cave painting with large animals",
    title: "Lascaux photograph",
    credit: "Prof saxx",
    license: "CC BY-SA 3.0 Unported",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Lascaux_painting.jpg"
  },
  question: {
    prompt: "What caught your eye first?",
    options: { color: "Color", shape: "Shape", texture: "Texture" }
  },
  evidence: ["Sample placeholder: replace with evidence supported by your sources."],
  turn: "Sample placeholder: state what the evidence changes.",
  sources: [{
    title: "Wikimedia Commons file record",
    url: "https://commons.wikimedia.org/wiki/File:Lascaux_painting.jpg",
    note: "Source and license for the sample image."
  }],
  status: "proposed"
});
```

Preview explicitly by setting `window.ASSUMPTIONS_CONFIG.includeProposedModules = true` before loading `app.js`, on a local review copy only. This is a visibility flag, not access control. Keep unapproved drafts in [candidates/](candidates/) rather than registering them in the public build. Get Greg's approval, verify sources and image rights, and only then mark a module `published`.
