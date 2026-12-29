(function () {
  const tools = document.querySelector("[data-topbar-tools], [data-teacher-tools]");
  if (!tools) return;
  const list = document.getElementById("section-list");
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
  const paletteKey = isMac ? "⌘K" : "Ctrl+K";
  const touchDevice = window.matchMedia("(hover: none), (pointer: coarse)");

  function button(label, className, name = label) {
    const element = document.createElement("button");
    element.type = "button";
    element.className = className;
    element.textContent = label;
    element.setAttribute("aria-label", name);
    return element;
  }

  const contents = list && button("", "ux-icon-button contents-toggle", "Contents");
  if (contents) {
    contents.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>';
  }

  function setContents(open) {
    list.classList.toggle("is-open", open);
    contents.setAttribute("aria-expanded", String(open));
  }

  if (contents) {
    contents.setAttribute("aria-controls", "section-list");
    list.closest(".topbar").classList.add("has-menu");
    setContents(false);
    contents.addEventListener("click", () => {
      const open = !list.classList.contains("is-open");
      setContents(open);
      if (open) list.querySelector(".is-active").focus();
    });
    list.addEventListener("click", () => setContents(false));
    tools.append(contents);
  }

  const search = button("", "ux-icon-button search-button", "Search");
  search.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.65" y2="16.65"/></svg>';
  tools.append(search);

  const theme = button("", "footer-tool-button theme-toggle", "Dark theme");
  theme.innerHTML = '<span aria-hidden="true">◐</span><span>Dark theme</span>';
  const help = button("Keyboard shortcuts", "footer-tool-button shortcuts-button", "Keyboard shortcuts");

  function syncKeyboardHints() {
    if (touchDevice.matches) {
      search.title = "Search";
      help.removeAttribute("title");
    } else {
      search.title = `Search (${paletteKey})`;
      help.title = "Keyboard shortcuts (?)";
    }
  }
  syncKeyboardHints();
  touchDevice.addEventListener("change", syncKeyboardHints);

  const footer = document.querySelector("footer");
  if (footer) {
    const footerTools = document.createElement("div");
    footerTools.className = "footer-tools";
    footerTools.dataset.footerTools = "";
    footerTools.append(theme, help);
    footer.append(footerTools);
  }

  const root = document.documentElement;
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const themeKey = "assumptions:theme";
  const systemTheme = () => system.matches ? "dark" : "light";
  let chosenTheme = false;

  function savedTheme() {
    try { return localStorage.getItem(themeKey); } catch { return null; }
  }

  function setTheme(value) {
    root.dataset.theme = value;
    theme.setAttribute("aria-pressed", String(value === "dark"));
  }

  function toggleTheme() {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    chosenTheme = true;
    setTheme(next);
    try { localStorage.setItem(themeKey, next); } catch { /* lasts for this tab */ }
  }

  setTheme(root.dataset.theme || systemTheme());
  system.addEventListener("change", () => {
    if (!chosenTheme && !savedTheme()) setTheme(systemTheme());
  });
  theme.addEventListener("click", toggleTheme);

  function dialog(title, body) {
    const element = document.createElement("dialog");
    element.className = "ux-dialog";
    element.setAttribute("aria-label", title);
    element.innerHTML = `<h2>${title}</h2>${body}<button type="button" class="share-button" data-close>Close</button>`;
    element.querySelector("[data-close]").addEventListener("click", () => element.close());
    element.addEventListener("click", (event) => {
      if (event.target === element) element.close();
    });
    document.body.append(element);
    return element;
  }

  const shortcuts = dialog("Keyboard shortcuts", `
    <dl class="shortcut-list">
      <div><dt><kbd>${paletteKey}</kbd></dt><dd>Search sections and actions</dd></div>
      <div><dt><kbd>?</kbd></dt><dd>Show this list</dd></div>
      <div><dt><kbd>Esc</kbd></dt><dd>Close a dialog, the section list or the timeline</dd></div>
      <div><dt><kbd>←</kbd> <kbd>→</kbd></dt><dd>Change frame, poll year or story era when focused</dd></div>
      <div><dt><kbd>Tab</kbd> <kbd>Enter</kbd></dt><dd>Move between controls and activate them</dd></div>
    </dl>
  `);
  const palette = dialog("Search", `
    <input type="text" role="combobox" aria-label="Search sections and actions" aria-expanded="true"
      aria-controls="palette-list" aria-autocomplete="list" autocomplete="off" placeholder="Type a section or action">
    <ul id="palette-list" class="palette-list" role="listbox" aria-label="Results"></ul>
    <p data-palette-empty role="status"></p>
  `);
  const input = palette.querySelector("input");
  const results = palette.querySelector("ul");

  const jump = (id) => () => goTo(id);
  const visit = (href) => () => { location.href = href; };
  const pageCommands = list ? [
    { label: "Cover", run: jump("cover") },
    ...activeModules.map(({ id, title }) => ({ label: title, run: jump(id) })),
    { label: "Closing: your answers", run: jump("final") },
    { label: "Teacher’s Guide", run: visit("teachers.html") },
    { label: "Copy summary of your answers", run: () => { goTo("final"); copySummary(); } },
    { label: "Print the essay", run: () => window.print() }
  ] : [
    { label: "Return to the essay", run: visit("index.html") },
    ...[...document.querySelectorAll(".teacher-topics h3 a")].map((link) => ({
      label: link.textContent,
      run: visit(link.href)
    }))
  ];
  const commands = [
    ...pageCommands,
    { label: "Switch light or dark theme", run: toggleTheme },
    { label: "Keyboard shortcuts", key: "?", run: () => shortcuts.showModal() }
  ];
  let matches = commands;
  let selected = 0;

  const fuzzy = (query, label) => {
    let from = 0;
    const text = label.toLowerCase();
    return [...query.toLowerCase().replaceAll(" ", "")].every((letter) => {
      from = text.indexOf(letter, from) + 1;
      return from > 0;
    });
  };

  function select(index) {
    selected = matches.length ? (index + matches.length) % matches.length : 0;
    [...results.children].forEach((item, position) => item.setAttribute("aria-selected", String(position === selected)));
    const active = results.children[selected];
    if (active) {
      input.setAttribute("aria-activedescendant", active.id);
      active.scrollIntoView({ block: "nearest" });
    } else input.removeAttribute("aria-activedescendant");
  }

  function filter() {
    matches = commands.filter(({ label }) => fuzzy(input.value, label));
    results.replaceChildren(...matches.map((command, index) => {
      const item = document.createElement("li");
      item.id = `palette-option-${index}`;
      item.setAttribute("role", "option");
      item.append(command.label);
      if (command.key) {
        const key = document.createElement("kbd");
        key.textContent = command.key;
        item.append(key);
      }
      item.addEventListener("click", () => run(command));
      return item;
    }));
    palette.querySelector("[data-palette-empty]").textContent = matches.length ? "" : "No matches. Try a section name.";
    select(0);
  }

  function run(command) {
    if (!command) return;
    palette.close();
    command.run();
  }

  function openPalette() {
    if (shortcuts.open) shortcuts.close();
    input.value = "";
    filter();
    palette.showModal();
    input.focus();
  }

  input.addEventListener("input", filter);
  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      select(selected + (event.key === "ArrowDown" ? 1 : -1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      run(matches[selected]);
    }
  });
  search.addEventListener("click", openPalette);
  help.addEventListener("click", () => shortcuts.showModal());

  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const editing = target instanceof Element && (target.isContentEditable || target.closest("input, textarea, select"));
    if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (palette.open) palette.close();
      else openPalette();
    } else if (event.key === "?" && !editing && !event.ctrlKey && !event.metaKey && !event.altKey && !palette.open && !shortcuts.open) {
      event.preventDefault();
      shortcuts.showModal();
    } else if (event.key === "Escape" && list?.classList.contains("is-open") && !document.querySelector("dialog[open]")) {
      setContents(false);
      contents.focus();
    }
  });

  if (!list) return;

  let printRestore = [];
  window.addEventListener("beforeprint", () => {
    printRestore = [...document.querySelectorAll("details:not([open])")];
    printRestore.forEach((details) => { details.open = true; });
    document.querySelectorAll('img[loading="lazy"]').forEach((image) => { image.loading = "eager"; });
  });
  window.addEventListener("afterprint", () => {
    printRestore.forEach((details) => { details.open = false; });
  });
})();
