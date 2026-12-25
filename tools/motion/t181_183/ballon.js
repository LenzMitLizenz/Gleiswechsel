// t182 Zwölf Ballone: gleich viel geleistet, nur eine schreibt es auf. Eine Szene, der Himmel wechselt mit den Jahreszeiten.
const CO=[PK,YE,TU,BL,W,OR,'#B28DFF',PK,YE,TU,BL,W],MO=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const TB=[2.7,3.9,5.1,6.2,6.65,7.1,7.5,7.85,8.2,8.5,8.8,9.1],WO={0:'Kunde gerettet',1:'Neue Person eingearbeitet',2:'Schicht übernommen'};
const CL=[[0,-150],[-78,-120],[78,-120],[-40,-60],[42,-58],[-118,-50],[118,-50],[-82,8],[2,14],[84,8],[-42,76],[44,76]];
const SK=[[0,'#5B8CFF','#8FC1FF'],[3.9,'#5B8CFF','#8FC1FF'],[5.1,'#FF7FB5','#FFC1DA'],[7.1,'#FFB31F','#FFE08A'],[8.6,'#F2542D','#FFA45C'],[9.4,VI,'#A98BFF'],[30,VI,'#A98BFF']];
function ball(a,b,r,cc,ro=0){x.save();x.translate(a,b);x.rotate(ro);x.fillStyle=cc;x.beginPath();x.ellipse(0,0,r,r*1.16,0,0,7);x.fill();x.beginPath();x.moveTo(-8,r*1.12+10);x.lineTo(8,r*1.12+10);x.lineTo(0,r*1.1);x.fill();x.globalAlpha*=.45;x.fillStyle=W;x.beginPath();x.ellipse(-r*.35,-r*.45,r*.16,r*.28,.6,0,7);x.fill();x.restore()}
const CAM=[[0,540,-700,1],[9.5,540,-700,1],[10,540,-420,1.18],[11.7,540,-420,1.18],[12.1,300,-330,1.75],[13.3,300,-330,1.75],[13.7,790,-470,1.35],[15.3,790,-540,1.35],[15.8,540,-566,1],[30,540,-566,1]];
function frame(t){x.globalAlpha=1;let i=0;while(t>SK[i+1][0])i++;const k=E((t-SK[i][0])/(SK[i+1][0]-SK[i][0])),g=x.createLinearGradient(0,0,0,1500);g.addColorStop(0,col(SK[i][1],SK[i+1][1],k));g.addColorStop(1,col(SK[i][2],SK[i+1][2],k));x.fillStyle=g;x.fillRect(0,0,1080,1920);
 const[,cx,cy,s]=kf(CAM,t),X=v=>540+(v-cx)*s,Y=v=>760+(v-cy)*s;x.save();x.translate(540,760);x.scale(s,s);x.translate(-cx,-cy);
 // Hügel, Wolken, Wetter
 const nightA=ph(t,8.8,.6),hi=(a,b)=>t<5?col(a[0],a[1],ph(t,4,.9)):t<8?col(a[1],a[2],ph(t,6.4,.8)):col(a[2],a[3],ph(t,8,.9));
 disc(930,-1290,86,col(CR,W,nightA));for(let j=0;j<4;j++){const a=((j*390+t*24)%1500)-200,b=-700+j*42*(j%2?1:-1);x.globalAlpha=.75;for(const q of[[0,0,46],[50,-18,56],[104,0,44]])disc(a+q[0],b+q[1],q[2],W);x.globalAlpha=1}
 x.fillStyle=hi(['#BFD8FF','#7FD8A8','#F28B2E','#4B2AC4']);x.beginPath();x.ellipse(220,60,620,330,0,0,7);x.fill();x.fillStyle=hi(['#D8E7FF','#A3E0B4','#FFC24D','#5E39DB']);x.beginPath();x.ellipse(960,80,560,250,0,0,7);x.fill();
 x.fillStyle=hi([W,'#2FAF7A','#C9601A','#331A94']);x.fillRect(-900,0,2900,1400);
 for(let j=0;j<34;j++){const u=(t*.22+rnd(j))%1,a=rnd(j+50)*1300-100+wave(j,t,1.3,30),b=-1150+u*1150;x.globalAlpha=t<4.4?.9*(1-ph(t,4,.4)):t>7.4&&t<9.2?.95*ph(t,7.4,.3)*(1-ph(t,8.9,.3)):t>9.3?.5:0;if(x.globalAlpha>0){t>7.4&&t<9.2?(x.save(),x.translate(a,b),x.rotate(t*2+j),rr(-11,-6,22,12,6,j%2?YE:'#B3261E'==0?OR:'#8C2F12'),x.restore()):t>9.3?disc(a,-1100+rnd(j+9)*700,3,W):disc(a,b,6,W)}}x.globalAlpha=1;
 const xa=230,xb=760;
 // Kisten
 for(const q of[xa,xb])if(t<9.6){rr(q+62,-86,86,86,10,N);rr(q+54,-98,102,20,8,VI==0?N:'#22395A')}
 // Ballone
 const lift=ph(t,13.9,1.5)*150*(1-ph(t,15.4,.6)*.8)+(t>14?wave(0,t,2,8):0);
 const bookX=xb+104,gb=ph(t,13.35,.5),anchor=[mix(bookX,xb+64,gb),mix(-40,-262-lift,gb)];
 for(let j=0;j<12;j++){const u=(t-TB[j])/1;if(u<=0)continue;
  if(!(j==11&&t>17)){const v=u/2.3;if(v<1){const a=xa+105+wave(j,t,2.4,26)*v+(rnd(j)-.5)*180*v,b=-120-1300*Math.pow(v,1.25);line([[a,b+50],[a+wave(j,t,5,7),b+130]],3,N);ball(a,b,46*back(u/.35),CO[j])}}
  const e=E(u/.9),tx=mix(bookX,xb+64,gb)+CL[j][0]*.92,ty=mix(-440,-575-lift,gb)+CL[j][1]*.92,a=mix(xb+105,tx,e)+wave(j,t,1.8,6),b=mix(-120,ty,e)+wave(j*2,t,1.5,6);line([[a,b+50],anchor],3,N)}
 for(let j=0;j<12;j++){const u=(t-TB[j])/1;if(u<=0)continue;const e=E(u/.9),tx=mix(bookX,xb+64,gb)+CL[j][0]*.92,ty=mix(-440,-575-lift,gb)+CL[j][1]*.92,a=mix(xb+105,tx,e)+wave(j,t,1.8,6),b=mix(-120,ty,e)+wave(j*2,t,1.5,6);ball(a,b,46*back(u/.35),CO[j]);const ck=ph(t,14.0+j*.045,.2);if(ck>0)line([[a-15,b],[a-4,b+13],[a+17,b-14]].slice(0,ck>.5?3:2),9,CO[j]==W||CO[j]==YE?N:W)}
 // Heft als Anker
 if(t<13.6&&t>2.6&&t>9.6){}if(t>2.7&&t<13.7){rr(bookX-34,-52,68,52,6,W);rr(bookX-34,-52,14,52,6,G)}
 // Chefin am Tisch
 const bo=back((t-9.6)/.45)*(t>9.6);if(bo>0){x.save();x.translate(505,0);x.scale(1,bo);man({x:0,lean:0,dy:-46,hands:[[62,-128],[-62,-128]],b2:-1,mouth:t>14?12:4,look:t>11.8&&t<13.4?-26:t>13.5?2:-8+wave(0,t,2,6),talk:t>9.9&&t<11.5,hair:1,hc:'#5A2A17',body:OR,arm:'#FF9A66',arm2:'#D9581F',legs:N,shoe:N,skin:'#FFD0B0'},t);rr(-116,-118,232,24,8,CR);rr(-98,-94,196,94,6,'#E8C79A');x.restore()}
 // er
 const gr=ph(t,17.3,.5),wv=TB.findIndex((b,j)=>t>b+.15&&t<b+.6),up=wv>=0&&t<9.6;man({x:xa,lean:2,hands:up?[[xa+52,-268],[xa-34,-98]]:t>11.9&&t<13.4?[[xa+26,-196],[xa-40,-100]]:[[mix(xa+42,xa+60,gr),mix(-100,-250,gr)],[xa-34,-98]],mouth:gr>.5?12:t>11.6?-7:t>2.6?9:5,look:t>11.9&&t<13.4?-16+wave(0,t,3,12):0,brow:t>11.7&&gr<.5?-5:0,talk:(t>3.15&&t<4.5)||(t>12.2&&t<13),sweat:t>12&&t<13.6,hc:N,body:TU,arm:'#5BDCCE',arm2:'#0E9385',legs:N,shoe:W,skin:B},t);
 if(t>16.9){const v=E((t-16.9)/.8),a=mix(520,xa+62,v)+wave(1,t,2,5),b=mix(-700,-420,v);line([[a,b+50],[xa+60,-255]],3,N);ball(a,b,48,G)}
 // sie
 const wr=t>2.7&&t<9.6,hw=Math.sin(t*24)*7*(TB.some(b=>t>b&&t<b+.32)?1:0);man({x:xb,lean:wr?10:2,dy:-lift,f:[[xb-30+wave(0,t,3,lift*.1),-7-lift],[xb+30+wave(1,t,3,lift*.1),-7-lift+lift*.08]],hands:t>12?[[mix(bookX-10,xb+64,gb),mix(-90,-258-lift,gb)],[xb-44,-110-lift]]:wr?[[xb+66+hw,-128+hw*.3],[xb+34,-108]]:[[xb+48,-104],[xb-30,-100]],mouth:t>13.6?14:6,talk:(t>4.5&&t<5.9)||(t>14.2&&t<15.2),hair:2,hc:'#C2410C',body:PK,arm:'#FF8DBD',arm2:'#D93A7E',legs:BL,shoe:YE,skin:A,back:h=>{if(wr){rr(h[0]-8,h[1]-34,52,42,5,W)}},front:h=>{if(wr)line([[h[0]+2,h[1]-14],[h[0]+12,h[1]+12]],8,N)}},t);
 x.restore();
 // Text im Bild
 const nb=TB.filter(b=>t>b+.1).length,ca=t<9.4?1:0,ink=t>8.9?W:N;
 counter(235,565,String(nb),nb==1?'Erfolg':'Erfolge','0','notiert',.8,ink,ink,0,ca*(t<2.6?0:1));counter(845,565,String(nb),nb==1?'Erfolg':'Erfolge',String(nb),'notiert',.8,ink,ink,0,ca*(t<2.6?0:1));
 if(t>2.65&&t<9.55){const j=Math.max(0,nb-1);x.font='800 104px I';x.letterSpacing='-3px';x.textAlign='center';x.textBaseline='alphabetic';x.fillStyle=ink;x.fillText(MO[j],540,375);x.letterSpacing='0px';if(WO[j])chip(WO[j],540,440,44,W,N,back((t-TB[j]-.1)/.3))}
 bubble('Merke ich mir.',250,Y(-385),X(xa+20),Y(-285),env(t,3.15,4.6),N,W,42);bubble('Eine Zeile\nreicht.',700,Y(-420)-20,X(xb+10),Y(-285),env(t,4.55,6.1),W,N,42);
 bubble('«Was haben Sie dieses\nJahr alles gemacht?»',540,480,X(505),Y(-335),env(t,9.95,11.8),W,N,54);
 bubble('Ähm …',540,500,X(xa+22),Y(-285),env(t,12.2,13.3),N,W,66);bubble('Zwölf Sachen.',330,900,X(xb-16),Y(-270-lift),env(t,14.2,15.3),W,N,54);
 if(t<2.65)two(['Wer hat mehr','geleistet?'],345,116,t+1,0,2.45,N);
 if(t>15.8&&t<17.6)two(['Gleich viel geleistet.','Sie hat es notiert.'],330,92,t,15.8,17.4,W);
 if(t>17.6)two(['Schreib heute auf,','was dir gelungen ist.'],330,92,t,17.6,99,W);button(t,18.0)}
window.frame=frame;start();
