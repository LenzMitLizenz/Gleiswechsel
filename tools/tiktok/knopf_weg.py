"""Deckt «Link in der Bio» in fertigen Reels ab (Nachschub für TikTok, seit 1.1.2027).
Füllt das Rechteck des Knopfs mit einem weichen Verlauf aus seinen Rändern. Ton wird kopiert.
python3 tools/tiktok/knopf_weg.py [name ...]   danach immer die Schlussbilder ansehen."""
import subprocess as sp, numpy as np, cv2, sys
T='media/reels/trial/'; O='media/tiktok/'; B=(82,1328,998,1456)   # Knopf der 3D-Reihe
C={'t130_joghurt':B,'t132_sieben_huete':B,'t129_eigenes_handy':B,'t120_pause_zerlegt_v2':B,'t115_zug_faehrt_frueher_v2':B,
   't118_mitten_im_spiel_v2':B,'t122_vorher_gefragt':B,'t124_nehmen_wir_mit_v2':B,'t98_tuerspalt':(334,760,746,870),'t101_dein_stueck':(320,1478,760,1584)}
FLACH={'t130_joghurt','t132_sieben_huete','t129_eigenes_handy'}  # einfarbiger Grund: Figuren am oberen Rand nicht verwischen
AB={'t132_sieben_huete':12.07}  # Automatik setzt hier zu früh ein
def fill(f,r,flach=False):
    x0,y0,x1,y1=r; h,w=y1-y0,x1-x0
    L=f[y0:y1,x0-4:x0].mean(1).astype(np.float32); R=f[y0:y1,x1:x1+4].mean(1).astype(np.float32)
    U=f[y0-3:y0,x0:x1].mean(0).astype(np.float32); D=f[y1:y1+3,x0:x1].mean(0).astype(np.float32)
    if flach: return np.full((h,w,3),np.median(D,0),np.float32)
    b=lambda a:cv2.blur(a[None],(41,1),borderType=cv2.BORDER_REPLICATE)[0]   # Körnung der Kompression glätten
    L,R,U,D=b(L),b(R),b(U),b(D)
    s=8; hh,ww=h//s+2,w//s+2; g=np.zeros((hh,ww,3),np.float32)
    rs=lambda a,n:cv2.resize(a[None],(n,1),interpolation=cv2.INTER_AREA)[0]
    L2,R2,U2,D2=rs(L,hh),rs(R,hh),rs(U,ww),rs(D,ww)
    ty=np.linspace(0,1,hh)[:,None,None]; g[:]=U2[None]*(1-ty)+D2[None]*ty
    for _ in range(250):
        g[0],g[-1],g[:,0],g[:,-1]=U2,D2,L2,R2
        g[1:-1,1:-1]=(g[:-2,1:-1]+g[2:,1:-1]+g[1:-1,:-2]+g[1:-1,2:])/4
    return cv2.resize(g[1:-1,1:-1],(w,h),interpolation=cv2.INTER_CUBIC)
if __name__=='__main__':
    for n,r in C.items():
        if len(sys.argv)>1 and n not in sys.argv[1:]: continue
        x0,y0,x1,y1=r; src=T+n+'.mp4'; dst=O+n+'_tt.mp4'
        def frames():
            q=sp.Popen(['ffmpeg','-v','error','-i',src,'-pix_fmt','rgb24','-f','rawvideo','-'],stdout=sp.PIPE)
            while True:
                b=q.stdout.read(1920*1080*3)
                if len(b)<1920*1080*3: break
                yield np.frombuffer(b,np.uint8).reshape(1920,1080,3)
            q.wait()
        G=[cv2.cvtColor(f[y0:y1,x0:x1],cv2.COLOR_RGB2GRAY).astype(np.float32) for f in frames()]; N=len(G)
        # Der Knopf steht fest im Bild: Ähnlichkeit mit dem Ausschnitt bei 92 % der Länge, rückwärts bis er verschwindet
        k=int(N*.92); z=lambda g:(g-g.mean()); ref=z(G[k]); c=[float((z(g)*ref).sum()/(np.linalg.norm(z(g))*np.linalg.norm(ref)+1e-3)) for g in G]
        t=k
        while t>0 and c[t-1]>.25: t-=1
        t=max(0,t-3)
        if n in AB: t=int(AB[n]*30)
        p=sp.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-i',src,'-map','0:v','-map','1:a','-c:v','libx264','-crf','16','-preset','fast','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart',dst],stdin=sp.PIPE)
        for i,f in enumerate(frames()):
            if i>=t: f=f.copy(); f[y0:y1,x0:x1]=np.clip(fill(f,r,n in FLACH),0,255)
            p.stdin.write(f.tobytes())
        p.stdin.close(); p.wait(); print(n,N,'ab',round(t/30,2),'s',[round(x,2) for x in c[max(0,t-3):t+9]],flush=True)
