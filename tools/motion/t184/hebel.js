// t184 Zwei am Hebel: eine Draisine braucht zwei Personen. Eigene Bildidee, Prinzip Freundschaft mit Rückspiegelung am Schluss.
const SKY=[[0,'#FF5E57','#FFB08A'],[2.8,'#FF5E57','#FFB08A'],[3.6,'#7A3FF2','#C79BFF'],[8.4,'#7A3FF2','#C79BFF'],[9.6,'#12B5CB','#A5EDF0'],[12.6,'#12B5CB','#A5EDF0'],[13.6,'#FFC02E','#FFE9A8'],[15.8,'#FFC02E','#FFE9A8'],[16.1,'#2A5BFF','#9CC2FF'],[40,'#2A5BFF','#9CC2FF']];
const GR=[[0,'#C93A52','#8F2145'],[2.8,'#C93A52','#8F2145'],[3.6,'#5222B8','#371485'],[8.4,'#5222B8','#371485'],[9.6,'#0B7F9C','#07576F'],[12.6,'#0B7F9C','#07576F'],[13.6,'#F28A1E','#C9601A'],[15.8,'#F28A1E','#C9601A'],[16.1,'#1B3BC4','#122A8F'],[40,'#1B3BC4','#122A8F']];
const pal=(P,t)=>{let i=0;while(t>P[i+1][0])i++;const k=E((t-P[i][0])/(P[i+1][0]-P[i][0]));return[col(P[i][1],P[i+1][1],k),col(P[i][2],P[i+1][2],k)]};
const TH=[[0,.2],[8.6,.2],[12.4,.2],[13.4,0],[15.79,0],[15.8,.2],[40,.2]],DI=[[0,0],[2.7,70],[3.4,60],[5.7,-260],[9.3,-260],[10,-60],[12.6,2300],[13.8,2900],[15.79,2960],[15.8,5000],[18.3,5040],[19,5140],[23,7000]];
const lin=(K,t)=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1];return mix(a[1],b[1],E((t-a[0])/(b[0]-a[0])))};
const ZO=[[0,1.42],[2.7,1.42],[3.4,1.25],[5.8,1.25],[6.4,1.42],[9.4,1.42],[10,1.22],[13,1.22],[13.8,1.3],[40,1.3]];
const SHE={skin:B,hair:1,hc:N,body:YE,arm:'#FFDB73',arm2:'#E0A100',legs:N,shoe:W},FR={skin:'#FFD0B0',hair:0,hc:'#5A2A17',body:PK,arm:'#FF92C0',arm2:'#D93A7E',legs:'#1D2F6F',shoe:W};
function sheet(a,b,ro,s,lab){x.save();x.translate(a,b);x.rotate(ro);x.scale(s,s);rr(-62,-42,124,84,8,W);rr(-46,18,92,7,3,M);if(lab){x.fillStyle=N;x.font='800 27px I';x.textAlign='center';x.textBaseline='middle';x.fillText(lab,0,-8)}else{rr(-46,-24,60,9,4,N);rr(-46,-4,92,7,3,M)}x.restore()}
function frame(t){x.globalAlpha=1;const s2=t>=15.8,[s0,s1]=pal(SKY,t),[g0,g1]=pal(GR,t),g=x.createLinearGradient(0,0,0,1400);g.addColorStop(0,s0);g.addColorStop(1,s1);x.fillStyle=g;x.fillRect(0,0,1080,1920);
 const th=lin(TH,t),d=lin(DI,t),z=lin(ZO,t),ox=560,oy=1200,P=(a,b)=>[ox+z*(a*Math.cos(th)+b*Math.sin(th)),oy+z*(b*Math.cos(th)-a*Math.sin(th))];
 // Sonne, Wolken, Berge
 const su=ph(t,12.7,1.1)*(t<15.8);if(su>0){for(let i=0;i<14;i++){x.save();x.translate(800,820-su*60);x.rotate(i*Math.PI/7+t*.12);x.globalAlpha=.5*su;x.fillStyle=W;x.beginPath();x.moveTo(-14,-190);x.lineTo(14,-190);x.lineTo(46,-1500);x.lineTo(-46,-1500);x.fill();x.restore()}x.globalAlpha=1;disc(800,820-su*60,150*su,W)}
 for(let i=0;i<4;i++){const a=((i*430-d*.12-t*10)%1720+1720)%1720-300,b=[660,120,740,170][i];x.globalAlpha=.55;for(const q of[[0,0,44],[52,-20,58],[108,0,42]])disc(a+q[0],b+q[1],q[2],W);rr(a-40,b,190,44,22,W);x.globalAlpha=1}
 x.fillStyle=col('#000000','#000000',0);for(let L=0;L<2;L++){x.globalAlpha=L?.8:.4;x.fillStyle=g0;for(let i=-1;i<5;i++){const w=[520,430][L],a=i*w-((d*[.1,.22][L])%w+w)%w,h=[430,300][L]*(.75+.25*Math.sin((i+Math.floor(d*[.1,.22][L]/w))*2.3));x.beginPath();x.moveTo(a-120,1500);x.lineTo(a+w/2,1130-h+L*70);x.lineTo(a+w+120,1500);x.fill()}}x.globalAlpha=1;
 // Hang und Gleis
 x.save();x.translate(ox,oy);x.scale(z,z);x.rotate(-th);x.fillStyle=g0;x.fillRect(-1400,16,2800,1600);x.fillStyle=g1;x.fillRect(-1400,92,2800,1600);
 for(let i=-12;i<13;i++){const a=i*92-(d%92);rr(a-24,10,48,20,5,N)}
 for(let i=-5;i<6;i++){const id=i+Math.floor(d/310),a=i*310-((d%310)+310)%310+130;x.fillStyle=g1;const h=90+rnd(id)*80;x.beginPath();x.moveTo(a-42,16);x.lineTo(a,-h);x.lineTo(a+42,16);x.fill();x.beginPath();x.moveTo(a-30,-h*.4);x.lineTo(a,-h-34);x.lineTo(a+30,-h*.4);x.fill()}
 line([[-1400,6],[1400,6]],11,W);const gk=ph(t,9.4,1)*(s2?0:1)+(s2?ph(t,18.7,.6):0);if(gk>0)line([[-1400,6],[mix(-1400,0,gk),6]],11,G);
 // Schild auf der Kuppe
 if(t>12.6&&t<15.8){const a=2960-d+262;line([[a,8],[a,-250]],14,N);rr(a-150,-372,300,140,16,W);x.fillStyle=N;x.textAlign='center';x.textBaseline='middle';x.font='800 38px I';x.fillText('Gespräch',a,-328);x.font='700 30px I';x.fillText('Do, 10 Uhr',a,-280)}
 // Draisine
 const both=(t>9.4&&!s2)||t>18.9,push=t<2.8||s2&&t<16.9,sp=both?9:3.2,am=both?.34:push?.24:t<5.7?.1:0;const la=(t>13.4&&!s2)?.12:Math.sin(t*sp)*am;
 for(const q of[-118,118]){disc(q,-32,36,N);disc(q,-32,22,W);for(let i=0;i<3;i++){const r=d/36+i*Math.PI/3;line([[q-Math.cos(r)*20,-32-Math.sin(r)*20],[q+Math.cos(r)*20,-32+Math.sin(r)*20]],5,N)}}
 rr(-205,-86,410,30,10,N);rr(-205,-92,410,14,7,W);
 const DK=-92,pv=[0,DK-140],e=q=>[q*78*Math.cos(la),pv[1]+q*78*Math.sin(la)];x.fillStyle=N;x.beginPath();x.moveTo(-34,DK);x.lineTo(-9,pv[1]);x.lineTo(9,pv[1]);x.lineTo(34,DK);x.fill();
 const at=(X,Y,fl,p)=>{x.save();x.translate(X,Y);x.scale(fl,1);man(p,t);x.restore()};
 const lev=(q)=>[74-0,e(q)[1]-DK];const cheer=t>13.5&&t<15.7;
 const p1=s2?FR:SHE,p2=s2?SHE:FR,j0=s2?18.0:8.5,j=E((t-j0)/.8),ask=s2?16.9:6.5,gib=s2?17.55:7.45;
 // links: wer allein pumpt
 const h1=e(-1),hx=h1[0]+150,hy=h1[1]-DK;const asking=t>ask-.1&&t<j0;
 at(-150,DK,1,{...p1,x:0,lean:push||both?14+la*-20:6,tired:(push||t<6.4&&!s2)?.6:0,hands:cheer?[[58,-262+wave(0,t,14,8)],[-52,-258]]:asking?[[-74,-150],[hx-6,hy]]:[[hx,hy],[hx-12,hy+4]],b1:asking?-1:1,look:asking?-22:0,mouth:t<6.4||s2&&t<17.6?-6:12,brow:t<6?-4:0,sweat:push||t>3&&t<6,talk:t>ask&&t<ask+.9,front:h=>{if(asking&&t<gib+.1)sheet(h[0]-14,h[1]-20,-.15,.6)}});
 // rechts oder von hinten: wer dazukommt
 if(s2?t>16.3:t>5.0){const w=ph(t,s2?16.3:5.0,.75),sx=mix(-640,-318,w),jx=mix(sx,150,j),jy=mix(6,DK,j)-Math.sin(Math.PI*j)*230,wk=w<1?Math.sin(t*16)*26:0,fl=j>.5?-1:1;
  at(jx,jy,fl,{...p2,x:0,lean:j>=1&&both?14+la*20:j>0&&j<1?0:12,f:j>0&&j<1?[[-26,-34],[40,-28]]:[[-30+wk,-7],[30-wk,-7]],hands:cheer?[[58,-262-wave(0,t,14,8)],[-52,-258]]:j>=1?[[74,e(1)[1]-DK],[62,e(1)[1]-DK+4]]:j>0?[[60,-250],[-60,-230]]:t>gib?[[44,-160],[40,-120]]:[[76,-118],[70,-108]],mouth:12,talk:t>gib&&t<gib+.6,look:4,front:h=>{if(t>gib+.1&&j<1)sheet(h[0]+6,h[1]-10,.1,.6)}})}
 line([e(-1),e(1)],16,W);for(const q of[-1,1])disc(...e(q),12,both?G:YE);disc(...pv,11,N);
 x.restore();
 // Absagen im Gegenwind
 for(let i=0;i<13;i++){const u=t-2.75-i*.2;if(!s2&&u>0&&u<1.5){const v=u/1.5,hit=i%4==1&&v>.42;const a=hit?660-(v-.42)*300:1240-v*1500,b=430+rnd(i)*620+(hit?(v-.42)*1300:wave(i,t,6,24));sheet(a,b,wave(i,t,4,.35)-.1,1+.45*rnd(i+3),'Absage')}
  const w=t-9.9-i*.21;if(w>0&&w<.95){const v=w/.95,b0=560+rnd(i)*380;const h=v<.5;sheet(h?1240-v*2*470:770+(v-.5)*1300,h?b0:b0-(v-.5)*700,h?wave(i,t,4,.3):v*9,1+.3*rnd(i),'Absage')}}
 // Text
 const HL=P(-150,-370),HR=P(150,-370);
 if(t<2.7)two(['Allein bewerben?','Geht so.'],345,112,t+1,0,2.5,N);
 const cA=cl((t-3.1)/.25)*(1-cl((t-5.5)/.2)),cB=cl((t-10)/.25)*(1-cl((t-12.5)/.2));
 counter(540,350,'12','Absagen','1','Person am Hebel',1.25,W,'#E6D6FF',0,cA);counter(540,350,'12','Absagen','2','Personen am Hebel',1.25,N,N,0,cB);
 const ak=s2?16.9:6.4,F=P(s2?-300:-300,-290);
 bubble('Schaust du\nkurz drüber?',s2?600:600,500,HL[0]+10,HL[1]+(-10),env(t,ak,gib-.05),W,N,62);
 bubble('Gib her.',215,560,F[0]+30,F[1]-14,env(t,gib,j0+.15),N,W,54);
 bubble('Das hier gehört\nnach oben!',690,560,HR[0]-10,HR[1]+6,env(t,10.7,12.5),W,N,54);
 if(t>13.3&&t<15.8)two(['Nummer 13:','Einladung.'],345,118,t,13.3,15.6,N);
 if(s2&&t<16.95){const q=cl((t-15.85)/.25)*(1-cl((t-16.75)/.2));title(['Drei Monate','später.'],345,112,q,W)}
 if(t>18.6)title(['Frag heute','eine Person:','«Schaust du','kurz drüber?»'],330,98,(t-18.7)/.5,W);button(t,19.4)}
window.frame=frame;start();
