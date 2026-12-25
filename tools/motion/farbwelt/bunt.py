"""Neue Farbwelt für ein fertiges Reel. python3 bunt.py ein.mp4 aus.mp4 welt [standbild_s ...]  Das Logo-Ende (39 Bilder) bleibt."""
import sys,subprocess,numpy as np,cv2,colorsys
W={'violett':((0x5A,0x2B,0xD6),(176,1.0,1.0)),'pink':((0xD4,0x2A,0x7C),(262,.85,1.0)),'petrol':((0x06,0x7F,0x7A),(14,1.0,1.0)),'blau':((0x2A,0x4B,0xFF),(330,.95,1.0)),'orange':((0xD9,0x52,0x0E),(190,1.0,.92))}
NAVY=np.array([0x0B,0x1A,0x2E],np.float32)
def lut(h2,sm,vm):
    n=33;g=np.linspace(0,1,n);t=np.zeros((n,n,n,3),np.float32)
    for i,r in enumerate(g):
        for j,gg in enumerate(g):
            for k,b in enumerate(g):
                h,s,v=colorsys.rgb_to_hsv(r,gg,b);hd=h*360;w=np.clip((hd-196)/14,0,1)*np.clip((262-hd)/12,0,1)*np.clip((s-.18)/.2,0,1)*np.clip((v-.30)/.12,0,1)
                if w>0: q=colorsys.hsv_to_rgb(h2/360,min(1,s*sm),min(1,v*vm));t[i,j,k]=(1-w)*np.array([r,gg,b])+w*np.array(q)
                else: t[i,j,k]=(r,gg,b)
    # 5-bit table with 8-bit precision: 64^3
    m=64;f=np.linspace(0,n-1,m);i0=np.minimum(f.astype(int),n-2);fr=(f-i0)[:,None]
    a=t;a=a[i0]*(1-fr[:,None,None,:])+a[i0+1]*fr[:,None,None,:];a=a[:,i0]*(1-fr[None,:,None,:])+a[:,i0+1]*fr[None,:,None,:];a=a[:,:,i0]*(1-fr[None,None,:,:])+a[:,:,i0+1]*fr[None,None,:,:]
    return (a*255).astype(np.float32).reshape(-1,3)
def make(welt):
    bg,(h,s,v)=W[welt];L=lut(h,s,v);D=(np.array(bg,np.float32)-NAVY)
    base=np.stack(np.meshgrid(*[np.linspace(0,255,64)]*3,indexing='ij'),-1).reshape(-1,3).astype(np.float32);DL=np.clip(L-base,-255,255)
    DLp=DL.astype(np.int16)
    def f(im,top):
        q=(im.astype(np.uint32)*63+127)//255;idx=(q[...,0]<<12)|(q[...,1]<<6)|q[...,2]
        out=im.astype(np.int16)+DLp[idx]
        d=np.abs(im.astype(np.int16)-NAVY.astype(np.int16)).max(-1).astype(np.uint8);near=(d<16).astype(np.uint8)
        n,lab,st,_=cv2.connectedComponentsWithStats(near,connectivity=4);keep=np.zeros(n,np.uint8)
        for i in range(1,n):
            x,y,w,hh,ar=st[i]
            if ar>9000 and (y==0 or y+hh>=im.shape[0]-1 or x==0 or x+w>=im.shape[1]-1) or y+hh<top: keep[i]=1
        km=keep[lab]
        # Buchstaben im Titelbereich gehören auch beim Ein- und Ausblenden zum Grund
        zone=(1-km[:660]).astype(np.uint8);n2,l2,s2,_=cv2.connectedComponentsWithStats(zone,connectivity=8);kk=np.zeros(n2,np.uint8)
        for i in range(1,n2):
            if s2[i][3]<150 and s2[i][1]+s2[i][3]<655: kk[i]=1
        km[:660]|=kk[l2]
        mk=cv2.dilate(km,np.ones((5,5),np.uint8));lum=im.max(-1).astype(np.float32);a=np.clip(1-(lum-46)/209,0,1)*mk
        r=out*(1-0)+ (a[...,None]*D);return np.clip(r,0,255).astype(np.uint8)
    return f
if __name__=='__main__':
    src,dst,welt=sys.argv[1:4];f=make(welt);WW,HH=1080,1920
    if len(sys.argv)>4:
        for i,t in enumerate(sys.argv[4:]):
            r=subprocess.run(f'ffmpeg -v error -ss {t} -i {src} -frames:v 1 -f rawvideo -pix_fmt rgb24 -'.split(),capture_output=True).stdout;im=np.frombuffer(r,np.uint8).reshape(HH,WW,3);cv2.imwrite(f'{dst}_{i}.jpg',cv2.resize(f(im,620)[:,:,::-1],(270,480),interpolation=cv2.INTER_AREA))
        sys.exit()
    n=int(subprocess.check_output(f'ffprobe -v error -count_packets -select_streams v:0 -show_entries stream=nb_read_packets -of csv=p=0 {src}'.split()).decode().strip().strip(','))
    p=subprocess.Popen(f'ffmpeg -v error -i {src} -f rawvideo -pix_fmt rgb24 -'.split(),stdout=subprocess.PIPE);e=subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s 1080x1920 -r 30 -i - -i {src} -map 0:v -map 1:a -c:v libx264 -crf 20 -preset veryfast -pix_fmt yuv420p -vf scale=out_color_matrix=bt709:out_range=tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a copy -movflags +faststart {dst}'.split(),stdin=subprocess.PIPE)
    for i in range(n):
        b=p.stdout.read(WW*HH*3)
        if len(b)<WW*HH*3:break
        e.stdin.write(b if i>=n-39 else f(np.frombuffer(b,np.uint8).reshape(HH,WW,3),620).tobytes())
    e.stdin.close();print(dst,n,e.wait())
