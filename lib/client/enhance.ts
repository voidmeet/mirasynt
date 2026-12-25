/**
 * Everything interactive on the site, as plain functions over server-rendered HTML.
 * React only calls `enhance` after each page change (components/layout/enhancer.tsx),
 * and the static preview calls the very same code (preview/entry.ts).
 */
import { mountBrief } from "./brief";
import { $, $$, type Cleanup } from "./dom";
import { mountHero } from "./hero";

function mountMenu(header: HTMLElement): Cleanup {
  const off = new AbortController();
  const { signal } = off;
  const btn = $<HTMLButtonElement>("[data-menu-button]", header)!;
  const menu = $("[data-menu]", header)!;
  const label = $("[data-menu-label]", btn)!;
  const set = (open: boolean) => {
    menu.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    label.textContent = open ? "Close" : "Menu";
    header.classList.toggle("is-open", open);
    document.documentElement.classList.toggle("menu-open", open);
  };
  set(false);
  btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"), { signal });
  menu.addEventListener("click", (e) => (e.target as Element).closest("a") && set(false), { signal });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") {
      set(false);
      btn.focus();
    }
  }, { signal });
  window.matchMedia("(min-width: 768px)").addEventListener("change", () => set(false), { signal });

  // Clear over the picture at the top, solid once anything scrolls under the bar.
  const hero = $("[data-hero]");
  const always = !!$("[data-brief]");
  const paint = () => {
    const pinned = hero && document.documentElement.classList.contains("live");
    header.classList.toggle("is-solid", always || (pinned ? hero.getBoundingClientRect().bottom < window.innerHeight - 8 : window.scrollY > 8));
  };
  paint();
  window.addEventListener("scroll", paint, { signal, passive: true });
  return () => {
    set(false);
    off.abort();
  };
}

function mountCopy(btn: HTMLButtonElement): Cleanup {
  const off = new AbortController();
  const word = $("[data-copy-word]", btn)!;
  btn.hidden = !navigator.clipboard;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy!);
      word.textContent = "Copied";
    } catch {
      word.textContent = "Select it to copy";
    }
    setTimeout(() => (word.textContent = "Copy"), 1800);
  }, { signal: off.signal });
  return () => off.abort();
}

/** Example documents: one at a time, with arrow keys between the tabs. */
function mountTabs(root: HTMLElement): Cleanup {
  const off = new AbortController();
  const { signal } = off;
  const list = $("[data-tablist]", root)!;
  const tabs = $$<HTMLButtonElement>("[data-tab]", root);
  const panels = $$("[data-panel]", root);
  const show = (i: number, focus = false) => {
    tabs.forEach((t, n) => {
      t.setAttribute("aria-selected", String(n === i));
      t.tabIndex = n === i ? 0 : -1;
      panels[n].hidden = n !== i;
    });
    if (focus) tabs[i].focus();
  };
  root.classList.add("is-tabbed");
  list.setAttribute("role", "tablist");
  list.setAttribute("aria-label", "Project stages");
  tabs.forEach((t, i) => {
    t.setAttribute("role", "tab");
    t.setAttribute("aria-controls", panels[i].id);
    panels[i].setAttribute("role", "tabpanel");
    panels[i].setAttribute("aria-labelledby", t.id);
    panels[i].tabIndex = 0;
    t.addEventListener("click", () => show(i), { signal });
    t.addEventListener("keydown", (e) => {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      show((i + step + tabs.length) % tabs.length, true);
    }, { signal });
  });
  show(0);
  return () => off.abort();
}

/** Service list: the picture follows the link you point at or tab to. */
function mountIndex(root: HTMLElement): Cleanup {
  const off = new AbortController();
  const views = $$("[data-view]", root);
  $$("[data-shows]", root).forEach((a) => {
    const show = () => views.forEach((v) => v.classList.toggle("is-on", v.dataset.view === a.dataset.shows));
    a.addEventListener("pointerenter", show, { signal: off.signal });
    a.addEventListener("focus", show, { signal: off.signal });
  });
  return () => off.abort();
}

export function enhance(doc: ParentNode = document): Cleanup {
  const undo: Cleanup[] = [];
  const header = $("[data-header]", doc);
  if (header) undo.push(mountMenu(header));
  $$("[data-hero]", doc).forEach((e) => undo.push(mountHero(e)));
  $$("[data-index]", doc).forEach((e) => undo.push(mountIndex(e)));
  $$("[data-tabs]", doc).forEach((e) => undo.push(mountTabs(e)));
  $$<HTMLFormElement>("[data-brief]", doc).forEach((e) => undo.push(mountBrief(e)));
  $$<HTMLButtonElement>("[data-copy]", doc).forEach((e) => undo.push(mountCopy(e)));
  return () => undo.forEach((f) => f());
}
