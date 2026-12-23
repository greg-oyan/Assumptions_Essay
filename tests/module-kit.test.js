const assert = require("node:assert/strict");
const { test } = require("node:test");
const {
  validateAssumptionModule, buildModuleFromKit, registerAssumptionModule, getAssumptionModules
} = require("../module-kit");
const { connectRoomMode } = require("../room-mode");

function sampleModule(status = "proposed") {
  return {
    id: `sample-${status}`,
    title: "Sample module",
    picture: {
      url: "assets/images/lascaux-painting.jpg",
      alt: "Cave painting with large animals",
      title: "Lascaux photograph",
      credit: "Prof saxx",
      license: "CC BY-SA 3.0 Unported",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Lascaux_painting.jpg"
    },
    question: { prompt: "Sample question: what caught your eye first?", options: { color: "Color", shape: "Shape", texture: "Texture" } },
    evidence: ["Sample evidence paragraph."],
    turn: "Sample closing line.",
    sources: [{
      title: "Commons file record",
      url: "https://commons.wikimedia.org/wiki/File:Lascaux_painting.jpg",
      note: "Photo source for this sample."
    }],
    status
  };
}

test("module kit validates content and builds the essay renderer's data shape", () => {
  const sample = sampleModule("published");
  assert.deepEqual(validateAssumptionModule(sample), []);
  assert.deepEqual(buildModuleFromKit(sample), {
    id: sample.id, title: sample.title, status: "published", question: sample.question,
    image: sample.picture, sections: [{ title: "Evidence", body: sample.evidence }],
    closingLine: sample.turn, sources: sample.sources
  });
  for (const change of [
    { id: "caves" }, { id: "bad id" }, { status: "draft" }, { evidence: [] },
    { question: { prompt: "Sample", options: { one: "One" } } },
    { sources: [{ title: "Unsafe", url: "javascript:alert(1)", note: "Test" }] },
    { picture: { ...sample.picture, url: "assets/../person.jpg" } },
    { picture: { ...sample.picture, fallback: "https://example.test/pic.jpg" } }
  ]) {
    assert.ok(validateAssumptionModule({ ...sample, ...change }).length);
    assert.throws(() => buildModuleFromKit({ ...sample, ...change }), TypeError);
  }
});

test("the registry is empty by default and proposed modules require explicit opt-in", () => {
  assert.deepEqual(getAssumptionModules(), []);
  registerAssumptionModule(sampleModule());
  assert.deepEqual(getAssumptionModules(), []);
  registerAssumptionModule(sampleModule("published"));
  assert.deepEqual(getAssumptionModules().map(({ id }) => id), ["sample-published"]);
  assert.deepEqual(getAssumptionModules({ includeProposed: true }).map(({ id }) => id), ["sample-proposed", "sample-published"]);
  assert.throws(() => registerAssumptionModule(sampleModule()), /already registered/);
});

test("room adapter calls only an explicitly configured client with a valid room ID", async () => {
  const calls = [];
  const client = { joinRoom: (data) => calls.push(data) };
  assert.equal(await connectRoomMode({ client }), "off");
  assert.equal(await connectRoomMode({ config: false, search: "?room=demo", client }), "off");
  assert.equal(await connectRoomMode({ search: "?room=bad%20id", client }), "invalid");
  assert.equal(await connectRoomMode({ search: "?room=demo" }), "unavailable");
  assert.deepEqual(calls, []);
  assert.equal(await connectRoomMode({ config: { enabled: true, roomId: "other" }, search: "?room=demo", client }), "joined");
  assert.deepEqual(calls, [{ roomId: "demo" }]);
  assert.equal(await connectRoomMode({ search: "?room=demo", client: { joinRoom() { throw Error(); } } }), "unavailable");
});
