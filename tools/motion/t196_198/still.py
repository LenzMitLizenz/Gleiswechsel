
import base64,os,sys
from playwright.sync_api import sync_playwright
from PIL import Image
import io
f=sys.argv[1];ts=[float(x) for x in sys.argv[2].split(',')]
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--allow-file-access-from-files"])
    pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',e));pg.on('console',lambda m:print('C',m.text) if m.type=='error' else None);pg.goto("file://"+os.path.abspath(f"r_{f}.html"));print(f,pg.evaluate("ready"))
    ims=[Image.open(io.BytesIO(base64.b64decode(pg.evaluate(f"(()=>{{F.draw({t});return c.toDataURL('image/jpeg',.9).slice(23)}})()")))).resize((324,576)) for t in ts]
n=6;h=(len(ims)+n-1)//n;o=Image.new('RGB',(n*330,h*582),'white')
for i,m in enumerate(ims):o.paste(m,(i%n*330,i//n*582))
o.save(f'st_{f}.jpg',quality=85)
