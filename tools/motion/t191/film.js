const UW=2432,UH=1520,BT=60/122,TS=[0,4,8,12,16,24,28,36].map(b=>b*BT),N='#0B1A2E',L='#EEF2F6',G='#39E06A',B='#4F6BFF',Y='#FFD257',A='#FF9A5C',BG='#A9BCD0';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),p=(t,a,d)=>cl((t-a)/d),eo=x=>1-(1-x)**3,eio=x=>x<.5?4*x**3:1-(2-2*x)**3/2,back=x=>1+2.4*(x-1)**3+1.4*(x-1)**2,lerp=(a,b,x)=>a+(b-a)*x;
const ipl=(x,X,V)=>{if(x<=X[0])return V[0];for(let i=1;i<X.length;i++)if(x<X[i])return lerp(V[i-1],V[i],(x-X[i-1])/(X[i]-X[i-1]));return V.at(-1)};
const M=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],C=['Dieses Jahr frage ich','Zu wenig Leute','Im Moment nicht','Pause gestrichen','Nur ganz kurz','Freitag, 17 Uhr','Kannst du einspringen?','Ferien, erreichbar','Neues Logo, sonst nichts','Der Neue verdient mehr','Bis morgen, bitte','Danke für alles'],K=[A,'#8FA3BD',L,'#8FA3BD',A,'#8FA3BD',Y,A,'#8FA3BD',B,'#8FA3BD',Y];
let I={},gr;const u=document.getElementById('u'),s=document.getElementById('s'),U=u.getContext('2d'),S=s.getContext('2d');
const F=(c,w,z,ls=-.035)=>{c.font=`${w} ${z}px "Inter Display"`;c.letterSpacing=ls*z+'px'};
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
async function init(){await Promise.all([400,500,600,700,800].map(w=>document.fonts.load(w+' 80px "Inter Display"')));for(const n of ['mega','stamp','ph_body','ph_hand','coin0','coin1','cl_board','cl_stick']){const i=new Image;i.src='o/'+n+'.png';await i.decode();I[n]=i}
 const n=document.createElement('canvas');n.width=n.height=512;const x=n.getContext('2d'),d=x.createImageData(512,512);let q=7;for(let i=0;i<d.data.length;i+=4){q=(q*16807)%2147483647;const v=q%255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=20}x.putImageData(d,0,0);gr=S.createPattern(n,'repeat');return 1}
