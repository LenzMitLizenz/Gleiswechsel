import subprocess,numpy as np,json
SR=44100
S={'doku':[0,5.250612,8.019592,10.292245,12.016327,15.986939,18.181224],'navi':[0,1.959184,4.466939,6.347755,8.698776,10.187755,12.382041],'museum':[0,2.35102,6.060408,10.814694,13.322449,15.751837,18.02449]}
out={}
for n,b in S.items():
    x=np.frombuffer(subprocess.run(f'ffmpeg -v error -i {n}.mp3 -ac 1 -ar {SR} -f f32le -',shell=True,capture_output=True).stdout,np.float32)
    for i in range(6):
        s=x[int(b[i]*SR):int(b[i+1]*SR)];w=441;r=np.array([np.sqrt((s[k:k+w]**2).mean()) for k in range(0,len(s)-w,w)]);th=max(.008,.06*r.max());on=np.where(r>th)[0];a=max(0,on[0]*w-1300);z=min(len(s),on[-1]*w+3500);c=s[a:z].copy();c[:400]*=np.linspace(0,1,400);c[-1500:]*=np.linspace(1,0,1500);np.save(f'{n}{i}.npy',c)
        # inner pauses
        g=[];p=None
        for k in range(on[0],on[-1]):
            if r[k]<=th: p=k if p is None else p
            elif p is not None:
                if k-p>18: g.append((round((p*w-a)/SR,2),round((k*w-a)/SR,2)))
                p=None
        out[f'{n}{i}']=(round(len(c)/SR,2),round(float(r.max()),3),g)
for k,v in out.items(): print(k,*v)
