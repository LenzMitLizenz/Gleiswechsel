import subprocess, html, os, shutil, math
W,H,FPS=1080,1920,30
def esc(s): return html.escape(s)
def txt(x,y,s,fs,c="#fff",w=700,a="start",op=1,fam="Inter",ls=0):
    return f'<text x="{x}" y="{y}" text-anchor="{a}" font-family="{fam}" font-weight="{w}" font-size="{fs}" fill="{c}" opacity="{op:.3f}" letter-spacing="{ls}">{esc(s)}</text>'
def ease(t): t=max(0,min(1,t)); return 1-(1-t)**3
def render(name,dur,draw,bg="#0B0F14"):
    d=f"fr_{name}"; shutil.rmtree(d,ignore_errors=True); os.makedirs(d)
    n=int(dur*FPS)
    for i in range(n):
        t=i/FPS
        svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}"><rect width="{W}" height="{H}" fill="{bg}"/>{draw(t)}</svg>'
        open(f"{d}/a.svg","w").write(svg)
        subprocess.run(["rsvg-convert","-w",str(W),"-h",str(H),f"{d}/a.svg","-o",f"{d}/{i:04d}.png"],check=True)
    subprocess.run(["ffmpeg","-v","error","-y","-framerate",str(FPS),"-i",f"{d}/%04d.png","-c:v","libx264","-preset","veryfast","-crf","20","-pix_fmt","yuv420p",f"{name}.mp4"],check=True)
    shutil.rmtree(d)
def typed(s,t,start,cps=28):
    k=int(max(0,(t-start))*cps); return s[:k]
def handle(t,start):
    return txt(540,1780,"@gleis.wechsel",40,"#6B7A8F",600,"middle",ease((t-start)/0.5))