const img=(n,x,y,w,r=0,a=1,px=.5,py=.5)=>{const i=I[n],h=w*i.height/i.width;S.save();S.globalAlpha*=a;S.translate(x,y);S.rotate(r);S.drawImage(i,-w*px,-h*py,w,h);S.restore()};
function words(l,y,w,z,col,t,t0,x=84,mx=912){F(S,w,z);while(S.measureText(l).width>mx){z-=2;F(S,w,z)}let X=x;const sp=S.measureText(' ').width;l.split(' ').forEach((k,i)=>{const q=eo(p(t,t0+i*.09,.28));S.save();S.globalAlpha=q;S.fillStyle=col;S.fillText(k,X,y+(1-q)*46);S.restore();X+=S.measureText(k).width+sp});return z}
function head(a,b,col,t,m){F(S,600,46,0);S.fillStyle=col;S.globalAlpha=.75;S.fillText(m,84,190);S.globalAlpha=1;words(a,330,500,118,col,t,.02);words(b,470,800,146,col,t,.16)}
function big(w,col,t,y=1850){F(S,800,300,-.05);const k=1010/S.measureText(w).width;F(S,800,Math.min(300*k,420),-.05);S.fillStyle=col;const q=eo(p(t,.1,.4));S.save();S.beginPath();S.rect(0,0,1080,1920);S.clip();S.fillText(w,40,y+(1-q)*420);S.restore()}
const ring=(x,y,r,a,col,lw=5)=>{S.strokeStyle=col;S.lineWidth=lw;S.globalAlpha=a;S.beginPath();S.arc(x,y,r,0,7);S.stroke();S.globalAlpha=1};
const sc=[
(t)=>{S.fillStyle=A;S.fillRect(0,0,1080,1920);for(let i=0;i<4;i++){const q=((t/BT/2+i/4)%1);S.strokeStyle=N;S.lineWidth=10*(1-q)+2;S.globalAlpha=(1-q)*.8;S.beginPath();S.arc(620,880,180+q*760,-1.25,.45);S.stroke();S.globalAlpha=1}
 big('JANUAR',N,t+.6);const q=back(p(t,-.25,.5)),b=Math.exp(-((t/BT)%1)*5)*.05;img('mega',lerp(-300,520,q),1090,1060*(1+b),lerp(-.6,-.04,q)-b);head('Dieses Jahr','frage ich.',N,t+.35,'Januar 2027, kopiert')},
(t)=>{S.fillStyle=L;S.fillRect(0,0,1080,1920);const q=eo(p(t,0,.3));S.fillStyle=B;S.fillRect(430,640,650*q,860);ring(540,1060,430,.35,N,3);
 big('MÄRZ',N,t,1860);const hit=BT,d=t<hit?eio(p(t,.12,hit-.12)):1-eo(p(t,hit+.1,.45));
 if(t>=hit){const z=1+.12*Math.exp(-(t-hit)*14);S.save();S.translate(470,1270);S.rotate(-.12);S.scale(z,z);F(S,800,170,-.02);const w=S.measureText('SPÄTER').width;S.strokeStyle=S.fillStyle=N;S.lineWidth=16;rr(S,-w/2-46,-122,w+92,236,22);S.fillStyle=Y;S.fill();S.stroke();S.fillStyle=N;S.fillText('SPÄTER',-w/2,60);S.restore()}
 img('stamp',t<hit?470:lerp(690,470,d),t<hit?lerp(300,960,d):lerp(900,960,d),820,t<hit?-.12:lerp(.22,-.12,d),p(t,.08,.12));head('Im Moment','nicht.',N,t,'März 2027, kopiert')},
(t)=>{S.fillStyle=Y;S.fillRect(0,0,1080,1920);S.fillStyle='#FFE9A8';S.beginPath();S.arc(540,1130,470*eo(p(t,0,.35)),0,7);S.fill();const b=t/BT,on=(b%2)<1.25&&t>.05,k=on?Math.sin(t*85):0,j=on?Math.abs(Math.sin(t*42)):0;
 big('JULI',N,t,1880);if(on)for(const d of[-1,1])for(let i=0;i<3;i++){S.strokeStyle=N;S.lineWidth=14;S.lineCap='round';S.beginPath();const a=-.75+i*.32,r=520+j*24;S.moveTo(540+d*Math.cos(a)*r,1080+Math.sin(a)*r);S.lineTo(540+d*Math.cos(a)*(r+80),1080+Math.sin(a)*(r+80));S.stroke()}
 const q=back(p(t,-.05,.35));img('ph_body',540+k*7,1150+(1-q)*900,980,k*.018);img('ph_hand',540-k*10,1150-j*46+(1-q)*700,980,-k*.05,1);head('Kannst du','einspringen?',N,t,'Juli 2027, kopiert')},
(t)=>{S.fillStyle=B;S.fillRect(0,0,1080,1920);S.fillStyle='#3B54DB';S.fillRect(560,560,520,1360);big('OKTOBER','#fff',t,1880);
 const st=(x,n,w,t0,dt,sd)=>{for(let i=0;i<n;i++){const q=p(t,t0+i*dt,.16);if(q<=0)break;img('coin'+((i+sd)%2),x+((i*37+sd*11)%17-8)*1.3,1500-i*w*.152-(1-q*q)*420,w)}};st(275,2,470,.0,.08,0);st(785,8,470,.18,.125,1);
 F(S,700,54);S.fillStyle='#fff';S.textAlign='center';S.globalAlpha=p(t,.2,.2);S.fillText('Du, 8 Jahre',290,1660);S.fillText('Neu, 8 Wochen',780,1660);S.globalAlpha=1;S.textAlign='left';head('Der Neue','verdient mehr.','#fff',t,'Oktober 2027, kopiert')},
(t)=>{S.fillStyle=N;S.fillRect(0,0,1080,1920);const q=p(t,4*BT-.02,.6);if(q<1){S.save();S.translate(540+q*q*300,960+q*q*2400);S.rotate(q*q*.7);S.translate(-540,-960);S.beginPath();S.rect(0,0,1080,1920);S.clip();sc[1](9);S.restore()}
},
(t)=>{S.fillStyle=G;S.fillRect(0,0,1080,1920);const h=0,o=t<h?lerp(.62,0,p(t,-.14,.14)**2):.0+.05*Math.exp(-t*9)*Math.abs(Math.sin(t*30)),z=1+.05*Math.exp(-t*12)*(t>0),q=back(p(t,-.42,.35)),y=1050+(1-q)*1300;
 for(let i=0;i<14;i++){if(t<0)break;const a=-2.9+i*.2+.1,k=eo(p(t,0,.35));S.strokeStyle=N;S.lineWidth=16*(1-p(t,.1,.35));if(S.lineWidth<.6||t>.45)break;S.lineCap='round';S.beginPath();S.moveTo(540+Math.cos(a)*(480+k*120),900+Math.sin(a)*(340+k*120));S.lineTo(540+Math.cos(a)*(480+k*210),900+Math.sin(a)*(340+k*210));S.stroke()}
 const w=1010*z;img('cl_board',540,y,w,-.03);{const cx=540-w*.424*Math.cos(.03)+0,cy=y-w*.276+w*.424*.03;S.save();S.translate(cx,cy);S.rotate(-.03-o);S.drawImage(I.cl_stick,-w*.076,-w*.217,w,w);S.restore()}
 words('Jetzt ist Platz',330,500,118,N,t,.08);words('für etwas Neues.',470,800,146,N,t,.2)},
(t)=>{S.fillStyle=N;S.fillRect(0,0,1080,1920);words('Welche Szene',420,800,126,'#fff',t,0);words('aus 2026 drehst',555,800,126,'#fff',t,.1);words('du nicht',690,800,126,'#fff',t,.24);words('nochmals?',825,800,126,'#fff',t,.34);
 const q=eo(p(t,.6,.35));S.globalAlpha=q;S.setLineDash([30,22]);S.lineWidth=8;S.strokeStyle='#33465F';rr(S,84,930,912,150,28);S.stroke();S.setLineDash([]);if((t*1.6)%1<.6){S.fillStyle=G;S.fillRect(128,962,12,86)}S.globalAlpha=1;words('Schreib sie heute auf.',1220,700,72,'#fff',t,.75);words('Ein Satz reicht.',1312,500,72,BG,t,.95)}];
