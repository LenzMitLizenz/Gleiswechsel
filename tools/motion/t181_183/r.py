import sys,base64,time,subprocess
from playwright.sync_api import sync_playwright
n=sys.argv.pop(1);m=sys.argv[1];PO=str(8400+sum(map(ord,n))%90);s=subprocess.Popen([sys.executable,'-m','http.server',PO],stdout=-3,stderr=-3);time.sleep(.7)
with sync_playwright() as pw:
    b=pw.chromium.launch();p=b.new_page(viewport={'width':1080,'height':1920});p.on('pageerror',lambda e:print('ERR',e));p.goto(f'http://localhost:{PO}/index.html?f={n}');p.wait_for_function('window.ready',timeout=9000)
    J=lambda t:base64.b64decode(p.evaluate('t=>{frame(t);return jpg(.95)}',t).split(',')[1])
    if m=='shot':
        import cv2,numpy as np
        I=[cv2.resize(cv2.imdecode(np.frombuffer(J(float(t)),np.uint8),1),(360,640),interpolation=cv2.INTER_AREA) for t in sys.argv[3:]]
        while len(I)%5:I.append(I[0]*0)
        cv2.imwrite(sys.argv[2],np.vstack([np.hstack(I[i:i+5]) for i in range(0,len(I),5)]))
    else:
        d=float(sys.argv[2]);ff=subprocess.Popen('ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate 30 -i - -c:v libx264 -crf 15 -preset veryfast -pix_fmt yuv420p -vf scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 X'.replace('X',n+'_v.mp4').split(),stdin=subprocess.PIPE);a=time.time()
        for i in range(round(d*30)):ff.stdin.write(J(i/30))
        ff.stdin.close();assert ff.wait()==0;print('ok',round(time.time()-a))
    b.close()
s.kill()
