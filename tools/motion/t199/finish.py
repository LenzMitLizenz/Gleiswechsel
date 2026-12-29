import subprocess,sys
from main import *
w,h=1080,1920
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{w}x{h}','-r','30','-i','-','-i','audio/mix.wav','-map','0:v','-map','1:a','-c:v','libx264','-preset','slow','-crf','20','-maxrate','11M','-bufsize','16M','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=out_color_matrix=bt709','-af','volume=-1.5dB','-c:a','aac','-b:a','256k','-t','12','-movflags','+faststart','tmp_t199.mp4'],stdin=subprocess.PIPE)
for i in range(360):
    im=Image.open(f'frames/bg_{i:04d}.png').convert('RGB');p.stdin.write(np.asarray(text(im,i/30)).tobytes())
p.stdin.close();assert p.wait()==0;os.replace('tmp_t199.mp4','t199_nein_ja.mp4')