const R0=262,RH=102,XL=640,XR=1120,CWD=430;
function clip(x,y,i,sel,a=1,rot=0,sc_=1){U.save();U.globalAlpha*=a;U.translate(x+CWD/2,y+43);U.rotate(rot);U.scale(sc_,sc_);U.translate(-CWD/2,-43);if(rot||sc_>1){U.shadowColor='rgba(0,0,0,.55)';U.shadowBlur=40;U.shadowOffsetY=20}U.fillStyle='#1C3150';rr(U,0,0,CWD,86,14);U.fill();U.shadowColor='transparent';U.fillStyle=K[i];rr(U,0,0,18,86,[14,0,0,14]);U.fill();F(U,700,31,-.01);U.fillStyle='#fff';U.fillText(M[i],38,38);F(U,500,25,-.01);U.fillStyle=BG;U.fillText(C[i],38,70);if(sel){U.strokeStyle='#fff';U.lineWidth=5;rr(U,0,0,CWD,86,14);U.stroke()}U.restore()}
function ui(t){const T4=TS[4],T5=TS[5];U.fillStyle='#0E2038';U.fillRect(0,0,UW,UH);U.fillStyle='#0B1A2E';U.fillRect(0,0,UW,78);F(U,700,32,-.01);U.fillStyle='#fff';U.fillText('Dein Jahr',640,52);F(U,500,28,0);U.fillStyle=BG;U.fillText('Bühne',1602,52);
 U.fillStyle='#132A48';rr(U,XL-20,98,CWD+40,UH-120,20);U.fill();rr(U,XR-20,98,CWD+40,UH-120,20);U.fill();
 const cp=ipl(t,[0,TS[1],TS[2],TS[3],7.5],[.75,2.4,6.4,9.4,12]);F(U,800,62);U.fillStyle=BG;U.fillText('2026',XL,176);U.fillStyle='#fff';U.fillText('2027',XR,176);
 F(U,600,27,0);U.fillStyle=BG;const n=Math.min(12,Math.floor(cp)+(cp<12?0:0));const fr=t>T4+4*BT;U.fillText(fr?'1 Szene frei':n>=12?'Kopie fertig':'wird kopiert',XR+CWD-U.measureText(fr?'1 Szene frei':n>=12?'Kopie fertig':'wird kopiert').width,172);U.fillStyle='#24364F';rr(U,XR,200,CWD,16,8);U.fill();U.fillStyle='#fff';rr(U,XR,200,Math.max(16,CWD*cp/12*(fr?11/12:1)),16,8);U.fill();
 for(let i=0;i<12;i++)clip(XL,R0+i*RH,i,0,i<cp?.55:1);
 const mv=[];for(let i=0;i<12;i++){const q=p(cp,i,.75),y=R0+i*RH;if(i==2&&t>=T4+.6)continue;if(q>=1)clip(XR,y,i,(i==2&&t>T4+.25));else if(q>0)mv.push([i,q,y])}
 mv.forEach(([i,q,y])=>{const e=eio(q);clip(lerp(XL,XR,e),y-Math.sin(q*3.14)*26,i,1,1,0,1.04)});
 // Maus
 const y2=R0+2*RH;let mx=XR+520,my=1050,dn=0;if(t>=T4){const q=eio(p(t,T4,.45));mx=lerp(XR+520,XR+300,q);my=lerp(1050,y2+58,q)}const dr=eio(p(t,T4+.68,.9)),D=T4+4*BT;
 if(t>=T4+.6){const g=p(t,T4+.75,.3),pu=t>D?.5+.5*Math.sin((t-D)*9):0;if(g>0){U.globalAlpha=g;U.setLineDash([20,14]);U.lineWidth=6;U.strokeStyle=t>D?G:BG;U.fillStyle=t>D?`rgba(57,224,106,${.12+.22*pu})`:'#0E2038';rr(U,XR,y2,CWD,86,14);U.fill();U.stroke();U.setLineDash([]);if(t>D+.15){F(U,800,40);U.fillStyle='#fff';U.fillText('frei',XR+38,y2+57)}U.globalAlpha=1}
  let cx=lerp(XR,XR-70,dr),cy=lerp(y2,y2+330,dr),ro=lerp(0,-.1,dr);const f=Math.max(0,t-D);if(f<1){mx=cx+300;my=cy+58;cy+=f*f*3600-f*120;ro-=f*f*2+f*.3;clip(cx-f*60,cy,2,1,1,ro,lerp(1,1.12,p(t,T4+.6,.15)))}
  if(t>=D){const q=eio(p(t,D+.35,.55));mx=lerp(XR+230,XR+250,q);my=lerp(y2+388,y2+56,q)}}
 if(t>T4+.02){dn=(t>T4+.55&&t<D)||(t>T5-.5&&t<T5-.36);const z=dn?1.05:1.25;U.save();U.translate(mx,my);U.scale(z,z);U.beginPath();[[0,0],[0,58],[14,45],[24,68],[35,63],[25,41],[44,41]].forEach((q,i)=>i?U.lineTo(...q):U.moveTo(...q));U.closePath();U.lineJoin='round';U.lineWidth=9;U.strokeStyle=N;U.stroke();U.fillStyle='#fff';U.fill();U.restore()}
}
function stage(t){let i=0;for(let k=1;k<7;k++)if(t>=TS[k])i=k;let t0=TS[i];if(i==4&&t>TS[5]-.42){i=5;t0=TS[5]}S.setTransform(1,0,0,1,0,0);S.globalAlpha=1;S.setLineDash([]);S.lineCap='butt';S.textAlign='left';sc[i](t-t0);S.fillStyle=gr;S.fillRect(0,0,1080,1920)}
const shot=(t,uo)=>{stage(t);let a='';if(uo){ui(t);a=u.toDataURL('image/jpeg',.92).slice(23)}return[a,s.toDataURL('image/jpeg',.93).slice(23)]};
const pill=(a,b)=>{const c=document.createElement('canvas');c.width=1080;c.height=360;const x=c.getContext('2d');F(x,800,66);[a,b].forEach((l,i)=>{const w=x.measureText(l).width;x.fillStyle='#fff';rr(x,540-w/2-34,40+i*104,w+68,116,24);x.fill()});[a,b].forEach((l,i)=>{const w=x.measureText(l).width;x.fillStyle=N;x.fillText(l,540-w/2,122+i*104)});return c.toDataURL().slice(22)};
