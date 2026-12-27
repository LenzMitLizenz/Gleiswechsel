import cv2,numpy as np,base64,sys,subprocess,os
from playwright.sync_api import sync_playwright
D=36*60/126
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--allow-file-access-from-files']);pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',e));pg.goto('file://'+os.path.abspath('k.html'));pg.evaluate('init2()');g=lambda t:base64.b64decode(pg.evaluate('t=>shot(t)',t))
    if sys.argv[1]=='still':
        o=[]
        for t in sys.argv[3:]:
            f=cv2.imdecode(np.frombuffer(g(float(t)),'uint8'),1);cv2.imwrite(f'st/K{float(t):.2f}.jpg',f);o.append(cv2.resize(f,(432,768),interpolation=cv2.INTER_AREA))
        cv2.imwrite(sys.argv[2],np.hstack(o))
    else:
        ff=subprocess.Popen('ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate 30 -i - -vf scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p -c:v libx264 -crf 17 -preset veryfast -colorspace bt709 -color_primaries bt709 -color_trc bt709 tmpK.mp4'.split(),stdin=subprocess.PIPE)
        for i in range(round(D*30)):ff.stdin.write(g(i/30))
        ff.stdin.close();assert ff.wait()==0;os.replace('tmpK.mp4','stummK.mp4')
