/**
 * The table: eight solid blocks you can pick up, knock together and put in place.
 *
 * - Three.js draws them. The camera is off-axis: the table top maps one to one to CSS pixels,
 *   so blocks line up exactly with the page, while their sides still show.
 * - Matter.js moves them on the table top (seen from above, so no gravity).
 * - Nothing runs while nothing moves: the loop stops as soon as the blocks are at rest.
 */
import * as THREE from "three";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";
import Matter from "matter-js";
import { outline, PICTURES, PIECE_IDS, PIECES, type Layout, type PictureId, type PieceId, type ShapeId } from "./pieces";
import { click } from "./sound";

const { Engine, Bodies, Body, Composite, Constraint, Events, Vertices } = Matter;

const DEPTH = 26; // block height, in piece units
const CAT = { free: 1, held: 2, placed: 4, wall: 8 } as const;
const rad = (d: number) => (d * Math.PI) / 180;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
/** No sudden change of speed or of acceleration at either end. */
const ease = (t: number) => t * t * t * (t * (6 * t - 15) + 10);
const Z = new THREE.Vector3(0, 0, 1);

type Mode = "free" | "travel" | "placed" | "held";
export interface Pose { x: number; y: number; a: number }
export type Poses = Record<PieceId, Pose>;
interface Travel { from: Pose; to: Pose; t0: number; dur: number; lift: number; drop: boolean; then: Mode }
interface Block {
  id: PieceId;
  shape: ShapeId;
  body: Matter.Body;
  mesh: THREE.Mesh;
  /** Vector from the shape's box centre to its centre of mass, unscaled. */
  c: { x: number; y: number };
  mode: Mode;
  travel?: Travel;
  z: number;
  zTo: number;
  tx: number;
  ty: number;
  hop?: { t0: number };
  /** Turning over in flight: how far, about which axis on the table top. */
  roll: number;
  axis: THREE.Vector3;
  /** Soft dark contact with the table, and the light the block throws back on to it. */
  contact: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  bounce: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
}

export interface Rect { x: number; y: number; w: number; h: number }
export interface TableEvents {
  /** A block was let go. Return true if you dealt with it. */
  onDrop?: (id: PieceId, x: number, y: number) => boolean | void;
  onPick?: (id: PieceId) => void;
  onHover?: (id: PieceId | null) => void;
  /** The browser took the 3D context away. */
  onLost?: () => void;
}

const geometryCache = new Map<ShapeId, { geo: THREE.BufferGeometry; c: { x: number; y: number }; pts: { x: number; y: number }[] }>();
function geometryFor(shape: ShapeId) {
  const hit = geometryCache.get(shape);
  if (hit) return hit;
  const raw = outline(shape).map(([x, y]) => ({ x, y }));
  const centre = Vertices.centre(raw as Matter.Vector[]);
  const pts = raw.map((p) => ({ x: p.x - centre.x, y: p.y - centre.y }));
  const s = new THREE.Shape(pts.map((p) => new THREE.Vector2(p.x, -p.y)));
  const bevel = 2.6;
  const flat = new THREE.ExtrudeGeometry(s, { depth: DEPTH - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 7, steps: 1 });
  flat.translate(0, 0, bevel);
  const geo = toCreasedNormals(flat, 0.5);
  flat.dispose();
  const made = { geo, c: { x: centre.x, y: centre.y }, pts };
  geometryCache.set(shape, made);
  return made;
}

/** A blurred print of a shape, in white, `SPREAD` piece units wider than the shape on every side. */
const SPREAD = 26;
const prints = new Map<ShapeId, { map: THREE.Texture; w: number; h: number; x: number; y: number }>();
function printOf(shape: ShapeId, pts: { x: number; y: number }[]) {
  const hit = prints.get(shape);
  if (hit) return hit;
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  const x0 = Math.min(...xs) - SPREAD, y0 = Math.min(...ys) - SPREAD;
  const w = Math.max(...xs) + SPREAD - x0, h = Math.max(...ys) + SPREAD - y0;
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = Math.round((256 * h) / w);
  const g = c.getContext("2d")!;
  const k = c.width / w;
  // Only the shadow lands on the canvas: the shape itself is drawn far outside it.
  g.shadowColor = "#fff";
  g.shadowBlur = SPREAD * k * 0.95;
  g.shadowOffsetX = 4000;
  g.beginPath();
  for (const p of pts) g.lineTo((p.x - x0) * k - 4000, (p.y - y0) * k);
  g.closePath();
  g.fill();
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  const made = { map, w, h, x: x0 + w / 2, y: y0 + h / 2 };
  prints.set(shape, made);
  return made;
}

