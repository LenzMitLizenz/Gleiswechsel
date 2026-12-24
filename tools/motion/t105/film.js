// t105 v2 Die Maske (Farbwelt Sonne, Änderung des Kritikers 24.12.). Röntgenblick in den Lift: Tür zu, Maske runter. Wende: Eine Person lässt sie unten, die andere zieht nach.
function createFilm(W,H,cv){
const DUR=15,G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',IN='#4D5F78',PU='#33465F',WH='#FFFFFF',SO='#FFD166',HI='#8EC5FF',TU=8.2;
const x=cv.getContext('2d');
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ez=v=>{v=clamp(v);return v*v*v*(v*(6*v-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),L=(a,b,u)=>a+(b-a)*u;
const back=v=>{v=clamp(v);const c=1.5;return 1+(c+1)*Math.pow(v-1,3)+c*Math.pow(v-1,2)};
const rr=(a,b,w,h,r,f)=>{x.beginPath();x.roundRect(a,b,w,h,r);x.fillStyle=f;x.fill()};
const line=(p,w,c)=>{x.beginPath();x.moveTo(...p[0]);p.length==3?x.quadraticCurveTo(...p[1],...p[2]):x.lineTo(...p[1]);x.lineWidth=w;x.strokeStyle=c;x.lineCap='round';x.stroke()};
const CX=540,CL=205,CR=875,CT=640,FL=1296;
const cl0=.7,cl1=1.4,op0=5.8,op1=6.4,c20=7.5,c21=8.2;
const door=t=>t<op0?io(t,cl0,cl1):t<c20?1-io(t,op0,op1):io(t,c20,c21)*(1-io(t,12.0,12.7));
const fahrt=t=>io(t,1.5,2.1)*(1-io(t,4.8,5.3))+io(t,8.3,8.9)*(1-io(t,11.2,11.8));
let dist=[0];for(let i=1;i<=DUR*60+5;i++)dist.push(dist[i-1]+fahrt(i/60)/60);
// Maske: 1 = auf dem Gesicht, 0 = unten in der Hand
const mA=t=>t<4?1-io(t,1.7,2.5):t<7?io(t,4.9,5.5):1-io(t,8.45,9.25), mB=t=>1-io(t,9.6,10.5);
function mask(mx,my,s,rot){x.save();x.translate(mx,my);x.rotate(rot);x.scale(s,s);
 x.beginPath();x.moveTo(-74,-46);x.quadraticCurveTo(0,-72,74,-46);x.quadraticCurveTo(80,50,0,84);x.quadraticCurveTo(-80,50,-74,-46);x.closePath();x.fillStyle=WH;x.fill();x.lineWidth=8;x.lineJoin='round';x.strokeStyle=G;x.stroke();
 for(const q of[-32,32]){x.beginPath();x.arc(q,-10,15,Math.PI*1.08,Math.PI*1.92);x.lineWidth=8;x.lineCap='round';x.stroke()}
 x.beginPath();x.moveTo(-40,16);x.quadraticCurveTo(0,24,40,16);x.quadraticCurveTo(30,58,0,58);x.quadraticCurveTo(-30,58,-40,16);x.closePath();x.fillStyle=G;x.fill();x.restore()}
function person(px,d,o){ // d: Seite der Maskenhand
 const m=o.m,sl=(1-m)*(1-o.e*.75),bob=o.walk?Math.abs(Math.sin(o.walk))*-12:0,br=Math.sin(o.t*2.1+(d>0?1:0))*3;
 const sy=930+sl*16+bob+br*.5,hx=px+o.lean,hy=812+sl*26+bob+br*.6;
 const sw=o.walk?Math.sin(o.walk)*34:0;
 line([[px-38,1130+bob],[px-38+sw,FL-22]],54,o.leg);line([[px+38,1130+bob],[px+38-sw,FL-22]],54,o.leg);
 rr(px-72+sw,FL-30,76,30,14,G);rr(px-2-sw,FL-30,76,30,14,G);
 rr(px-104,sy-40,208,FL-130-sy+40-20,64,o.body);
 if(o.apron){rr(px-58,sy+44,116,170,18,WH);line([[px-50,sy+50],[px-58,sy-30]],12,WH);line([[px+50,sy+50],[px+58,sy-30]],12,WH)}
 // ruhiger Arm
 line([[px-d*92,sy+8],[px-d*122,sy+80],[px-d*108+sw*.5,sy+168]],46,o.arm);x.beginPath();x.arc(px-d*108+sw*.5,sy+176,25,0,7);x.fillStyle=MU;x.fill();
 rr(px-26,hy+50,52,60,20,MU);
 // Kopf
 x.beginPath();x.arc(hx,hy,82,0,7);x.fillStyle=MU;x.fill();
 for(const q of[-1,1]){x.beginPath();x.arc(hx+q*82,hy+6,15,0,7);x.fill()}
 // Haare
 x.fillStyle=G;x.beginPath();x.arc(hx,hy-6,88,Math.PI*1.03,Math.PI*1.97);x.quadraticCurveTo(hx+20,hy-66,hx-d*20,hy-44);x.quadraticCurveTo(hx-60,hy-50,hx-86,hy-20);x.closePath();x.fill();
 if(o.bun){x.beginPath();x.arc(hx,hy-104,34,0,7);x.fill()}
 // echtes Gesicht
 const g=o.gaze*9,e=o.e,blink=(o.t*.37+(d>0?.4:0))%1>.965?1:0;
 for(const q of[-30,30]){const ex=hx+q+g*.6,ey=hy+4;const op=blink?.1:L(.55,1,e);
  x.save();x.beginPath();x.ellipse(ex,ey,13,16,0,0,7);x.clip();x.beginPath();x.rect(ex-20,ey+16-32*op,40,40);x.fillStyle=G;x.fill();x.restore();
  line([[ex-15,ey+15.5-32*op],[ex+15,ey+15.5-32*op]],5,G);
  if(e<.6){x.globalAlpha*=1-e/.6;line([[ex-12,ey+27],[ex,ey+33],[ex+12,ey+27]],4,IN);x.globalAlpha=1}}
 line([[hx-22+g*.6,hy+46-e*3],[hx+g*.6,hy+L(40,62,e)],[hx+22+g*.6,hy+46-e*3]],7,G);
 // Maskenhand: Ruhe, Winken oder an der Maske
 const face=[hx+d*70,hy+40],hip=[px+d*118,sy+170];
 let hand,mp=null,rot=0,sc=1;
 if(m>=1){hand=o.wave?[px+d*(150+16*Math.sin(o.t*13)),hy-10]:[hip[0]-d*8,hip[1]];hand=[L(hip[0]-d*8,hand[0],o.wave||0),L(hip[1],hand[1],o.wave||0)];
  if(o.reach)hand=[L(hand[0],face[0],o.reach),L(hand[1],face[1],o.reach)]}
 else{const k=1-m;hand=[L(face[0],hip[0],k)+d*Math.sin(Math.PI*k)*46,L(face[1],hip[1],k)];mp=[L(hx,hip[0]-d*2,k)+d*Math.sin(Math.PI*k)*40,L(hy+8,hip[1]+30,k)];rot=d*k*.35;sc=L(1,.78,k)}
 if(m>=1){line([[hx-84,hy-2],[hx-70,hy-14]],6,G);line([[hx+84,hy-2],[hx+70,hy-14]],6,G);mask(hx,hy+8,1,0)}
 const el=[(px+d*92+hand[0])/2+d*44,(sy+hand[1])/2+30];
 line([[px+d*92,sy+8],el,hand],46,o.arm);
 if(mp)mask(mp[0],mp[1],sc,rot);
 x.beginPath();x.arc(hand[0],hand[1],25,0,7);x.fillStyle=MU;x.fill()}
const PAN=[[0,4.1,['Zwischen zwei','Stockwerken','nimmst du sie ab.']],[4.1,8.2,['62 % verstecken','einen Teil von sich.']],[8.2,10.8,['Eine Person','reicht.']],[10.8,15.1,['Sag heute','einer Person:','«Ist gerade viel.»']]];
function text(t){x.textAlign='left';x.textBaseline='alphabetic';
 PAN.forEach(([a,b,l],i)=>{if(t<a||t>=b)return;const k=i==0?1:back((t-a)/.4),o=(i==0?1:clamp((t-a)/.22))*(i==3?1:clamp((b-t)/.12));
  x.globalAlpha=o;x.fillStyle=t<TU?G:WH;const fs=l.length>2?90:96;x.font=`800 ${fs}px Inter`;x.letterSpacing=(-fs*.035)+'px';l.forEach((s,j)=>x.fillText(s,92,(l.length>2?322:350)+j*(fs+4)+(1-k)*30));
  if(i==1){x.font='500 32px Inter';x.letterSpacing='0px';x.fillText('Im Job, weltweit. Quelle: Randstad Workmonitor 2025',96,512)}x.globalAlpha=1});
 if(t>12.2){const k=back((t-12.2)/.4),y=1336+(1-k)*30;x.globalAlpha=clamp((t-12.2)/.25);rr(96,y,888,108,18,GR);
  x.fillStyle=G;x.font='800 40px Inter';x.letterSpacing='-1px';x.fillText('Link in der Bio',136,y+68);x.strokeStyle=G;x.lineWidth=7;x.lineCap='butt';x.lineJoin='miter';x.beginPath();x.moveTo(880,y+54);x.lineTo(938,y+54);x.moveTo(922,y+38);x.lineTo(938,y+54);x.lineTo(922,y+70);x.stroke();x.globalAlpha=1}}
function draw(t){
 const dr=door(t),op=1-dr,D=dist[Math.min(dist.length-1,Math.floor(t*60))],fz=fahrt(t);
 const NI=t>=TU;x.fillStyle=NI?G:SO;x.fillRect(0,0,W,H);
 // Schacht: Linien ziehen vorbei, wenn der Lift fährt
 x.globalAlpha=.9*fz;for(let i=0;i<9;i++){const y=600+((i*150+D*620)%1350)-150;if(y>560&&y<1900){const f=clamp((y-560)/80);x.globalAlpha=.9*fz*f;rr(0,y,150,12,0,RA);rr(930,y,150,12,0,RA)}}x.globalAlpha=1;
 // Boden mit Lichtkegel (nur im Stand)
 x.globalAlpha=1;rr(0,FL+fz*(H-FL+10),W,H-FL,0,NI?RA:G);x.globalAlpha=(1-fz)*op;x.beginPath();x.moveTo(CL+30,FL);x.lineTo(CR-30,FL);x.lineTo(CR+150,H);x.lineTo(CL-150,H);x.closePath();x.fillStyle=NI?IN:RA;x.fill();x.globalAlpha=1;
 x.save();x.translate(0,fz?Math.sin(t*31)*1.2*fz:0);
 // Rahmen, Kabine
 rr(CL-34,CT-34,CR-CL+68,FL-CT+34,[26,26,0,0],t>9.05?GR:NI?IN:G);rr(CL,CT,CR-CL,FL-CT,0,LI);
 x.globalAlpha=.35;for(const q of[CL+168,CX,CR-168])rr(q-2,CT,4,FL-CT,0,MU);x.globalAlpha=1;
 rr(CL,FL-14,CR-CL,14,0,MU);rr(CX-150,CT,300,12,[0,0,8,8],WH);rr(CL+20,1080,CR-CL-40,14,7,MU);
 if(fz>0)rr(CL-34,FL,CR-CL+68,26,[0,0,18,18],t>9.05?GR:NI?IN:G);
 // Anzeige
 rr(CX-74,552,148,52,12,NI?RA:G);x.save();x.translate(0,2);
 const fl=t<7?1+Math.min(3,Math.floor(Math.max(0,(t-1.9)/1.0)+.001)):4+Math.min(2,Math.floor(Math.max(0,(t-9.0)/1.1)));
 x.fillStyle=WH;x.font='800 40px Inter';x.letterSpacing='0px';x.textAlign='center';x.textBaseline='alphabetic';x.fillText(fl,CX-26,592);
 x.beginPath();x.moveTo(CX+10,588);x.lineTo(CX+30,562);x.lineTo(CX+50,588);x.closePath();x.globalAlpha=.35+.65*fz;x.fill();x.globalAlpha=1;x.restore();
 // Figuren
 const ax=375,bwalk=t>5.9&&t<7.35,bx=L(1230,706,io(t,5.9,7.35)),wv=io(t,-.3,.1)*(1-io(t,.35,.85));
 const e1=io(t,9.9,10.9);
 const A={t,m:mA(t),e:io(t,9.5,10.2),lean:0,gaze:io(t,8.9,9.3)*.8,wave:wv,reach:t<4?io(t,1.35,1.7):io(t,8.1,8.45),body:HI,arm:HI,leg:IN,bun:true};
 const B={t,m:mB(t),e:io(t,10.35,11.05),lean:0,gaze:-io(t,8.6,9.2),reach:io(t,9.25,9.6),walk:bwalk?(t-5.9)*9:0,body:RA,arm:RA,leg:IN,apron:true};
 if(t<5&&A.m>=1&&t>3)A.reach=0;
 const hx0=A.lean;A.lean=io(t,10.9,11.5)*8;B.lean=-io(t,9.0,9.6)*10;
 person(ax,-1,A);if(t>5.9&&!bwalk)person(706,1,B);
 // Türen: geschlossen halb durchsichtig (Röntgenblick)
 const w=(CR-CL)/2,off=w*op;x.save();x.beginPath();x.rect(CL,CT,CR-CL,FL-CT);x.clip();
 const xr=t<c20?io(t,cl1-.1,cl1+.5):io(t,c21-.1,c21+.5);x.globalAlpha=L(1,.2,xr);
 x.fillStyle=MU;x.fillRect(CL-off,CT,w-2,FL-CT);x.fillRect(CX+off+2,CT,w-2,FL-CT);x.globalAlpha=1;
 if(dr>.02){x.globalAlpha=.8;rr(CL-off+w-8,CT,6,FL-CT,0,IN);rr(CX+off+2,CT,6,FL-CT,0,IN);x.globalAlpha=1}x.restore();
 if(bwalk)person(bx,1,B);
 x.restore();text(t)}
return{draw,DUR}}
