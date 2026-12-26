import subprocess as sp,numpy as np,os
T='media/reels/trial/'; O='media/tiktok/'
C={'t44_treibsand_sfx':(1021,1225),'t45_pensum_sfx':(1215,1335),'t48_vonaussen_sfx':(1215,1425),'t50_frosch_sfx':(995,1125),'t51_wetter_sfx':(910,1040),'t54_jobgame_sfx':(940,1010),'t55_sichtbar_sfx':(985,1100),'t57_familie_sfx_soft':(1175,1290),'t62_voruebergehend_sfx_soft':(1035,1160),'t63_dertab_sfx':(1045,1170),'t64_stapel_sfx':(1045,1170),'t65_energie_sfx':(1045,1170),'t66_todo_sfx':(1055,1230),'t67_schlummern_sfx':(1055,1230),'t68_kurs_sfx':(1080,1260),'t69_tab_split_sfx':(980,1160),'t70_akku_level_sfx':(860,1130),'t71_videocall_ab_sfx':(985,1300),'t81_turm_sfx_soft':(1130,1240),'t86_sonntag_2247':(1405,1515,100,120,840),'t92_drei_karten':(1390,1495)}
import sys
for n,c in C.items():
    if len(sys.argv)>1 and n not in sys.argv[1:]: continue
    a,b=c[0]&~1,(c[1]+1)&~1; sx,x0,w=(c[2:] if len(c)>2 else (20,40,1020)); f=T+n+'.mp4'; h=b-a
    raw=sp.run(f'ffmpeg -v error -i {f} -vf "crop=1080:{h}:0:{a}" -pix_fmt rgb24 -f rawvideo -',shell=True,capture_output=True).stdout
    A=np.frombuffer(raw,np.uint8).reshape(-1,h,1080,3); N=len(A)
    def st(i):
        s=A[i][:,sx:sx+6].mean(axis=1); r=np.abs(A[i][:,x0:x0+w].astype(float)-s[:,None]).max(axis=2); return s.mean(axis=0),(r>28).mean()
    S=[st(i) for i in range(N)]
    e=N-1
    k=int(N*(.92 if 't81' not in n else .86)); ref=S[k][0]
    i=k; seen_blank=False
    while i>0:
        s,r=S[i-1]
        if np.abs(s-ref).max()>14: break
        if seen_blank and r>.004: break
        if r<.001: seen_blank=True
        i-=1
    j=k
    while j<N-1 and np.abs(S[j+1][0]-ref).max()<=14: j+=1
    fps=30.0; t0=i/fps-.01; t1=(j+1)/fps-.01 if j<N-1 else 999
    o=O+n.replace('_sfx','').replace('_soft','')+'_tt.mp4'
    sp.run(f'ffmpeg -v error -y -i {f} -filter_complex "[0:v]split[a][b];[b]crop=4:{h}:{sx}:{a},scale={w}:{h}[p];[a][p]overlay={x0}:{a}:enable=\'between(t,{t0},{t1})\',format=yuv420p" -c:v libx264 -crf 15 -preset veryfast -c:a copy -movflags +faststart {o}',shell=True,check=True)
    print(n,N,round(t0,2),round(t1,2))
