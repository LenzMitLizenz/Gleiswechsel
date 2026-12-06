import json, subprocess, sys, wave
M="/home/claude/tts/vits-piper-de_DE-thorsten-high/de_DE-thorsten-high.onnx"
lines=json.load(open(sys.argv[1])); out=sys.argv[2]; gap=0.28
import numpy as np
from scipy.io import wavfile
segs=[]; t=0.35; timing=[]
for i,l in enumerate(lines):
    subprocess.run(['python3','-m','piper','-m',M,'-c',M+'.json','--length-scale','1.02','--sentence-silence','0','-f',f's{i}.wav'],input=l.encode(),check=True,capture_output=True)
    sr,d=wavfile.read(f"s{i}.wav"); d=d.astype(np.float32)/32768
    # Stille am Rand trimmen
    nz=np.where(np.abs(d)>0.01)[0]; d=d[max(0,nz[0]-200):nz[-1]+800]
    dur=len(d)/sr; words=l.split(); tot=sum(len(w)+1 for w in words); acc=0; wt=[]
    for w in words:
        wt.append([w,round(t+acc/tot*dur,3)]); acc+=len(w)+1
    timing.append({"text":l,"start":round(t,3),"end":round(t+dur,3),"words":wt})
    segs.append((t,d)); t+=dur+gap
total=t+0.6; buf=np.zeros(int(total*sr),np.float32)
for st,d in segs: i=int(st*sr); buf[i:i+len(d)]+=d
wavfile.write(out,sr,(buf/np.abs(buf).max()*0.9*32767).astype(np.int16))
json.dump({"total":round(total,2),"lines":timing},open("timing.json","w"),ensure_ascii=False,indent=1); print(total)
