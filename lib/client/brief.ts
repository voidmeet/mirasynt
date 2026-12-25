/** Contact page: build the brief from blocks, or tick the list. Both drive the same form. */
import { PICTURES, PIECE_IDS, type PieceId } from "../blocks/pieces";
import { click } from "../blocks/sound";
import type { Table } from "../blocks/table";
import { $, $$, loadTable, motionOk, rectIn, type Cleanup, type Spread } from "./dom";

const TRAY: Spread = {
  dome1: [0.16, 0.36, -8], sq1: [0.4, 0.3, 12], tall: [0.6, 0.32, -10], dome2: [0.84, 0.36, 9],
  corner: [0.1, 0.82, 14], ball: [0.34, 0.8, 0], wedge: [0.58, 0.8, 18], sq2: [0.82, 0.86, -12],
};

export function mountBrief(root: HTMLElement): Cleanup {
  const off = new AbortController();
  const { signal } = off;
  const panel = $("[data-brief-table]", root)!;
  const slot = $("[data-slot]", panel)!;
  const tray = $("[data-tray]", panel)!;
  const form = $<HTMLFormElement>("form", root)!;
  const boxes = $$<HTMLInputElement>('input[name="piece"]', form);
  const fit = $("[data-fit]", form)!;
  const status = $("[data-status]", form)!;
  const models = JSON.parse(form.dataset.models || "[]") as { title: string; duration: string }[];
  let table: Table | null = null;

  const chosen = () => boxes.filter((b) => b.checked).map((b) => b.value as PieceId);

  function paint() {
    const n = chosen();
    const small = n.length === 0 || (n.length === 1 && n[0] === "dome1");
    const m = n.length === 0 ? null : small ? models[0] : n.length < 7 ? models[1] : models[2];
    fit.textContent = m ? `Sounds like a ${m.title}: ${m.duration}. We confirm that together on the first call.` : "Nothing picked yet. Not sure? Leave it empty and just write to us.";
    $$<SVGElement>("[data-piece]", slot).forEach((p) => (p.style.opacity = n.includes(p.dataset.piece as PieceId) ? "" : "0"));
  }

  const spot = (id: PieceId) => {
    const r = rectIn(slot, panel);
    return table!.poseOf(id, PICTURES.m.pieces, r.x + r.w / 2, r.y + r.h / 2);
  };
  const seat = (id: PieceId) => {
    const r = rectIn(tray, panel);
    const [x, y, a] = TRAY[id];
    return table!.pose(id, r.x + r.w * x, r.y + r.h * y, a);
  };
  function place(id: PieceId, on: boolean, how: { instant?: boolean; quick?: boolean; delay?: number } = {}) {
    table?.send(id, on ? spot(id) : seat(id), { ...how, then: on ? "placed" : "free" });
  }
  function layout(instant: boolean) {
    const s = rectIn(slot, panel);
    const t = rectIn(tray, panel);
    const k = Math.min(s.w / 262, s.h / 184, t.w / 400, t.h / 176);
    table!.resize(k, { x: 4, y: 4, w: panel.clientWidth - 8, h: panel.clientHeight - 8 });
    const cx = s.x + s.w / 2;
    const cy = s.y + s.h / 2;
    table!.zone = { x: cx - 150 * k, y: cy - 110 * k, w: 300 * k, h: 220 * k };
    const o = $("[data-outline]", slot);
    if (o) o.style.width = `${PICTURES.m.width * k}px`;
    const on = chosen();
    PIECE_IDS.forEach((id, i) => {
      if (instant) place(id, on.includes(id), { instant: true });
      else if (on.includes(id)) place(id, true, { instant: true });
      else table!.send(id, seat(id), { drop: true, delay: i * 60 });
    });
  }

  boxes.forEach((b) =>
    b.addEventListener("change", () => {
      const id = b.value as PieceId;
      place(id, b.checked);
      click(b.checked ? 0.7 : 0.35, b.checked ? 1 : 0.8, table ? 0.5 : 0);
      paint();
      if (chosen().length === PIECE_IDS.length) window.setTimeout(() => table?.cheer(), 950);
    }, { signal }),
  );

  // Arriving from a service page: its pieces are already in.
  const preset = new URLSearchParams(window.location.search).get("service");
  if (preset) {
    const map = JSON.parse(form.dataset.services || "{}") as Record<string, { title: string; pieces: PieceId[] }>;
    const s = map[preset];
    if (s) {
      boxes.forEach((b) => (b.checked = s.pieces.includes(b.value as PieceId)));
      const msg = $<HTMLTextAreaElement>("textarea", form)!;
      if (!msg.value) msg.value = `We are looking for help with ${s.title.replace(/\b[A-Z][a-z]+\b/g, (w) => w.toLowerCase())}.\n\n`;
    }
  }
  paint();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const picked = boxes.filter((b) => b.checked).map((b) => `- ${b.dataset.line}`);
    const body = [
      v("message"), "",
      ...(picked.length ? ["What goes in:", ...picked, ""] : []),
      `Timing: ${v("timing")}`,
      `Name: ${v("name")}`,
      `Email: ${v("email")}`,
      ...(v("company") ? [`Company: ${v("company")}`] : []),
    ].join("\n");
    window.location.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent(`Project brief from ${v("company") || v("name")}`)}&body=${encodeURIComponent(body)}`;
    status.textContent = `Your email app should now be open with the brief written out. Press send there. If nothing opened, write to ${form.dataset.to}.`;
  }, { signal });

  let size = "";
  const ro = new ResizeObserver(() => {
    const now = `${panel.clientWidth}x${panel.clientHeight}`;
    if (table && size && now !== size) layout(true);
    size = now;
  });
  ro.observe(panel);

  if (motionOk())
    void (async () => {
      const mod = await loadTable();
      if (signal.aborted || !mod) return;
      try {
        table = new mod.Table(panel, {
          onDrop: (id, x, y) => {
            const z = table!.zone!;
            const within = (px: number, py: number) => px > z.x && px < z.x + z.w && py > z.y && py < z.y + z.h;
            const inside = within(x, y);
            const box = boxes.find((b) => b.value === id)!;
            box.checked = inside;
            paint();
            if (inside) {
              place(id, true, { quick: true });
              click(0.85, 0.8 + chosen().length * 0.04, 0.16);
              if (chosen().length === PIECE_IDS.length) window.setTimeout(() => table?.cheer(), 320);
            }
            // Blocks knocked onto the m by accident go back to the tray.
            const on = chosen();
            for (const other of PIECE_IDS) {
              if (other === id || on.includes(other) || table!.modeOf(other) !== "free") continue;
              const c = table!.centreOf(other);
              if (within(c.x, c.y)) place(other, false);
            }
            return inside;
          },
          onLost: () => {
            panel.classList.remove("has-table");
            table?.dispose();
            table = null;
          },
        });
      } catch {
        return;
      }
      await table!.ready();
      if (!table) return;
      panel.classList.add("has-table");
      layout(false);
    })();

  return () => {
    off.abort();
    ro.disconnect();
    panel.classList.remove("has-table");
    table?.dispose();
    table = null;
  };
}
