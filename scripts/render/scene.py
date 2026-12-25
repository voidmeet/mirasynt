import bpy, math, sys, json
from mathutils import Vector
HEX={'plum':'35093A','pista':'C9E265','rose':'FF7FB0','sky':'5CC8F2','marigold':'FFB21A','white':'FFFFFF'}
def lin(h):
    c=[int(h[i:i+2],16)/255 for i in(0,2,4)]
    return tuple(v/12.92 if v<=.04045 else((v+.055)/1.055)**2.4 for v in c)
ID=['dome1','dome2','tall','ball','wedge','corner','sq1','sq2']
KIND=dict(dome1=('dome','pista'),dome2=('dome','rose'),tall=('tall','sky'),ball=('ball','white'),wedge=('wedge','marigold'),corner=('corner','rose'),sq1=('square','marigold'),sq2=('square','pista'))
M=dict(dome1=(60,31.5,0),dome2=(180,31.5,0),tall=(24.5,92,0),ball=(120,92,0),wedge=(215.5,92,0),corner=(24.5,145.5,0),sq1=(120,145.5,0),sq2=(215.5,145.5,0))
BODY=.95
EMIT=.2
U=.01  # one piece unit = 1 cm
def outline(k):
    def arc(cx,cy,r,a,b,n): return[(cx+r*math.cos(a+(b-a)*i/n),cy+r*math.sin(a+(b-a)*i/n))for i in range(n+1)]
    p=math.pi
    if k=='dome':return arc(0,28.5,57,p,2*p,96)
    if k=='ball':return arc(0,0,26.8,0,2*p,128)[:-1]
    if k=='corner':return[(-21.5,-21.5)]+arc(-21.5,-21.5,43,0,p/2,64)
    if k=='wedge':return[(-21.5,-26),(21.5,-26),(21.5,26)]
    w,h=(21.5,26)if k=='tall'else(21.5,21.5)
    return[(-w,-h),(w,-h),(w,h),(-w,h)]
def reset(engine_samples,w,h):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene;s.render.engine='CYCLES';c=s.cycles
    c.device='CPU';c.samples=engine_samples;c.use_adaptive_sampling=True;c.adaptive_threshold=.02
    c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.denoising_input_passes='RGB_ALBEDO_NORMAL'
    c.max_bounces=14;c.transmission_bounces=12;c.glossy_bounces=5;c.diffuse_bounces=3;c.transparent_max_bounces=16
    c.caustics_reflective=False;c.caustics_refractive=False;c.sample_clamp_indirect=6
    s.render.resolution_x=w;s.render.resolution_y=h;s.render.resolution_percentage=100
    s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
    s.render.use_persistent_data=True
    return s
def glass(name,hexc,rough=.03,density=1.0,frost=False):
    m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;n.clear()
    out=n.new('ShaderNodeOutputMaterial');mix=n.new('ShaderNodeMixShader');lp=n.new('ShaderNodeLightPath')
    g=n.new('ShaderNodeBsdfPrincipled');col=lin(hexc)
    g.inputs['Base Color'].default_value=(*[c**.42 for c in col],1);g.inputs['Roughness'].default_value=.35 if frost else rough
    g.inputs['IOR'].default_value=1.42;g.inputs['Transmission Weight'].default_value=1 if frost else BODY
    g.inputs['Emission Color'].default_value=(*col,1);g.inputs['Emission Strength'].default_value=.05 if frost else EMIT
    t=n.new('ShaderNodeBsdfTransparent');t.inputs['Color'].default_value=(*[.95*(c/max(col))**.75*(max(col)**.3) for c in col],1)
    l.new(lp.outputs['Is Shadow Ray'],mix.inputs[0]);l.new(g.outputs[0],mix.inputs[1]);l.new(t.outputs[0],mix.inputs[2]);l.new(mix.outputs[0],out.inputs[0])
    if density:
        v=n.new('ShaderNodeVolumeAbsorption');v.inputs['Color'].default_value=(*col,1);v.inputs['Density'].default_value=density;l.new(v.outputs[0],out.inputs['Volume'])
    return m
def flat(name,hexc,rough=.3,spec=.5,scale=1):
    m=bpy.data.materials.new(name);m.use_nodes=True;p=m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value=(*[c*scale for c in lin(hexc)],1);p.inputs['Roughness'].default_value=rough;p.inputs['Specular IOR Level'].default_value=spec
    return m
MATS={}
def piece(pid,depth=.34,x=0,z=0,y=0,rot=0,bevel=.018,density=1.0):
    """Pieces stand in the XZ plane facing -Y. x,z in metres (z up), rot clockwise degrees."""
    k,c=KIND[pid];cu=bpy.data.curves.new(pid,'CURVE');cu.dimensions='2D';cu.fill_mode='BOTH'
    sp=cu.splines.new('POLY');pts=outline(k);sp.points.add(len(pts)-1)
    i=bevel
    for q,(px,py)in zip(sp.points,pts):q.co=(px*U,-py*U,0,1)
    sp.use_cyclic_u=True
    cu.extrude=depth/2-bevel;cu.bevel_depth=bevel;cu.bevel_resolution=5;cu.offset=-bevel
    o=bpy.data.objects.new(pid,cu);bpy.context.collection.objects.link(o)
    bpy.context.view_layer.objects.active=o;o.select_set(True);bpy.ops.object.convert(target='MESH');o=bpy.context.object
    for p in o.data.polygons:p.use_smooth=True
    bpy.ops.object.shade_auto_smooth(angle=math.radians(24)) if hasattr(bpy.ops.object,'shade_auto_smooth') else None
    o.select_set(False);o.name=pid
    o.rotation_euler=(math.pi/2,math.radians(rot),0);o.location=(x,y,z)
    key=(c,density)
    if key not in MATS:MATS[key]=glass(c,HEX[c],frost=(c=='white'),density=0 if c=='white'else density)
    o.data.materials.clear();o.data.materials.append(MATS[key]);return o
