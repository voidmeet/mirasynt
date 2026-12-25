import sys,json,os;S=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,S)
import scene
from scene import *
from bpy_extras.object_utils import world_to_camera_view
# hero.py W H SAMPLES THREADS OUT frames...   (N = total frames)
W,H,SP,TH=map(int,sys.argv[1:5]);out=sys.argv[5];frames=[float(f) for f in sys.argv[6:]]
s=reset(SP,W,H);s.render.threads_mode='FIXED';s.render.threads=TH
studio()
LIFT=dict(dome1=.44,dome2=.44,tall=.2,ball=.2,wedge=.2,corner=0,sq1=0,sq2=0)
objs={}
for i,(x,z,r) in layout_m().items(): objs[i]=(piece(i,.42,x,z,0,r,density=.2),x,z)
cam=camera((1.9,-6.9,1.55),(-1.02,0,.72),50)
def pose(t):
    e=smooth((t-.06)/.86);
    for k,(o,x,z) in objs.items():
        o.location=(x*(1+.42*e),0,z+LIFT[k]*e)
    c=smooth(t);ang=lerp(math.radians(15.4),math.radians(-33),c);d=lerp(7.16,8.3,c)
    tx,tz=0,lerp(.72,.98,c)
    bpy.data.materials['wall'].node_tree.nodes['centre'].inputs[1].default_value=(lerp(-2.4,5.6,c),11,2.4)
    # orbit about the m, keep it in the right half of the frame
    cam.location=(math.sin(ang)*d,-math.cos(ang)*d,lerp(1.55,2.35,c))
    side=Vector((math.cos(ang),math.sin(ang),0));tgt=Vector((0,0,tz))+side*lerp(-1.02,-1.28,c)
    cam.rotation_euler=(tgt-cam.location).to_track_quat('-Z','Y').to_euler()
pts={}
for f in frames:
    pose(f);bpy.context.view_layer.update()
    pts[f]={k:[round(v,4) for v in (lambda q:(q.x,1-q.y))(world_to_camera_view(s,cam,o.matrix_world.translation))] for k,(o,_,_) in objs.items()}
    s.render.filepath=out%round(f*1000);bpy.ops.render.render(write_still=True);print('DONE',f,flush=True)
json.dump(pts,open(out%round(frames[0]*1000)+'.json','w'))
