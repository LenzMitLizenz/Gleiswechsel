"""Hängt das Logo-Ende (outro.mp4, outro.wav, 1.3 s) an ein Reel. Aufruf: python3 logo_ende.py reel.mp4 ziel.mp4 [neues_bild.mp4] [schnitt_s]
Ton kommt immer aus reel.mp4, blendet kurz aus, danach zwei Töne. Logo ändern: outro.html, dann outro.py, dann dieses Skript auf die Datei OHNE _logo."""
import sys,subprocess,os
H=os.path.dirname(os.path.abspath(__file__));src,dst=sys.argv[1:3];pic=sys.argv[3] if len(sys.argv)>3 and sys.argv[3]!='-' else src
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=duration','-of','csv=p=0',f]).decode().strip().strip(','))
d=round((float(sys.argv[4]) if len(sys.argv)>4 else dur(pic))*30)/30
cm='colorspace=bt709' 
fc=(f"[0:v]trim=0:{d:.4f},setpts=PTS-STARTPTS,fps=30,format=yuv420p,setsar=1[a];[1:v]format=yuv420p,setsar=1[b];[a][b]concat=n=2:v=1[v];"
    f"[2:a]aresample=44100,aformat=channel_layouts=stereo,apad,atrim=0:{d+1.3:.4f},afade=t=out:st={d-.1:.4f}:d=0.55[m];[3:a]adelay={int(d*1000)}:all=1,volume=-3dB[o];[m][o]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.84:level=0[au]")
subprocess.run(['ffmpeg','-v','error','-y','-i',pic,'-i',H+'/outro.mp4','-i',src,'-i',H+'/outro.wav','-filter_complex',fc,'-map','[v]','-map','[au]','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p','-r','30','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-ar','44100','-movflags','+faststart',dst],check=True)
