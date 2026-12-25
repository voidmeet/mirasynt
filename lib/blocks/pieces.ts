/**
 * The eight pieces. One per letter of "mirasynt".
 * They make the m in the logo, and rearrange into every picture on the site.
 * Units are abstract: a small square is 43 wide. y points down, angles are clockwise degrees.
 */

export type PieceId = "dome1" | "dome2" | "tall" | "ball" | "wedge" | "corner" | "sq1" | "sq2";
export type ShapeId = "dome" | "tall" | "ball" | "wedge" | "corner" | "square";
/** x, y of the centre of the piece's own box, then its rotation. */
export type Placement = readonly [x: number, y: number, r: number];
export type Layout = Record<PieceId, Placement>;

export const PIECE_IDS: readonly PieceId[] = ["dome1", "dome2", "tall", "ball", "wedge", "corner", "sq1", "sq2"];

export const COLORS = {
  plum: "#35093A",
  pista: "#C9E265",
  rose: "#FF7FB0",
  sky: "#5CC8F2",
  marigold: "#FFB21A",
  white: "#FFFFFF",
} as const;

export const PIECES: Record<PieceId, { shape: ShapeId; color: string }> = {
  dome1: { shape: "dome", color: COLORS.pista },
  dome2: { shape: "dome", color: COLORS.rose },
  tall: { shape: "tall", color: COLORS.sky },
  ball: { shape: "ball", color: COLORS.white },
  wedge: { shape: "wedge", color: COLORS.marigold },
  corner: { shape: "corner", color: COLORS.rose },
  sq1: { shape: "square", color: COLORS.marigold },
  sq2: { shape: "square", color: COLORS.pista },
};

/** Half width and half height of each shape's box. */
export const HALF: Record<ShapeId, readonly [number, number]> = {
  dome: [57, 28.5],
  tall: [21.5, 26],
  ball: [26.8, 26.8],
  wedge: [21.5, 26],
  corner: [21.5, 21.5],
  square: [21.5, 21.5],
};

/** SVG outlines, centred on the shape's box. */
export const PATHS: Record<ShapeId, string> = {
  dome: "M-57 28.5A57 57 0 0 1 57 28.5Z",
  tall: "M-21.5-26H21.5V26H-21.5Z",
  ball: "M-26.8 0A26.8 26.8 0 1 1 26.8 0A26.8 26.8 0 1 1-26.8 0Z",
  wedge: "M-21.5-26H21.5V26Z",
  corner: "M-21.5-21.5H21.5A43 43 0 0 1-21.5 21.5Z",
  square: "M-21.5-21.5H21.5V21.5H-21.5Z",
};

/** The same outlines as points, for the physics and the 3D blocks. Every shape is convex. */
export function outline(shape: ShapeId): [number, number][] {
  const arc = (cx: number, cy: number, r: number, from: number, to: number, n: number) =>
    Array.from({ length: n + 1 }, (_, i): [number, number] => {
      const a = from + ((to - from) * i) / n;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    });
  const [w, h] = HALF[shape];
  switch (shape) {
    case "dome":
      return arc(0, 28.5, 57, Math.PI, 2 * Math.PI, 36);
    case "ball":
      return arc(0, 0, 26.8, 0, 2 * Math.PI, 44).slice(0, -1);
    case "corner":
      return [[-w, -h], ...arc(-w, -h, 43, 0, Math.PI / 2, 20)];
    case "wedge":
      return [[-w, -h], [w, -h], [w, h]];
    default:
      return [[-w, -h], [w, -h], [w, h], [-w, h]];
  }
}

