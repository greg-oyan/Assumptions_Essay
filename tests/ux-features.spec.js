const { test, expect } = require("@playwright/test");
const { default: AxeBuilder } = require("@axe-core/playwright");

async function seriousViolations(page) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  return violations.map(({ id, impact, nodes }) => ({ id, impact, targets: nodes.map(({ target }) => target.join(" ")) }));
}

async function scrollInto(page, id) {
  await page.evaluate((target) => {
    const section = document.getElementById(target);
    window.scrollTo({ top: section.offsetTop + section.offsetHeight / 2, behavior: "instant" });
  }, id);
}

for (const [width, height] of [[1440, 900], [390, 844]]) {
  test.describe(`reading tools at ${width}px`, () => {
    test.use({ viewport: { width, height } });
    test.beforeEach(async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.route("https://**/*", (route) => route.abort());
    });

    test("progress label, section list and reading bar follow scrolling", async ({ page }) => {
      await page.goto("/");
      await expect(page.getByText("About 5 min read")).toBeVisible();
      const label = page.locator("[data-progress-label]");
      for (const [index, id] of ["caves", "west", "wwii-memory", "titanic", "renaissance"].entries()) {
        await scrollInto(page, id);
        await expect(label).toContainText(`Section ${index + 1} of 5`);
        await expect(page.locator(`[data-progress-index="${index}"]`)).toHaveAttribute("aria-current", "step");
      }
      await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
      await expect(label).toHaveText("Closing");
      await expect.poll(() => page.locator("[data-reading-progress]").evaluate((bar) =>
        bar.getBoundingClientRect().width / window.innerWidth)).toBeGreaterThan(0.98);
      await expect(page.locator(".topbar")).toBeInViewport();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    });

    test("reading progress recomputes when the poll overview changes the page height", async ({ page }) => {
      await page.goto("/#wwii-memory");
      const toggle = page.getByRole("button", { name: "Show chart & table", exact: true });
      await toggle.scrollIntoViewIfNeeded();
      const dimensions = () => page.locator("[data-reading-progress]").evaluate((bar) => ({
        y: window.scrollY,
        range: document.documentElement.scrollHeight - window.innerHeight,
        displayed: Number(bar.style.transform.slice(7, -1))
      }));
      const discrepancy = async () => {
        const { y, range, displayed } = await dimensions();
        return Math.abs(y / range - displayed);
      };
      await expect.poll(discrepancy).toBeLessThan(0.001);
      const before = await dimensions();
      await toggle.click();
      const after = await dimensions();
      expect(after.range).toBeGreaterThan(before.range);
      expect(after.y).toBe(before.y);
      await expect.poll(discrepancy).toBeLessThan(0.001);
    });

    test("the section list works by keyboard", async ({ page }) => {
      await page.goto("/#caves");
      const contents = page.getByRole("button", { name: /^Contents/ });
      if (width < 768) {
        await contents.press("Enter");
        await expect(contents).toHaveAttribute("aria-expanded", "true");
        await expect(page.getByRole("button", { name: "Go to Cave Paintings" })).toBeFocused();
        await page.keyboard.press("Tab");
        await expect(page.getByRole("button", { name: "Go to Wild West" })).toBeFocused();
        await page.keyboard.press("Escape");
        await expect(contents).toBeFocused();
        await expect(contents).toHaveAttribute("aria-expanded", "false");
        await contents.press("Enter");
        expect(await seriousViolations(page)).toEqual([]);
      } else {
        await expect(contents).toBeHidden();
        await expect(page.getByRole("navigation", { name: "Sections" })).toContainText("WWII Contribution");
      }
      await page.getByRole("button", { name: "Go to Titanic" }).press("Enter");
      await expect(page.getByRole("heading", { name: "Titanic", exact: true })).toBeFocused();
      if (width < 768) {
        await expect(page.locator("[data-progress-label]")).toBeVisible();
        expect((await page.locator(".topbar").boundingBox()).height).toBeLessThan(90);
      }
    });

    test("header stays minimal and moves theme and shortcut help to the footer", async ({ page }) => {
      await page.goto("/#caves");
      const headerButtons = page.locator(".topbar-tools button:visible");
      const footer = page.locator("footer");
      await expect(footer.getByRole("button", { name: "Dark theme" })).toBeVisible();
      if (width < 768) {
        await expect(headerButtons).toHaveCount(1);
        await expect(headerButtons.first()).toHaveAttribute("aria-label", "Contents");
        await expect(page.locator(".topbar-tools")).not.toContainText("?");
        await expect(footer.getByRole("button", { name: "Keyboard shortcuts" })).toBeHidden();
      } else {
        await expect(headerButtons).toHaveCount(1);
        const search = headerButtons.first();
        await expect(search).toHaveAttribute("aria-label", "Search");
        await expect(search).toHaveAttribute("title", /Search \((Ctrl\+K|⌘K)\)/);
        await expect(search).toHaveText("");
        await expect(footer.getByRole("button", { name: "Keyboard shortcuts" })).toBeVisible();
      }

      await page.goto("/teachers.html");
      const teacherHeaderButtons = page.locator("[data-teacher-tools] button:visible");
      if (width < 768) {
        await expect(teacherHeaderButtons).toHaveCount(0);
      } else {
        await expect(teacherHeaderButtons).toHaveCount(1);
        await expect(teacherHeaderButtons.first()).toHaveAttribute("aria-label", "Search");
      }
    });

    test("command palette searches, runs, reports no matches and restores focus", async ({ page }) => {
      await page.goto("/#caves");
      const input = page.getByRole("combobox", { name: "Search sections and actions" });
      if (width >= 768) {
        const search = page.getByRole("button", { name: "Search", exact: true });
        await search.press("Enter");
        await expect(input).toBeFocused();
        await input.fill("zzzz");
        await expect(page.getByText("No matches. Try a section name.")).toBeVisible();
        await page.keyboard.press("Enter");
        await expect(input).toBeVisible();
        await page.keyboard.press("Escape");
        await expect(input).toBeHidden();
        await expect(search).toBeFocused();
      } else {
        await expect(page.locator(".search-button")).toBeHidden();
      }

      await page.keyboard.press("Control+k");
      await expect(input).toBeFocused();
      await input.fill("zzzz");
      await expect(page.getByText("No matches. Try a section name.")).toBeVisible();
      await input.fill("ttnc");
      await expect(page.getByRole("option")).toHaveText(["Titanic"]);
      expect(await seriousViolations(page)).toEqual([]);
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(/#titanic$/);
      await expect(page.getByRole("heading", { name: "Titanic", exact: true })).toBeFocused();

      await page.keyboard.press("Control+k");
      await page.keyboard.press("ArrowDown");
      await expect(page.getByRole("option", { name: "Cave Paintings" })).toHaveAttribute("aria-selected", "true");
      await page.keyboard.press("Control+k");
      await expect(input).toBeHidden();
    });

    test("the shortcut sheet opens with ? and closes with Escape", async ({ page }) => {
      await page.goto("/#caves");
      await page.keyboard.press("Shift+?");
      const sheet = page.getByRole("dialog", { name: "Keyboard shortcuts" });
      await expect(sheet).toBeVisible();
      expect(await seriousViolations(page)).toEqual([]);
      await page.keyboard.press("Escape");
      await expect(sheet).toBeHidden();
      if (width >= 768) {
        const help = page.locator("footer").getByRole("button", { name: "Keyboard shortcuts", exact: true });
        await help.press("Enter");
        await sheet.getByRole("button", { name: "Close" }).press("Enter");
        await expect(help).toBeFocused();
      }
    });

    test("? stays in editable controls instead of opening the shortcut sheet", async ({ page }) => {
      await page.goto("/#caves");
      await expect(page.locator("footer").getByRole("button", { name: "Dark theme" })).toBeVisible();
      await page.locator("main").evaluate((main) => {
        main.insertAdjacentHTML("afterbegin", `<input id="test-input"><textarea id="test-textarea"></textarea>
          <select id="test-select"><option>Option</option></select>
          <div contenteditable><span tabindex="0" id="test-editable">Editable</span></div>`);
        window.addEventListener("keydown", (event) => {
          document.body.dataset.shortcutPrevented = String(event.defaultPrevented);
        });
      });
      const sheet = page.getByRole("dialog", { name: "Keyboard shortcuts" });
      for (const id of ["test-input", "test-textarea", "test-select", "test-editable"]) {
        await page.locator("#" + id).focus();
        await page.keyboard.press("?");
        await expect(sheet).toBeHidden();
        await expect(page.locator("body")).toHaveAttribute("data-shortcut-prevented", "false");
      }
      await expect(page.locator("#test-input")).toHaveValue("?");
      await expect(page.locator("#test-textarea")).toHaveValue("?");
    });

    if (width === 1440) {
      test("touch devices hide keyboard hints in tooltips", async ({ page }) => {
        await page.addInitScript(() => {
          const orig = window.matchMedia.bind(window);
          window.matchMedia = (query) => {
            if (query === "(hover: none), (pointer: coarse)") {
              return { matches: true, media: query, addEventListener() {}, removeEventListener() {} };
            }
            return orig(query);
          };
        });
        await page.goto("/#caves");
        const search = page.getByRole("button", { name: "Search", exact: true });
        await expect(search).toHaveAttribute("title", "Search");
        const help = page.locator("footer .shortcuts-button");
        await expect(help).not.toHaveAttribute("title", /\?/);
      });
    }

    if (width === 390) {
      test("Escape closes either dialog before closing the Contents menu", async ({ page }) => {
        await page.goto("/#caves");
        const contents = page.getByRole("button", { name: "Contents" });
        await contents.press("Enter");
        for (const [key, name] of [["Control+k", "Search"], ["?", "Keyboard shortcuts"]]) {
          await page.keyboard.press(key);
          const dialog = page.getByRole("dialog", { name });
          await expect(dialog).toBeVisible();
          await page.keyboard.press("Escape");
          await expect(dialog).toBeHidden();
          await expect(contents).toHaveAttribute("aria-expanded", "true");
        }
        await page.keyboard.press("Escape");
        await expect(contents).toHaveAttribute("aria-expanded", "false");
        await expect(contents).toBeFocused();
      });
    }

    test("stays on paper until dark is chosen, then persists on both pages", async ({ page }) => {
      const root = page.locator("html");
      await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
      await page.goto("/#caves");
      await expect(root).toHaveAttribute("data-theme", "light");
      const toggle = page.getByRole("button", { name: "Dark theme" });
      await toggle.press("Enter");
      await expect(toggle).toHaveAttribute("aria-pressed", "true");
      await page.reload();
      await expect(root).toHaveAttribute("data-theme", "dark");
      await page.goto("/teachers.html");
      await expect(root).toHaveAttribute("data-theme", "dark");
      expect(await seriousViolations(page)).toEqual([]);
    });

    test("both pages start on paper even when storage cannot be read", async ({ page }) => {
      await page.emulateMedia({ colorScheme: "dark" });
      await page.addInitScript(() => {
        Storage.prototype.getItem = () => { throw new DOMException("Storage is blocked", "SecurityError"); };
      });
      await page.route("**/ux.js", (route) => route.fulfill({ contentType: "application/javascript", body: "" }));
      for (const path of ["/", "/teachers.html"]) {
        await page.goto(path);
        await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
      }
    });

    test("the Teacher’s Guide supports light and dark themes, shortcuts, and section search", async ({ page }) => {
      await page.emulateMedia({ colorScheme: "light" });
      await page.goto("/teachers.html");
      const theme = page.getByRole("button", { name: "Dark theme" });
      await expect(theme).toHaveAttribute("aria-pressed", "false");
      const size = await theme.boundingBox();
      expect(size.width).toBeGreaterThanOrEqual(44);
      expect(size.height).toBeGreaterThanOrEqual(44);
      expect(await seriousViolations(page)).toEqual([]);

      await theme.click();
      await expect(theme).toHaveAttribute("aria-pressed", "true");
      expect(await seriousViolations(page)).toEqual([]);
      await page.keyboard.press("?");
      const sheet = page.getByRole("dialog", { name: "Keyboard shortcuts" });
      await expect(sheet).toBeVisible();
      expect(await seriousViolations(page)).toEqual([]);
      await page.keyboard.press("Escape");
      await expect(sheet).toBeHidden();

      await theme.press("Enter");
      await page.reload();
      await expect(theme).toHaveAttribute("aria-pressed", "false");
      await page.keyboard.press("Meta+k");
      const palette = page.getByRole("dialog", { name: "Search" });
      await expect(palette).toBeVisible();
      expect(await seriousViolations(page)).toEqual([]);
      await page.getByRole("combobox").fill("ttnc");
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(/\/index\.html#titanic$/);
      await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    });

    for (const theme of ["light", "dark"]) {
      test(`${theme} essay with every panel open has no axe violations`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
        await page.goto("/");
        await page.getByRole("button", { name: "Reveal provenance for this image" }).press("Enter");
        await page.getByRole("button", { name: "The Dark Ages" }).press("Enter");
        await page.getByRole("button", { name: "Show chart" }).press("Enter");
        for (const summary of await page.locator("summary").all()) await summary.press("Enter");
        expect(await seriousViolations(page)).toEqual([]);
        await page.getByRole("button", { name: "Table", exact: true }).press("Enter");
        for (let era = 0; era < 5; era++) {
          await page.getByRole("slider", { name: "Move through Titanic story eras" }).fill(String(era));
          expect(await seriousViolations(page)).toEqual([]);
        }
      });
    }

    test("poll chart stays hidden until asked or answered, with a table view", async ({ page }) => {
      await page.goto("/#wwii-memory");
      const panel = page.locator("#poll-panel");
      const show = page.getByRole("button", { name: "Show chart" });
      await expect(panel).toBeHidden();
      await show.press("Enter");
      await expect(panel).toBeVisible();
      await expect(panel.locator(".poll-row")).toHaveCount(5);
      await page.getByRole("button", { name: "Table", exact: true }).press("Enter");
      await expect(panel.locator(".poll-chart")).toBeHidden();
      await expect(panel.getByRole("row")).toHaveText(["YearUSAUSSR or Russia", "194520%57%", "199449%25%", "200458%20%", "201449%23%", "201554%23%"]);
      await page.getByRole("button", { name: "Hide chart" }).press("Enter");
      await expect(panel).toBeHidden();

      const question = page.locator('[data-first-question="wwii-memory"]');
      await question.getByRole("button", { name: "Soviet Union" }).press("Enter");
      await expect(panel).toBeVisible();
      await expect(panel).toContainText("Your first picture: Soviet Union");
      await page.reload();
      await expect(panel).toBeVisible();
    });

    test("an answer takes one tap and can be changed", async ({ page }) => {
      await page.goto("/#caves");
      const question = page.locator('[data-first-question="caves"]');
      await expect(page.locator("#caves .hero-figure img").first()).toBeInViewport();
      await expect(page.getByRole("button", { name: "Copy summary" })).toBeHidden();
      await question.getByRole("button", { name: "Hunters" }).click();
      await expect(question.getByRole("status")).toHaveText("Your answer: Hunters");
      await expect(page.getByRole("button", { name: "Copy summary" })).toBeVisible();
      await question.getByRole("button", { name: "Change" }).click();
      await question.getByRole("button", { name: "Families" }).click();
      await page.reload();
      await expect(question.getByRole("status")).toHaveText("Your answer: Families");
    });

    test("the poll disclosure names both views even after reopening the table", async ({ page }) => {
      await page.goto("/#wwii-memory");
      const show = page.getByRole("button", { name: "Show chart & table", exact: true });
      const hide = page.getByRole("button", { name: "Hide chart & table", exact: true });
      await show.press("Enter");
      await page.getByRole("button", { name: "Table", exact: true }).press("Enter");
      await expect(hide).toBeVisible();
      await hide.press("Enter");
      await show.press("Enter");
      await expect(page.getByRole("table", { name: "IFOP polls of French respondents" })).toBeVisible();
      await expect(hide).toHaveAttribute("aria-expanded", "true");
    });

    test("results summary counts, links back, shares and can undo a clear", async ({ page }) => {
      await page.addInitScript(() => {
        navigator.share = async (data) => { window.sharedData = data; };
      });
      await page.goto("/#caves");
      const question = page.locator('[data-first-question="caves"]');
      await question.getByRole("button", { name: "Hunters" }).press("Enter");
      await page.goto("/#final");
      const summary = page.getByRole("region", { name: "Your Five First Pictures" });
      await expect(summary).toContainText("1 of 5 answered");
      await summary.getByRole("button", { name: "Share summary" }).press("Enter");
      await expect(summary.getByRole("status")).toHaveText("Summary shared.");
      expect((await page.evaluate(() => window.sharedData)).text).toContain("Cave Paintings: Hunters");

      const undo = summary.getByRole("button", { name: "Undo" });
      await expect(undo).toBeHidden();
      await summary.getByRole("button", { name: "Clear my answers" }).press("Enter");
      await expect(summary).toContainText("0 of 5 answered");
      await undo.press("Enter");
      await expect(summary.getByRole("status")).toHaveText("Answers restored.");
      await expect(summary).toContainText("1 of 5 answered");
      await page.reload();
      await expect(question.getByRole("status")).toHaveText("Your answer: Hunters");

      const prevented = await summary.getByRole("link", { name: "Wild West" }).evaluate((link) =>
        [{ ctrlKey: true }, { metaKey: true }, { shiftKey: true }, { altKey: true }, { button: 1 }].map((init) => {
          let result;
          window.addEventListener("click", (event) => {
            result = event.defaultPrevented;
            event.preventDefault();
          }, { once: true });
          link.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, ...init }));
          return result;
        }));
      expect(prevented).toEqual([false, false, false, false, false]);
      await expect(page).toHaveURL(/#caves$|#final$/);
      await summary.getByRole("link", { name: "Wild West" }).press("Enter");
      await expect(page.getByRole("heading", { name: "Wild West", exact: true })).toBeFocused();
    });

    test("released totals are drawn as proportional bars", async ({ page }) => {
      await page.route((url) => url.pathname === "/api/totals", (route) => route.fulfill({ json: {
        minThreshold: 50,
        modules: { caves: { available: true, totalCount: 100, counts: { hunters: 75, families: 25, ritual: 0, unsure: 0 } } }
      } }));
      await page.goto("/?totalsEndpoint=/api/totals#caves");
      const question = page.locator('[data-first-question="caves"]');
      await question.getByRole("button", { name: "Hunters" }).press("Enter");
      const bars = question.locator(".totals-bar");
      await expect(bars).toHaveCount(4);
      const widths = await bars.evaluateAll((elements) => elements.map((element) => element.getBoundingClientRect().width));
      expect(widths[0] / widths[1]).toBeCloseTo(3, 1);
    });

    test("anonymous totals can be retried without resubmitting the saved answer", async ({ page }) => {
      const methods = [];
      await page.route((url) => url.pathname === "/api/totals", (route) => {
        methods.push(route.request().method());
        return methods.length < 3 ? route.fulfill({ status: 503 }) : route.fulfill({ json: {
          minThreshold: 50,
          modules: { caves: { available: true, totalCount: 50, counts: { hunters: 50, families: 0, ritual: 0, unsure: 0 } } }
        } });
      });
      await page.goto("/?totalsEndpoint=/api/totals#caves");
      const question = page.locator('[data-first-question="caves"]');
      const retry = question.getByRole("button", { name: "Retry" });
      const own = question.getByRole("status");
      await expect(retry).toBeHidden();
      await question.getByRole("button", { name: "Hunters" }).press("Enter");
      await expect(question.getByText("Anonymous totals are unavailable. Your answer is still here.")).toBeVisible();
      await expect(retry).toBeVisible();
      const size = await retry.boundingBox();
      expect(size.width).toBeGreaterThanOrEqual(44);
      expect(size.height).toBeGreaterThanOrEqual(44);
      await retry.press("Enter");
      await expect(retry).toBeVisible();
      await expect(own).toHaveText("Your answer: Hunters");
      await retry.press("Enter");
      await expect(question.getByText("Anonymous totals · 50 responses")).toBeVisible();
      await expect(own).toHaveText("Your answer: Hunters");
      await expect(retry).toBeHidden();
      expect(methods).toEqual(["POST", "GET", "GET"]);
    });

    test("the timeline closes by button and Escape and returns focus", async ({ page }) => {
      await page.goto("/#renaissance");
      const banner = page.getByRole("button", { name: "The Dark Ages" });
      const close = page.getByRole("button", { name: "Close timeline" });
      await expect(close).toBeHidden();
      await banner.press("Enter");
      await close.press("Enter");
      await expect(banner).toHaveAttribute("aria-expanded", "false");
      await expect(banner).toBeFocused();
      await banner.press("Enter");
      await page.keyboard.press("Escape");
      await expect(banner).toHaveAttribute("aria-expanded", "false");
    });

    test("interactive controls are at least 44px tall", async ({ page }) => {
      await page.goto("/");
      const short = await page.locator(
        "button, summary, .first-picture-option, input[type=range], .topbar a, .sources li a, .first-pictures-list a"
      ).evaluateAll((elements) => elements
        .map((element) => [element.className || element.tagName, element.getBoundingClientRect().height])
        .filter(([, size]) => size > 0 && size < 43.9));
      expect(short).toEqual([]);
    });

    test("print shows the whole essay without controls", async ({ page }) => {
      await page.goto("/");
      await page.evaluate(() => window.dispatchEvent(new Event("beforeprint")));
      await page.emulateMedia({ media: "print", colorScheme: "dark" });
      await expect(page.locator(".topbar")).toBeHidden();
      await expect(page.locator("#renaissance [data-hidden-events] article").last()).toBeVisible();
      await expect(page.locator("#caves .sources li").first()).toBeVisible();
      const polls = page.locator("#poll-panel table");
      await expect(polls.getByRole("row")).toHaveCount(6);
      expect((await polls.boundingBox()).height).toBeGreaterThan(100);
      await expect(page.locator("body")).toHaveCSS("background-color", "rgb(255, 255, 255)");
      await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
      await expect(page.locator("#caves .sources")).not.toHaveAttribute("open", "");
    });
  });
}
