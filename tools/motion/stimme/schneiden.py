import sys,subprocess,numpy as np
from scipy.io import wavfile
SR=44100;N='arbeitslast erfolge beruf bewerbung lohn chef team sitzung pause entscheid allgemein'.split()
S=[0,4.519184,9.195102,14.027755,19.09551,23.614694,27.977143,32.574694,37.250612,41.769796,46.602449,51.121633]
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
for i,n in enumerate(N):
    y=a[int(S[i]*SR):int(S[i+1]*SR)];h=441;e=np.array([np.sqrt((y[j:j+h]**2).mean()) for j in range(0,len(y)-h,h)]);on=np.where(e>.006)[0];s=max(0,on[0]-3);z=min(len(e),on[-1]+8)
    y=y[s*h:z*h].copy();f=int(.02*SR);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f)
    q=e[s:z]>.006;g=[];c=0
    for j,v in enumerate(q):
        if not v:c+=1
        else:
            if c>=12:g.append((round((j-c)*.01,2),round(c*.01,2)))
            c=0
    for p,l in reversed([x for x in g if x[1]>.2]):  # Pausen auf 0.2 s kürzen
        A=int((p+.1)*SR);B=int((p+l-.1)*SR);k=220;y=np.concatenate([y[:A-k],y[A-k:A]*np.linspace(1,0,k)+y[B-k:B]*np.linspace(0,1,k),y[B:]])
    wavfile.write(n+'.wav',SR,(y/np.abs(y).max()*.89*32767).astype(np.int16));print(n,round(len(y)/SR,2),'Pausen',g)
