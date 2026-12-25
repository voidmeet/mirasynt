/**
 * Everything interactive on the site, as plain functions over server-rendered HTML.
 * React only calls `enhance` after each page change (components/layout/enhancer.tsx),
 * and the static preview calls the very same code (preview/entry.ts).
 */
import { mountApply } from "./apply";
import { mountBrief } from "./brief";
import { $, $$, type Cleanup } from "./dom";
import { mountPageTable } from "./page-table";
import { mountScroll } from "./scroll";
import { mountStage } from "./stage";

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

  // Clear over a resting table, solid as soon as anything scrolls under the bar.
  const stage = $("[data-stage]");
  const always = !!$("[data-solid]");
  const paint = () => {
    const pinned = stage && document.documentElement.classList.contains("live");
    header.classList.toggle("is-solid", always || (pinned ? stage.getBoundingClientRect().bottom < window.innerHeight - 8 : window.scrollY > 8));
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

export function enhance(doc: ParentNode = document): Cleanup {
  const undo: Cleanup[] = [];
  const header = $("[data-header]", doc);
  if (header) undo.push(mountMenu(header));
  $$("[data-stage]", doc).forEach((e) => undo.push(mountStage(e)));
  $$("[data-table]", doc).forEach((e) => undo.push(mountPageTable(e)));
  $$("[data-brief]", doc).forEach((e) => undo.push(mountBrief(e)));
  $$("[data-apply]", doc).forEach((e) => undo.push(mountApply(e)));
  $$<HTMLButtonElement>("[data-copy]", doc).forEach((e) => undo.push(mountCopy(e)));
  undo.push(mountScroll(doc));
  return () => undo.forEach((f) => f());
}
