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

const DEPTH = 21; // block height, in piece units
const CAT = { free: 1, held: 2, placed: 4, wall: 8 } as const;
const rad = (d: number) => (d * Math.PI) / 180;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

type Mode = "free" | "travel" | "placed" | "held";
interface Pose { x: number; y: number; a: number }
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
  const bevel = 2.4;
  const flat = new THREE.ExtrudeGeometry(s, { depth: DEPTH - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 4, steps: 1 });
  flat.translate(0, 0, bevel);
  const geo = toCreasedNormals(flat, 0.5);
  flat.dispose();
  const made = { geo, c: { x: centre.x, y: centre.y }, pts };
  geometryCache.set(shape, made);
  return made;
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

  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera();
  private key = new THREE.DirectionalLight(0xfffdf8, 2.15);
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
    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.canvas = this.renderer.domElement;
    this.canvas.className = "table-canvas";
    this.canvas.setAttribute("aria-hidden", "true");
    this.renderer.setClearAlpha(0);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    // Tuned so a face lying on the table comes out in the exact brand colour.
    const sky = new THREE.HemisphereLight(0xffffff, 0xe6d3ea, 1.12);
    sky.position.set(0, 0, 1);
    this.scene.add(sky);
    const fill = new THREE.DirectionalLight(0xf0eaff, 0.6);
    fill.position.set(0.5, -0.8, 0.8);
    this.scene.add(fill, this.key, this.key.target);
    this.key.castShadow = true;
    this.key.shadow.mapSize.set(2048, 2048);
    this.key.shadow.radius = 5;
    this.key.shadow.bias = -0.0006;

    const top = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShadowMaterial({ color: 0x16021a, opacity: 0.55 }));
    top.name = "top";
    top.receiveShadow = true;
    this.scene.add(top);

    for (const id of PIECE_IDS) {
      const { shape, color } = PIECES[id];
      const { geo, c, pts } = geometryFor(shape);
      const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 0.52, metalness: 0 }));
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.userData.id = id;
      this.scene.add(mesh);
      const body = this.makeBody(pts, 1);
      this.blocks.set(id, { id, shape, body, mesh, c, mode: "free", z: 0, zTo: 0, tx: 0, ty: 0 });
    }

    root.appendChild(this.canvas);
    this.listen();
    this.io = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting;
      if (this.visible) this.wake();
    });
    this.io.observe(root);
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
    this.renderer.setSize(w, h, false);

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
    this.key.position.set(-reach * 0.62, reach * 0.72, reach * 1.25);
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
    order.forEach((id, i) => this.send(id, this.poseOf(id, pieces, cx, cy), { instant: how.instant, delay: i * 38, then: how.then ?? "free" }));
  }

  send(id: PieceId, to: Pose, how: { instant?: boolean; delay?: number; drop?: boolean; then?: Mode; quick?: boolean } = {}) {
    const b = this.blocks.get(id)!;
    if (this.held?.block === b) this.release(false);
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
      dur: how.drop ? 620 : how.quick ? 200 : 560 + Math.min(360, far * 0.5),
      lift: how.drop ? 620 : how.quick ? b.z : Math.min(1, far / 120) * (34 + PIECE_IDS.indexOf(id) * 13) * this.scale,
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

  wake() {
    this.quiet = 0;
    if (!this.raf && this.visible) {
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.frame);
    }
  }

  private frame = (now: number) => {
    this.raf = 0;
    const dt = Math.min(50, Math.max(0, now - this.last));
    this.last = now;
    this.acc += dt;
    while (this.acc >= 1000 / 60) {
      Engine.update(this.engine, 1000 / 60);
      this.acc -= 1000 / 60;
    }

    let moving = !!this.held;
    const k = this.scale;
    for (const b of this.blocks.values()) {
      if (b.travel) {
        moving = true;
        const { from, to, t0, dur, lift, drop, then } = b.travel;
        const t = (now - t0) / dur;
        if (t >= 1) {
          this.put(b, to);
          b.travel = undefined;
          b.z = b.zTo = 0;
          this.setMode(b, then);
        } else if (t >= 0) {
          if (drop) {
            // Fall, then one small bounce.
            b.z = t < 0.62 ? lift * (1 - (t / 0.62) ** 2) : 16 * k * Math.sin(((t - 0.62) / 0.38) * Math.PI);
          } else {
            const e = ease(t);
            this.put(b, { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, a: from.a + (to.a - from.a) * e });
            b.z = dur === 200 ? lift * (1 - t) : lift * Math.sin(Math.PI * t);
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
      b.mesh.scale.setScalar(k);
      b.mesh.visible = b.z < 9e4;
    }
    this.renderer.render(this.scene, this.camera);

    this.quiet = moving ? 0 : this.quiet + 1;
    if (this.quiet < 8 && this.visible) this.raf = requestAnimationFrame(this.frame);
  };

  dispose() {
    this.abort.abort();
    this.io.disconnect();
    cancelAnimationFrame(this.raf);
    this.visible = false;
    document.documentElement.classList.remove("is-holding");
    this.root.classList.remove("can-grab");
    for (const b of this.blocks.values()) (b.mesh.material as THREE.Material).dispose();
    Engine.clear(this.engine);
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    this.canvas.remove();
  }
}

export function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!c.getContext("webgl2");
  } catch {
    return false;
  }
}