/** The photo studio reflected in the lacquer: a dim room, a long diagonal softbox, a cool rim and a warm floor. */
function studio(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  room.background = new THREE.Color(0.4, 0.385, 0.4);
  const box = (x: number, y: number, z: number, w: number, h: number, light: [number, number, number], turn = 0) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(...light), side: THREE.DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    m.rotateZ(turn);
    room.add(m);
  };
  box(-2.6, 5.2, 8, 13, 1.5, [4.2, 4.05, 3.9], 0.6);
  box(-8, 3, 4, 3, 5, [1.7, 1.6, 1.55]);
  box(9, 1, 2.2, 1.6, 9, [2.2, 2.3, 3.4]);
  box(0, -9, 2.4, 11, 2, [2.6, 1.7, 2.1]);
  const gen = new THREE.PMREMGenerator(renderer);
  // No extra blur: the clear coat softens the edges, and preparing the blur would hold up the first opening.
  const target = gen.fromScene(room, 0, 0.1, 100, { size: 128 });
  gen.dispose();
  room.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.geometry.dispose();
      (o.material as THREE.Material).dispose();
    }
  });
  return target;
}

type Print = THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
/** The studio: renderer, lights and blocks. Slow to set up, so one is kept and handed from page to page. */
interface Kit {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  key: THREE.DirectionalLight;
  parts: Map<PieceId, { mesh: THREE.Mesh; contact: Print; bounce: Print }>;
  lost: boolean;
  /** Settles once the graphics card has prepared the materials, off the main thread where it can. */
  ready?: Promise<boolean>;
  warm: boolean;
}
let idle: Kit | null = null;

function makeKit(): Kit {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.domElement.className = "table-canvas";
  renderer.domElement.setAttribute("aria-hidden", "true");
  renderer.setClearAlpha(0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;

  // Tuned so a face lying on the table comes out in the brand colour, with the studio reflected over it.
  const scene = new THREE.Scene();
  scene.environment = studio(renderer).texture;
  const fill = new THREE.DirectionalLight(0xfff0e4, 0.6);
  fill.position.set(0.5, -0.8, 0.5);
  const key = new THREE.DirectionalLight(0xfff6ea, 2.1);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 7;
  key.shadow.bias = -0.0006;
  const top = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShadowMaterial({ color: 0x0c0110, opacity: 0.62 }));
  top.name = "top";
  top.receiveShadow = true;
  scene.add(fill, key, key.target, top);

  const parts: Kit["parts"] = new Map();
  for (const id of PIECE_IDS) {
    const { shape, color } = PIECES[id];
    const { geo, pts } = geometryFor(shape);
    const mesh = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color, roughness: 0.48, clearcoat: 0.85, clearcoatRoughness: 0.13, envMapIntensity: 0.95 }));
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.userData.id = id;
    const print = printOf(shape, pts);
    const lay = (c: THREE.ColorRepresentation, blending: THREE.Blending): Print => {
      const flat = new THREE.PlaneGeometry(print.w, print.h);
      flat.translate(print.x, -print.y, 0);
      return new THREE.Mesh(flat, new THREE.MeshBasicMaterial({ map: print.map, color: c, transparent: true, depthWrite: false, blending, toneMapped: false }));
    };
    const part = { mesh, contact: lay(0x0a010d, THREE.NormalBlending), bounce: lay(color, THREE.AdditiveBlending) };
    scene.add(mesh, part.contact, part.bounce);
    parts.set(id, part);
  }
  const kit: Kit = { renderer, scene, key, parts, lost: false, warm: false };
  renderer.domElement.addEventListener("webglcontextlost", () => {
    kit.lost = true;
    if (idle === kit) idle = null;
  });
  return kit;
}

