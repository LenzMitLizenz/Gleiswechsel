import base64,os,subprocess,sys,cv2,numpy as np
from playwright.sync_api import sync_playwright
v=int(sys.argv[1]);FPS=30
fast={2:[(0.35,.62),(1.05,1.32),(1.75,2.02),(2.45,2.72),(3.9,4.75),(9.5,9.98)],3:[(7.3,7.7),(9.5,9.98)]}[v]
ff=subprocess.Popen(f"ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate {FPS} -i - -vf scale=out_range=tv,format=yuv420p -c:v libx264 -crf 17 -preset medium -movflags +faststart stumm{v}.mp4".split(),stdin=subprocess.PIPE)
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();g.on('pageerror',lambda e:print(e));g.goto('file://'+os.path.abspath('r.html'));g.evaluate('ready')
    J=lambda t:base64.b64decode(g.evaluate(f'shot({v},{t},.95)'))
    for i in range(int(13.4*FPS)):
        t=i/FPS
        if any(a<=t<=c for a,c in fast):
            s=np.zeros((1920,1080,3),np.uint16)
            for k in range(4):cv2.add(s,cv2.imdecode(np.frombuffer(J(t+k/4/FPS*.6),np.uint8),1),s,dtype=cv2.CV_16U)
            d=cv2.imencode('.jpg',cv2.convertScaleAbs(s,alpha=.25),[1,96])[1].tobytes()
        else:d=J(t)
        ff.stdin.write(d)
ff.stdin.close();ff.wait()
