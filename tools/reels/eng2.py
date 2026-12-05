from eng import *
from multiprocessing import Pool
_D=None
def _one(args):
    i,svg,d=args
    open(f"{d}/{i:04d}.svg","w").write(svg)
    subprocess.run(["rsvg-convert","-w",str(W),"-h",str(H),f"{d}/{i:04d}.svg","-o",f"{d}/{i:04d}.png"],check=True)
def render2(name,dur,draw,bg="#0B0F14",defs=""):
    d=f"fr_{name}"; shutil.rmtree(d,ignore_errors=True); os.makedirs(d)
    n=int(dur*FPS)
    jobs=[(i,f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}"><defs>{defs}</defs><rect width="{W}" height="{H}" fill="{bg}"/>{draw(i/FPS)}</svg>',d) for i in range(n)]
    with Pool(4) as p: p.map(_one,jobs,chunksize=8)
    subprocess.run(["ffmpeg","-v","error","-y","-framerate",str(FPS),"-i",f"{d}/%04d.png","-c:v","libx264","-preset","veryfast","-crf","20","-pix_fmt","yuv420p",f"{name}_stumm.mp4"],check=True)
    shutil.rmtree(d)
