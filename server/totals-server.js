const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { questions, isAnswer, minThreshold } = require("../first-pictures");

const defaultDataFile = path.join(__dirname, "totals-data.json");
const bodyLimit = 1024;

function loadCounts(dataFile) {
  let saved;
  try {
    saved = JSON.parse(fs.readFileSync(dataFile, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  return Object.fromEntries(Object.entries(questions).map(([id, { options }]) => [
    id, Object.fromEntries(Object.keys(options).map((option) => {
      const count = saved?.[id]?.[option] ?? 0;
      if (!Number.isSafeInteger(count) || count < 0) throw new Error("Invalid saved count");
      return [option, count];
    }))
  ]));
}

function publicTotals(counts) {
  return {
    minThreshold,
    modules: Object.fromEntries(Object.entries(counts).map(([id, options]) => {
      const totalCount = Object.values(options).reduce((total, count) => total + count, 0);
      return [id, totalCount < minThreshold
        ? { available: false }
        : { available: true, totalCount, counts: options }];
    }))
  };
}

async function parseVote(request) {
  let size = 0;
  const chunks = [];
  for await (const chunk of request) {
    size += chunk.length;
    if (size <= bodyLimit) chunks.push(chunk);
  }
  if (size > bodyLimit) return null;
  try {
    const vote = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    return vote && Object.keys(vote).length === 2 && isAnswer(vote.moduleId, vote.optionId) ? vote : null;
  } catch {
    return null;
  }
}

function createTotalsServer({ dataFile = process.env.TOTALS_DATA_FILE || defaultDataFile } = {}) {
  const counts = loadCounts(dataFile);

  return http.createServer(async (request, response) => {
    response.setHeader("Access-Control-Allow-Origin", "*");
    response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    response.setHeader("Access-Control-Allow-Headers", "Content-Type");
    response.setHeader("Cache-Control", "no-store");
    response.setHeader("Content-Type", "application/json; charset=utf-8");
    const send = (status, data) => {
      response.statusCode = status;
      response.end(data ? JSON.stringify(data) : undefined);
    };

    if (request.url?.split("?")[0] !== "/api/totals") return send(404, { error: "Not found" });
    if (request.method === "OPTIONS") return send(204);
    if (request.method === "GET") return send(200, publicTotals(counts));
    if (request.method !== "POST") {
      response.setHeader("Allow", "GET, POST, OPTIONS");
      return send(405, { error: "Method not allowed" });
    }

    let vote;
    try {
      vote = await parseVote(request);
    } catch {
      return send(400, { error: "Invalid answer" });
    }
    if (!vote) return send(400, { error: "Invalid answer" });
    const { moduleId, optionId } = vote;

    counts[moduleId][optionId]++;
    const tempFile = `${dataFile}.tmp`;
    try {
      fs.writeFileSync(tempFile, JSON.stringify(counts) + "\n", { mode: 0o600 });
      fs.renameSync(tempFile, dataFile);
    } catch {
      counts[moduleId][optionId]--;
      return send(503, { error: "Totals unavailable" });
    }
    return send(200, publicTotals(counts));
  });
}

if (require.main === module) {
  const host = process.env.HOST || "127.0.0.1";
  const port = Number(process.env.PORT || 8787);
  createTotalsServer().listen(port, host, () => {
    console.log(`Essay totals listening on ${host}:${port}`);
  });
}

module.exports = { createTotalsServer };
