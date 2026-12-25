/** Scroll-linked touches on every page: domes that flatten, pictures that drift, the m that fills up. */
import { $$, motionOk, type Cleanup } from "./dom";

const clamp = (v: number) => Math.max(0, Math.min(1, v));

export function mountScroll(doc: ParentNode): Cleanup {
  const off = new AbortController();
  const { signal } = off;
  const motion = motionOk();
  const rises = motion ? $$("[data-rise]", doc) : [];
  const renders = motion ? $$(".render", doc) : [];
  const lifts = motion ? $$("[data-lift]", doc) : [];
  const progress = $$<HTMLButtonElement>("[data-progress]", doc)[0];
  const parts = progress ? $$("[data-part]", progress) : [];
  const stage = document.querySelector<HTMLElement>("html.live [data-stage]");
  let raf = 0;
  /** Eased scroll position: wheel notches and jumps come out as one smooth movement. */
  let y = window.scrollY;
  let last = 0;

  function paint(now: number) {
    raf = 0;
    const goal = window.scrollY;
    const dt = Math.min(50, now - last || 16);
    last = now;
    y += (goal - y) * (1 - Math.exp(-dt / 70));
    if (Math.abs(goal - y) < 0.4 || !motion) y = goal;
    const vh = window.innerHeight;
    // Reads first, then writes.
    const drift = goal - y;
    const at = (e: Element) => e.getBoundingClientRect().top + drift;
    const a = rises.map((e) => at(e.parentElement!));
    const b = renders.map((e) => {
      const r = e.getBoundingClientRect();
      return r.bottom < -80 || r.top > vh + 80 || !r.height ? null : (r.top + drift + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
    });
    const c = lifts.map(at);
    const max = document.documentElement.scrollHeight - vh;
    a.forEach((top, i) => rises[i].style.setProperty("--open", clamp((top + vh * 0.04) / vh).toFixed(4)));
    b.forEach((v, i) => v !== null && renders[i].style.setProperty("--drift", Math.max(-1, Math.min(1, v)).toFixed(4)));
    c.forEach((top, i) => {
      const t = clamp((top - vh * 0.5) / (vh * 0.5));
      lifts[i].style.setProperty("--lift", (t * t).toFixed(4));
    });
    if (progress) {
      const p = max > 0 ? goal / max : 0;
      parts.forEach((e, i) => e.classList.toggle("on", p * 8.15 > i + 0.15));
      // A phone has no room for it next to the stage's own cue.
      const on = goal > (stage && window.innerWidth < 1024 ? stage.offsetHeight - vh * 0.8 : vh * 0.6);
      progress.classList.toggle("is-on", on);
      progress.tabIndex = on ? 0 : -1;
    }
    if (y !== goal) raf = requestAnimationFrame(paint);
  }
  const ask = () => {
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(paint);
  };
  window.addEventListener("scroll", ask, { signal, passive: true });
  window.addEventListener("resize", ask, { signal });
  doc.addEventListener("toggle", ask, { signal, capture: true });
  progress?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: motion ? "smooth" : "auto" }), { signal });

  // On a wide screen the answer sits beside the questions, so one always stays open.
  for (const s of $$("[data-problems] summary", doc)) {
    s.addEventListener("click", (e) => {
      if ((s.parentElement as HTMLDetailsElement).open && window.matchMedia("(min-width: 1024px)").matches) e.preventDefault();
    }, { signal });
  }
  ask();
  return () => {
    off.abort();
    cancelAnimationFrame(raf);
  };
}
