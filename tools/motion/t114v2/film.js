// t114 v2 Drei Versprechen (25.12.2026: Tafeln laut Kritik neu, Schluss mit Lächeln). Baustelle: drei Versprechen schieben sich als Steine unter die Person und heben sie hoch.
// Zwei zerbröckeln, sie fällt Stufe um Stufe. Wende: abhaken (ein grüner Haken), dann Gleis mit Weiche: ansprechen oder wechseln.
function createFilm(W,H,cv){
const G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',PU='#24364F',WH='#FFFFFF';
const x=cv.getContext('2d');
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ez=v=>{v=clamp(v);return v*v*v*(v*(6*v-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),L=(a,b,u)=>a+(b-a)*u;
const back=v=>{v=clamp(v);const c=1.6;return 1+(c+1)*Math.pow(v-1,3)+c*Math.pow(v-1,2)};
const rr=(a,b,w,h,r,f)=>{x.beginPath();x.roundRect(a,b,w,h,r);x.fillStyle=f;x.fill()};
const circ=(a,b,r,f)=>{x.beginPath();x.arc(a,b,r,0,7);x.fillStyle=f;x.fill()};
const line=(p,w,c)=>{x.beginPath();x.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)x.lineTo(p[i][0],p[i][1]);x.lineWidth=w;x.strokeStyle=c;x.lineCap='round';x.lineJoin='round';x.stroke()};
const GY=1380,BH=128,BW=500,CX=540;
// Steine: Reihenfolge der Ankunft. A liegt am Ende oben, C unten.
const B=[{lab:'Mehr Leute',s:-.3,crack:3.35,crum:3.8,side:-1},{lab:'Lohn im Frühling',s:.8,crack:4.6,crum:5.0,side:1},{lab:'Neues Werkzeug',s:1.75}];
const ARR=k=>B[k].s+.55; // angekommen
const slide=(t,k)=>io(t,B[k].s,ARR(k));
// Höhe des Stapels über dem Boden, in Steinen, die unter A liegen
function lift(t){let h=0;for(let k=0;k<3;k++){const u=io(t,B[k].s+.25,ARR(k));h+=back(u)}return h}
const TXT=[['Drei Versprechen.|Wie viele?',-.3,3.05],['Zwei davon:|nie passiert.',3.15,6.65],['Frag heute|nach dem Datum.',6.75,10.35],['Kein Datum? Anderes Gleis.|Link in der Bio.',10.45,99]];
function text(t){for(const[s,a,b]of TXT){const k=Math.min(clamp((t-a)/.3),clamp((b-t)/.3));if(k<=0)continue;
 x.save();x.globalAlpha=k;x.fillStyle=WH;x.font='800 84px "Inter Display"';x.textAlign='center';x.textBaseline='alphabetic';
 const ls=s.split('|');let fs=84;x.font='800 '+fs+'px "Inter Display"';const mw=Math.max(...ls.map(l=>x.measureText(l).width));if(mw>940){fs=Math.floor(fs*940/mw);x.font='800 '+fs+'px "Inter Display"'}
 const y0=470-(ls.length-1)*52+(1-ez(k))*24;ls.forEach((l,i)=>x.fillText(l,CX,y0+i*fs*1.24));x.restore()}}
// Brösel: deterministische Teile
const PCS=[];for(let k=0;k<2;k++)for(let i=0;i<10;i++)for(let j=0;j<3;j++){const r=Math.sin(k*91+i*12.9898+j*78.233)*43758.5453;const f=r-Math.floor(r);PCS.push({k,i,j,f,f2:(f*7.3)%1})}
function crumbs(t,k,by){const b=B[k];if(t<b.crum)return false;const dt=t-b.crum;
 for(const p of PCS){if(p.k!==k)continue;const w=BW/10,h=BH/3;const x0=CX-BW/2+p.i*w+w/2,y0=by+p.j*h+h/2;
  const vy=-150-p.f2*260,g=2600;
  const restY=GY-10-((p.i*3+p.j)%4)*16-(p.f*10);const tl=(-vy+Math.sqrt(vy*vy+2*g*(restY-y0)))/g;const tt=Math.min(dt,tl);
  const xt=CX+b.side*(BW/2+50+p.f*230+p.j*20),vx=(xt-x0)/tl;
  let px=x0+vx*tt,py=y0+vy*tt+.5*g*tt*tt;if(dt>tl){px+=b.side*30*(1-Math.exp(-(dt-tl)*8));}
  const sz=L(Math.min(w,h)*.9,16+p.f*10,clamp(dt/.35));const rot=(1-clamp((dt-tl)*4))*p.f*6*dt+p.f;
  x.save();x.translate(px,py);x.rotate(rot);rr(-sz/2,-sz/2,sz,sz,5,p.j==2?MU:LI);x.restore()}return true}
function brick(bx,by,lab,la,crack,wob){x.save();x.translate(bx+wob,by);
 rr(-BW/2,0,BW,BH,14,MU);rr(-BW/2,0,BW,BH-16,14,LI);
 if(la>0){x.globalAlpha=la;x.fillStyle=G;x.font='700 50px "Inter"';x.textAlign='center';x.textBaseline='middle';x.fillText(lab,0,BH/2-8);x.globalAlpha=1}
 if(crack>0){const pts=[[-150,0],[-120,30],[-140,58],[-100,86],[-118,BH-16]],p2=[[160,0],[130,40],[150,70],[118,BH-16]];
  const cut=a=>a.slice(0,1+Math.floor(crack*(a.length-1)));line(cut(pts),7,G);line(cut(p2),7,G)}
 x.restore()}
function worker(px,fy,o){// fy = Füsse
 const sq=o.sq||0,bob=o.bob||0;x.save();x.translate(px,fy);x.scale(1+sq*.18,1-sq*.18);
 x.fillStyle='rgba(4,10,20,.45)';x.beginPath();x.ellipse(0,0,60,10,0,0,7);x.fill();
 line([[-18,-4],[-16,-52]],14,MU);line([[18,-4],[16,-52]],14,MU);
 rr(-46,-160+bob,92,116,30,LI);rr(-46,-104+bob,92,14,0,MU);
 const arm=o.arm||0;line([[-44,-138+bob],[-70,-92+bob-arm*70]],13,LI);line([[44,-138+bob],[70,-92+bob-arm*40]],13,LI);
 const hy=-206+bob;circ(0,hy,38,WH);x.fillStyle=MU;x.beginPath();x.arc(0,hy-8,41,Math.PI,0);x.closePath();x.fill();rr(-52,hy-12,104,12,6,MU);
 const g=o.gaze||0,bl=o.blink?1:0;for(const q of[-13,13]){const ex=q+g*12;if(bl)line([[ex-6,hy+10],[ex+6,hy+10]],4,G);else circ(ex,hy+10,5.5,G)}
 const sm=o.smile??.6;line([[g*8-12,hy+24-sm*3],[g*8,hy+24+sm*6],[g*8+12,hy+24-sm*3]],4,G);x.restore()}
function mark(px,py,k,ok,green){if(k<=0)return;x.save();x.translate(px,py);const s=back(k);x.scale(s,s);
 circ(0,0,44,ok?(green?GR:WH):RA);const c=ok?G:LI;if(ok)line([[-18,2],[-5,15],[20,-14]],10,c);else{line([[-14,-14],[14,14]],10,c);line([[14,-14],[-14,14]],10,c)}x.restore()}
return{draw(t){
 x.fillStyle=G;x.fillRect(0,0,W,H);
 const cam=L(0,900,io(t,9.0,10.2));
 x.fillStyle=PU;x.fillRect(0,GY,W,H-GY);line([[0,GY],[W,GY]],6,RA);
 x.save();x.translate(-cam,0);
 // Gleis mit Weiche, rechts neben der Baustelle (Welt-Koordinaten)
 const SX=1500,TY=GY+70,tk=io(t,9.3,10.2);
 if(tk>0){x.globalAlpha=tk;line([[1000,TY],[SX,TY]],10,MU);for(let i=0;i<9;i++)rr(1030+i*52-6,TY-18,12,36,3,RA);
  line([[SX,TY],[SX+700,TY]],10,MU);x.beginPath();x.moveTo(SX,TY);x.bezierCurveTo(SX+160,TY,SX+260,TY-80,SX+640,TY-520);x.lineWidth=10;x.strokeStyle=MU;x.lineCap='round';x.stroke();x.globalAlpha=1;
  const sg=io(t,10.3,10.6);line([[SX+60,TY-20],[SX+60,TY-190]],8,MU);circ(SX+60,TY-222,38,RA);if(sg>0){circ(SX+60,TY-222,38*back(sg),GR);line([[SX,TY],[SX+60,TY]],10,L(0,1,sg)>.5?GR:MU)}}
 const yC=GY-BH,yB=GY-2*BH,yA=GY-3*BH;
 x.fillStyle='rgba(4,10,20,.45)';x.beginPath();x.ellipse(CX,GY+4,BW*.55,16,0,0,7);x.fill();
 const by0=[yA,yB];for(let k=0;k<2;k++)crumbs(t,k,by0[k]);
 for(let k=2;k>=0;k--){const b=B[k];const u=slide(t,k);if(t>=( b.crum??99))continue;
  let bx=L(-BW/2-40,CX,u);let under=0;for(let j=k+1;j<3;j++)under+=back(io(t,B[j].s+.25,ARR(j)));
  let by=u<1?GY-BH:GY-BH-under*BH;
  const la=clamp((t-Math.max(ARR(k),[.9,1.7,2.45][k]))/.25);
  const cr=b.crack?io(t,b.crack,b.crack+.3):0;const wob=b.crack&&t>b.crack?Math.sin(t*60)*6*clamp((t-b.crack)/.15):0;
  const wobC=k==2&&t>5.35?Math.sin((t-5.35)*30)*7*Math.exp(-(t-5.35)*6):0;
  brick(bx,by,b.lab,la,cr,wob+wobC)}
 let fy=GY-lift(t)*BH,px=CX,sq=0,gaze=0,smile=.6,arm=0;
 const drop=(t0,y1,y2)=>{const d=t-t0;return d<0?y1:Math.min(y2,y1+.5*2600*d*d)};
 if(t>=B[0].crum){fy=drop(B[0].crum,yA,yB);smile=L(.6,-.3,io(t,3.4,3.7))}
 if(t>=B[1].crum)fy=drop(B[1].crum,yB,yC);
 for(const a of[4.13,5.33,...B.map((_,k)=>ARR(k))])if(t>a)sq=Math.max(sq,Math.exp(-(t-a)*9)*.85);
 if(t>B[0].crack&&t<B[0].crum)gaze=Math.sin(t*14)*.6;
 if(t>5.6&&t<7.0)gaze=t<6.3?-io(t,5.6,5.8):io(t,6.3,6.5);
 if(t>7.0){gaze=L(gaze,0,io(t,7.0,7.3));smile=L(-.3,.6,io(t,8.2,8.6))}
 if(t>8.8){const u=io(t,8.8,9.3);px=L(CX,CX+330,u);fy=L(yC,TY,u)-Math.sin(u*Math.PI)*120;if(t>9.3)sq=Math.max(sq,Math.exp(-(t-9.3)*9)*.85)}
 if(t>9.3){px=L(CX+330,1310,io(t,9.4,10.25))}
 if(t>10.3)arm=io(t,10.3,10.6);if(t>10.3){gaze=io(t,10.3,10.5)*.8;smile=L(.6,1.25,io(t,10.35,10.6))}
 const bob=(t>2.4&&t<3.35)?Math.sin((t-2.4)*9)*4:0;
 if(t>9.4&&t<10.25)fy-=Math.abs(Math.sin((t-9.4)*11))*14;
 worker(px,fy,{sq,gaze,smile,arm,bob,blink:((t*.37)%1)>.965});
 {const f=1-io(t,9.2,9.6);mark(125,GY-150,io(t,7.4,7.7)*f,false);mark(955,GY-150,io(t,7.8,8.1)*f,false)}
 mark(CX+195,yC-95,io(t,8.2,8.5)*(1-io(t,9.6,9.9)),true,true);
 x.restore();
 text(t);
}}}
