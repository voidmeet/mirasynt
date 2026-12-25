import { PICTURES, PIECE_IDS, transformOf, type PictureId } from "../blocks/pieces";

export const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
export const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));

export type Cleanup = () => void;

/** Set by the inline script in the document head, before first paint. */
export const motionOk = () => document.documentElement.classList.contains("motion");

/** The loading screen's controls, from the inline script in components/layout/loader.tsx. */
export const loader = () => (window as unknown as { __loader?: { busy(): boolean; start(now?: boolean): void; arrived(): void } }).__loader;

/** Resolves as the loading screen starts to lift, so that entrances are seen. */
export const opened = () =>
  new Promise<void>((done) => {
    if (loader()?.busy()) window.addEventListener("site:open", () => done(), { once: true });
    else done();
  });

/** Flat fallback: slide the pieces of an SVG picture into another picture. */
export function setPicture(svg: Element | null, picture: PictureId) {
  if (!svg) return;
  for (const id of PIECE_IDS) {
    const el = svg.querySelector<SVGPathElement>(`[data-piece="${id}"]`);
    if (el) el.style.transform = transformOf(PICTURES[picture].pieces[id]);
  }
}

/** Box of `el` measured from the top left of `root`. */
export function rectIn(el: Element, root: Element) {
  const a = el.getBoundingClientRect();
  const b = root.getBoundingClientRect();
  return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height };
}

const LAST = "mirasynt-picture";
export const lastPicture = {
  get(): PictureId | null {
    try {
      const v = sessionStorage.getItem(LAST) as PictureId | null;
      return v && v in PICTURES ? v : null;
    } catch {
      return null;
    }
  },
  set(v: PictureId) {
    try {
      sessionStorage.setItem(LAST, v);
    } catch {
      /* private mode: the blocks just drop in instead */
    }
  },
};

/** Load the 3D table only when a page needs it. Null when this browser can't draw it. */
export async function loadTable() {
  try {
    const m = await import("../blocks/table");
    return m.hasWebGL() ? m : null;
  } catch {
    return null;
  }
}

/** Where a loose block starts, as fractions of the free area: x, y, degrees. */
export type Spread = Record<(typeof PIECE_IDS)[number], [number, number, number]>;
