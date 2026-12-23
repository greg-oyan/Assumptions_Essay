# Optional anonymous totals

Totals are off by default. Readers can answer or skip each question; answers stay in browser storage unless they copy or export them. No totals requests are made without explicit configuration.

## Run locally

Use Node.js 22.12+ and Python 3. In one terminal:

```sh
node server/totals-server.js
```

In a second terminal:

```sh
npm run build
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open <http://127.0.0.1:8000/?totalsEndpoint=http%3A%2F%2F127.0.0.1%3A8787%2Fapi%2Ftotals>. Use only a totals endpoint you trust. A site operator can instead set `window.ASSUMPTIONS_CONFIG = { totalsEndpoint: "https://your-host/api/totals" }` before `app.js` runs. An explicit query parameter takes precedence.

## Self-hosting and cost

The zero-dependency process binds to `127.0.0.1:8787` by default; override with `HOST` and `PORT`. It uses `server/totals-data.json` by default or an absolute `TOTALS_DATA_FILE` path in an existing writable, persistent directory. Use **one process per file**. Keep both the file and its temporary sibling out of source control and outside the static server’s document root: serve `dist/`, not the repo root, when the totals service is running. Back up the file if you want to retain counts.

Hosting on an existing computer or server adds **$0/month** in service fees; an existing free-tier host also costs **$0/month** if it supports a continuously running Node process with persistent storage within its allowance. No service or domain is required. For an HTTPS site, put the endpoint behind your existing HTTPS reverse proxy. GitHub Pages can serve the static site but cannot run the endpoint. Leave the endpoint setting unset unless you want this feature.

## API, privacy, and limitations

- `GET /api/totals` returns `minThreshold: 50` and a `modules` object keyed by module ID. Below 50 responses a module returns only `{ "available": false }`; otherwise it includes `available: true`, `totalCount`, and `counts` keyed by option ID.
- `POST /api/totals` accepts exactly `{ "moduleId": "caves", "optionId": "hunters" }` (example choice). Invalid choices or additional fields return 400. A successful POST returns the same threshold-filtered totals as GET. CORS supports cross-origin requests and sends no credentials.
- Only newly saved choices are submitted. Reloading or enabling totals after answering does not resend saved choices. Clearing answers removes them from the device but cannot retract an aggregate count. The server stores only aggregate counts, with no identifiers or request logs. If deploying behind a proxy, disable request logging if you do not need it.
- Responses are not unique-reader counts: the anonymous endpoint cannot deduplicate or prevent repeat submissions. Readers are not a random sample. Treat the totals as informal, not survey results.
