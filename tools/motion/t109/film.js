// t109 Der freie Stuhl. Pausenraum im Lager: Tür auf, die Gespräche hören auf. Wende: jemand rückt den Stuhl.
function createFilm(W,H,cv){
const G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',IN='#4D5F78',PU='#24364F',WH='#FFFFFF';
const V2=/b2/.test(location.search); // B.2: Grund Nachtblau statt Blau
const x=cv.getContext('2d');
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ez=v=>{v=clamp(v);return v*v*v*(v*(6*v-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),L=(a,b,u)=>a+(b-a)*u;
const back=v=>{v=clamp(v);const c=1.5;return 1+(c+1)*Math.pow(v-1,3)+c*Math.pow(v-1,2)};
const rr=(a,b,w,h,r,f)=>{x.beginPath();x.roundRect(a,b,w,h,r);x.fillStyle=f;x.fill()};
const line=(p,w,c)=>{x.beginPath();x.moveTo(...p[0]);p.length==3?x.quadraticCurveTo(...p[1],...p[2]):x.lineTo(...p[1]);x.lineWidth=w;x.strokeStyle=c;x.lineCap='round';x.lineJoin='round';x.stroke()};
const circ=(a,b,r,f)=>{x.beginPath();x.arc(a,b,r,0,7);x.fillStyle=f;x.fill()};
const FL=1420,TT=640,TY=1168;
// Kopf: gaze -1 links bis 1 rechts, down 0..1, smile -1..1
function head(hx,hy,o){const g=o.gaze,dn=o.down;
 circ(hx-64,hy+6,12,'#FFB877');circ(hx+64,hy+6,12,'#FFB877');circ(hx,hy,64,'#FFB877');
 x.fillStyle=o.hair;x.beginPath();x.arc(hx,hy-5,69,Math.PI*1.02,Math.PI*1.98);x.quadraticCurveTo(hx+g*20,hy-L(56,30,dn),hx-69,hy-9);x.closePath();x.fill();
 if(o.bun)circ(hx-g*10,hy-80,25,o.hair);if(o.cap){x.fillStyle=o.cap;x.beginPath();x.arc(hx,hy-12,70,Math.PI,0);x.closePath();x.fill();rr(hx+(g>=0?-10:-88),hy-20,98,15,7,o.cap)}
 const bl=(o.t*.31+o.sd)%1>.965;const ey=hy+6+dn*14;
 for(const q of[-24,24]){const ex=hx+q+g*17;if(bl||dn>.6)line([[ex-9,ey+2],[ex,ey+7],[ex+9,ey+2]],5,G);else{x.beginPath();x.ellipse(ex,ey,7.5,10,0,0,7);x.fillStyle=G;x.fill()}}
 const mo=o.talk||0,my=hy+36+dn*6,mx=hx+g*14;if(mo>.05){x.beginPath();x.ellipse(mx,my,13,3+9*mo,0,0,7);x.fillStyle=G;x.fill()}else line([[mx-15,my-o.smile*5],[mx,my+o.smile*8],[mx+15,my-o.smile*5]],5.5,G)}
const torso=(px,sy,w,h,c)=>{rr(px-w/2,sy,w,h,50,c);x.save();x.beginPath();x.roundRect(px-w/2,sy,w,h,50);x.clip();rr(px-w/2,sy+96,w,15,0,LI);rr(px-46,sy,13,96,0,LI);rr(px+33,sy,13,96,0,LI);x.restore()};
const P=[{x:128,c:'#5B7CFF',hair:G,cap:IN,sd:.1},{x:304,c:'#FFC533',hair:PU,bun:1,sd:.45},{x:486,c:'#3C57C9',hair:IN,sd:.75}];
// Sprechblasen: an = sichtbar (0..1)
function bubble(cx,cy,k,w,tail,n){if(k<=0)return;x.save();x.translate(cx+tail*18,cy+58);x.scale(k,k);x.translate(-cx-tail*18,-cy-58);rr(cx-w/2,cy-42,w,84,30,WH);x.beginPath();x.moveTo(cx+tail*18-16,cy+36);x.lineTo(cx+tail*18+16,cy+36);x.lineTo(cx+tail*18-2,cy+64);x.closePath();x.fillStyle=WH;x.fill();
 for(let i=0;i<3;i++)circ(cx+(i-1)*32,cy+Math.sin(n*7-i*.9)*6,9,IN);x.restore()}
const talk=(t,i)=>{const f=Math.floor(t*1.15+i*.61);return(f+i)%2==0};
const OFF=[2.05,1.8,1.55],ON=[10.9,10.55,10.2];
const alive=(t,i)=>t<6?1-clamp((t-OFF[i])/.16):clamp((t-ON[i])/.3);
const bk=(t,i)=>t<6?(t<OFF[i]?1+.05*Math.sin(t*9+i*2):Math.max(0,1+.25*Math.sin(clamp((t-OFF[i])/.16)*Math.PI)-ez((t-OFF[i])/.18))):back((t-ON[i])/.4)*(t>ON[i]);
const ST0=7.7,ST1=8.5;
const chairX=t=>L(618,722,back((t-ST0)/(ST1-ST0))*(t>ST0));
function chair(cx,c){line([[cx-66,TY+60],[cx-70,FL-8]],16,c);line([[cx+62,TY+60],[cx+70,FL-8]],16,c);rr(cx-80,TY+44,158,24,12,c);line([[cx+66,TY+50],[cx+80,TY-128]],18,c);rr(cx+62,TY-150,26,120,13,c)}
const PAN=[[0,3.4,['Du kommst rein.','Es wird still.']],[3.4,6.4,['Am Job?','Oder am Tisch?']],[6.4,9.5,['Dann rückt','jemand den Stuhl.']],[9.5,14.5,['Halt heute jemandem','den Platz frei.']]];
const uhr=t=>t<3?t*.8:t<6.4?2.4+(t-3)*4.9/3.4:t+.9; // Szenenzeit: Stille kurz halten
function text(t){x.textAlign='left';x.textBaseline='alphabetic';
 PAN.forEach(([a,b,l],i)=>{if(t<a||t>=b)return;const k=i==0?1:back((t-a)/.4),o=(i==0?1:clamp((t-a)/.22))*(i==3?1:clamp((b-t)/.12));
  x.globalAlpha=o;x.fillStyle='#FFFFFF';x.font='800 94px Inter';x.letterSpacing='-3.3px';l.forEach((s,j)=>x.fillText(s,92,350+j*104+(1-k)*36));x.globalAlpha=1});
}
function knopf(t){if(t<=11.4)return;const k=back((t-11.4)/.4),y=1336+(1-k)*30;x.globalAlpha=clamp((t-11.4)/.25);rr(96,y,888,108,18,GR);
  x.fillStyle=G;x.font='800 40px Inter';x.letterSpacing='-1px';x.textAlign='left';x.textBaseline='alphabetic';x.fillText('Link in der Bio',136,y+68);x.strokeStyle=G;x.lineWidth=7;x.lineCap='butt';x.lineJoin='miter';x.beginPath();x.moveTo(880,y+54);x.lineTo(938,y+54);x.moveTo(922,y+38);x.lineTo(938,y+54);x.lineTo(922,y+70);x.stroke();x.globalAlpha=1}
function draw(tr){const t=uhr(tr);
 x.fillStyle=V2?G:'#3C57C9';x.fillRect(0,0,W,H);
 const up=io(t,11.4,12.3)*236; // Raum rückt hoch, damit der Knopf frei steht
 x.save();x.translate(0,-up*.55);
 // Raum
 rr(0,TT,W,FL-TT,0,'#FFE3C7');rr(0,FL,W,H,0,V2?G:'#5B7CFF');rr(0,TT,W,12,0,MU);
 // Regal mit Kartons
 rr(44,694,330,14,4,MU);rr(44,820,330,14,4,MU);for(const a of[44,360])rr(a,690,14,200,4,MU);
 for(const[a,b,w,h]of[[66,640+70,92,110],[166,740,78,80],[252,722,98,98]]){rr(a,Math.max(b,712),w,820-Math.max(b,712),5,'#CBD5E1');rr(a+w/2-9,Math.max(b,712),18,34,0,MU)}
 // Uhr
 circ(640,708,46,WH);x.lineWidth=9;x.strokeStyle=IN;x.beginPath();x.arc(640,708,46,0,7);x.stroke();
 {const m=t*.5;for(const[l,a,w]of[[20,1.1+m*.08,8],[32,m,6]])line([[640,708],[640+Math.sin(a)*l,708-Math.cos(a)*l]],w,G)}
 // Tür
 const op=io(t,-.35,.45)*(1-io(t,2.3,3.0));
 rr(806,772,236,FL-772,[10,10,0,0],MU);rr(824,790,200,FL-790,0,op>.02?G:'#5B7CFF');
 const dw=L(200,56,op);rr(1024-dw,790,dw,FL-790,0,'#5B7CFF');if(dw>90)rr(1024-dw+26,850,Math.max(0,dw-52),150,8,MU);circ(1024-dw+22,1120,10,LI);
 // Leute am Tisch
 const seen=i=>io(t,1.35+(2-i)*.12,1.75+(2-i)*.12),dn=i=>io(t,2.5+i*.15,3.1+i*.15);
 P.forEach((p,i)=>{const w=i==2?io(t,7.0,7.4):io(t,8.9+(1-i)*.15,9.4);const ta=t<OFF[i]||t>ON[i];const base=t>10?.35+(i==2?.5:.3):(i==0?.75:i==1?(talk(t,1)?-.8:.6):-.75);
  let g=L(base,1,seen(i));g=L(g,-.35+i*.1-(i==0?-.5:0),dn(i)*(1-w));g=L(g,.95,w*(t<10?1:0));if(t>10)g=.7+.15*Math.sin(t+i);
  const bob=ta?Math.sin(t*6+i*2)*3:Math.sin(t*1.6+i)*1.5,d=dn(i)*(1-w);const lean=i==2?io(t,7.35,7.7)*26*(1-io(t,8.6,9.2)):0;
  const sy=1000+bob*.4+d*6;for(const q of[-34,34]){line([[p.x+q,TY+50],[p.x+q,FL-20]],44,IN);rr(p.x+q-34,FL-28,64,28,12,G)}torso(p.x+lean*.6,sy,164,TY+66-sy,p.c);rr(p.x+lean*.8-20,sy-26,40,44,14,'#FFB877');
  head(p.x+lean,sy-74+bob+d*12,{gaze:g,down:d,smile:ta||w>.5?1:-.15,talk:ta&&talk(t,i)?Math.abs(Math.sin(t*11+i)):0,hair:p.hair,cap:p.cap,bun:p.bun,t,sd:p.sd})});
 // Stuhl hinter der Hauptfigur
 const cx=chairX(t),cc=t>ST0?GR:'#3C57C9';const sit=io(t,9.35,9.95);
 const px=t<4?L(960,900,io(t,.15,1.3)):t<8.4?L(900,948,io(t,5.4,6.4)):L(948,cx-4,io(t,8.6,9.5));const wk=(t>.1&&t<1.3)||(t>5.4&&t<6.4)||(t>8.6&&t<9.5)?Math.sin(t*11):0;
 chair(cx,cc);
 // Hauptfigur
 {const sad=io(t,2.4,3.2)*(1-io(t,8.0,8.4)),away=io(t,5.2,5.8)*(1-io(t,7.9,8.3)),hs=sit*96,by=-Math.abs(wk)*9+Math.sin(t*1.8)*1.5;
  const sy=918+hs+by+sad*8;
  if(sit<.5){line([[px-34,1200+by],[px-34+wk*30,FL-20]],48,IN);line([[px+34,1200+by],[px+34-wk*30,FL-20]],48,IN)}
  else{line([[px+20,TY+14],[px-70,TY+22]],50,IN);line([[px-70,TY+22],[px-76,FL-24]],44,IN)}
  if(sit<.5){rr(px-70+wk*30,FL-28,64,28,12,G);rr(px+4-wk*30,FL-28,64,28,12,G)}else rr(px-116,FL-28,72,28,12,G);
  torso(px,sy,158,L(300,250,sit),WH);x.save();x.beginPath();x.roundRect(px-79,sy,158,L(300,250,sit),50);x.lineWidth=6;x.strokeStyle=MU;x.stroke();x.clip();rr(px-79,sy+96,158,15,0,IN);rr(px-46,sy,13,96,0,IN);rr(px+33,sy,13,96,0,IN);x.restore();
  rr(px-20,sy-26,40,44,14,'#FFB877');
  const ta=t>11.3;head(px,sy-74+sad*10,{gaze:L(L(-.8,-.5,sad),.9,away),down:sad*.45,smile:L(.6,-.45,sad),talk:ta&&talk(t,3)?Math.abs(Math.sin(t*10)):0,hair:RA,bun:0,t,sd:.6});
  // Arm mit Znünibox
  const hx=L(px-96,560,sit),hy=L(sy+205,TY-34,sit);line([[px-62,sy+48],[L(px-108,px-110,sit),sy+120],[hx,hy]],38,'#CBD5E1');rr(hx-46,hy+6-(sit*14),92,L(56,44,sit),12,IN);rr(hx-46,hy+4-(sit*14),92,14,7,MU);circ(hx,hy,20,'#FFB877')}
 // Tisch vorn
 rr(22,TY,560,30,10,WH);rr(22,TY+30,560,10,0,MU);for(const a of[60,520])rr(a,TY+38,22,FL-TY-38,6,MU);
 for(const[a,c]of[[150,IN],[352,RA]]){rr(a,TY-54,44,54,[4,4,12,12],c);x.lineWidth=8;x.strokeStyle=c;x.beginPath();x.arc(a+48,TY-30,13,-1.5,1.5);x.stroke()}
 // helfender Arm
 {const k=io(t,7.3,7.7)*(1-io(t,8.7,9.2)),hx=L(500,cx+66,k),hy=L(TY-14,TY-92,k);line([[548,1064],[L(560,620,k),L(1110,1060,k)],[hx,hy]],38,'#3C57C9');circ(hx,hy,20,'#FFB877')}
 // Licht geht runter, wenn es still wird
 const dim=io(t,2.2,3.2)*(1-io(t,7.7,8.4));if(dim>0){x.globalAlpha=dim*.14;x.fillStyle=G;x.fillRect(0,TT,W,H-TT);x.globalAlpha=1}
 // Blasen
 P.forEach((p,i)=>bubble(p.x+[14,20,24][i],806-(i==1?50:0),bk(t,i)*(talk(t,i)||t>1.4&&t<3?1:.72),150,-.3,t+i));
 if(t>11.3)bubble(px+30,sit>.5?806:740,back((t-11.3)/.4),150,-.6,t+.4);
 x.restore();
 text(tr);knopf(tr)}
return{draw}}