export class Table {
  readonly canvas: HTMLCanvasElement;
  scale = 1;
  width = 1;
  height = 1;
  /** Pixels of page above the table top that blocks may not enter, and so on. */
  bounds: Rect = { x: 0, y: 0, w: 1, h: 1 };
  /** Where the m is being built, if anywhere. Blocks are lifted over it. */
  zone: Rect | null = null;

  private kit: Kit;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera = new THREE.PerspectiveCamera();
  private key: THREE.DirectionalLight;
  /** Where the light leans, -1 to 1 each way: `aim` is where it is going. */
  private lean = { x: 0, y: 0 };
  private aim = { x: 0, y: 0 };
  private reach = 1;
  private size = "";
  private engine = Engine.create({ gravity: { x: 0, y: 0, scale: 0 } });
  private walls: Matter.Body[] = [];
  private blocks = new Map<PieceId, Block>();
  private raf = 0;
  private last = 0;
  private acc = 0;
  private quiet = 0;
  private visible = true;
  private held: { block: Block; link: Matter.Constraint; pointer: number; moved: number } | null = null;
  private hover: Block | null = null;
  private grip = false;
  private abort = new AbortController();
  private io: IntersectionObserver;
  private lastClick = 0;

  constructor(private root: HTMLElement, private events: TableEvents = {}) {
    this.kit = idle ?? makeKit();
    idle = null;
    const { renderer, scene, key } = this.kit;
    this.renderer = renderer;
    this.scene = scene;
    this.key = key;
    this.canvas = renderer.domElement;
    for (const id of PIECE_IDS) {
      const { shape } = PIECES[id];
      const { c, pts } = geometryFor(shape);
      const body = this.makeBody(pts, 1);
      this.blocks.set(id, { id, shape, body, c, mode: "free", z: 0, zTo: 0, tx: 0, ty: 0, roll: 0, axis: new THREE.Vector3(1, 0, 0), ...this.kit.parts.get(id)! });
    }

    root.appendChild(this.canvas);
    this.listen();
    this.io = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting;
      if (this.visible) this.wake();
    });
    this.io.observe(root);
    window.addEventListener("site:open", () => this.wake(), { signal: this.abort.signal });
  }

  private makeBody(pts: { x: number; y: number }[], k: number) {
    const body = Bodies.fromVertices(0, 0, [pts.map((p) => ({ x: p.x * k, y: p.y * k }))], { frictionAir: 0.11, restitution: 0.32, friction: 0.05, density: 0.001, slop: 0.02 });
    body.collisionFilter = { group: 0, category: CAT.free, mask: CAT.free | CAT.held | CAT.placed | CAT.wall };
    Composite.add(this.engine.world, body);
    return body;
  }

  /** Match the canvas to its section, and set how big one piece unit is in pixels. */
  resize(scale: number, bounds?: Rect) {
    const w = Math.max(1, this.root.clientWidth);
    const h = Math.max(1, this.root.clientHeight);
    this.width = w;
    this.height = h;
    this.bounds = bounds ?? { x: 0, y: 0, w, h };
    if (scale !== this.scale) {
      const f = scale / this.scale;
      for (const b of this.blocks.values()) {
        const wasStatic = b.body.isStatic;
        if (wasStatic) Body.setStatic(b.body, false);
        Body.scale(b.body, f, f);
        if (wasStatic) Body.setStatic(b.body, true);
      }
      this.scale = scale;
    }
    // Setting the size clears the canvas, so only when it changed.
    if (this.size !== `${w}x${h}`) {
      this.size = `${w}x${h}`;
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.setSize(w, h, false);
    }

    // Off-axis camera: the plane z = 0 fills the canvas exactly.
    const dist = Math.max(h * 1.5, 900);
    const cy = -0.5 * Math.min(h, 1000);
    const near = dist * 0.2;
    const f = near / dist;
    this.camera.position.set(0, cy, dist);
    this.camera.updateMatrixWorld();
    this.camera.projectionMatrix.makePerspective((-w / 2) * f, (w / 2) * f, (h / 2 - cy) * f, (-h / 2 - cy) * f, near, dist * 1.4);
    this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert();

    const reach = Math.hypot(w, h) / 2 + 80;
    this.reach = reach;
    this.light(0);
    const s = this.key.shadow.camera;
    s.left = s.bottom = -reach;
    s.right = s.top = reach;
    s.near = 1;
    s.far = reach * 3.4;
    s.updateProjectionMatrix();
    this.key.shadow.needsUpdate = true;
    this.scene.getObjectByName("top")!.scale.set(w * 1.2, h * 1.2, 1);

    Composite.remove(this.engine.world, this.walls);
    const { x, y, w: bw, h: bh } = this.bounds;
    const T = 400;
    const opt = { isStatic: true, collisionFilter: { group: 0, category: CAT.wall, mask: CAT.free | CAT.held } };
    this.walls = [
      Bodies.rectangle(x + bw / 2, y - T / 2, bw + T * 2, T, opt),
      Bodies.rectangle(x + bw / 2, y + bh + T / 2, bw + T * 2, T, opt),
      Bodies.rectangle(x - T / 2, y + bh / 2, T, bh + T * 2, opt),
      Bodies.rectangle(x + bw + T / 2, y + bh / 2, T, bh + T * 2, opt),
    ];
    Composite.add(this.engine.world, this.walls);
    this.wake();
  }

  /** Move the lamp and the reflections a step towards where they should be. True while they move. */
  private light(dt: number) {
    const { lean, aim, reach } = this;
    const f = dt ? 1 - Math.exp(-dt / 260) : 0;
    lean.x += (aim.x - lean.x) * f;
    lean.y += (aim.y - lean.y) * f;
    this.key.position.set(reach * (-0.72 + lean.x * 0.2), reach * (0.8 + lean.y * 0.2), reach * 1.1);
    this.scene.environmentRotation.set(lean.y * 0.16, lean.x * 0.22, 0);
    return Math.abs(aim.x - lean.x) + Math.abs(aim.y - lean.y) > 0.004;
  }
  /** Lean the light, -1 to 1 each way. */
  shine(x: number, y: number) {
    this.aim.x = clamp(x, -1, 1);
    this.aim.y = clamp(y, -1, 1);
    this.wake();
  }

  /** Where every block is now. */
  poses(): Poses {
    return Object.fromEntries(PIECE_IDS.map((id) => {
      const { position: p, angle } = this.blocks.get(id)!.body;
      return [id, { x: p.x, y: p.y, a: angle }];
    })) as Poses;
  }
  /** Every place in a picture centred on cx, cy. */
  posesOf(picture: PictureId, cx: number, cy: number): Poses {
    return Object.fromEntries(PIECE_IDS.map((id) => [id, this.poseOf(id, PICTURES[picture].pieces, cx, cy)])) as Poses;
  }

  /**
   * Hold the blocks part of the way between two arrangements, 0 to 1. Scrolling drives this directly.
   * They leave one after the other, bottom of the new picture first, fly in an arc and turn over `turns` times.
   */
  blend(from: Poses, to: Poses, s: number, turns = 0) {
    if (this.held) this.release(false);
    const k = this.scale;
    const order = [...PIECE_IDS].sort((a, b) => to[b].y - to[a].y);
    order.forEach((id, i) => {
      const b = this.blocks.get(id)!;
      b.travel = b.hop = undefined;
      this.setMode(b, "travel");
      const t = ease(clamp(s * 1.45 - (i / (order.length - 1)) * 0.45));
      const p = from[id];
      const q = to[id];
      const dx = q.x - p.x;
      const dy = q.y - p.y;
      const far = Math.hypot(dx, dy);
      const turn = Math.atan2(Math.sin(q.a - p.a), Math.cos(q.a - p.a));
      const up = Math.sin(Math.PI * t);
      const bow = up * Math.min(0.16 * far, 90 * k) * (i % 2 ? 1 : -1);
      const nx = far ? -dy / far : 0;
      const ny = far ? dx / far : 0;
      this.put(b, { x: p.x + dx * t + nx * bow, y: p.y + dy * t + ny * bow, a: p.a + turn * t });
      b.z = b.zTo = up * clamp(far / (120 * k)) * (turns ? 92 + i * 11 : 38 + i * 9) * k;
      if (far > 1) b.axis.set(dy / far, dx / far, 0).normalize();
      b.roll = turns ? t * Math.PI * 2 * turns : up * 0.42 * clamp(far / (160 * k));
    });
    this.wake();
  }
  /** After `blend`: let go of the blocks where they are. */
  rest(then: Mode) {
    for (const b of this.blocks.values()) {
      b.roll = 0;
      b.z = b.zTo = 0;
      if (b.mode === "travel" && !b.travel) this.setMode(b, then);
    }
    this.wake();
  }

  /** Where a piece sits when `layout` is centred on cx, cy. */
  poseOf(id: PieceId, layout: Layout, cx: number, cy: number): Pose {
    const [x, y, r] = layout[id];
    return this.pose(id, cx + x * this.scale, cy + y * this.scale, r);
  }
  /** Pose from the shape's box centre in pixels, and degrees. */
  pose(id: PieceId, x: number, y: number, r: number): Pose {
    const { c } = this.blocks.get(id)!;
    const a = rad(r);
    const k = this.scale;
    return { x: x + (c.x * Math.cos(a) - c.y * Math.sin(a)) * k, y: y + (c.x * Math.sin(a) + c.y * Math.cos(a)) * k, a };
  }
  /** Box centre of a piece right now, in pixels. */
  centreOf(id: PieceId) {
    const { body, c } = this.blocks.get(id)!;
    const a = body.angle;
    return { x: body.position.x - (c.x * Math.cos(a) - c.y * Math.sin(a)) * this.scale, y: body.position.y - (c.x * Math.sin(a) + c.y * Math.cos(a)) * this.scale, r: (a * 180) / Math.PI };
  }

  /** Send every piece to its place in a picture. */
  arrange(picture: PictureId, cx: number, cy: number, how: { instant?: boolean; skip?: PieceId[]; then?: Mode } = {}) {
    const { pieces } = PICTURES[picture];
    // Lowest on screen first, so the picture builds from the ground up.
    const order = [...PIECE_IDS].filter((id) => !how.skip?.includes(id)).sort((a, b) => pieces[b][1] - pieces[a][1]);
    order.forEach((id, i) => this.send(id, this.poseOf(id, pieces, cx, cy), { instant: how.instant, delay: i * 46, then: how.then ?? "free" }));
  }

  send(id: PieceId, to: Pose, how: { instant?: boolean; delay?: number; drop?: boolean; then?: Mode; quick?: boolean } = {}) {
    const b = this.blocks.get(id)!;
    if (this.held?.block === b) this.release(false);
    b.roll = 0;
    const then = how.then ?? "free";
    if (how.instant) {
      this.put(b, to);
      b.z = b.zTo = 0;
      b.travel = undefined;
      this.setMode(b, then);
      this.wake();
      return;
    }
    const from = { x: b.body.position.x, y: b.body.position.y, a: b.body.angle };
    // Shortest way round.
    const turn = Math.atan2(Math.sin(to.a - from.a), Math.cos(to.a - from.a));
    const far = Math.hypot(to.x - from.x, to.y - from.y);
    this.setMode(b, "travel");
    b.travel = {
      from: how.drop ? to : from,
      to: how.drop ? to : { x: to.x, y: to.y, a: from.a + turn },
      t0: performance.now() + (how.delay ?? 0),
      dur: how.drop ? 720 : how.quick ? 200 : 760 + Math.min(420, far * 0.55),
      lift: how.drop ? 720 : how.quick ? b.z : Math.min(1, far / 120) * (34 + PIECE_IDS.indexOf(id) * 13) * this.scale,
      drop: !!how.drop,
      then,
    };
    if (how.drop) {
      this.put(b, to);
      b.z = 1e5; // out of sight until its turn
    }
    this.wake();
  }

  /** A little wave through the blocks. */
  cheer() {
    const now = performance.now();
    [...this.blocks.values()].sort((a, b) => a.body.position.x - b.body.position.x).forEach((b, i) => {
      b.hop = { t0: now + i * 55 };
      click(0.35, 0.9 + i * 0.09, i * 0.055 + 0.3);
    });
    this.wake();
  }

  raise(id: PieceId | null) {
    for (const b of this.blocks.values()) if (b.mode !== "held") b.zTo = b.id === id ? 12 * this.scale : 0;
    this.wake();
  }

  modeOf(id: PieceId) {
    return this.blocks.get(id)!.mode;
  }
  get busy() {
    return !!this.held;
  }

  private put(b: Block, p: Pose) {
    Body.setPosition(b.body, p);
    Body.setAngle(b.body, p.a);
    Body.setVelocity(b.body, { x: 0, y: 0 });
    Body.setAngularVelocity(b.body, 0);
  }

  private setMode(b: Block, mode: Mode) {
    b.mode = mode;
    const f = b.body.collisionFilter;
    if (mode === "placed" && !b.body.isStatic) Body.setStatic(b.body, true);
    if (mode !== "placed" && b.body.isStatic) Body.setStatic(b.body, false);
    if (mode === "travel") { f.category = 0; f.mask = 0; }
    if (mode === "free") { f.category = CAT.free; f.mask = CAT.free | CAT.held | CAT.placed | CAT.wall; }
    if (mode === "held") { f.category = CAT.held; f.mask = CAT.free | CAT.wall; }
    if (mode === "placed") { f.category = CAT.placed; f.mask = CAT.free; }
  }

  /* ---------- pointer ---------- */

  private ray = new THREE.Raycaster();
  private at(e: { clientX: number; clientY: number }) {
    const r = this.canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  /** The block under a point. A near miss still counts, by `slop` pixels: thin corners are hard to hit. */
  private pick(p: { x: number; y: number }, slop = 0): Block | null {
    const hit = this.hit(p);
    if (hit || !slop) return hit;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const near = this.hit({ x: p.x + Math.cos(a) * slop, y: p.y + Math.sin(a) * slop });
      if (near) return near;
    }
    return null;
  }
  private hit(p: { x: number; y: number }): Block | null {
    const ndc = new THREE.Vector2((p.x / this.width) * 2 - 1, 1 - (p.y / this.height) * 2);
    this.ray.setFromCamera(ndc, this.camera);
    const hit = this.ray.intersectObjects([...this.blocks.values()].filter((b) => b.mode !== "travel").map((b) => b.mesh), false)[0];
    return hit ? this.blocks.get(hit.object.userData.id as PieceId)! : null;
  }

  private listen() {
    const { signal } = this.abort;
    const control = (t: EventTarget | null) => t instanceof Element && !!t.closest("a,button,input,textarea,select,label,summary,[data-solid]");
    const root = this.root;

    root.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || this.held || control(e.target)) return;
      const p = this.at(e);
      const b = this.pick(p, e.pointerType === "mouse" ? 6 : 14);
      if (!b) return;
      e.preventDefault();
      this.setMode(b, "held");
      const { body } = b;
      const dx = p.x - body.position.x;
      const dy = p.y - body.position.y;
      const link = Constraint.create({ pointA: p, bodyB: body, pointB: { x: dx, y: dy }, length: 0, stiffness: 0.16, damping: 0.12 });
      Composite.add(this.engine.world, link);
      this.held = { block: b, link, pointer: e.pointerId, moved: 0 };
      this.canvas.style.willChange = "transform";
      document.documentElement.classList.add("is-holding");
      try { root.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
      click(0.25, 1.25);
      this.events.onPick?.(b.id);
      this.wake();
    }, { signal });

    // A finger on a block moves the block; a finger anywhere else scrolls the page.
    root.addEventListener("touchstart", (e) => {
      if (e.touches.length === 1 && !control(e.target) && this.pick(this.at(e.touches[0]), 14) && e.cancelable) e.preventDefault();
    }, { signal, passive: false });

    root.addEventListener("pointermove", (e) => {
      const p = this.at(e);
      if (e.pointerType === "mouse") this.shine((p.x / this.width) * 2 - 1, 1 - (p.y / this.height) * 2);
      if (this.held) {
        if (e.pointerId !== this.held.pointer) return;
        const { bounds: q } = this;
        const a = this.held.link.pointA;
        const x = Math.max(q.x + 8, Math.min(q.x + q.w - 8, p.x));
        const y = Math.max(q.y + 8, Math.min(q.y + q.h - 8, p.y));
        this.held.moved += Math.abs(x - a.x) + Math.abs(y - a.y);
        a.x = x;
        a.y = y;
        this.wake();
        return;
      }
      if (e.pointerType !== "mouse") return;
      const b = control(e.target) ? null : this.pick(p, 6);
      if (b !== this.hover) {
        if (this.hover && this.hover.mode !== "held") this.hover.zTo = 0;
        this.hover = b;
        if (b) b.zTo = 5 * this.scale;
        this.events.onHover?.(b?.id ?? null);
        this.wake();
      }
      if (!!b !== this.grip) {
        this.grip = !!b;
        root.classList.toggle("can-grab", this.grip);
      }
    }, { signal });

    const up = (e: PointerEvent) => this.held?.pointer === e.pointerId && this.release(true);
    root.addEventListener("pointerup", up, { signal });
    root.addEventListener("pointercancel", up, { signal });
    root.addEventListener("pointerleave", () => {
      if (this.hover && !this.held) {
        this.hover.zTo = 0;
        this.hover = null;
        this.events.onHover?.(null);
        this.wake();
      }
    }, { signal });

    Events.on(this.engine, "collisionStart", (ev) => {
      if (!this.held) return;
      const now = performance.now();
      for (const { bodyA, bodyB } of ev.pairs) {
        const v = Math.hypot(bodyA.velocity.x - bodyB.velocity.x, bodyA.velocity.y - bodyB.velocity.y);
        if (v > 2.2 && now - this.lastClick > 60) {
          this.lastClick = now;
          click(Math.min(0.8, v / 26), 0.82 + Math.random() * 0.3);
        }
      }
    });

    this.canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      this.events.onLost?.();
    }, { signal });
  }

  private release(tell: boolean) {
    if (!this.held) return;
    const { block: b, link } = this.held;
    Composite.remove(this.engine.world, link);
    this.held = null;
    document.documentElement.classList.remove("is-holding");
    b.zTo = 0;
    this.setMode(b, "free");
    if (tell) {
      const c = this.centreOf(b.id);
      if (!this.events.onDrop?.(b.id, c.x, c.y)) click(0.3, 0.8);
    }
    this.wake();
  }

  /* ---------- loop ---------- */

  /** Wait for this before showing the table: the first drawing is then instant. */
  ready() {
    const { kit } = this;
    kit.ready ??= this.renderer.compileAsync(this.scene, this.camera).then(() => (kit.warm = true), () => (kit.warm = true));
    return kit.ready.then(() => this.wake());
  }

  wake() {
    this.quiet = 0;
    if (!this.raf && this.visible && this.kit.warm) {
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.frame);
    }
  }

  private turn = new THREE.Quaternion();
  private arm = new THREE.Vector3();

  private frame = (now: number) => {
    this.raf = 0;
    const dt = Math.min(50, Math.max(0, now - this.last));
    this.last = now;
    this.acc += dt;
    while (this.acc >= 1000 / 60) {
      Engine.update(this.engine, 1000 / 60);
      this.acc -= 1000 / 60;
    }

    let moving = this.light(dt) || !!this.held;
    const k = this.scale;
    for (const b of this.blocks.values()) {
      if (b.travel) {
        moving = true;
        const { from, to, t0, dur, lift, drop, then } = b.travel;
        const t = (now - t0) / dur;
        if (t >= 1) {
          this.put(b, to);
          b.travel = undefined;
          b.z = b.zTo = b.roll = 0;
          this.setMode(b, then);
        } else if (t >= 0) {
          if (drop) {
            // Fall, then one small bounce.
            b.z = t < 0.62 ? lift * (1 - (t / 0.62) ** 2) : 16 * k * Math.sin(((t - 0.62) / 0.38) * Math.PI);
          } else {
            const e = ease(t);
            this.put(b, { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, a: from.a + (to.a - from.a) * e });
            b.z = dur === 200 ? lift * (1 - t) : lift * Math.sin(Math.PI * t);
            const dx = to.x - from.x;
            const dy = to.y - from.y;
            const far = Math.hypot(dx, dy);
            if (dur !== 200 && far > 1) {
              // Bank into the flight, level out on landing.
              b.axis.set(dy / far, dx / far, 0).normalize();
              b.roll = Math.sin(Math.PI * t) * 0.36 * clamp(far / (150 * k));
            }
          }
        }
      } else {
        if (b.mode === "held") {
          const { x, y } = b.body.position;
          const q = this.zone;
          const over = q && x > q.x && x < q.x + q.w && y > q.y && y < q.y + q.h;
          b.zTo = (over ? 27 : 7) * k;
        }
        const d = b.zTo - b.z;
        if (Math.abs(d) > 0.05) {
          b.z += d * (1 - Math.exp(-dt / 55));
          moving = true;
        } else b.z = b.zTo;
      }
      let hop = 0;
      if (b.hop) {
        const t = (now - b.hop.t0) / 460;
        if (t >= 1) b.hop = undefined;
        else if (t > 0) hop = 38 * k * Math.sin(Math.PI * t);
        moving = true;
      }
      const v = b.body.velocity;
      if (Math.abs(v.x) + Math.abs(v.y) + Math.abs(b.body.angularVelocity) * 40 > 0.03) moving = true;

      // A lifted block leans into the way it is going.
      const lean = b.mode === "held" ? 0.014 : 0;
      const tx = Math.max(-0.24, Math.min(0.24, v.y * lean));
      const ty = Math.max(-0.24, Math.min(0.24, v.x * lean));
      b.tx += (tx - b.tx) * 0.2;
      b.ty += (ty - b.ty) * 0.2;
      b.mesh.position.set(b.body.position.x - this.width / 2, this.height / 2 - b.body.position.y, b.z + hop);
      b.mesh.rotation.set(b.tx, b.ty, -b.body.angle);
      if (b.roll) {
        // Turn about the block's own middle, not its underside.
        const half = (DEPTH / 2) * k;
        this.turn.setFromAxisAngle(b.axis, b.roll);
        b.mesh.quaternion.premultiply(this.turn);
        this.arm.copy(Z).applyQuaternion(this.turn).multiplyScalar(-half);
        b.mesh.position.add(this.arm);
        b.mesh.position.z += half;
      }
      b.mesh.scale.setScalar(k);
      b.mesh.visible = b.contact.visible = b.bounce.visible = b.z < 9e4;
      const height = (b.z + hop) / k;
      const near = Math.exp(-height / 26);
      for (const m of [b.contact, b.bounce]) {
        m.position.set(b.mesh.position.x, b.mesh.position.y, 0);
        m.rotation.z = -b.body.angle;
        m.scale.setScalar(k * (1 + height * 0.004));
      }
      b.contact.position.z = 0.2;
      b.contact.material.opacity = 0.72 * near;
      // The light comes from the top left, so the colour spills to the bottom right.
      b.bounce.position.x += 9 * k + height * 0.3;
      b.bounce.position.y -= 13 * k + height * 0.35;
      b.bounce.position.z = 0.4;
      b.bounce.material.opacity = 0.1 + 0.13 * near;
    }
    this.renderer.render(this.scene, this.camera);

    this.quiet = moving ? 0 : this.quiet + 1;
    // Behind the loading screen one drawing is enough.
    const enough = document.documentElement.classList.contains("is-loading") ? 1 : 8;
    if (this.quiet < enough && this.visible) this.raf = requestAnimationFrame(this.frame);
  };

  dispose() {
    this.abort.abort();
    this.io.disconnect();
    cancelAnimationFrame(this.raf);
    this.visible = false;
    document.documentElement.classList.remove("is-holding");
    this.root.classList.remove("can-grab");
    Engine.clear(this.engine);
    if (!this.kit.lost && !idle) idle = this.kit;
    else {
      this.renderer.dispose();
      this.renderer.forceContextLoss();
    }
    this.canvas.remove();
  }
}

export function hasWebGL() {
  if (idle) return true;
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}
