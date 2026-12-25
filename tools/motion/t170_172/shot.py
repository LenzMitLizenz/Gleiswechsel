import sys,base64,time,subprocess,os
from playwright.sync_api import sync_playwright
def page(pw,port,f):
    b=pw.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);p=b.new_page(viewport={'width':1080,'height':1920});p.on('console',lambda m:print('LOG',m.text[:700]) if m.type=='error' else None);p.on('pageerror',lambda e:print('ERR',e));p.goto(f'http://localhost:{port}/index.html?f={f}');p.wait_for_function('window.ready',timeout=60000);return b,p
if __name__=='__main__':
    f=sys.argv[1];port=8300+len(f)
    s=subprocess.Popen([sys.executable,'-m','http.server',str(port)],stdout=-3,stderr=-3);time.sleep(.7)
    try:
        with sync_playwright() as pw:
            b,p=page(pw,port,f);L=[]
            for i,t in enumerate(sys.argv[2:]):
                a=time.time();d=p.evaluate('t=>{frame(t);return jpg()}',float(t));open(f'st_{f}_{i:02d}.jpg','wb').write(base64.b64decode(d.split(',')[1]));L.append(round(time.time()-a,2))
            print(L);b.close()
        n=len(sys.argv)-2;subprocess.run(f'ffmpeg -v error -y -start_number 0 -i st_{f}_%02d.jpg -frames:v 1 -vf "select=lt(n\\,{n}),scale=340:-1,tile={min(n,6)}x{-(-n//6)}" sh_{f}.png',shell=True)
    finally: s.kill()
