/**
 * Home page: one table, six scenes. Scrolling moves a playhead through them, and the same eight blocks fly from
 * each scene's picture to the next. At rest in a scene they are real blocks again, to pick up and knock about.
 */
import { PICTURES, PIECE_IDS, PIECES, type PictureId, type PieceId } from "../blocks/pieces";
import { click, isMuted, setMuted } from "../blocks/sound";
import type { Poses, Table } from "../blocks/table";
import { $, $$, lastPicture, loadTable, opened, rectIn, setPicture, type Cleanup, type Spread } from "./dom";

const WIDE: Spread = {
  dome1: [0.13, 0.7, -16], corner: [0.23, 0.22, 24], tall: [0.31, 0.62, 34], sq1: [0.4, 0.2, -14],
  sq2: [0.44, 0.84, 40], ball: [0.93, 0.3, 0], dome2: [0.88, 0.8, 162], wedge: [0.07, 0.24, -24],
};
const TALL: Spread = {
  dome1: [0.2, 0.86, -14], corner: [0.44, 0.1, 24], tall: [0.62, 0.86, 30], sq1: [0.14, 0.14, -14],
  sq2: [0.9, 0.62, 40], ball: [0.9, 0.88, 0], dome2: [0.77, 0.15, 166], wedge: [0.1, 0.5, -24],
};

/** Scrolling, in screens: how long each scene holds, and how long the way to the next one takes. */
const HOLD = [0.1, 0.5, 0.35, 0.3, 0.3, 0.4];
const MOVE = [0.85, 0.85, 0.55, 0.55, 0.55];
const TOTAL = [...HOLD, ...MOVE].reduce((a, b) => a + b, 0);
/** Table colour in each scene. */
const TABLE = [[67, 15, 73], [67, 15, 73], [34, 12, 66], [11, 74, 58], [74, 18, 80], [98, 20, 56]];
const CUES = ["Scroll to put it together", "Scroll to see every service"];

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

