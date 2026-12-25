/** Home opening: scrolling plays the rendered sequence and swaps the two messages. */
import { $, $$, isLive, type Cleanup } from "./dom";

type Frame = HTMLImageElement & { ok?: boolean };
interface Seq { small: boolean; frames: Frame[]; get(i: number, done?: () => void): void }
const shared = () => window as unknown as { __seq?: Seq };

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const pad = (i: number) => String(i).padStart(2, "0");

/** The loading screen has usually fetched the first frames already. After moving between pages it has not. */
function sequence(small: boolean): Seq {
  const w = shared();
  if (w.__seq && w.__seq.small === small) return w.__seq;
  const frames: Frame[] = [];
  return (w.__seq = {
    small,
    frames,
    get(i, done) {
      if (frames[i]) return done?.();
      const m: Frame = new Image();
      frames[i] = m;
      m.decoding = "async";
      m.onload = m.onerror = () => {
        m.ok = m.naturalWidth > 0;
        done?.();
      };
      m.src = `/hero/${small ? "s" : "l"}${pad(i)}.webp`;
    },
  });
}

export function mountHero(el: HTMLElement): Cleanup {
  if (!isLive()) return () => {};
  const off = new AbortController();
  const { signal } = off;
  const n = Number(el.dataset.seq);
  const pin = $(".hero-pin", el)!;
  const [a, b] = $$("[data-scene]", el);
  const tags = $$("[data-x]", b);
  const canvas = document.createElement("canvas");
  canvas.className = "hero-canvas";
  canvas.setAttribute("aria-hidden", "true");
  pin.prepend(canvas);
  const ctx = canvas.getContext("2d")!;
  const wide = window.matchMedia("(min-width: 1024px)");
  let seq = sequence(!wide.matches);
  let raf = 0;
  let drawn = "";

  const progress = () => clamp(-el.getBoundingClientRect().top / (el.offsetHeight - window.innerHeight || 1));

  function nearest(i: number) {
    for (let d = 0; d < n; d++) {
      if (seq.frames[i - d]?.ok) return i - d;
      if (seq.frames[i + d]?.ok) return i + d;
    }
    return -1;
  }
  function paint() {
    raf = 0;
    const p = progress();
    const i = nearest(Math.round(clamp((p - 0.04) / 0.7) * (n - 1)));
    const W = canvas.clientWidth;
    const H = canvas.clientHeight;
    const key = `${i} ${W} ${H} ${seq.small}`;
    if (i >= 0 && key !== drawn) {
      drawn = key;
      const img = seq.frames[i];
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
      }
      const k = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
      const iw = img.naturalWidth * k;
      const ih = img.naturalHeight * k;
      // Wide screens keep the right edge, so no piece is ever cut off.
      ctx.drawImage(img, wide.matches ? canvas.width - iw : (canvas.width - iw) / 2, (canvas.height - ih) / 2, iw, ih);
      el.classList.add("is-running");
    }

    const first = 1 - clamp((p - 0.16) / 0.14);
    const second = clamp((p - 0.36) / 0.14);
    show(a, first, (1 - first) * -36);
    show(b, second, (1 - second) * 36);
    if (wide.matches) {
      // The same "cover" fit as the picture, so every caption stays under its piece. It keeps the right edge and is centred from top to bottom.
      const middle = pin.clientHeight / 2;
      const k = Math.max(W / 1600, H / 900);
      const named = clamp((p - 0.72) / 0.12);
      tags.forEach((t) => {
        const x = W - (1 - Number(t.dataset.x)) * 1600 * k;
        const y = middle + (Number(t.dataset.y) - 0.5) * 900 * k;
        t.style.transform = `translate(${x}px, ${y}px) translateX(-50%)`;
        t.style.opacity = String(named);
      });
    }
  }
  function show(scene: HTMLElement, v: number, y: number) {
    const words = $(".hero-words", scene)!;
    scene.style.opacity = String(v);
    scene.style.visibility = v > 0.01 ? "visible" : "hidden";
    words.style.transform = `translateY(${y}px)`;
  }
  const ask = () => {
    if (!raf) raf = requestAnimationFrame(paint);
  };

  function load() {
    // Every fourth frame first, so scrolling works straight away, then the rest.
    const order = [...Array(n).keys()].sort((x, y) => Number(x % 4 !== 0) - Number(y % 4 !== 0) || x - y);
    order.forEach((i) => seq.get(i));
    const mine = seq;
    mine.frames.forEach((f) => f.addEventListener("load", () => mine === seq && (f.ok = true) && ask(), { signal }));
  }
  load();
  ask();

  // Tabbing to a link in a scene that has scrolled away brings that scene back.
  el.addEventListener("focusin", (e) => {
    const inB = b.contains(e.target as Node);
    const p = progress();
    if (!inB && p > 0.2) window.scrollTo({ top: el.offsetTop });
  }, { signal });
  window.addEventListener("scroll", ask, { signal, passive: true });
  window.addEventListener("site:open", ask, { signal });
  wide.addEventListener("change", () => {
    seq = sequence(!wide.matches);
    drawn = "";
    load();
    ask();
  }, { signal });
  const ro = new ResizeObserver(ask);
  ro.observe(canvas);

  return () => {
    off.abort();
    ro.disconnect();
    cancelAnimationFrame(raf);
    canvas.remove();
    el.classList.remove("is-running");
  };
}
