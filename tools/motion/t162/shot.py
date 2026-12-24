import sys,base64,time,subprocess,os
from playwright.sync_api import sync_playwright
OUT=os.environ.get('OUT','st')
def page(pw,port):
    b=pw.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    p=b.new_page(viewport={'width':1080,'height':1920}); p.on('console',lambda m:print('LOG',m.text[:900]) if m.type in('error',) else None); p.on('pageerror',lambda e:print('ERR',e))
    p.goto(f'http://localhost:{port}/index.html'); p.wait_for_function('window.ready',timeout=60000); return b,p
if __name__=='__main__':
    s=subprocess.Popen([sys.executable,'-m','http.server','8124'],stdout=-3,stderr=-3); time.sleep(.7)
    try:
        with sync_playwright() as pw:
            b,p=page(pw,8124); os.makedirs(OUT,exist_ok=True)
            for t in sys.argv[1:]:
                a=time.time(); d=p.evaluate('t=>{frame(t);return jpg()}',float(t)); open(f'{OUT}/{float(t):05.2f}.jpg','wb').write(base64.b64decode(d.split(',')[1])); print(t,round(time.time()-a,2))
            b.close()
    finally: s.kill()
