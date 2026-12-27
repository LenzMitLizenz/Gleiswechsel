import cv2,numpy as np,json,base64,sys,subprocess,os
from playwright.sync_api import sync_playwright
UW,UH=2432,1520;BT=.5;T=[b*BT for b in(0,4,8,12,16,22,27,35)];D=T[7]
QA=np.float32(json.load(open('quad2.json')));SR=(.028*UW,.06*UH,.345*UW,.98*UH);UR=np.float32([[0,0],[UW,0],[UW,UH],[0,UH]])
def rect(x0,y0,x1,y1):
    f=lambda x,y:((x-x0)/(x1-x0)*1080,(y-y0)/(y1-y0)*1920);return np.float32([f(*c) for c in UR])
ez=lambda x:np.where(x<.5,4*x**3,1-(2-2*x)**3/2);p=lambda t,a,d:float(np.clip((t-a)/d,0,1))
QB=rect(862,-30,1842,1712)*.9+QA*.1;QB+=np.float32([10,-20]);QC=rect(*SR)
def drift(q,k,c=(520,860)):c=np.float32(c);return (q-c)*k+c
def quad(t):
    a=drift(QA,1+.05*t/T[4]);b=drift(QB,1+.03*p(t,T[4],3.4));q=a+(b-a)*float(ez(p(t,T[4]-.02,.7)));return q+(QC-q)*float(ez(p(t,T[5]-.46,.62)))
PL={k:cv2.imread(f'r/tag_{k}.png') for k in('amb','stage','ui')};PH,PW=PL['amb'].shape[:2];KP=PW/1080
z=np.float32([[0,0],[1080,0],[1080,1920],[0,1920]])
HA=cv2.getPerspectiveTransform(UR,QA);P2F=np.diag([1/KP,1/KP,1])
sr=np.float32([[SR[0],SR[1]],[SR[2],SR[1]],[SR[2],SR[3]],[SR[0],SR[3]]]);SS=np.float32([[0,0],[1080,0],[1080,1920],[0,1920]]);S2U=cv2.getPerspectiveTransform(SS,sr)
um=np.zeros((UH,UW),'uint8');cv2.rectangle(um,(3,3),(UW-4,UH-4),255,-1);sm=np.zeros((1920,1080),'uint8');sm[:]=255
# Bildschirmflächen in den Lichtplatten schwärzen
qk=(QA*KP).astype('int32')
PL['amb']=cv2.convertScaleAbs(PL['amb'],alpha=1.14)
PL={k:cv2.resize(v,(PW,PH),interpolation=cv2.INTER_CUBIC) for k,v in PL.items()}
for k in('stage','ui','amb'):cv2.fillConvexPoly(PL[k],qk,(0,0,0),cv2.LINE_AA)
tint=lambda im,c,g:cv2.LUT(im,np.dstack([np.clip(np.arange(256)*min(1.3,x)*g,0,255) for x in c]).astype('uint8').reshape(1,256,3))
vig=cv2.resize(np.clip(1.06-.32*np.hypot(*np.meshgrid(np.linspace(-1,1,68),np.linspace(-1,1,120)))**2,0,1).astype('float32'),(1080,1920));vig=(np.dstack([vig]*3)*255).astype('uint8')
def over(dst,src,m):
    a=cv2.merge([m]*3);return cv2.add(cv2.multiply(dst,255-a,scale=1/255),cv2.multiply(src,a,scale=1/255))
def frame(t,u,s,pills):
    q0=quad(t);full=t>T[5]+.18
    if full:return s
    sp=np.abs(quad(t+1/60)-quad(t-1/60)).max();n=1 if sp<3 else min(13,2+int(sp/9))
    cs=cv2.mean(cv2.resize(s,(27,48),interpolation=cv2.INTER_AREA))[:3];cs=[x/255 for x in cs]
    plate=cv2.add(cv2.add(PL['amb'],tint(PL['stage'],cs,.22)),tint(PL['ui'],(.9,.9,.9),.16))
    acc=np.zeros((1920,1080,3),'uint16')
    s2=cv2.GaussianBlur(s,(0,0),.9)
    for i in range(n):
        q=quad(t+(i/(n) -.5+.5/n)*.6/30) if n>1 else q0;H=cv2.getPerspectiveTransform(UR,q.astype('float32'));f=cv2.warpPerspective(plate,H@np.linalg.inv(HA)@P2F,(1080,1920),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
        f=over(f,cv2.warpPerspective(u,H,(1080,1920),flags=cv2.INTER_LINEAR if n>1 else cv2.INTER_AREA),cv2.warpPerspective(um,H,(1080,1920)));HS=H@S2U
        big=t>T[5]-.3;f=over(f,cv2.warpPerspective(s if big else s2,HS,(1080,1920)),cv2.warpPerspective(sm,HS,(1080,1920)));acc+=f
    f=(acc//n).astype('uint8')
    if t<T[5]-.45:
        g=cv2.GaussianBlur(cv2.resize(f,(270,480),interpolation=cv2.INTER_AREA),(0,0),16);f=cv2.addWeighted(f,1,cv2.resize(g,(1080,1920)),.13,0);f=cv2.multiply(f,vig,scale=1/255)
    k=0 if t<T[4]+.05 else 1;ta=[-1,T[4]+.05][k];tb=[T[4]-.02,T[5]-.5][k];a=float(ez(p(t,ta,.2)))*(1-p(t,tb,.12))
    if a>0:
        P=pills[k];y=int(205+(1-a)*-40);r=f[y:y+360];m=(P[...,3]*a).astype('uint8');f[y:y+360]=over(r,P[...,:3].copy(),m)
    return f
def dec(b):return cv2.imdecode(np.frombuffer(base64.b64decode(b),'uint8'),1)
N_='#0B1A2E'
def run(times,sink):
    with sync_playwright() as pw:
        b=pw.chromium.launch(args=['--allow-file-access-from-files']);pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',e));pg.goto('file://'+os.path.abspath('a.html'));pg.evaluate('init()')
        P=[cv2.imdecode(np.frombuffer(base64.b64decode(pg.evaluate('a=>pill(...a)',x)),'uint8'),-1) for x in(['Dein 2026 als Rechnung.','Total: 0 Franken.'],['Diese Rechnung schickt','niemand für dich ab.',N_,'#fff'])]
        for t in times:
            uo=t<=T[5]+.18;u,s=pg.evaluate('([t,o])=>shot(t,o)',[t,uo]);sink(t,frame(t,dec(u) if uo else None,dec(s),P))
if __name__=='__main__':
    if sys.argv[1]=='still':
        o=[];run([float(x) for x in sys.argv[3:]],lambda t,f:(cv2.imwrite(f'st/A{t:.2f}.jpg',f,[1,93]),o.append(cv2.resize(f,(432,768),interpolation=cv2.INTER_AREA))));cv2.imwrite(sys.argv[2],np.hstack(o))
    else:
        ff=subprocess.Popen('ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s 1080x1920 -r 30 -i - -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -crf 17 -preset veryfast -colorspace bt709 -color_primaries bt709 -color_trc bt709 tmpA.mp4'.split(),stdin=subprocess.PIPE)
        run([i/30 for i in range(round(D*30))],lambda t,f:ff.stdin.write(cv2.cvtColor(f,cv2.COLOR_BGR2RGB).tobytes()));ff.stdin.close();assert ff.wait()==0;os.replace('tmpA.mp4','stummA.mp4')
