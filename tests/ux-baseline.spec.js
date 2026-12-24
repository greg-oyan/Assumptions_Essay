const { test, expect } = require("@playwright/test");

const sections = [
  ["Cave Paintings", "caves"],
  ["Wild West", "west"],
  ["WWII Contribution", "wwii-memory"],
  ["Titanic", "titanic"],
  ["Renaissance", "renaissance"]
];

async function jumpTo(page, title) {
  const contents = page.getByRole("button", { name: /^Contents/ });
  if (await contents.isVisible()) await contents.click();
  await page.getByRole("button", { name: `Go to ${title}` }).click();
}

for (const [width, height] of [[1440, 900], [390, 844]]) {
  test.describe(`main paths at ${width}px`, () => {
    test.use({ viewport: { width, height } });
    test.beforeEach(async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.route("https://**/*", (route) => route.abort());
    });

    test("Begin, section jumps and deep links reach each section", async ({ page }) => {
      await page.goto("/");
      await page.getByRole("button", { name: "Begin" }).click();
      await expect(page).toHaveURL(/#caves$/);
      await expect(page.getByRole("heading", { name: "Cave Paintings", exact: true })).toBeInViewport();
      for (const [title, id] of sections.slice(1)) {
        await jumpTo(page, title);
        await expect(page).toHaveURL(new RegExp(`#${id}$`));
        await expect(page.getByRole("heading", { name: title, exact: true })).toBeInViewport();
      }
      for (const [title, id] of sections) {
        await page.goto("about:blank");
        await page.goto(`/#${id}`);
        await expect(page.getByRole("heading", { name: title, exact: true })).toBeInViewport();
      }
    });

    test("the five widgets respond to pointer input", async ({ page }) => {
      await page.goto("/");
      for (const [name, caption] of [["Family home", "family-home"], ["Sacred space", "sacred-space"], ["Hunters", "hunting"]]) {
        const layer = page.locator("#caves .layer-controls").getByRole("button", { name });
        await layer.click();
        await expect(layer).toHaveAttribute("aria-pressed", "true");
        await expect(page.locator("[data-layer-caption]")).toContainText(caption);
      }

      const advance = page.locator("[data-provenance-stage] button");
      for (const position of ["1 of 3", "2 of 3", "3 of 3"]) {
        await expect(page.locator(".provenance-count")).toHaveText(position);
        await advance.click();
        await expect(page.locator("[data-provenance-copy] li").first()).toBeVisible();
        await advance.click();
      }
      await expect(page.locator(".provenance-count")).toHaveText("1 of 3");

      const readout = page.locator(".timeline-readout");
      const poll = page.getByRole("slider", { name: "Choose a year in the IFOP WWII memory polling series" });
      for (const [index, [year, usa, ussr]] of [[1945, 20, 57], [1994, 49, 25], [2004, 58, 20], [2014, 49, 23], [2015, 54, 23]].entries()) {
        await poll.fill(String(index));
        await expect(readout.locator("[data-wwii-year]")).toHaveText(String(year));
        await expect(readout.locator("[data-wwii-usa]")).toHaveText(`${usa}%`);
        await expect(readout.locator("[data-wwii-ussr]")).toHaveText(`${ussr}%`);
      }

      const story = page.getByRole("slider", { name: "Move through Titanic story eras" });
      for (const [index, era] of ["April 1912", "1912–1920s", "1955", "1997", "2010s onward"].entries()) {
        await story.fill(String(index));
        await expect(page.locator("[data-story-panel] .story-era")).toHaveText(era);
      }

      const banner = page.getByRole("button", { name: "The Dark Ages" });
      await banner.click();
      await expect(banner).toHaveAttribute("aria-expanded", "true");
      await expect(page.locator("[data-hidden-events] article")).toHaveCount(8);
    });

    test("sources, saved answers and closing links keep working", async ({ page }) => {
      await page.goto("/#caves");
      const sources = page.locator("#caves .sources");
      await sources.locator("summary").click();
      await expect(sources.getByRole("link", { name: "Lascaux dating overview" })).toBeVisible();

      const question = page.locator('[data-first-question="caves"]');
      await question.getByText("Families").click();
      await question.getByRole("button", { name: "Save my answer" }).click();
      await page.reload();
      await expect(question.getByRole("status")).toHaveText("Your answer: Families");

      await page.goto("/#final");
      const summary = page.getByRole("region", { name: "Your Five First Pictures" });
      await expect(summary).toContainText("Families");
      await summary.getByRole("button", { name: "Clear my answers" }).click();
      await expect(summary.getByText("Not answered")).toHaveCount(5);
      await expect(page.getByRole("link", { name: "Read the article" })).toHaveAttribute("href", /gregoryoyan\/p\/an-interactive-essay/);
      await expect(page.getByRole("link", { name: "Subscribe" })).toHaveAttribute("href", "https://gregoryoyan.substack.com/subscribe");
      await page.getByRole("link", { name: "Teacher’s Guide" }).click();
      await page.getByRole("link", { name: "Return to the essay" }).click();
      await expect(page.getByRole("heading", { level: 1, name: "What Do You See?" })).toBeVisible();
    });

    test("every paragraph of the essay is rendered unchanged", async ({ page }) => {
      await page.goto("/");
      const missing = await page.evaluate(() => {
        const rendered = new Set([...document.querySelectorAll("main p, main li, main h2, main h3")]
          .map((element) => element.textContent.trim()));
        return [
          ...modules.flatMap((module) => [
            ...module.sections.flatMap((section) => [section.title, ...section.body]),
            module.closingLine
          ]),
          finalPage.heading, ...finalPage.body, ...finalPage.closingLines
        ].filter((text) => !rendered.has(text));
      });
      expect(missing).toEqual([]);
    });
  });
}