const RAW = {
  m: { dome1: [60, 31.5, 0], dome2: [180, 31.5, 0], tall: [24.5, 92, 0], ball: [120, 92, 0], wedge: [215.5, 92, 0], corner: [24.5, 145.5, 0], sq1: [120, 145.5, 0], sq2: [215.5, 145.5, 0] },
  globe: { dome1: [89.2, 30.4, -20], dome2: [110.8, 89.6, 160], ball: [196, 0, 0], tall: [100, 151, 90], sq1: [75.5, 200, 0], sq2: [124.5, 200, 0], corner: [26.5, 200, 180], wedge: [178, 200, 270] },
  phone: { dome1: [57, 28.5, 0], sq1: [27.5, 85, 0], sq2: [76.5, 85, 0], tall: [27.5, 139, 0], wedge: [76.5, 139, 0], dome2: [57, 200, 180], ball: [150, 45, 0], corner: [145, 99, 90] },
  key: { dome1: [28.5, 60, 270], dome2: [91.5, 60, 90], ball: [-32, 60, 0], tall: [152, 60, 90], sq1: [205.5, 60, 0], sq2: [254.5, 60, 0], wedge: [205.5, 113.5, 0], corner: [254.5, 109, 90] },
  bridge: { ball: [106, -32, 0], wedge: [-2, 21.5, 90], sq1: [51, 21.5, 0], tall: [104.5, 21.5, 90], sq2: [158, 21.5, 0], corner: [207, 21.5, 0], dome1: [46, 77.5, 0], dome2: [166, 77.5, 0] },
  elephant: { dome1: [57, 60, 0], sq1: [21.5, 116, 0], sq2: [92.5, 116, 0], dome2: [149, 66, 90], corner: [205, 80, 0], tall: [205, 26.5, 0], ball: [205, -32.3, 0], wedge: [-27, 62.5, 180] },
  cloud: { dome1: [60, 59.5, 0], dome2: [180, 59.5, 0], ball: [120, 1, 0], corner: [18.5, 115.5, 90], sq1: [67.5, 115.5, 0], sq2: [116.5, 115.5, 0], tall: [170, 115.5, 90], wedge: [228, 115.5, 270] },
  rocket: { dome1: [90, 28.5, 0], ball: [60, 89, 0], sq1: [112.5, 89, 0], tall: [63, 148, 0], sq2: [112.5, 143.5, 0], wedge: [10, 150, 0], corner: [163, 146, 0], dome2: [90, 214, 180] },
  robot: { ball: [100, -3, 0], dome1: [100, 58.5, 0], sq1: [64.5, 115, 0], sq2: [135.5, 115, 0], dome2: [100, 171.5, 180], corner: [15, 115, 180], wedge: [185, 119, 180], tall: [100, 232, 90] },
  clock: { dome1: [68.5, 100, 270], dome2: [131.5, 100, 90], ball: [100, 7, 0], corner: [31.5, 34, 180], wedge: [157, 45, 0], sq1: [42, 167, 20], sq2: [158, 167, -20], tall: [100, 190, 90] },
  eye: { tall: [120, -34, 90], dome1: [120, 28.5, 0], ball: [120, 90, 0], dome2: [120, 151.5, 180], sq1: [65, 90, 0], corner: [16, 90, 90], sq2: [175, 90, 0], wedge: [230, 90, 90] },
  butterfly: { ball: [120, 8, 0], tall: [120, 69, 0], sq1: [120, 122.5, 0], dome1: [62, 57, 270], dome2: [178, 57, 90], corner: [70, 143, 90], sq2: [120, 171.5, 0], wedge: [170, 147, 0] },
  lighthouse: { dome1: [100, 28.5, 0], ball: [100, 90, 0], wedge: [158, 90, 270], corner: [45, 90, 90], sq1: [75.5, 144.5, 0], sq2: [124.5, 144.5, 0], tall: [100, 198, 0], dome2: [100, 258.5, 0] },
  chart: { sq1: [21.5, 212.5, 0], sq2: [72, 212.5, 0], corner: [72, 163.5, 180], tall: [122, 208, 0], wedge: [122, 150, 0], ball: [122, 91, 0], dome1: [180, 177, 90], dome2: [180, 57, 90] },
  /** Same shapes together, not built yet. */
  sorted: { dome1: [57, 28.5, 0], dome2: [177, 28.5, 0], sq1: [21.5, 84.5, 0], sq2: [70.5, 84.5, 0], tall: [122, 89, 0], wedge: [173, 89, 0], corner: [26, 137, 0], ball: [84, 141, 0] },
  mixed: { dome1: [30, 60, -28], corner: [96, 6, 24], tall: [118, 78, 38], sq1: [176, 12, -16], sq2: [252, 34, 42], ball: [312, 8, 0], dome2: [226, 122, 158], wedge: [316, 88, -30] },
} satisfies Record<string, Record<PieceId, [number, number, number]>>;

export type PictureId = keyof typeof RAW;
export const PICTURE_IDS = Object.keys(RAW) as PictureId[];

export interface Picture {
  pieces: Layout;
  width: number;
  height: number;
}

function centre(raw: Layout): Picture {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const id of PIECE_IDS) {
    const [x, y, r] = raw[id];
    const a = (r * Math.PI) / 180;
    for (const [px, py] of outline(PIECES[id].shape)) {
      const X = x + px * Math.cos(a) - py * Math.sin(a);
      const Y = y + px * Math.sin(a) + py * Math.cos(a);
      x0 = Math.min(x0, X); x1 = Math.max(x1, X);
      y0 = Math.min(y0, Y); y1 = Math.max(y1, Y);
    }
  }
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  const n = (v: number) => Math.round(v * 100) / 100;
  const pieces = Object.fromEntries(PIECE_IDS.map((id) => [id, [n(raw[id][0] - cx), n(raw[id][1] - cy), raw[id][2]]])) as unknown as Layout;
  return { pieces, width: n(x1 - x0), height: n(y1 - y0) };
}

/** Every picture, centred on 0,0. */
export const PICTURES = Object.fromEntries(PICTURE_IDS.map((id) => [id, centre(RAW[id] as unknown as Layout)])) as Record<PictureId, Picture>;

/** Square view box that fits any picture, so a picture can turn into another without jumping. */
export const STAGE_BOX = 348;

export const transformOf = ([x, y, r]: Placement) => `translate(${x}px,${y}px) rotate(${r}deg)`;