export function mountStage(el: HTMLElement): Cleanup {
  const off = new AbortController();
  const { signal } = off;
  const inner = $(".stage-inner", el)!;
  const chapters = $$("[data-chapter]", el);
  const slots = chapters.map((c) => $("[data-slot]", c)!);
  const services = $$<HTMLButtonElement>("[data-service]", el);
  const practices = $$("[data-practice]", el);
  const skills = $$<HTMLButtonElement>("[data-skill]", el);
  const skillSay = $("[data-skill-say]", el)!;
  const skillRest = skillSay.textContent ?? "";
  const build = $<HTMLButtonElement>("[data-build]", el);
  const buildSay = $("[data-build-say]", el);
  const sound = $<HTMLButtonElement>("[data-sound]", el);
  const cue = $("[data-cue]", el);
  const cueText = $("[data-cue-text]", el);
  const outline = $("[data-outline]", inner);

  const scenes: { chapter: number; picture: PictureId }[] = [
    { chapter: 0, picture: "mixed" },
    { chapter: 1, picture: "m" },
    ...practices.map((p) => ({ chapter: 2, picture: p.dataset.lead as PictureId })),
  ];
  const LAST = scenes.length - 1;

  let table: Table | null = null;
  /** The playhead, in scenes. `rest` is the scene it stands still in, if it does. */
  let head = 0;
  let rest: number | null = null;
  let near = -1;
  let removed: PieceId | null = null;
  let homeTimer = 0;
  /** Which place in the m each block holds in the first scene. */
  const filled = new Map<PieceId, PieceId>();
  let done = false;

  /* ---------- words, which work with or without the 3D table ---------- */

  function showService(btn: HTMLButtonElement) {
    const picture = btn.dataset.service as PictureId;
    services.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    practices.forEach((p) => p.classList.toggle("is-on", p.contains(btn)));
    $("[data-service-text]", el)!.textContent = btn.dataset.text!;
    $("[data-service-solved]", el)!.textContent = btn.dataset.solved!;
    $$<HTMLAnchorElement>("[data-service-link]", el).forEach((a) => (a.hidden = a.dataset.serviceLink !== picture));
    setPicture($("[data-picture]", slots[2]), picture);
  }
  function showPractice(i: number) {
    const b = services.find((s) => s.dataset.service === scenes[i + 2].picture);
    if (b) showService(b);
  }
  function showSkill(id: PieceId | null) {
    skills.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.skill === id)));
    skillSay.textContent = id ? skills.find((b) => b.dataset.skill === id)!.dataset.without! : skillRest;
    $$<SVGElement>("[data-piece]", slots[1]).forEach((p) => (p.style.opacity = p.dataset.piece === id ? "0.12" : ""));
  }
  const showBuilt = (v: boolean) => {
    done = v;
    if (build) build.textContent = v ? "Mix them up again" : "Put it together for me";
    if (buildSay) buildSay.textContent = v ? "Solved." : "";
  };

  /* ---------- the table ---------- */

  const mid = (i: number) => {
    const r = rectIn(slots[i], inner);
    return { cx: r.x + r.w / 2, cy: r.y + r.h / 2, ...r };
  };
  let ms = [{ cx: 0, cy: 0 }, { cx: 0, cy: 0 }];
  /** Where every block belongs in each scene. */
  let plan: Poses[] = [];
  /** A scene the visitor has touched is left from, and returned to, the way they left it. */
  let kept: { scene: number; poses: Poses } | null = null;

  function measure() {
    const a = mid(0);
    const b = mid(1);
    const c = mid(2);
    const t = table!;
    const k = Math.min((a.w * (a.w > 760 ? 0.42 : a.w > 480 ? 0.54 : 0.68)) / 240, (a.h * 0.66) / 168, b.w / 250, b.h / 246, c.w / 320, c.h / 286);
    const scene = near < 0 ? 0 : near;
    t.resize(k, { x: 6, y: 66, w: inner.clientWidth - 12, h: (scene === 0 ? a.y + a.h : inner.clientHeight) - 66 });
    ms = [{ cx: a.x + a.w * (a.w > 760 ? 0.655 : 0.5), cy: a.y + a.h * 0.5 }, { cx: b.cx, cy: b.cy - 26 * k }];
    const spread = a.w > 760 ? WIDE : TALL;
    plan = scenes.map((s, i) => {
      if (i === 0) return Object.fromEntries(PIECE_IDS.map((id) => [id, t.pose(id, a.x + a.w * spread[id][0], a.y + a.h * spread[id][1], spread[id][2])])) as Poses;
      if (i === 1) return t.posesOf("m", ms[1].cx, ms[1].cy);
      return t.posesOf(s.picture, c.cx, c.cy);
    });
    if (outline) outline.style.width = `${PICTURES.m.width * k}px`;
    const m = ms[scene];
    t.zone = m ? { x: m.cx - 150 * k, y: m.cy - 112 * k, w: 300 * k, h: 224 * k } : null;
  }
  const posesAt = (i: number) => (kept?.scene === i ? kept.poses : plan[i]);

  function scatter(how: "drop" | "slide") {
    filled.clear();
    showBuilt(false);
    PIECE_IDS.forEach((id, i) => table!.send(id, plan[0][id], { drop: how === "drop", delay: how === "drop" ? 120 + i * 95 : i * 34 }));
  }
  function takeOut(id: PieceId, leave = false) {
    removed = id;
    showSkill(id);
    const { cx, cy } = ms[1];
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
    if (table) table.arrange("m", ms[1].cx, ms[1].cy, { then: "placed" });
  }
  function drawPicture() {
    const { cx, cy } = mid(2);
    table!.arrange(scenes[near].picture, cx, cy);
    lastPicture.set(scenes[near].picture);
  }

  /* ---------- the playhead ---------- */

  const live = () => document.documentElement.classList.contains("live");
  /** Screens scrolled into the stage, on the scale of HOLD and MOVE. */
  const scrolled = () => {
    const room = el.offsetHeight - window.innerHeight;
    return room > 0 ? clamp(-el.getBoundingClientRect().top / room) * TOTAL : 0;
  };
  const wanted = () => {
    let y = scrolled();
    for (let i = 0; i < LAST; i++) {
      if ((y -= HOLD[i]) <= 0) return i;
      if (y < MOVE[i]) return i + y / MOVE[i];
      y -= MOVE[i];
    }
    return LAST;
  };
  function goTo(i: number) {
    let y = HOLD[i] * 0.5;
    for (let n = 0; n < i; n++) y += HOLD[n] + MOVE[n];
    const room = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + (y / TOTAL) * room, behavior: "smooth" });
  }

  /** Everything on the page that follows the playhead. */
  function show() {
    chapters.forEach((c, n) => {
      const lo = n;
      const hi = n === 2 ? LAST : n;
      const d = head < lo ? head - lo : head > hi ? head - hi : 0;
      c.style.setProperty("--d", d.toFixed(4));
      c.style.opacity = clamp(1.12 - Math.abs(d) * 2.6).toFixed(3);
      c.classList.toggle("is-on", Math.abs(d) < 0.3);
    });
    const a = Math.floor(head);
    const b = Math.min(LAST, a + 1);
    const t = head - a;
    inner.style.backgroundColor = `rgb(${TABLE[a].map((v, i) => Math.round(v + (TABLE[b][i] - v) * t)).join(",")})`;
    if (outline && table) {
      const t = clamp(head);
      const e = t * t * (3 - 2 * t);
      const x = ms[0].cx + (ms[1].cx - ms[0].cx) * e;
      const y = ms[0].cy + (ms[1].cy - ms[0].cy) * e;
      outline.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`;
      outline.style.opacity = clamp((0.97 - head) * 8).toFixed(3);
    }
    const n = Math.round(head);
    if (n === near) return;
    near = n;
    if (n >= 2) showPractice(n - 2);
    if (n !== 1 && removed) {
      removed = null;
      showSkill(null);
    }
    if (cueText) {
      const next = practices[n - 1];
      cueText.textContent = CUES[n] ?? (next ? `Next: ${$("h3", next)!.textContent!.trim()}` : "Scroll to start with your problem");
    }
  }

  /** The playhead has stopped in scene i: the blocks belong to the visitor again. */
  function settle(i: number) {
    if (!table || rest === i) return;
    rest = i;
    if (kept?.scene !== i) {
      filled.clear();
      showBuilt(false);
    }
    kept = null;
    measure();
    table.rest(i === 1 ? "placed" : "free");
    lastPicture.set(scenes[i].picture);
  }
  function leave() {
    if (rest === null || !table) return;
    clearTimeout(homeTimer);
    kept = { scene: rest, poses: table.poses() };
    rest = null;
  }

  let raf = 0;
  let last = 0;
  let still = 0;
  let from = window.scrollY;
  let way = 1;
  function tick(now: number) {
    raf = 0;
    const dt = Math.min(50, Math.max(1, now - last));
    last = now;
    still += dt;
    if (table?.busy) return ask();
    let goal = wanted();
    // Never run against the hand on the wheel: the blocks may already be ahead of it.
    if (still < 150) goal = way > 0 ? Math.max(goal, Math.min(head, Math.ceil(goal))) : Math.min(goal, Math.max(head, Math.floor(goal)));
    // Hands off: finish the move that was started.
    else goal = way > 0 ? Math.floor(goal + 0.8) : Math.ceil(goal - 0.8);
    const gap = goal - head;
    if (Math.abs(gap) > 0.0008) {
      if (rest !== null) leave();
      // Quick to follow a scroll, slow and even when finishing by itself.
      const step = gap * (1 - Math.exp(-dt / (still < 150 ? 120 : 230)));
      head += Math.abs(step) < Math.abs(gap) ? step : gap;
    } else head = goal;
    show();
    if (table) {
      if (Number.isInteger(head)) {
        if (rest !== head) {
          table.blend(posesAt(head), posesAt(head), 1);
          settle(head);
        }
      } else {
        const a = Math.floor(head);
        table.blend(posesAt(a), posesAt(a + 1), head - a, a < 2 ? 1 : 0);
      }
    }
    if (!Number.isInteger(head) || still < 150) ask();
  }
  function ask() {
    if (raf || signal.aborted) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
  const onScroll = () => {
    if (!live()) return;
    const y = window.scrollY;
    if (y !== from) way = y > from ? 1 : -1;
    from = y;
    still = 0;
    ask();
  };

  function drop(id: PieceId, x: number, y: number): boolean {
    const t = table!;
    const k = t.scale;
    if (near === 0) {
      const { cx, cy } = ms[0];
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
        window.setTimeout(() => t === table && near === 0 && t.cheer(), 320);
      }
      return true;
    }
    if (near === 1) {
      const { cx, cy } = ms[1];
      const [hx, hy] = PICTURES.m.pieces[id];
      if (Math.hypot(cx + hx * k - x, cy + hy * k - y) < 60 * k) {
        click(0.85, 1, 0.16);
        putBack();
      } else takeOut(id, true);
      return true;
    }
    clearTimeout(homeTimer);
    homeTimer = window.setTimeout(() => table && rest !== null && near > 1 && !table.busy && drawPicture(), 700);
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
          if (near === 0 && done) showBuilt(false);
        },
        onLost: flat,
      });
    } catch {
      return flat();
    }
    head = Math.round(wanted());
    show();
    measure();
    table.blend(plan[head], plan[head], 1);
    settle(head);
    show();
    await table.ready();
    if (signal.aborted || !el.isConnected || !table) return;
    el.classList.add("has-table");
    await opened();
    if (table && !signal.aborted && rest === 0 && !filled.size) scatter("drop");
  }
  /** No 3D here: lay the scenes out one after another with flat pictures. */
  function flat() {
    document.documentElement.classList.remove("live");
    el.classList.remove("has-table");
    chapters.forEach((c) => c.removeAttribute("style"));
    inner.removeAttribute("style");
    table?.dispose();
    table = null;
  }

  services.forEach((b) =>
    b.addEventListener("click", () => {
      showService(b);
      if (!table || near < 2) return;
      scenes[near].picture = b.dataset.service as PictureId;
      if (rest !== null) {
        clearTimeout(homeTimer);
        drawPicture();
      } else measure();
      click(0.3, 0.9);
    }, { signal }),
  );
  practices.forEach((p, i) => $("[data-practice-go]", p)?.addEventListener("click", () => (live() ? goTo(i + 2) : showPractice(i)), { signal }));
  cue?.addEventListener("click", (e) => {
    if (near >= LAST) return;
    e.preventDefault();
    goTo(near + 1);
  }, { signal });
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
    b.addEventListener("pointerenter", () => !removed && table && rest === 1 && !table.busy && table.raise(id), { signal });
    b.addEventListener("pointerleave", () => rest === 1 && table?.raise(null), { signal });
  });
  build?.addEventListener("click", () => {
    if (!table || rest !== 0) return;
    if (done) return scatter("slide");
    table.arrange("m", ms[0].cx, ms[0].cy, { then: "placed" });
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
    const t = e.target as Element;
    const c = chapters.findIndex((c) => c.contains(t));
    if (!live() || c < 0 || scenes[Math.round(wanted())].chapter === c) return;
    goTo(c);
  }, { signal });
  window.addEventListener("scroll", onScroll, { signal, passive: true });

  let size = "";
  const ro = new ResizeObserver(() => {
    const now = `${inner.clientWidth}x${inner.clientHeight}`;
    if (now === size) return;
    const first = !size;
    size = now;
    if (first || !table) return;
    measure();
    kept = null;
    if (rest !== null) {
      const i = rest;
      rest = null;
      table.blend(plan[i], plan[i], 1);
      settle(i);
    }
    show();
    ask();
  });
  ro.observe(inner);

  showPractice(0);
  if (live()) {
    head = wanted();
    show();
    void start();
  }

  return () => {
    off.abort();
    ro.disconnect();
    clearTimeout(homeTimer);
    cancelAnimationFrame(raf);
    table?.dispose();
    table = null;
  };
}
