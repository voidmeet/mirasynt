/*
 * Scroll scenes, framework-free. Each init* takes the section root and returns a cleanup function.
 * The site calls them from React (useEffect); the static preview calls them directly.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

export const prefersReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Cleanup = () => void;
const scoped = (root: Element, fn: () => void | Cleanup): Cleanup => {
  const ctx = gsap.context(fn, root);
  return () => ctx.revert();
};

/** Hero: the star blooms, the headline rises line by line, then the rest fades in. */
export function initHeroIntro(root: HTMLElement): Cleanup {
  const h1 = root.querySelector<HTMLElement>("[data-split]");
  if (!h1) return () => {};
  if (prefersReduced()) {
    h1.classList.add("is-split");
    return () => {};
  }
  return scoped(root, () => {
    const split = SplitText.create(h1, { type: "lines", mask: "lines", linesClass: "line" });
    h1.classList.add("is-split");
    gsap
      .timeline({ defaults: { ease: "expo.out" } })
      .from(".hero-star", { scale: 0.4, autoAlpha: 0, duration: 2.2 }, 0)
      .from(split.lines, { yPercent: 110, duration: 1.4, stagger: 0.12 }, 0.35)
      .from(".hero-fade", { y: 24, autoAlpha: 0, duration: 1.1, stagger: 0.1 }, 0.9);
    return () => split.revert();
  });
}

/** Synthesis: eight discipline chips fly into the pulse, then the copy arrives (pinned, scrubbed). */
export function initSynthesis(root: HTMLElement): Cleanup {
  if (prefersReduced()) {
    gsap.set(root.querySelectorAll(".syn-word"), { autoAlpha: 0 });
    return () => {};
  }
  return scoped(root, () => {
    const words = gsap.utils.toArray<HTMLElement>(".syn-word");
    const center = root.querySelector<HTMLElement>(".syn-core")!;
    const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: "top top", end: "+=160%", scrub: 0.8, pin: true } });
    words.forEach((w, i) => {
      tl.to(
        w,
        {
          x: () => {
            const a = w.getBoundingClientRect();
            const b = center.getBoundingClientRect();
            return b.left + b.width / 2 - (a.left + a.width / 2);
          },
          y: () => {
            const a = w.getBoundingClientRect();
            const b = center.getBoundingClientRect();
            return b.top + b.height / 2 - (a.top + a.height / 2);
          },
          scale: 0.2,
          autoAlpha: 0,
          ease: "power2.in",
          duration: 0.8,
        },
        i * 0.05,
      );
    });
    tl.fromTo(".syn-core", { scale: 0.6 }, { scale: 1.6, ease: "power2.out", duration: 0.6 }, 0.6)
      .fromTo(".syn-copy", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.45 }, 1.2)
      .to({}, { duration: 0.35 });
  });
}

/** Practices: vertical scroll drives a horizontal rail on wide screens. */
export function initRail(root: HTMLElement): Cleanup {
  if (prefersReduced()) return () => {};
  const track = root.querySelector<HTMLElement>("[data-rail-track]");
  if (!track) return () => {};
  const mm = gsap.matchMedia();
  mm.add("(min-width: 1024px)", () => {
    const distance = () => track.scrollWidth - window.innerWidth;
    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: { trigger: root, start: "top top", end: () => `+=${distance()}`, scrub: 0.6, pin: true, invalidateOnRefresh: true },
    });
    root.querySelectorAll<HTMLElement>(".rail-art").forEach((art) => {
      gsap.fromTo(
        art,
        { rotate: -12, scale: 0.85 },
        { rotate: 0, scale: 1, ease: "none", scrollTrigger: { trigger: art, containerAnimation: tween, start: "left right", end: "center center", scrub: true } },
      );
    });
  });
  return () => mm.revert();
}

