import sys,os;S=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,S)
import scene
from scene import *
# stills.py W H SAMPLES THREADS OUTDIR names...  Each set: [(piece, x, z, y, rot, yaw)] in piece units (z = height of centre), camera
HF=dict(dome=(57,28.5),tall=(21.5,26),ball=(26.8,26.8),wedge=(21.5,26),corner=(21.5,21.5),square=(21.5,21.5))
SETS={
 # product
 'web-development':([('dome2',0,28.5,20,0,0),('tall',-62,26,-30,0,18),('sq2',52,21.5,-44,0,-14)],(14,1.2)),
 'mobile-development':([('sq2',-14,21.5,0,0,0),('ball',-14,69.8,0,0,0),('dome2',42,28.5,46,0,0)],(-16,1.15)),
 'custom-software':([('sq2',-34,21.5,0,0,0),('sq2',34,21.5,0,0,0),('dome1',0,71.5,0,0,0),('tall',84,26,-24,0,-20)],(18,1.3)),
 'api-development':([('corner',-46,21.5,0,270,0),('tall',0,64.5,0,90,0),('sq2',46,21.5,0,0,0),('tall',-52,64.5,0,90,0),('corner',52,64.5,0,0,0)],(-18,1.35)),
 'enterprise-applications':([('tall',-49,26,0,0,0),('sq2',0,21.5,0,0,0),('wedge',49,26,0,180,0),('dome1',-20,80.5,0,0,0)],(22,1.3)),
 # platform
 'cloud-engineering':([('corner',-70,21.5,0,180,0),('sq2',-26,21.5,0,0,0),('wedge',19,21.5,0,90,0),('dome1',-34,71.5,0,0,0),('ball',44,69.8,0,0,0)],(-20,1.4)),
 'devops':([('corner',-44,21.5,0,180,0),('sq2',0,21.5,0,0,0),('corner',44,21.5,0,270,0),('sq2',0,65,0,0,0)],(16,1.25)),
 # intelligence
 'ai-solutions':([('dome1',0,28.5,26,0,0),('sq1',-20,21.5,-34,0,20),('ball',46,26.8,-26,0,-10)],(-14,1.2)),
 'automation':([('sq1',-54,21.5,0,0,0),('sq1',0,21.5,0,0,0),('sq1',54,21.5,0,0,0),('sq1',0,65,0,0,0)],(24,1.3)),
 # strategy
 'ui-ux-design':([('dome1',0,85.5,0,0,0),('dome2',0,28.5,0,180,0),('ball',86,26.8,-10,0,0)],(-16,1.3)),
 'digital-transformation':([('sq1',-48,21.5,0,0,0),('wedge',0,26,0,180,0),('dome1',30,28.5,54,0,0),('sq1',-48,65,0,0,0)],(18,1.25)),
 'consulting':([('dome1',0,28.5,0,0,0),('ball',0,84,0,0,0)],(-20,1.2)),
 # pages
 'services':([('dome1',-60,28.5,10,0,0),('dome2',60,28.5,10,0,0),('tall',-90,26,-52,0,0),('sq1',0,21.5,-52,0,0),('sq2',88,21.5,-52,0,0)],(20,1.7)),
 'approach':([('sq1',-84,21.5,0,0,0),('tall',-28,26,0,0,0),('sq2',28,21.5,0,0,0),('ball',28,69.8,0,0,0),('tall',84,26,0,0,0),('dome2',84,80.5,0,0,0)],(-24,1.75)),
 'about':([('sq1',-40,21.5,0,0,0),('sq2',40,21.5,0,0,0),('dome2',0,71.5,0,0,0),('ball',0,126.8,0,0,0)],(16,1.55)),
 'careers':([('dome1',-60,28.5,0,0,0),('dome2',60,28.5,0,0,0),('dome1',0,85.5,0,0,0),('ball',0,26.8,-60,0,0)],(-16,1.65)),
 'contact':([('dome1',-22,28.5,20,0,0),('dome2',34,28.5,-34,0,0)],(22,1.3)),
}
PR={'platform':'forest','intelligence':'indigo','strategy':'wine'};PR=dict({k:'forest' for k in('cloud-engineering','devops','about')},**{k:'indigo' for k in('ai-solutions','automation','services')},**{k:'wine' for k in('ui-ux-design','digital-transformation','consulting','careers')})
W,H,SP,TH=map(int,sys.argv[1:5]);out=sys.argv[5]
for name in sys.argv[6:]:
    scene.MATS.clear();s=reset(SP,W,H);s.render.threads_mode='FIXED';s.render.threads=TH
    L,(ang,sz)=SETS[name];tint=PR.get(name,'plum');a=math.radians(ang)
    studio(2300,1.15,-11*math.tan(a),tint,False,1.5)
    for i,(p,x,z,y,r,yaw) in enumerate(L):
        o=piece(p,.42,x*U,z*U+.004*(i%3),y*U,r,density=.2);o.rotation_mode='XYZ'
        o.rotation_euler=(math.pi/2,math.radians(r),math.radians(yaw)) if False else o.rotation_euler
        if yaw:
            from mathutils import Matrix
            o.matrix_world=Matrix.Translation(o.location)@Matrix.Rotation(math.radians(yaw),4,'Z')@o.rotation_euler.to_matrix().to_4x4()
    zs=[(z+(HF[KIND[p][0]][1] if r%180==0 else HF[KIND[p][0]][0]))*U for p,x,z,y,r,yaw in L];xs=[x*U-.3 for p,x,z,y,r,yaw in L]+[x*U+.3 for p,x,z,y,r,yaw in L]
    top=max(zs);cx=(min(xs)+max(xs))/2;d=max(top*1.75,(max(xs)-min(xs))*1.12)+.55
    tz=top*.5
    camera((cx+math.sin(a)*d,-math.cos(a)*d,.24),(cx,0,tz*.62),32,(0,.09))
    for L_ in [o for o in bpy.data.objects if o.type=="LIGHT" and o.location.x>3]: L_.visible_glossy=False
    s.render.filepath=f'{out}/{name}.png';bpy.ops.render.render(write_still=True);print('DONE',name,flush=True)
