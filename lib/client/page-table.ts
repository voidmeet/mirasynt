/** Page tops: the blocks slide from the last picture you saw into this page's picture. */
import { PICTURES, type PictureId, type PieceId } from "../blocks/pieces";
import { click } from "../blocks/sound";
import type { Table } from "../blocks/table";
import { $, lastPicture, loadTable, motionOk, opened, rectIn, type Cleanup } from "./dom";

export function mountPageTable(root: HTMLElement): Cleanup {
  if (!motionOk()) return () => {};
  const slot = $("[data-slot]", root)!;
  const picture = root.dataset.table as PictureId;
  const gap = root.dataset.gap as PieceId | undefined;
  const say = $("[data-gap-say]", root);
  let table: Table | null = null;
  let stop = false;
  let timer = 0;
  let filled = false;

  const box = () => rectIn(slot, root);
  const middle = () => {
    const r = box();
    return { cx: r.x + r.w / 2, cy: r.y + r.h / 2 - (gap ? 24 * table!.scale : 0) };
  };
  function fit() {
    const r = box();
    const { width, height } = PICTURES[picture];
    const k = Math.min(r.w / Math.max(width + 24, 270), r.h / (gap ? height + 96 : Math.max(height + 20, 236)));
    table!.resize(k, { x: 6, y: 66, w: root.clientWidth - 12, h: root.clientHeight - 72 });
    const o = $("[data-outline]", slot);
    if (o) {
      o.style.width = `${width * k}px`;
      o.style.top = `${middle().cy - r.y}px`;
    }
  }
  const aside = () => {
    const { cx, cy } = middle();
    const k = table!.scale;
    return table!.pose(gap!, cx - 62 * k, cy + 122 * k, 0);
  };
  function settle(instant = false) {
    const { cx, cy } = middle();
    table!.arrange(picture, cx, cy, { instant, skip: gap && !filled ? [gap] : [] , then: gap ? "placed" : "free" });
    if (gap && !filled) table!.send(gap, aside(), { instant });
  }

  void (async () => {
    const mod = await loadTable();
    if (stop) return;
    if (!mod) {
      root.dataset.flat = "";
      return;
    }
    try {
      table = new mod.Table(root, {
        onPick: (id) => {
          clearTimeout(timer);
          if (id === gap) filled = false;
        },
        onDrop: (id, x, y) => {
          if (gap && id === gap) {
            const { cx, cy } = middle();
            const [gx, gy] = PICTURES[picture].pieces[gap];
            const k = table!.scale;
            if (Math.hypot(cx + gx * k - x, cy + gy * k - y) < 50 * k) {
              filled = true;
              table!.send(gap, table!.poseOf(gap, PICTURES[picture].pieces, cx, cy), { quick: true, then: "placed" });
              click(0.9, 1, 0.16);
              if (say) say.hidden = false;
              window.setTimeout(() => !stop && table?.cheer(), 300);
              return true;
            }
            return false;
          }
          timer = window.setTimeout(() => table && !table.busy && settle(), 700);
          return false;
        },
        onLost: () => {
          root.classList.remove("has-table");
          table?.dispose();
          table = null;
        },
      });
    } catch {
      root.dataset.flat = "";
      return;
    }
    fit();
    const before = lastPicture.get();
    const { cx, cy } = middle();
    table.arrange(before && before !== picture ? before : "mixed", cx, cy, { instant: true });
    await table.ready();
    if (stop) return;
    root.classList.add("has-table");
    lastPicture.set(picture);
    await opened();
    if (!stop) timer = window.setTimeout(() => table && !stop && settle(), 380);
  })();

  let size = "";
  const ro = new ResizeObserver(() => {
    const now = `${root.clientWidth}x${root.clientHeight}`;
    if (table && size && size !== now) {
      clearTimeout(timer);
      fit();
      settle(true);
    }
    size = now;
  });
  ro.observe(root);

  return () => {
    stop = true;
    clearTimeout(timer);
    ro.disconnect();
    root.classList.remove("has-table");
    table?.dispose();
  };
}