/** Process: the line fills, the pulse travels down it, and each step lights up as it's reached. */
export function initProcess(root: HTMLElement): Cleanup {
  if (prefersReduced()) {
    root.querySelectorAll(".proc-step").forEach((s) => s.classList.add("is-on"));
    return () => {};
  }
  return scoped(root, () => {
    const list = root.querySelector<HTMLElement>(".proc-list")!;
    const st = { trigger: list, start: "top 60%", end: "bottom 60%", scrub: true };
    gsap.fromTo(".proc-fill", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: st });
    gsap.fromTo(".proc-pulse", { y: 0 }, { y: () => list.offsetHeight, ease: "none", scrollTrigger: { ...st, invalidateOnRefresh: true } });
    gsap.utils.toArray<HTMLElement>(".proc-step").forEach((step) => {
      ScrollTrigger.create({ trigger: step, start: "top 62%", end: "bottom 62%", toggleClass: { targets: step, className: "is-on" } });
    });
  });
}

/** Principles: a statement that lights up word by word as you read it. */
export function initPrinciples(root: HTMLElement): Cleanup {
  const el = root.querySelector<HTMLElement>("[data-split]");
  if (!el) return () => {};
  if (prefersReduced()) {
    el.classList.add("is-split");
    return () => {};
  }
  return scoped(root, () => {
    const split = SplitText.create(el, { type: "words" });
    el.classList.add("is-split");
    gsap.fromTo(split.words, { opacity: 0.14 }, { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 45%", scrub: true } });
    return () => split.revert();
  });
}

/** Smooth scroll on GSAP's clock. Returns the Lenis instance (or null) and a cleanup. */
export function initSmoothScroll(): { lenis: Lenis | null; cleanup: Cleanup } {
  if (prefersReduced()) return { lenis: null, cleanup: () => {} };
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return {
    lenis,
    cleanup: () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    },
  };
}

/** Pulse cursor: red dot plus trailing ring that grows over interactive elements. */
export function initCursor(dot: HTMLElement, ring: HTMLElement): Cleanup {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!fine || prefersReduced()) return () => {};
  document.documentElement.classList.add("has-cursor");
  const dx = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3" });
  const dy = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3" });
  const rx = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
  const ry = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });
  let shown = false;
  const move = (e: PointerEvent) => {
    if (!shown) {
      gsap.to([dot, ring], { autoAlpha: 1, duration: 0.3 });
      shown = true;
    }
    dx(e.clientX);
    dy(e.clientY);
    rx(e.clientX);
    ry(e.clientY);
  };
  const over = (e: PointerEvent) => {
    const hot = (e.target as HTMLElement).closest("a, button, summary, label, [data-cursor]");
    gsap.to(ring, { scale: hot ? 1.9 : 1, borderColor: hot ? "#FFB547" : "#FF4D2E", duration: 0.35, ease: "power3" });
    gsap.to(dot, { scale: hot ? 0.6 : 1, duration: 0.3 });
  };
  const leave = () => {
    gsap.to([dot, ring], { autoAlpha: 0, duration: 0.3 });
    shown = false;
  };
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerover", over, { passive: true });
  document.documentElement.addEventListener("pointerleave", leave);
  return () => {
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerover", over);
    document.documentElement.removeEventListener("pointerleave", leave);
    document.documentElement.classList.remove("has-cursor");
  };
}

/** Magnetic pull toward the pointer for an element (buttons). */
export function initMagnetic(el: HTMLElement): Cleanup {
  const target = el.firstElementChild as HTMLElement | null;
  if (!target) return () => {};
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = target.getBoundingClientRect();
    gsap.to(target, { x: (e.clientX - (r.left + r.width / 2)) * 0.25, y: (e.clientY - (r.top + r.height / 2)) * 0.35, duration: 0.4, ease: "power3" });
  };
  const onLeave = () => gsap.to(target, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.45)" });
  el.addEventListener("pointermove", onMove);
  el.addEventListener("pointerleave", onLeave);
  return () => {
    el.removeEventListener("pointermove", onMove);
    el.removeEventListener("pointerleave", onLeave);
  };
}
