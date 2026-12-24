(function () {
  const registered = new Map();
  const reserved = new Set(["cover", "final", "caves", "west", "wwii-memory", "titanic", "renaissance", "constructor", "prototype"]);
  const idPattern = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
  const text = (value) => typeof value === "string" && Boolean(value.trim());
  const record = (value) => value && typeof value === "object" && !Array.isArray(value);
  const link = (value) => {
    if (!text(value)) return false;
    try { return ["http:", "https:"].includes(new URL(value).protocol); } catch { return false; }
  };
  const asset = (value) => text(value) && /^assets\/(?:[\w-]+\/)*[\w-]+\.(?:avif|gif|jpe?g|png|svg|webp)$/i.test(value);

  function validateAssumptionModule(data) {
    if (!record(data)) return ["Expected a module object."];
    const { id, title, status, picture, question, evidence, turn, sources } = data;
    const errors = [];
    if (!text(id) || !idPattern.test(id) || reserved.has(id)) errors.push("Use a unique lowercase kebab-case module id.");
    if (!text(title)) errors.push("A title is required.");
    if (!["proposed", "published"].includes(status)) errors.push("Status must be proposed or published.");
    if (!record(picture) || !asset(picture.url) || (picture.fallback !== undefined && !asset(picture.fallback)) ||
        !["alt", "title", "credit", "license"].every((key) => text(picture[key])) ||
        !link(picture.sourceUrl)) errors.push("Picture needs a local asset, alt text, title, credit, license and source URL.");
    const options = record(question?.options) ? Object.entries(question.options) : [];
    if (!text(question?.prompt) || options.length < 3 || options.length > 4 ||
        options.some(([key, label]) => !idPattern.test(key) || !text(label))) {
      errors.push("Question needs a prompt and three or four labeled options.");
    }
    if (!Array.isArray(evidence) || !evidence.length || !evidence.every(text)) errors.push("Supply at least one evidence paragraph.");
    if (!text(turn)) errors.push("A turn is required.");
    if (!Array.isArray(sources) || !sources.length || !sources.every((source) =>
      record(source) && text(source.title) && link(source.url) && text(source.note))) {
      errors.push("Supply at least one source with a title, HTTP(S) URL and note.");
    }
    return errors;
  }

  function buildModuleFromKit(data) {
    const errors = validateAssumptionModule(data);
    if (errors.length) throw new TypeError(errors.join(" "));
    const { id, title, picture, question, evidence, turn, sources, status } = structuredClone(data);
    return {
      id, title, status, question,
      image: picture,
      sections: [{ title: "Evidence", body: evidence }],
      closingLine: turn,
      sources
    };
  }

  function registerAssumptionModule(data) {
    const module = buildModuleFromKit(data);
    if (registered.has(module.id)) throw new TypeError("Module id already registered.");
    registered.set(module.id, module);
    return module.id;
  }

  function getAssumptionModules({ includeProposed = false } = {}) {
    return Array.from(registered.values(), (module) => structuredClone(module))
      .filter(({ status }) => status === "published" || includeProposed === true);
  }

  const api = { validateAssumptionModule, buildModuleFromKit, registerAssumptionModule, getAssumptionModules };
  if (typeof module === "object" && module.exports) module.exports = api;
  else window.AssumptionsModuleKit = api;
})();