def area(loc,target,size,power,color=(1,1,1),sy=None,cam=False):
    L=bpy.data.lights.new('a','AREA');L.energy=power;L.color=color;L.size=size
    if sy:L.shape='RECTANGLE';L.size_y=sy
    o=bpy.data.objects.new('a',L);bpy.context.collection.objects.link(o);o.location=loc
    o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler();o.visible_camera=cam;return o
def camera(loc,target,lens,shift=(0,0)):
    C=bpy.data.cameras.new('c');C.lens=lens;C.shift_x,C.shift_y=shift;o=bpy.data.objects.new('c',C);bpy.context.collection.objects.link(o)
    o.location=loc;o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler();bpy.context.scene.camera=o;return o
def world(hexc,strength):
    w=bpy.data.worlds.new('w');bpy.context.scene.world=w;w.use_nodes=True;b=w.node_tree.nodes['Background'];b.inputs[0].default_value=(*lin(hexc),1);b.inputs[1].default_value=strength
def plane(size,loc,rot,mat):
    bpy.ops.mesh.primitive_plane_add(size=size,location=loc,rotation=rot);o=bpy.context.object;o.data.materials.append(mat);return o
def layout_m(z0=0):
    return{i:((x-120)*U,(167-y)*U+z0,r)for i,(x,y,r)in M.items()}

def glow_wall(loc,size,centre,radius,core,mid,edge,strength,rot=(math.pi/2,0,0)):
    """Studio backdrop: a soft pool of light on a dark wall."""
    m=bpy.data.materials.new('wall');m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;n.clear()
    out=n.new('ShaderNodeOutputMaterial');e=n.new('ShaderNodeEmission');geo=n.new('ShaderNodeNewGeometry')
    sub=n.new('ShaderNodeVectorMath');sub.operation='SUBTRACT';sub.inputs[1].default_value=centre;sub.name='centre'
    sc=n.new('ShaderNodeVectorMath');sc.operation='MULTIPLY';sc.inputs[1].default_value=(1/radius[0],0,1/radius[1])
    ln=n.new('ShaderNodeVectorMath');ln.operation='LENGTH';r=n.new('ShaderNodeValToRGB');r.color_ramp.interpolation='EASE'
    r.color_ramp.elements[0].color=(*[c*strength for c in lin(core)],1);r.color_ramp.elements[1].color=(*lin(edge),1);r.color_ramp.elements[1].position=1
    k=r.color_ramp.elements.new(.45);k.color=(*lin(mid),1)
    l.new(geo.outputs['Position'],sub.inputs[0]);l.new(sub.outputs[0],sc.inputs[0]);l.new(sc.outputs[0],ln.inputs[0]);l.new(ln.outputs['Value'],r.inputs[0]);l.new(r.outputs[0],e.inputs[0]);l.new(e.outputs[0],out.inputs[0])
    return plane(size,loc,rot,m)

TINT=dict(plum=('3C1844','7A2A6E','3A0F42','14031A','35093A'),indigo=('241A4C','4A36A0','1E1248','0A0618','1E0A3A'),forest=('0F3A30','2A8068','0C3A2E','03120E','0E5A45'),wine=('4A1430','A83264','4A1030','16040E','5A1030'))
def studio(sun=2300,key=1.0,wallx=-1.5,tint='plum',strip=True,wallz=2.4):
    global EMIT,BODY
    EMIT=.035;BODY=.97
    T=TINT[tint];world(T[4],.2)
    plane(80,(0,0,-.005),(0,0,0),flat('floor',T[0],.2,.5))
    glow_wall((0,11,0),80,(wallx,11,wallz),(9,5.5),T[1],T[2],T[3],1.0)
    a=area((1.6 if tint=='plum' and strip else wallx*-.25+1.4,6.2,5.0),(0,0,.5),.6,sun,(1,.95,.88));a.visible_glossy=False
    b=area((-3.0,3.8,3.4),(0,0,.9),1.5,170*key,(1,.93,.97));b.visible_glossy=False
    area((-1.2,5.2,6.2),(0,0,.9),2.6,260*key,(1,.94,.97))
    area((3.8,2.4,2.4),(0,0,.7),1.2,110*key,(.93,.93,1)).visible_glossy=True
    area((-4.2,-3.4,2.9),(0,0,.8),.6,150*key,sy=3.4).visible_glossy=strip
    area((0,.2,4.8),(0,0,.5),1.6,70*key)
def smooth(t):
    t=max(0,min(1,t));return t*t*t*(t*(6*t-15)+10)
def lerp(a,b,t):return a+(b-a)*t
