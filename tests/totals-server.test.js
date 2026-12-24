const assert = require("node:assert/strict");
const { mkdtemp, readFile, rm, writeFile } = require("node:fs/promises");
const { tmpdir } = require("node:os");
const { join } = require("node:path");
const { test } = require("node:test");
const { createTotalsServer } = require("../server/totals-server");

async function start(t, saved) {
  const directory = await mkdtemp(join(tmpdir(), "essay-totals-"));
  const dataFile = join(directory, "totals.json");
  if (saved) await writeFile(dataFile, JSON.stringify(saved));
  const server = createTotalsServer({ dataFile });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    await rm(directory, { recursive: true, force: true });
  });
  const url = `http://127.0.0.1:${server.address().port}/api/totals`;
  return {
    dataFile,
    url,
    post: (vote) => fetch(url, { method: "POST", body: JSON.stringify(vote) })
  };
}

test("GET and POST omit all module counts below 50 and expose them at 50", async (t) => {
  const { dataFile, url, post } = await start(t, { caves: { hunters: 48 } });
  const before = await (await fetch(url)).json();
  assert.equal(before.minThreshold, 50);
  assert.deepEqual(before.modules.caves, { available: false });
  assert.deepEqual(before.modules.west, { available: false });
  const vote = { moduleId: "caves", optionId: "families" };
  const hidden = await post(vote);
  assert.equal(hidden.status, 200);
  assert.deepEqual((await hidden.json()).modules.caves, { available: false });

  const shown = await post(vote);
  assert.equal(shown.status, 200);
  const expected = { available: true, totalCount: 50, counts: { hunters: 48, families: 2, ritual: 0, unsure: 0 } };
  assert.deepEqual((await shown.json()).modules.caves, expected);
  assert.deepEqual((await (await fetch(url)).json()).modules.caves, expected);
  assert.deepEqual(JSON.parse(await readFile(dataFile, "utf8")).caves, expected.counts);
});

test("invalid submissions return 400 and do not create a data file", async (t) => {
  const { dataFile, url, post } = await start(t);
  for (const vote of [
    { moduleId: "nope", optionId: "hunters" },
    { moduleId: "caves", optionId: "constructor" },
    { moduleId: "__proto__", optionId: "hunters" },
    { moduleId: "caves", optionId: "hunters", extra: true },
    { moduleId: "caves" },
    null
  ]) {
    const result = await post(vote);
    assert.equal(result.status, 400);
    await result.text();
  }
  for (const body of ["{", "x".repeat(1100)]) {
    const result = await fetch(url, { method: "POST", body });
    assert.equal(result.status, 400);
    await result.text();
  }
  await assert.rejects(readFile(dataFile), { code: "ENOENT" });
});

test("an empty server supports CORS preflight and hides every count", async (t) => {
  const { url } = await start(t);
  const response = await fetch(url, { method: "OPTIONS", headers: { Origin: "https://example.test" } });
  assert.equal(response.status, 204);
  assert.equal(response.headers.get("Access-Control-Allow-Origin"), "*");
  assert.match(response.headers.get("Access-Control-Allow-Methods"), /POST/);
  assert.match(response.headers.get("Access-Control-Allow-Headers"), /Content-Type/);
  const result = await (await fetch(url)).json();
  assert.equal(Object.keys(result.modules).length, 5);
  assert.ok(Object.values(result.modules).every((entry) => !entry.available && !("counts" in entry)));
});
