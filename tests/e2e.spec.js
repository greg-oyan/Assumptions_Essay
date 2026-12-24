const { test, expect } = require("@playwright/test");
const { default: AxeBuilder } = require("@axe-core/playwright");
const { readFile, readdir, stat } = require("node:fs/promises");
const { basename, join } = require("node:path");
const imageManifest = require("../licenses/manifest.json");

test("the cover, five original sections and closing work by keyboard", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.route("https://**/*", (route) => route.abort());
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "What Do You See?", level: 1 })).toBeVisible();
  await page.keyboard.press("Tab");
  const begin = page.getByRole("button", { name: "Begin" });
  await expect(begin).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#caves$/);
  await expect(page.getByRole("heading", { name: "Cave Paintings", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Cave Paintings", exact: true })).toBeFocused();

  const family = page.getByRole("button", { name: "Family home" });
  await family.press("Enter");
  await expect(family).toHaveAttribute("aria-pressed", "true");
  await family.press("ArrowRight");
  const sacred = page.getByRole("button", { name: "Sacred space" });
  await expect(sacred).toBeFocused();
  await expect(sacred).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("[data-layer-caption]")).toContainText("reverence");

  async function jump(title, id) {
    await page.getByRole("button", { name: `Go to ${title}` }).press("Enter");
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(page.getByRole("heading", { name: title, exact: true })).toBeVisible();
  }

  await jump("Wild West", "west");
  await page.getByRole("button", { name: "Reveal provenance for this image" }).press("Enter");
  await expect(page.locator("[data-provenance-stage] li").first()).toBeVisible();
  await expect(page.getByRole("button", { name: "Show next provenance image" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "The cinematic outlaw" })).toBeVisible();

  await jump("WWII Contribution", "wwii-memory");
  await page.getByRole("slider", { name: "Choose a year in the IFOP WWII memory polling series" }).press("ArrowRight");
  await expect(page.locator("[data-wwii-year]")).toHaveText("1994");

  await jump("Titanic", "titanic");
  const story = page.getByRole("slider", { name: "Move through Titanic story eras" });
  await story.press("End");
  await expect(page.locator("[data-story-panel] .story-era")).toHaveText("2010s onward");

  await jump("Renaissance", "renaissance");
  const timeline = page.getByRole("button", { name: "The Dark Ages" });
  await expect(timeline).toHaveAttribute("aria-expanded", "false");
  await timeline.press("Space");
  await expect(timeline).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("heading", { name: "University of Bologna" })).toBeVisible();

  await page.goto("/#final");
  await expect(page.getByRole("heading", { name: "What did you notice?" })).toBeInViewport();
  await expect(page.getByRole("link", { name: "Read the article" })).toHaveAttribute("href", /substack\.com/);
  await expect(page.getByRole("link", { name: "Subscribe" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Copy link to the article" })).toBeVisible();
});

for (const width of [1440, 390]) {
  test(`essay accessibility at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.route("https://**/*", (route) => route.abort());
    await page.goto("/");
    await page.getByRole("button", { name: "Reveal provenance for this image" }).press("Enter");
    await page.getByRole("button", { name: "The Dark Ages" }).press("Enter");
    const { violations } = await new AxeBuilder({ page }).analyze();
    const failures = violations.filter(({ impact }) => impact === "serious" || impact === "critical");
    expect(failures.map(({ id, nodes }) => ({
      id,
      nodes: nodes.map(({ target, failureSummary }) => [target, failureSummary])
    }))).toEqual([]);
  });
}

test("the main heading is readable within 2.5 seconds on a throttled phone", async ({ browser, baseURL }) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2
  });
  try {
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await cdp.send("Network.enable");
    await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
    await cdp.send("Network.emulateNetworkConditions", {
      offline: false,
      latency: 150,
      downloadThroughput: 1_600_000 / 8,
      uploadThroughput: 750_000 / 8,
      connectionType: "cellular4g"
    });
    await page.goto(baseURL, { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { name: "What Do You See?", level: 1 })).toBeInViewport();
    await page.waitForFunction(() => performance.getEntriesByName("first-contentful-paint").length);
    const readableMs = await page.evaluate(() => Math.max(
      performance.getEntriesByType("navigation")[0].domContentLoadedEventEnd,
      performance.getEntriesByName("first-contentful-paint")[0].startTime
    ));
    console.log(`Mobile heading readable: ${readableMs.toFixed(1)} ms (4× CPU; 150 ms RTT, 1.6 Mbps down / 750 Kbps up)`);
    expect(readableMs).toBeLessThan(2500);
  } finally {
    await context.close();
  }
});

test("exports only this tab’s current progress, including default choices", async ({ page }) => {
  await page.route("https://**/*", (route) => route.abort());
  await page.goto("/#final");
  const button = page.getByRole("button", { name: "Export my progress (JSON)" });
  async function readExport() {
    const [download] = await Promise.all([page.waitForEvent("download"), button.press("Enter")]);
    expect(download.suggestedFilename()).toBe("essay-progress.json");
    return JSON.parse(await readFile(await download.path(), "utf8"));
  }
  const initial = await readExport();
  expect(initial).toMatchObject({ caveLayer: "hunters", revealedProvenance: {}, wwiiPosition: 0 });
  await page.getByRole("button", { name: "Family home" }).press("Enter");
  const updated = await readExport();
  expect(updated).toMatchObject({ caveLayer: "family", revealedProvenance: {}, wwiiPosition: 0 });
});

test("an export failure is announced and can be retried", async ({ page }) => {
  await page.route("https://**/*", (route) => route.abort());
  await page.goto("/#final");
  const button = page.getByRole("button", { name: "Export my progress (JSON)" });
  await page.evaluate(() => {
    window.originalCreateObjectURL = URL.createObjectURL;
    URL.createObjectURL = () => { throw new Error("Test export failure"); };
  });
  await button.press("Enter");
  await expect(page.getByRole("alert")).toHaveText("Progress couldn’t be exported. Try again.");
  await page.evaluate(() => {
    URL.createObjectURL = window.originalCreateObjectURL;
    delete window.originalCreateObjectURL;
  });
  const [download] = await Promise.all([page.waitForEvent("download"), button.press("Enter")]);
  expect(download.suggestedFilename()).toBe("essay-progress.json");
  await expect(page.getByRole("alert")).toHaveCount(0);
});

test("the offline notice follows connectivity and unavailable images use local placeholders", async ({ context, page }) => {
  await page.route("https://**/*", (route) => route.abort());
  await page.route("**/assets/images/deadwood-1876.jpg", (route) => route.abort());
  await page.goto("/#west");
  const image = page.locator("#west .hero-figure img");
  await expect(image).toHaveAttribute("src", "assets/placeholders/wild-west.svg");
  await expect.poll(() => image.evaluate((element) => element.naturalWidth)).toBeGreaterThan(0);
  const notice = page.getByRole("status").filter({ hasText: /You’re offline/ });
  await expect(notice).toHaveCount(0);
  await context.setOffline(true);
  await expect(notice).toBeVisible();
  await expect(page.getByRole("heading", { name: "Wild West", exact: true })).toBeVisible();
  await context.setOffline(false);
  await expect(notice).toHaveCount(0);
});

test("a failed essay script leaves the description and a recovery message", async ({ page }) => {
  await page.route("**/app.js", (route) => route.abort());
  await page.goto("/");
  await expect(page.getByRole("alert")).toHaveText(/Reload the page to try again/);
  await expect(page.getByText(/Greg Oyan’s interactive essay examines/)).toBeVisible();
});

test("hosted Wikimedia files are credited, present on disk, and decoded by the essay", async ({ page }) => {
  const files = await readdir(join(__dirname, "../assets/images"));
  expect(files.length).toBeGreaterThan(0);
  expect(imageManifest.filter(({ path }) => path.startsWith("assets/images/"))
    .map(({ filename }) => filename).sort()).toEqual(files.sort());
  await page.route("https://**/*", (route) => route.abort());
  await page.goto("/");
  await expect(page.locator("#cover")).toHaveCSS("background-image", /assets\/images\/lascaux-painting\.jpg/);

  const usedPaths = new Set(await page.locator("img[data-fallback]").evaluateAll((images) =>
    images.map((image) => image.getAttribute("src"))));
  usedPaths.add(await page.locator('meta[property="og:image"]').evaluate((meta) =>
    new URL(meta.content).pathname.split("/").slice(-3).join("/")));
  const provenance = page.locator("[data-provenance-stage] img");
  const advance = page.locator("[data-provenance-stage] button");
  for (let i = 0; i < 2; i++) {
    await advance.press("Enter");
    await advance.press("Enter");
    usedPaths.add(await provenance.getAttribute("src"));
  }

  expect(new Set(imageManifest.map(({ path }) => path)))
    .toEqual(new Set([...usedPaths].filter((path) => path.startsWith("assets/images/") ||
      path.startsWith("assets/social/"))));
  for (const asset of imageManifest) {
    await test.step(asset.filename, async () => {
      expect(asset.filename).toBe(basename(asset.path));
      expect(asset.sourceUrl).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
      expect(asset.license).toMatch(/\S/);
      expect(asset.credit).toMatch(/\S/);
      expect((await stat(join(__dirname, "..", asset.path))).isFile()).toBe(true);
      const naturalWidth = await page.evaluate(async (path) => {
        const image = new Image();
        image.src = path;
        await image.decode();
        return image.naturalWidth;
      }, asset.path);
      expect(naturalWidth).toBeGreaterThan(0);
    });
  }
});

test("capture localized image PR screenshots", async ({ page }) => {
  const directory = process.env.ESSAY_SCREENSHOT_DIR;
  test.skip(!directory, "Set ESSAY_SCREENSHOT_DIR to capture PR evidence");
  await page.route("https://**/*", (route) => route.abort());
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [width, height, label] of [[1440, 900, "desktop"], [390, 844, "mobile"]]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Prof saxx" })).toBeInViewport();
    await page.screenshot({ path: join(directory, `pr2-cover-${width}.png`) });
    await page.goto("/#west");
    const hero = page.locator("#west .hero-figure img");
    await expect(hero).toHaveAttribute("src", "assets/images/deadwood-1876.jpg");
    await expect.poll(() => hero.evaluate((image) => image.naturalWidth)).toBeGreaterThan(0);
    await page.locator("#west .module-inner").evaluate((section) => {
      window.scrollTo(0, section.getBoundingClientRect().top + window.scrollY - 120);
    });
    await expect(hero).toBeInViewport();
    await page.screenshot({ path: join(directory, `pr2-${label}-${width}.png`) });
  }
});

test("capture baseline PR screenshots", async ({ page }) => {
  const directory = process.env.ESSAY_SCREENSHOT_DIR;
  test.skip(!directory, "Set ESSAY_SCREENSHOT_DIR to capture PR evidence");
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [width, height, label] of [[1440, 900, "desktop"], [390, 844, "mobile"]]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByRole("heading", { name: "What Do You See?", level: 1 })).toBeInViewport();
    await page.screenshot({ path: join(directory, `pr1-${label}-${width}.png`) });
    await page.goto("/#final");
    const exportButton = page.getByRole("button", { name: "Export my progress (JSON)" });
    await exportButton.evaluate((element) => {
      element.scrollIntoView({ block: "end" });
      window.scrollBy(0, 48);
    });
    await expect(exportButton).toBeInViewport({ ratio: 1 });
    await page.screenshot({ path: join(directory, `pr1-closing-${width}.png`) });
  }
});

async function saveFirstPicture(page, id, label) {
  const question = page.locator(`[data-first-question="${id}"]`);
  const option = question.getByRole("radio", { name: label });
  await option.press("Space");
  await question.getByRole("button", { name: "Save my answer" }).press("Enter");
  await expect(question.getByRole("status")).toContainText(`Your answer: ${label}`);
  return question;
}

test("first impressions are optional, saved locally, and appear in the five-picture summary", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.route("https://**/*", (route) => route.abort());
  const requests = [];
  page.on("request", (request) => {
    if (["fetch", "xhr"].includes(request.resourceType())) requests.push(request.url());
  });
  await page.goto("/#caves");
  const question = page.locator('[data-first-question="caves"]');
  await expect(question.getByRole("radio")).toHaveCount(4);
  await expect(page.locator("#caves .hero-figure")).toBeVisible();
  expect(await question.evaluate((element) => element.nextElementSibling.matches(".hero-figure"))).toBe(true);
  await saveFirstPicture(page, "caves", "Hunters");
  await saveFirstPicture(page, "titanic", "The iceberg");
  await page.reload();
  await expect(question.getByRole("status")).toHaveText("Your answer: Hunters");
  await page.goto("/#final");
  const summary = page.getByRole("region", { name: "Your Five First Pictures" });
  await expect(summary.getByText("Not answered")).toHaveCount(3);
  await expect(summary).toContainText("Your answers stay on this device unless you share or export them.");
  await summary.getByRole("button", { name: "Copy summary" }).press("Enter");
  await expect(summary.getByRole("status")).toHaveText("Summary copied.");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("Cave Paintings: Hunters");
  const [download] = await Promise.all([
    page.waitForEvent("download"), summary.getByRole("button", { name: "Export my answers (JSON)" }).press("Enter")
  ]);
  expect(download.suggestedFilename()).toBe("essay-answers.json");
  const payload = JSON.parse(await readFile(await download.path(), "utf8"));
  expect(payload.answers).toHaveLength(5);
  expect(payload.answers[0]).toMatchObject({ moduleId: "caves", optionId: "hunters", answer: "Hunters" });
  expect(payload.answers[1]).toMatchObject({ moduleId: "west", optionId: null, answer: null });
  await summary.getByRole("button", { name: "Clear my answers" }).press("Enter");
  await expect(summary.getByText("Not answered")).toHaveCount(5);
  await expect(summary.getByRole("status")).toHaveText("Answers cleared on this device.");
  await page.reload();
  await expect(summary.getByText("Not answered")).toHaveCount(5);
  expect(requests).toEqual([]);
});

test("opt-in totals hide low counts and disclose released counts with the sampling caveat", async ({ page }) => {
  await page.route("https://**/*", (route) => route.abort());
  const requests = [];
  await page.route((url) => url.pathname === "/api/totals", (route) => {
    const request = route.request();
    requests.push({ method: request.method(), body: request.postDataJSON() });
    return route.fulfill({ json: { minThreshold: 50, modules: {
      caves: { available: true, totalCount: 49, counts: { hunters: 49, families: 0, ritual: 0, unsure: 0 } },
      west: { available: true, totalCount: 50, counts: { outlaws: 20, cowboys: 18, town: 12, unsure: 0 } }
    } } });
  });
  await page.goto("/?totalsEndpoint=/api/totals#caves");
  const cave = await saveFirstPicture(page, "caves", "Hunters");
  await expect(cave.getByText("Anonymous totals appear after at least 50 responses.")).toBeVisible();
  await expect(cave.getByText("49", { exact: false })).toHaveCount(0);
  const west = await saveFirstPicture(page, "west", "A busy frontier town");
  await expect(west.getByText("Anonymous totals · 50 responses")).toBeVisible();
  await expect(west.getByText("A busy frontier town: 12")).toBeVisible();
  await expect(west.getByText("Readers are not a random sample.")).toBeVisible();
  await page.reload();
  await expect(west.getByText("Readers are not a random sample.")).toBeVisible();
  expect(requests).toEqual([
    { method: "POST", body: { moduleId: "caves", optionId: "hunters" } },
    { method: "POST", body: { moduleId: "west", optionId: "town" } },
    { method: "GET", body: null }
  ]);
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.filter(({ impact }) => impact === "critical" || impact === "serious")).toEqual([]);
});

test("a configured endpoint failure does not lose a saved answer", async ({ page }) => {
  await page.route("https://**/*", (route) => route.abort());
  await page.addInitScript(() => { window.ASSUMPTIONS_CONFIG = { totalsEndpoint: "/api/totals" }; });
  await page.route("**/api/totals", (route) => route.abort());
  await page.goto("/#caves");
  const cave = await saveFirstPicture(page, "caves", "Hunters");
  await expect(cave.getByText("Anonymous totals are unavailable. Your answer is still here.")).toBeVisible();
  await page.reload();
  await expect(cave.getByRole("status")).toHaveText("Your answer: Hunters");
});

test("capture the first-picture question and end screen", async ({ page }) => {
  const directory = process.env.ESSAY_SCREENSHOT_DIR;
  test.skip(!directory, "Set ESSAY_SCREENSHOT_DIR to capture PR evidence");
  await page.route("https://**/*", (route) => route.abort());
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [width, height, label] of [[1440, 900, "desktop"], [390, 844, "mobile"]]) {
    await page.setViewportSize({ width, height });
    await page.goto("/#caves");
    const question = page.locator('[data-first-question="caves"]');
    await question.evaluate((section) => {
      window.scrollTo(0, section.getBoundingClientRect().top + window.scrollY - 200);
    });
    await expect(question.getByRole("button", { name: "Save my answer" })).toBeInViewport();
    await page.screenshot({ path: join(directory, `pr3-${label}-${width}.png`) });
    await saveFirstPicture(page, "caves", "Hunters");
    await saveFirstPicture(page, "west", "A busy frontier town");
    await saveFirstPicture(page, "titanic", "The iceberg");
    await page.goto("/#final");
    const summary = page.getByRole("region", { name: "Your Five First Pictures" });
    await summary.evaluate((section) => {
      window.scrollTo(0, section.getBoundingClientRect().top + window.scrollY - 140);
    });
    await expect(summary.getByRole("button", { name: "Clear my answers" })).toBeInViewport();
    await page.screenshot({ path: join(directory, `pr3-endscreen-${width}.png`) });
    await summary.getByRole("button", { name: "Clear my answers" }).press("Enter");
    await page.reload();
  }
});

test("the essay renders registered modules and hides proposed ones by default", async ({ page }) => {
  await page.route("https://**/*", (route) => route.abort());
  await page.route((url) => url.pathname === "/module-kit.js", async (route) => {
    const script = await route.fetch();
    await route.fulfill({
      response: script,
      body: (await script.text()) + `
        for (const status of ["published", "proposed"]) {
          window.AssumptionsModuleKit.registerAssumptionModule({
            id: "sample-" + status, title: "Sample " + status,
            picture: {
              url: "assets/images/lascaux-painting.jpg", alt: "Cave painting",
              title: "Lascaux photograph", credit: "Prof saxx", license: "CC BY-SA 3.0 Unported",
              sourceUrl: "https://commons.wikimedia.org/wiki/File:Lascaux_painting.jpg"
            },
            question: { prompt: "Sample question", options: { color: "Color", shape: "Shape", size: "Size" } },
            evidence: ["Sample evidence."], turn: "Sample turn.",
            sources: [{
              title: "Commons file record",
              url: "https://commons.wikimedia.org/wiki/File:Lascaux_painting.jpg", note: "Sample image source."
            }],
            status
          });
        }
      `
    });
  });
  await page.goto("/#sample-published");
  const published = page.getByRole("region", { name: "Sample published" });
  await expect(published.getByText("Sample evidence.")).toBeVisible();
  await expect(published.getByText("Sample turn.")).toBeVisible();
  await expect(published.getByRole("img", { name: "Cave painting" })).toBeVisible();
  await published.getByText("Sources and image notes").press("Enter");
  await expect(published.getByRole("link", { name: "Commons file record" })).toBeVisible();
  await expect(page.locator("#sample-proposed")).toHaveCount(0);
  await page.getByRole("button", { name: "Go to Sample published" }).press("Enter");
  await expect(page.locator("[data-progress-label]")).toHaveText("Section 6 of 6: Sample published");
  await saveFirstPicture(page, "sample-published", "Color");
  await page.reload();
  await expect(published.getByRole("status")).toHaveText("Your answer: Color");
  await page.addInitScript(() => { window.ASSUMPTIONS_CONFIG = { includeProposedModules: true }; });
  await page.reload();
  await expect(page.getByRole("region", { name: "Sample proposed" })).toContainText("Status: proposed");
});

test("room opt-in without a client does not make network calls", async ({ page }) => {
  const requests = [];
  page.on("request", (request) => {
    if (["fetch", "xhr", "websocket"].includes(request.resourceType())) requests.push(request.url());
  });
  await page.route("https://**/*", (route) => route.abort());
  await page.goto("/#final");
  const status = page.locator("[data-room-status]");
  await expect(status).toBeHidden();
  await page.goto("/?room=demo#final");
  await expect(status).toHaveText("Room mode is unavailable. You can still read the essay on your own.");
  expect(requests).toEqual([]);
});

for (const [width, height] of [[1440, 900], [390, 844]]) {
  test(`teacher guide accessibility and keyboard at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.route("https://**/*", (route) => route.abort());
    await page.goto("/#final");
    await page.getByRole("link", { name: "Teacher’s Guide" }).press("Enter");
    await expect(page).toHaveURL(/\/teachers\.html$/);
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1, name: "Teacher’s Guide" })).toBeVisible();
    expect(await main.getByRole("link").evaluateAll((links) => links.map((link) => link.getAttribute("href"))))
      .toEqual(["index.html#caves", "index.html#west", "index.html#wwii-memory", "index.html#titanic", "index.html#renaissance"]);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.filter(({ impact }) => impact === "serious" || impact === "critical")).toEqual([]);
    await page.emulateMedia({ media: "print" });
    await expect(main.getByRole("heading", { name: "Discussion questions" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Return to the essay" })).toBeHidden();
    await page.emulateMedia({ media: "screen" });
    if (process.env.ESSAY_SCREENSHOT_DIR) {
      await page.screenshot({ path: join(process.env.ESSAY_SCREENSHOT_DIR, `pr4-teachers-${width}.png`) });
    }
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to teacher’s guide" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(main).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(main.getByRole("link", { name: "Cave Paintings" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/index\.html#caves$/);
  });
}
