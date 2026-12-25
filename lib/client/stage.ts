/** Home page: three scenes on one table. The same eight blocks travel through all of them. */
import { PICTURES, PIECE_IDS, PIECES, type PictureId, type PieceId } from "../blocks/pieces";
import { click, isMuted, setMuted } from "../blocks/sound";
import type { Table } from "../blocks/table";
import { $, $$, lastPicture, loadTable, opened, rectIn, setPicture, type Cleanup, type Spread } from "./dom";

const WIDE: Spread = {
  dome1: [0.13, 0.7, -16], corner: [0.23, 0.22, 24], tall: [0.31, 0.62, 34], sq1: [0.4, 0.2, -14],
  sq2: [0.44, 0.84, 40], ball: [0.93, 0.3, 0], dome2: [0.88, 0.8, 162], wedge: [0.07, 0.24, -24],
};
const TALL: Spread = {
  dome1: [0.2, 0.86, -14], corner: [0.44, 0.1, 24], tall: [0.62, 0.86, 30], sq1: [0.14, 0.14, -14],
  sq2: [0.9, 0.62, 40], ball: [0.9, 0.88, 0], dome2: [0.77, 0.15, 166], wedge: [0.1, 0.5, -24],
};

export function mountStage(el: HTMLElement): Cleanup {
  const off = new AbortController();
  const { signal } = off;
  const inner = $(".stage-inner", el)!;
  const chapters = $$("[data-chapter]", el);
  const slots = chapters.map((c) => $("[data-slot]", c)!);
  const services = $$<HTMLButtonElement>("[data-service]", el);
  const skills = $$<HTMLButtonElement>("[data-skill]", el);
  const skillSay = $("[data-skill-say]", el)!;
  const skillRest = skillSay.textContent ?? "";
  const build = $<HTMLButtonElement>("[data-build]", el);
  const buildSay = $("[data-build-say]", el);
  const sound = $<HTMLButtonElement>("[data-sound]", el);

  let table: Table | null = null;
  let chapter = 0;
  let picture: PictureId = "robot";
  let removed: PieceId | null = null;
  let homeTimer = 0;
  /** Which place in the m each block holds in the first scene. */
  const filled = new Map<PieceId, PieceId>();
  let done = false;

  /* ---------- words, which work with or without the 3D table ---------- */

  function showService(btn: HTMLButtonElement) {
    picture = btn.dataset.service as PictureId;
    services.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    $("[data-service-title]", el)!.textContent = btn.dataset.title!;
    $("[data-service-text]", el)!.textContent = btn.dataset.text!;
    $$<HTMLAnchorElement>("[data-service-link]", el).forEach((a) => (a.hidden = a.dataset.serviceLink !== picture));
    setPicture($("[data-picture]", slots[2]), picture);
  }
  function showSkill(id: PieceId | null) {
    skills.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.skill === id)));
    skillSay.textContent = id ? skills.find((b) => b.dataset.skill === id)!.dataset.without! : skillRest;
    $$<SVGElement>("[data-piece]", slots[1]).forEach((p) => (p.style.opacity = p.dataset.piece === id ? "0.12" : ""));
  }
  const showBuilt = (v: boolean) => {
    done = v;
    if (build) build.textContent = v ? "Mix them up again" : "Put it together for me";
    if (buildSay) buildSay.textContent = v ? "That is the m. Scroll to see what else these eight pieces make." : "";
  };

  /* ---------- the table ---------- */

  const mid = (i: number) => {
    const r = rectIn(slots[i], inner);
    return { cx: r.x + r.w / 2, cy: r.y + r.h / 2, ...r };
  };
  /** Middle of the m in each scene. */
  const mAt = (i: number) => {
    const r = mid(i);
    const k = table!.scale;
    if (i === 0) {
      const wide = r.w > 760;
      return { cx: r.x + r.w * (wide ? 0.655 : 0.5), cy: r.y + r.h * 0.5 };
    }
    return { cx: r.cx, cy: r.cy - 26 * k };
  };
  function zone(i: number) {
    const { cx, cy } = mAt(i);
    const k = table!.scale;
    table!.zone = i > 1 ? null : { x: cx - 150 * k, y: cy - 112 * k, w: 300 * k, h: 224 * k };
  }
  function measure() {
    const a = mid(0);
    const b = mid(1);
    const c = mid(2);
    const k = Math.min((a.w * (a.w > 760 ? 0.42 : a.w > 480 ? 0.54 : 0.68)) / 240, (a.h * 0.6) / 168, b.w / 250, b.h / 246, c.w / 336, c.h / 292);
    table!.resize(k, { x: 6, y: 66, w: inner.clientWidth - 12, h: (chapter === 0 ? a.y + a.h : inner.clientHeight) - 66 });
    const o = $("[data-outline]", slots[0]);
    if (o) {
      const m = mAt(0);
      o.style.width = `${PICTURES.m.width * k}px`;
      o.style.left = `${m.cx - a.x}px`;
      o.style.top = `${m.cy - a.y}px`;
    }
    zone(chapter);
  }
  function scatter(how: "drop" | "slide" | "instant") {
    const r = mid(0);
    const spread = r.w > 760 ? WIDE : TALL;
    filled.clear();
    showBuilt(false);
    PIECE_IDS.forEach((id, i) => {
      const [x, y, a] = spread[id];
      table!.send(id, table!.pose(id, r.x + r.w * x, r.y + r.h * y, a), { drop: how === "drop", instant: how === "instant", delay: how === "drop" ? 120 + i * 85 : i * 30 });
    });
  }
  function buildM(i: number, instant = false) {
    const { cx, cy } = mAt(i);
    table!.arrange("m", cx, cy, { instant, then: "placed" });
  }
  function takeOut(id: PieceId, leave = false) {
    removed = id;
    showSkill(id);
    const { cx, cy } = mAt(1);
    const k = table!.scale;
    PIECE_IDS.forEach((p, i) => {
      if (p === id) {
        if (!leave) table!.send(p, table!.pose(p, cx + (i % 2 ? 34 : -34) * k, cy + 127 * k, i % 2 ? 16 : -14), { then: "free" });
        return;
      }
      // Without one, the rest lose their footing.
      const [x, y, r] = PICTURES.m.pieces[p];
      const s = i % 2 ? 1 : -1;
      table!.send(p, table!.pose(p, cx + (x * 1.035 + s * 4) * k, cy + (y * 1.03 + (i % 3) * 2) * k, r + s * (4 + (i % 3) * 3)), { then: "placed", delay: 60 + i * 12 });
    });
  }
  function putBack() {
    removed = null;
    showSkill(null);
    if (table) buildM(1);
  }
  function drawPicture(instant = false) {
    const { cx, cy } = mid(2);
    table!.arrange(picture, cx, cy, { instant });
    lastPicture.set(picture);
  }

  function enter(i: number, instant = false) {
    chapter = i;
    chapters.forEach((c, n) => c.classList.toggle("is-on", n === i));
    inner.dataset.scene = String(i);
    if (!table) return;
    clearTimeout(homeTimer);
    measure();
    if (i === 0) scatter(instant ? "instant" : "slide");
    if (i === 1) {
      removed = null;
      showSkill(null);
      buildM(1, instant);
      lastPicture.set("m");
    }
    if (i === 2) drawPicture(instant);
  }

  const live = () => document.documentElement.classList.contains("live");
  const step = () => window.innerHeight * 0.85;
  const wanted = () => Math.max(0, Math.min(chapters.length - 1, Math.floor(-el.getBoundingClientRect().top / step() + 0.35)));
  const onScroll = () => {
    if (!live() || table?.busy) return;
    const w = wanted();
    if (w !== chapter) enter(w);
  };

  function drop(id: PieceId, x: number, y: number): boolean {
    const t = table!;
    const k = t.scale;
    if (chapter === 0) {
      const { cx, cy } = mAt(0);
      const taken = new Set(filled.values());
      const spot = PIECE_IDS.filter((p) => PIECES[p].shape === PIECES[id].shape && !taken.has(p))
        .map((p) => ({ p, d: Math.hypot(cx + PICTURES.m.pieces[p][0] * k - x, cy + PICTURES.m.pieces[p][1] * k - y) }))
        .sort((a, b) => a.d - b.d)[0];
      if (!spot || spot.d > 44 * k) return false;
      filled.set(id, spot.p);
      const [sx, sy, sr] = PICTURES.m.pieces[spot.p];
      t.send(id, t.pose(id, cx + sx * k, cy + sy * k, sr), { quick: true, then: "placed" });
      click(0.85, 0.75 + filled.size * 0.045, 0.16);
      if (filled.size === PIECE_IDS.length) {
        showBuilt(true);
        window.setTimeout(() => t === table && chapter === 0 && t.cheer(), 320);
      }
      return true;
    }
    if (chapter === 1) {
      const { cx, cy } = mAt(1);
      const [hx, hy] = PICTURES.m.pieces[id];
      const near = Math.hypot(cx + hx * k - x, cy + hy * k - y) < 60 * k;
      if (near) {
        click(0.85, 1, 0.16);
        putBack();
      } else if (removed && removed !== id) {
        // One at a time: the first block goes home.
        takeOut(id, true);
      } else takeOut(id, true);
      return true;
    }
    clearTimeout(homeTimer);
    homeTimer = window.setTimeout(() => table && chapter === 2 && !table.busy && drawPicture(), 700);
    return false;
  }

  async function start() {
    const mod = await loadTable();
    if (signal.aborted) return;
    if (!mod) return flat();
    await document.fonts?.ready;
    if (signal.aborted || !live()) return;
    try {
      table = new mod.Table(inner, {
        onDrop: drop,
        onPick: (id) => {
          clearTimeout(homeTimer);
          filled.delete(id);
          if (chapter === 0 && done) showBuilt(false);
        },
        onLost: flat,
      });
    } catch {
      return flat();
    }
    chapter = wanted();
    enter(chapter, true);
    el.classList.add("has-table");
    await opened();
    if (table && !signal.aborted && chapter === 0 && !filled.size) scatter("drop");
  }
  /** No 3D here: lay the scenes out one after another with flat pictures. */
  function flat() {
    document.documentElement.classList.remove("live");
    el.classList.remove("has-table");
    table?.dispose();
    table = null;
  }

  services.forEach((b) =>
    b.addEventListener("click", () => {
      showService(b);
      if (table && chapter === 2) {
        clearTimeout(homeTimer);
        drawPicture();
        click(0.3, 0.9);
      }
    }, { signal }),
  );
  skills.forEach((b) => {
    const id = b.dataset.skill as PieceId;
    b.addEventListener("click", () => {
      if (removed === id) return putBack();
      if (table) takeOut(id);
      else {
        removed = id;
        showSkill(id);
      }
      click(0.4, 0.8);
    }, { signal });
    b.addEventListener("pointerenter", () => !removed && table && chapter === 1 && !table.busy && table.raise(id), { signal });
    b.addEventListener("pointerleave", () => table?.raise(null), { signal });
  });
  build?.addEventListener("click", () => {
    if (!table) return;
    if (done) return scatter("slide");
    buildM(0);
    PIECE_IDS.forEach((id) => filled.set(id, id));
    showBuilt(true);
  }, { signal });
  if (sound) {
    const paint = () => sound.setAttribute("aria-pressed", String(!isMuted()));
    paint();
    sound.addEventListener("click", () => {
      setMuted(!isMuted());
      paint();
      click(0.6);
    }, { signal });
  }

  // Tabbing into a scene that is not on screen brings it on screen.
  el.addEventListener("focusin", (e) => {
    const i = chapters.findIndex((c) => c.contains(e.target as Node));
    if (live() && i >= 0 && i !== chapter) window.scrollTo({ top: el.offsetTop + i * step(), behavior: "auto" });
  }, { signal });
  window.addEventListener("scroll", onScroll, { signal, passive: true });

  let w = 0;
  const ro = new ResizeObserver(() => {
    if (!table) return;
    const size = inner.clientWidth * 1e4 + inner.clientHeight;
    if (size === w) return;
    const first = w === 0;
    w = size;
    if (!first) enter(chapter, true);
  });
  ro.observe(inner);

  showService(services.find((b) => b.dataset.service === picture) ?? services[0]);
  if (live()) void start();

  return () => {
    off.abort();
    ro.disconnect();
    clearTimeout(homeTimer);
    table?.dispose();
    table = null;
  };
}
