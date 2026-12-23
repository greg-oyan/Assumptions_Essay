const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const { runInNewContext } = require("node:vm");

function canonicalEssay(source) {
  const start = source.indexOf("const modules = ");
  const end = source.indexOf("const articleUrl = ");
  assert.ok(start >= 0 && end > start, "Original essay data declarations are present");
  const essay = runInNewContext(source.slice(start, end) + "\n({ modules, finalPage })");
  return JSON.stringify(essay, function (key, value) {
    // Asset locations can change independently of the published prose.
    if (key === "fallback" || key === "overlayImage" ||
        (key === "url" && Object.hasOwn(this, "alt"))) return undefined;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return Object.fromEntries(Object.entries(value).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));
    }
    return value;
  });
}

if (require.main === module && process.argv[2] === "--snapshot") {
  const payload = canonicalEssay(readFileSync(0, "utf8"));
  process.stdout.write(JSON.stringify({
    baseline: process.argv[3],
    sha256: createHash("sha256").update(payload).digest("hex"),
    essay: JSON.parse(payload)
  }, null, 2) + "\n");
} else {
  test("Greg's original essay data is byte-identical to the baseline snapshot", () => {
    const payload = canonicalEssay(readFileSync(join(__dirname, "../app.js"), "utf8"));
    const snapshot = require("./essay-text.snapshot.json");
    assert.deepEqual(JSON.parse(payload), snapshot.essay);
    assert.equal(createHash("sha256").update(payload).digest("hex"), snapshot.sha256);
  });
}
