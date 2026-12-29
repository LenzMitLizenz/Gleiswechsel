import bpy,bmesh,json,sys,math,time,numpy as np
from mathutils import Vector,Matrix
import geo
P=json.load(open('best.json'));G=geo.build(P,False);E1,E2=Vector(G['E1']),Vector(G['E2'])
def srgb(h):
    c=[int(h[i:i+2],16)/255 for i in(1,3,5)];return tuple(((x+.055)/1.055)**2.4 if x>.04045 else x/12.92 for x in c)+(1,)
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;S.render.engine='CYCLES'
def mat(name,col,rough=.6,bump=0,scale=30,spec=.5):
    m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;b=n['Principled BSDF']
    b.inputs['Base Color'].default_value=srgb(col) if isinstance(col,str) else col;b.inputs['Roughness'].default_value=rough;b.inputs['Specular IOR Level'].default_value=spec
    if bump:
        t=n.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=scale;t.inputs['Detail'].default_value=6;bp=n.new('ShaderNodeBump');bp.inputs['Strength'].default_value=bump;bp.inputs['Distance'].default_value=.02
        g=n.new('ShaderNodeNewGeometry');l.new(g.outputs['Position'],t.inputs['Vector']);l.new(t.outputs['Fac'],bp.inputs['Height']);l.new(bp.outputs['Normal'],b.inputs['Normal'])
    return m
def obj(name,V,F,mats,mi=None):
    me=bpy.data.meshes.new(name);me.from_pydata([tuple(v) for v in V],[],[tuple(map(int,f)) for f in F])
    for m in mats:me.materials.append(m)
    if mi is not None:me.polygons.foreach_set('material_index',np.asarray(mi,np.int32))
    me.update();o=bpy.data.objects.new(name,me);S.collection.objects.link(o);return o
C=dict(wall='#2A4BFF',nein='#FFFFFF',ja='#39E06A')
def sculpture(m1,m2,bev=.012):
    out=[]
    for i,(V,F,c) in enumerate(G['parts']):
        o=obj('piece%d'%i,V,F,[m2,m1],c);bm=bmesh.new();bm.from_mesh(o.data)
        bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-4)
        bmesh.ops.dissolve_limit(bm,angle_limit=math.radians(.6),verts=bm.verts,edges=bm.edges,delimit={'MATERIAL'})
        bm.to_mesh(o.data);bm.free()
        if bev:
            b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=2;b.limit_method='ANGLE';b.angle_limit=math.radians(20)
        out.append(o)
    return out
def light(kind,name,loc,energy,col,size=.1,look=None):
    d=bpy.data.lights.new(name,kind);d.energy=energy;d.color=col
    if kind=='AREA':d.size=size
    elif kind!='SUN':d.shadow_soft_size=size
    o=bpy.data.objects.new(name,d);S.collection.objects.link(o);o.location=loc
    if look is not None:o.rotation_euler=(Vector(look)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    return o
def render(fn,w,h,spp):
    r=S.render;r.resolution_x,r.resolution_y=w,h;r.resolution_percentage=100;r.filepath=fn;r.image_settings.file_format='PNG'
    c=S.cycles;c.samples=spp;c.use_adaptive_sampling=True;c.adaptive_threshold=.03;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.max_bounces=4;c.diffuse_bounces=2;c.glossy_bounces=2;c.device='CPU'
    r.threads_mode='FIXED';r.threads=2;r.use_persistent_data=True;t=time.time();bpy.ops.render.render(write_still=True);print(fn,round(time.time()-t,1),'s')
