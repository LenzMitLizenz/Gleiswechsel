"""Static set: wall, floor, sculpture, lamp. Bakes the soft light once, so every frame is clean."""
from scene0 import *
from bpy_extras.object_utils import world_to_camera_view
CN=Vector(G['cn'])
YW=P['wall'];COL=dict(wall='#2446FF',floor='#2446FF',nein='#FFFFFF',ja='#2FE264')
def lit(name,col,tex,rough,spec=.4,gloss=0,bump=.15,bscale=22):
    """diffuse + key light live, soft light from the baked map. Plain nodes, so frames stay fast"""
    m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;n.clear();c=srgb(col)
    t=n.new('ShaderNodeTexImage');t.name='BAKE';t.image=tex;t.interpolation='Linear'
    mx=n.new('ShaderNodeMix');mx.data_type='RGBA';mx.blend_type='MULTIPLY';mx.inputs['Factor'].default_value=1;mx.inputs['A'].default_value=c;l.new(t.outputs['Color'],mx.inputs['B'])
    e=n.new('ShaderNodeEmission');e.name='EMI';l.new(mx.outputs['Result'],e.inputs['Color'])
    d=n.new('ShaderNodeBsdfDiffuse');d.inputs['Color'].default_value=c;ad=n.new('ShaderNodeAddShader');l.new(d.outputs[0],ad.inputs[0]);l.new(e.outputs[0],ad.inputs[1])
    o=n.new('ShaderNodeOutputMaterial');l.new(ad.outputs[0],o.inputs['Surface']);return m
def grid(name,co,ex,ey,uv=True):
    o=obj(name,[co,Vector(co)+Vector(ex),Vector(co)+Vector(ex)+Vector(ey),Vector(co)+Vector(ey)],[(0,1,2,3)],[])
    u=o.data.uv_layers.new(name='bake');[setattr(u.data[i],'uv',c) for i,c in enumerate(((0,0),(1,0),(1,1),(0,1)))];return o
def build_set():
    im={}
    for k,s in (('wall',384),('floor',384),('sculpt',1024)):
        i=bpy.data.images.new(k,s,s,float_buffer=True,alpha=False);i.colorspace_settings.name='Linear Rec.709';im[k]=i
    W=grid('wall',(-22,YW,0),(44,0,0),(0,0,30));F=grid('floor',(-22,YW-34,0),(44,0,0),(0,34,0))
    W.data.materials.append(lit('m_wall',COL['wall'],im['wall'],.8,.2));F.data.materials.append(lit('m_floor',COL['floor'],im['floor'],.45,.35))
    ps=sculpture(lit('m_nein',COL['nein'],im['sculpt'],.5,.35,bump=.05,bscale=60),lit('m_ja',COL['ja'],im['sculpt'],.45,.35,bump=.05,bscale=60))
    bpy.ops.object.select_all(action='DESELECT')
    for o in ps:
        o.select_set(True);bpy.context.view_layer.objects.active=o;bpy.ops.object.modifier_apply(modifier='b')
    bpy.ops.object.join();sc=bpy.context.view_layer.objects.active;sc.name='sculpt'
    sc.data.uv_layers.new(name='bake');bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=math.radians(30),island_margin=.004);bpy.ops.object.mode_set(mode='OBJECT')
    return W,F,sc,im
KEY=dict(e=46000,c=(1,.965,.9),r=.11,cone=60,blend=.8)
def lights():
    k=light('SPOT','key',E2,KEY['e'],KEY['c'],KEY['r'],CN+Vector((.5,1.2,-1.1)));k.data.spot_size=math.radians(KEY['cone']);k.data.spot_blend=KEY['blend']
    f=light('AREA','fill',(5.5,-15,9),2600,(.86,.92,1),7,(0,1,4))
    w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;b=w.node_tree.nodes['Background'];b.inputs[0].default_value=(.35,.5,1,1);b.inputs[1].default_value=.22
    return k,f,b
def bake(W,F,sc,im,k,f,b,spp=192,tag=''):
    S.render.engine='CYCLES';S.cycles.samples=spp;S.cycles.use_denoising=False;S.cycles.max_bounces=5;S.cycles.diffuse_bounces=4;S.render.bake.use_clear=True;S.render.bake.margin=12;S.render.bake.use_pass_color=False
    for m in bpy.data.materials:
        if m.name.startswith('m_'):
            m.node_tree.nodes['EMI'].inputs['Strength'].default_value=0;m.node_tree.nodes.active=m.node_tree.nodes['BAKE']
    res={}
    for part in('fill','bounce'):
        k.hide_render=part=='fill';f.hide_render=part!='fill';b.inputs[1].default_value=.22 if part=='fill' else 0
        S.render.bake.use_pass_direct=part=='fill';S.render.bake.use_pass_indirect=True
        for o,key in((W,'wall'),(F,'floor'),(sc,'sculpt')):
            bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
            t=time.time();bpy.ops.object.bake(type='DIFFUSE');a=np.empty(len(im[key].pixels),np.float32);im[key].pixels.foreach_get(a);res[key+'_'+part]=a;print('bake',part,key,round(time.time()-t,1),'s',flush=True)
    for key,a in res.items():
        s=im[key.split('_')[0]].size[0];np.save(f'bake_{key}{tag}.npy',a.reshape(s,s,4)[...,:3].astype(np.float16))
def load_bake(im,tag=''):
    from scipy.ndimage import gaussian_filter
    for key,i in im.items():
        a=np.load(f'bake_{key}{tag}.npy').astype(np.float32)
        if key!='sculpt':a=gaussian_filter(a,(1.6,1.6,0))
        s=a.shape[0];o=np.ones((s,s,4),np.float32);o[...,:3]=a;i.pixels.foreach_set(o.ravel());i.update()
def ready(k,f,b):
    k.hide_render=False;f.hide_render=True;b.inputs[1].default_value=0
    for m in bpy.data.materials:
        if m.name.startswith('m_'):m.node_tree.nodes['EMI'].inputs['Strength'].default_value=1
