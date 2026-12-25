"""Studio renders of the eight pieces (public/render). Path traced with Blender's bpy module.

  node scripts/render/jobs.mjs > jobs.json      # the pictures, from lib/blocks/pieces.ts
  python blocks.py jobs.json <outdir> [names…] [samples=48]  # writes PNGs; pack.py turns them into WebP

Like the live 3D table, the camera looks straight down and is shifted, so the table top maps one to one to the
image: a block sits exactly where its SVG outline would.
"""
import bpy, json, math, sys
from mathutils import Vector

U = 0.01  # one piece unit, in metres
DEPTH = 30
BEVEL = 2.6


def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in c)


def scene(w, h, samples, clear):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = "CYCLES"
    c = s.cycles
    c.device = "CPU"
    c.samples = samples
    c.use_adaptive_sampling = True
    c.adaptive_threshold = 0.015
    c.use_denoising = True
    c.denoiser = "OPENIMAGEDENOISE"
    c.max_bounces = 6
    c.diffuse_bounces = 4
    c.sample_clamp_indirect = 4
    s.render.resolution_x, s.render.resolution_y = w, h
    s.render.film_transparent = clear
    s.render.image_settings.file_format = "PNG"
    s.render.image_settings.color_mode = "RGBA" if clear else "RGB"
    s.view_settings.view_transform = "Khronos PBR Neutral"
    return s


def lacquer(name, colour, rough=0.36, coat=0.75, gain=1.0):
    """Satin paint under a thin clear coat."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = m.node_tree.nodes["Principled BSDF"]
    p.inputs["Base Color"].default_value = (*[min(1, c * gain) for c in lin(colour)], 1)
    p.inputs["Roughness"].default_value = rough
    p.inputs["Coat Weight"].default_value = coat
    p.inputs["Coat Roughness"].default_value = 0.16
    p.inputs["Subsurface Weight"].default_value = 0.06
    p.inputs["Subsurface Radius"].default_value = (0.06, 0.05, 0.05)
    return m


def solid(points, material, depth=DEPTH, bevel=BEVEL):
    cu = bpy.data.curves.new("b", "CURVE")
    cu.dimensions = "2D"
    cu.fill_mode = "BOTH"
    sp = cu.splines.new("POLY")
    sp.points.add(len(points) - 1)
    for q, (x, y) in zip(sp.points, points):
        q.co = (x * U, -y * U, 0, 1)
    sp.use_cyclic_u = True
    cu.extrude = (depth / 2 - bevel) * U
    cu.bevel_depth = bevel * U
    cu.bevel_resolution = 8
    cu.offset = -bevel * U
    o = bpy.data.objects.new("b", cu)
    bpy.context.collection.objects.link(o)
    bpy.context.view_layer.objects.active = o
    o.select_set(True)
    bpy.ops.object.convert(target="MESH")
    o = bpy.context.object
    bpy.ops.object.shade_auto_smooth(angle=math.radians(24))
    o.data.materials.clear()
    o.data.materials.append(material)
    o.select_set(False)
    return o


def rim(points, material, width=1.1):
    """An inlaid line in the table where a piece is missing."""
    cu = bpy.data.curves.new("r", "CURVE")
    cu.dimensions = "3D"
    sp = cu.splines.new("POLY")
    sp.points.add(len(points) - 1)
    for q, (x, y) in zip(sp.points, points):
        q.co = (x * U, -y * U, 0, 1)
    sp.use_cyclic_u = True
    cu.bevel_depth = width * U
    cu.bevel_resolution = 3
    cu.materials.append(material)
    o = bpy.data.objects.new("r", cu)
    bpy.context.collection.objects.link(o)
    return o


def softbox(loc, target, size, watts, colour, seen=True):
    a = bpy.data.lights.new("a", "AREA")
    a.shape = "RECTANGLE"
    a.size, a.size_y = size
    a.energy = watts
    a.color = colour
    o = bpy.data.objects.new("a", a)
    bpy.context.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    o.visible_camera = False
    o.visible_glossy = seen
    return o


def table(colour, clear):
    bpy.ops.mesh.primitive_plane_add(size=60)
    o = bpy.context.object
    if clear:
        o.is_shadow_catcher = True
        o.data.materials.append(lacquer("t", colour, 0.6, 0))
    else:
        o.data.materials.append(lacquer("t", colour, 0.62, 0, 0.95))


def render(job, out, samples):
    w, h = job["size"]
    clear = job.get("clear", False)
    s = scene(w, h, samples, clear)
    k = job["frame"] / 300  # lights grow with the picture, so every picture is lit the same
    W = job["frame"] * U
    table(job["table"], clear)
    mats = {}
    for p in job["pieces"]:
        c = p["color"]
        if p.get("gap"):
            o = rim(p["points"], mats.setdefault("gap", lacquer("gap", "#F3E6F5", 0.4, 0)))
        else:
            o = solid(p["points"], mats.setdefault(c, lacquer(c, c)))
            o.location.z = DEPTH / 2 * U + 0.0005
        o.location.x, o.location.y = p["x"] * U, -p["y"] * U
        o.rotation_euler.z = -math.radians(p["r"])

    # Key from the top left, a long diagonal softbox that glides over the lacquer, a cool rim and a warm kicker.
    softbox((-3.0 * k, 3.0 * k, 3.9 * k), (0, 0, 0), (0.75 * k, 0.75 * k), 330 * k * k, (1, 0.955, 0.9), False)
    strip = softbox((-1.5 * k, 2.35 * k, 4.4 * k), (-0.4 * k, 0.3 * k, 0), (6.5 * k, 0.8 * k), 70 * k * k, (1, 0.98, 0.97))
    strip.rotation_euler.rotate_axis("Z", math.radians(32))
    softbox((3.4 * k, 0.6 * k, 1.1 * k), (0, 0, 0), (0.6 * k, 3.4 * k), 60 * k * k, (0.82, 0.82, 1))
    softbox((0.3 * k, -3.2 * k, 1.3 * k), (0, 0, 0), (3.6 * k, 0.8 * k), 42 * k * k, (1, 0.8, 0.92))
    world = bpy.data.worlds.new("w")
    s.world = world
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs[0].default_value = (0.92, 0.86, 1, 1)
    world.node_tree.nodes["Background"].inputs[1].default_value = 0.2

    cam = bpy.data.cameras.new("c")
    away, low = 3.4 * W, 1.25 * W
    cam.sensor_width = 36
    cam.sensor_fit = "HORIZONTAL"
    cam.lens = 36 * away / W
    cam.shift_y = low / W
    o = bpy.data.objects.new("c", cam)
    bpy.context.collection.objects.link(o)
    o.location = (0, -low, away)
    s.camera = o
    s.render.filepath = f"{out}/{job['name']}.png"
    bpy.ops.render.render(write_still=True)


args = sys.argv[1:]
jobs = json.load(open(args[0]))
samples = 96
for a in list(args[2:]):
    if a.startswith("samples="):
        samples = int(a[8:])
        args.remove(a)
for job in jobs:
    if len(args) == 2 or job["name"] in args[2:]:
        render(job, args[1], samples)
