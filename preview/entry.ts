/*
 * Standalone preview bundle: runs the site's real motion code (lib/motion) on the statically
 * exported HTML, without the Next.js runtime, so the site can be previewed as plain files.
 * Build: npm run preview:bundle   (see scripts/build-preview.mjs)
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { mountStar, supportsWebGL } from "../lib/motion/star";
import {
  initCursor,
  initHeroIntro,
  initMagnetic,
  initPrinciples,
  initProcess,
  initRail,
  initSmoothScroll,
  initSynthesis,
  prefersReduced,
} from "../lib/motion/scenes";

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const swap = (el: Element, on: string[], off: string[], state: boolean) => {
  on.forEach((c) => el.classList.toggle(c, state));
  off.forEach((c) => el.classList.toggle(c, !state));
};

function header() {
  const h = $("header");
  if (!h) return;
  const solid = ["border-star/10", "bg-midnight/75", "backdrop-blur-xl"];
  let open = false;
  const paint = () => swap(h, solid, ["border-transparent"], open || window.scrollY > 24);
  window.addEventListener("scroll", paint, { passive: true });
  paint();
  const btn = $<HTMLButtonElement>('button[aria-controls="mobile-menu"]');
  const menu = $("#mobile-menu");
  if (!btn || !menu) return;
  const closed = btn.innerHTML;
  const x =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>';
  const set = (v: boolean) => {
    open = v;
    menu.hidden = !v;
    btn.setAttribute("aria-expanded", String(v));
    btn.setAttribute("aria-label", v ? "Close menu" : "Open menu");
    btn.innerHTML = v ? x : closed;
    document.body.style.overflow = v ? "hidden" : "";
    paint();
  };
  btn.addEventListener("click", () => set(!open));
  window.addEventListener("keydown", (e) => e.key === "Escape" && open && set(false));
}

function picker(root: HTMLElement) {
  type Model = { title: string; duration: string; body: string; best: string };
  const models: Model[] = JSON.parse(root.dataset.models || "[]");
  const panel = $('[aria-live="polite"]', root);
  const buttons = $$<HTMLButtonElement>("button[data-model]", root);
  const chips = $$("[data-model-chip]", root);
  const check =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4 text-white"><path d="M20 6 9 17l-5-5"></path></svg>';
  buttons.forEach((b) =>
    b.addEventListener("click", () => {
      if (b.getAttribute("aria-checked") === "true") return;
      const m = models[Number(b.dataset.model)];
      buttons.forEach((o) => {
        const on = o === b;
        o.setAttribute("aria-checked", String(on));
        swap(o, ["border-midnight", "bg-midnight", "text-white"], ["border-night/15", "bg-white/60", "hover:border-midnight"], on);
        const dot = o.querySelector("span[aria-hidden]");
        if (dot) {
          swap(dot, ["border-mira", "bg-mira"], ["border-night/25"], on);
          dot.innerHTML = on ? check : "";
        }
      });
      chips.forEach((c) => swap(c, ["bg-midnight/90", "text-white"], ["bg-white/60", "text-night-muted"], c.dataset.modelChip === b.dataset.model));
      const f = (k: string) => $(`[data-field="${k}"]`, root);
      if (m) {
        f("title")!.textContent = m.title;
        f("duration")!.textContent = m.duration;
        f("body")!.textContent = m.body;
        f("best")!.textContent = m.best;
        f("cta")!.textContent = `Talk about a ${m.title.toLowerCase()}`;
      }
      if (panel && !prefersReduced()) gsap.fromTo(panel, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" });
    }),
  );
}

function contactForm() {
  const form = $<HTMLFormElement>("main form");
  if (!form) return;
  const on = ["border-midnight", "bg-midnight", "text-white"];
  const off = ["border-night/20", "hover:border-midnight"];
  const chips = $$<HTMLButtonElement>("button[aria-pressed]", form);
  chips.forEach((c) =>
    c.addEventListener("click", () => {
      const v = c.getAttribute("aria-pressed") !== "true";
      c.setAttribute("aria-pressed", String(v));
      swap(c, on, off, v);
    }),
  );
  const radios = $$<HTMLInputElement>('input[name="timeline"]', form);
  radios.forEach((r) => r.addEventListener("change", () => radios.forEach((x) => swap(x.closest("label")!, on, off, x.checked))));
  const status = $("p[aria-live]", form);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (status) status.textContent = "Preview only: on the live site this opens your email app with the brief filled in. Nothing was sent.";
  });
}

function copyButtons() {
  $$<HTMLButtonElement>('button[aria-label^="Copy "]').forEach((b) =>
    b.addEventListener("click", async () => {
      const a = b.parentElement?.querySelector("a[href]");
      const v = a ? a.getAttribute("href")!.replace(/^(mailto|tel):/, "").split("?")[0] : "";
      const label = b.querySelector("[aria-live]");
      try {
        await navigator.clipboard.writeText(v);
        if (label) {
          label.textContent = "Copied";
          setTimeout(() => (label.textContent = "Copy"), 1800);
        }
      } catch {
        if (label) label.textContent = "Select it";
      }
    }),
  );
}

function boot() {
  initSmoothScroll();
  const dot = $("[data-cursor-dot]");
  const ring = $("[data-cursor-ring]");
  if (dot && ring) initCursor(dot, ring);
  header();

  $$("[data-star]").forEach((el) => {
    if (supportsWebGL()) mountStar(el, { scrollTrigger: el.dataset.star || undefined });
    else el.insertAdjacentHTML("beforeend", '<div class="absolute inset-[18%] animate-pulse rounded-full bg-star-glow"></div>');
  });
  const scenes: Record<string, (el: HTMLElement) => unknown> = {
    hero: initHeroIntro,
    synthesis: initSynthesis,
    rail: initRail,
    process: initProcess,
    principles: initPrinciples,
    picker,
  };
  $$("[data-scene]").forEach((el) => scenes[el.dataset.scene!]?.(el));
  $$("[data-magnetic]").forEach((el) => initMagnetic(el));
  contactForm();
  copyButtons();
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
