"""Kleine Stimme am Schluss. python3 stimme.py ein.mp4 aus.mp4 thema
Themen: arbeitslast erfolge beruf bewerbung lohn chef team sitzung pause entscheid allgemein. Das Bild wird nur kopiert, die Musik wird unter der Stimme leiser."""
import sys,os,subprocess,numpy as np
from scipy.io import wavfile
SR=44100;ein,aus,th=sys.argv[1:4]
m=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',ein,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).copy()
v=wavfile.read(os.path.join(os.path.dirname(os.path.abspath(__file__)),th+'.wav'))[1]/32767
d=float(subprocess.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=duration','-of','csv=p=0',ein]));n=int(d*SR)
if len(m)<n:m=np.vstack([m,np.zeros((n-len(m),2),np.float32)])
m=m[:n];s=n-len(v)-int(.2*SR);t=np.arange(n)/SR;a,b=s/SR,(s+len(v))/SR
m*=np.interp(t,[a-.35,a,b,b+.2],[1,.26,.26,1])[:,None]
r=lambda y:np.sqrt((y[np.abs(y)>.02]**2).mean());v=np.tanh(v*(.17/r(v))*1.1)/1.1
m[s:s+len(v)]+=v[:,None];wavfile.write('/tmp/st.wav',SR,(np.clip(m,-.84,.84)*32767).astype(np.int16))
subprocess.run(['ffmpeg','-v','error','-y','-i',ein,'-i','/tmp/st.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',aus],check=True)
q=m[s:s+len(v)]-v[:,None];print(os.path.basename(aus),'Stimme',round(a,2),'bis',round(b,2),'Abstand zur Musik',round(20*np.log10(r(v)/np.sqrt((q**2).mean())),1),'dB')
