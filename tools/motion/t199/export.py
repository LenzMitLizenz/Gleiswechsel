from stage import *
W,F,sc,im=build_set();me=sc.data;me.calc_loop_triangles();uv=me.uv_layers['bake'].data;co=np.array([v.co[:] for v in me.vertices],np.float32);tr=me.loop_triangles
names=[m.name for m in me.materials]
np.savez('sculpt.npz',v=np.array([co[list(t.vertices)] for t in tr],np.float32),uv=np.array([[uv[l].uv[:] for l in t.loops] for t in tr],np.float32),m=np.array([2 if names[t.material_index].startswith('m_nein') else 3 for t in tr],np.int32));print(len(tr),names)
