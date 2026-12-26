const NN='#0b1437',GG='#35e06a',END=25.8;const pp=(t,a,d)=>cl((t-a)/d),io=k=>{k=cl(k);return k*k*(3-2*k)},ou=k=>1-Math.pow(1-cl(k),3);
const T={b:3.2,c:5.4,d:10.3,e:13.9,f:17.3,g:21.8};const YR=10400,Z2=.105,Z3=.00186;
const PF=[[-1300,0],[-1190,250],[-1130,330],[-1040,820],[-930,980],[-800,1520],[-690,1600],[-500,2240],[-390,2300],[-180,2960],[-60,3060],[0,3300],[90,3080],[250,2820],[330,2560],[520,2200],[600,1900],[800,1450],[900,1120],[1060,760],[1140,420],[1300,0]];
const PF2=[[-1300,0],[-1040,700],[-820,960],[-700,1300],[-520,1420],[-420,1800],[-250,1750],[-60,2350],[120,2050],[60,1500],[260,1200],[180,700],[420,0]];
const SNOW=[[-390,2300],[-180,2960],[-60,3060],[0,3300],[90,3080],[250,2820],[330,2560],[210,2480],[150,2620],[60,2400],[-40,2560],[-130,2330],[-230,2480],[-300,2220]];
const HE={arm:'#ffb92e',arm2:'#e89a10',body:'#ffc93c',legs:'#2a3aa8',shoe:'#ffffff',hc:'#5a1f3d',skin:'#f2b48c',hair:2};
function st(t){// Zoom, Lage von Welt-Null, Boden, Höhe des Bergs
 const l2=Math.log(Z2),l3=Math.log(Z3);let lz=0,sx=1590,gy=1400,ms=1;
 if(t<T.c){const k=io(pp(t,T.b,1.6));sx=mix(1590,1530,k);lz=mix(0,-.06,k)}
 else if(t<T.d){const k=io(pp(t,T.c,2.7));lz=mix(-.06,l2,k);sx=mix(1530,560,Math.pow(k,.75));gy=mix(1400,1190,k)}
 else if(t<T.f){const k=io(pp(t,T.d,2.9));lz=mix(l2,l3,k);sx=mix(560,540-57200*Z3,k);gy=mix(1190,1120,k)}
 else{const k=io(pp(t,T.f,1.75));lz=mix(l3,-.12,k);sx=mix(540-57200*Z3,620,k);gy=mix(1120,1330,k);ms=mix(1,.036,io(pp(t,T.f+.2,1.1)))}
 return {z:Math.exp(lz),lz,sx,gy,ms}}
const poly=(P,X,Y)=>{x.beginPath();P.forEach((q,i)=>i?x.lineTo(X(q[0]),Y(q[1])):x.moveTo(X(q[0]),Y(q[1])));x.closePath()};
function cloud(a,b,s,f){x.fillStyle=f;for(const [u,v,r] of[[-60,8,34],[-18,-14,48],[36,-4,42],[76,12,28]])disc(a+u*s,b+v*s,r*s,f);rr(a-90*s,b+8*s,190*s,34*s,17*s,f)}
let LG;
function walkX(t){return t<19.4?0:Math.max(0,t-19.4)*235}
function draw(t){const {z,lz,sx,gy,ms}=st(t),k=cl(-lz/Math.abs(Math.log(Z3))),late=io(pp(t,T.f+.3,1.5)),fol=walkX(t)*.86*io(pp(t,19.4,1));const X=w=>sx+w*z-fol*z,Y=h=>gy-h*z;
 const bright=io(pp(t,T.c+.1,1.9));x.globalAlpha=1;let g=x.createLinearGradient(0,0,0,gy);g.addColorStop(0,col('#5a2a9c','#ff6f61',bright));g.addColorStop(.6,col('#a83f96','#ffa35f',bright));g.addColorStop(1,col('#ff8d6b','#ffe08a',bright));x.fillStyle=g;x.fillRect(0,0,1080,1920);
 // Sonne, Wolken, ferne Hügel
 const so=bright;disc(820,mix(1300,760,so)+mix(0,60,late),150,'rgba(255,240,190,.35)');disc(820,mix(1300,760,so)+mix(0,60,late),104,'#fff6d6');
 const cs=Math.exp(lz*.16);for(const [a,b,s] of[[160,700,1.3],[930,560,1],[420,900,.8],[700,1010,.55]])cloud(540+(a-540)*(.55+.45*cs)+t*6-fol*.12,mix(b+240,b,so),s*mix(.55,1,cs),'rgba(255,255,255,.62)');
 for(const [i,q] of['#f58a78','#c45f92'].entries()){x.fillStyle=q;x.globalAlpha=.55;x.beginPath();x.moveTo(0,1920);for(let a=0;a<=1080;a+=18)x.lineTo(a,gy-70+i*40-Math.abs(Math.sin((a+fol*(.12+i*.1))*.0062+i*1.3))*mix(70,130,cs));x.lineTo(1080,1920);x.fill()}x.globalAlpha=1;
 // Schild
 const sign=()=>{if(z<.03)return;  const sa=t<T.f?-800:-6,al=t<T.f?cl((z-.25)*4):late;if(al>0){x.save();x.globalAlpha=al;x.translate(X(sa),gy);x.scale(z,z);rr(-9,-210,18,214,6,'#8a5a34');rr(-176,-318,352,112,18,'#ffe7c4');x.lineWidth=7;x.strokeStyle='#8a5a34';x.beginPath();x.roundRect(-176,-318,352,112,18);x.stroke();x.fillStyle=NN;x.font='800 54px P';x.textAlign='center';x.textBaseline='middle';x.fillText('Jobwechsel',0,-260);x.restore()}}
 if(t>=T.f)sign();
 // Berg
 if(z>.004){const mX=w=>X(w*ms),mY=h=>Y(h*ms);poly(PF,mX,mY);x.fillStyle='#4a2f9e';x.fill();poly(PF2,mX,mY);x.fillStyle='#5f3fc0';x.fill();poly(SNOW,mX,mY);x.fillStyle='#ffffff';x.fill();
  if(z>.3&&ms>.9){x.globalAlpha=cl((z-.3)*3);for(let i=0;i<26;i++){const w=-1240+rnd(i)*760,mh=[...PF].reverse().find(q=>q[0]<=w)||PF[0],h=rnd(i+40)*Math.max(120,mh[1]*.9);line([[mX(w),mY(h)],[mX(w+40+rnd(i+9)*60),mY(h-30-rnd(i+3)*50)]],7,i%2?'#3a2384':'#7456d6')}x.globalAlpha=1}}
 // Boden und Gleis
 x.fillStyle='#1b1550';x.fillRect(0,gy,1080,1920-gy);g=x.createLinearGradient(0,gy,0,gy+260);g.addColorStop(0,'#3b2a86');g.addColorStop(1,'#1b1550');x.fillStyle=g;x.fillRect(0,gy,1080,260);
 const th=mix(20,30,k),gw=t>=T.e?X(1300*ms)+(X(28*YR)-X(1300*ms))*io(pp(t,T.e+.15,2.5)):0;
 const ti=120*z;if(ti>7){x.globalAlpha=cl((ti-7)/14);for(let a=((X(0)%ti)-ti);a<1100;a+=ti)rr(a-ti*.26,gy+6,ti*.52,26,5,'#5a48b8');x.globalAlpha=1}
 const xa=Math.max(-20,X(-17*YR)),xb=Math.min(1100,X(28*YR));rr(xa,gy-2,xb-xa,th*.62,8,'#8f86e0');if(X(-1300*ms)>-20)rr(xa,gy-2,Math.min(1100,X(-1300*ms))-xa,th*.62,8,'#cfd6ff');
 if(gw>X(1300*ms))rr(X(1300*ms),gy-2-mix(0,4,k),Math.min(1110,gw)-X(1300*ms),th*.62+mix(0,8,k),8,GG);
 // Monate, Jahre
 const mt=YR/12*z;if(mt>9&&t<T.f){x.globalAlpha=cl((mt-9)/20)*cl((.75-z)*4);for(let i=-12;i<=12;i++){const a=X(i*YR/12);if(a>-10&&a<1090)rr(a-3,gy+22,6,26,3,'#cfd6ff')}x.globalAlpha=1}
 const yt=YR*z;if(yt>13&&z<.09){x.globalAlpha=cl((yt-13)/6)*cl((.09-z)*40);for(let i=-17;i<=28;i++){const a=X(i*YR),d=(37+i)%10==0;if(a>-10&&a<1090)rr(a-(d?4:2.5),gy+26,d?8:5,d?44:24,3,i<=0?'#cfd6ff':'#8f86e0')}x.globalAlpha=1}
 const la=cl((-lz-5.1)/.9);if(la>0&&t<T.f+.6){x.globalAlpha=la;x.fillStyle='#fff';x.font='700 40px I';x.textAlign='center';x.textBaseline='alphabetic';for(const a of[20,30,40,50,65])x.fillText(a,cl(X((a-37)*YR),50,1030),gy+118);x.font='600 28px I';x.fillStyle='#cfd6ff';x.fillText('Alter. Beispiel: heute 37 Jahre alt.',540,gy+172);
  // Punkt: Jobwechsel
  const a=X(0),pu=back(pp(t,T.d+2.5,.45));if(pu>0){disc(a,gy+7,20*pu,'#fff');disc(a,gy+7,13*pu,'#4a2f9e');x.save();x.translate(a,gy-44);x.scale(pu,pu);line([[0,0],[0,-70]],5,'#fff');rr(-152,-150,304,84,42,'#fff');x.fillStyle=NN;x.font='800 42px P';x.textBaseline='middle';x.fillText('Jobwechsel',0,-106);x.restore()}x.globalAlpha=1}
 // Klammer: ein paar Monate
 const kb=back(pp(t,T.c+1.9,.45))*(1-pp(t,T.d+.2,.35));if(kb>0){const a=X(-1300),b=X(1300);x.globalAlpha=cl(kb);line([[a,gy+66],[a,gy+92],[b,gy+92],[b,gy+66]],7,'#fff');x.fillStyle='#fff';x.font='800 54px P';x.textAlign='center';x.textBaseline='alphabetic';x.fillText('Jobwechsel',(a+b)/2,gy+160);x.globalAlpha=1}
 // Zahl
 if(t>T.e+.1&&t<T.f+.25){const n=Math.round(28*io(pp(t,T.e+.15,2.5)));x.globalAlpha=1-pp(t,T.f,.25);x.font='800 250px P';x.letterSpacing='-10px';x.textAlign='center';x.textBaseline='alphabetic';x.fillStyle=NN;x.fillText(n,770,gy-235);x.letterSpacing='-1px';x.font='800 60px P';x.fillText('Jahre',770,gy-160);x.letterSpacing='0px';x.globalAlpha=1}
 if(t<T.f)sign();
 // Figur
 const fs=Math.max(z,.0)*mix(1,1.0,late);if(z>.03){let a=-1215,dy=0,o={...HE,brow:-5,mouth:-4,look:3};const tr=Math.sin(t*2.6)*2;o.hands=[[36,-102+tr],[-26,-98-tr]];
  if(t<T.c){const q=io(pp(t,3.25,.7));a=-1215-95*q;o.lean=2-12*q;if(q>0&&q<1){const ph=q*7;o.f=[[-26+Math.sin(ph)*20,-7-Math.max(0,Math.cos(ph))*14],[26-Math.sin(ph)*20,-7]]}const u=io(pp(t,.5,.5))*(1-q);o.hands=[[mix(36,62,u),mix(-102,-196,u)],[-26,-98]];if(t>3.9)o.hands=[[24,-250],[-26,-98]]}else{a=-1310;o.lean=-10;o.hands=[[24,-250],[-26,-98]]}
  if(t>T.f){o.brow=-2;o.mouth=9;o.lean=2;const s0=-330;const w=walkX(t);a=s0+w;const ph=a*.075;if(t>19.4){o.f=[[-26+Math.sin(ph)*34,-7-Math.max(0,Math.cos(ph))*20],[26-Math.sin(ph)*34,-7-Math.max(0,-Math.cos(ph))*20]];const v=Math.sin(ph)*32;o.hands=[[20-v,-112],[-10+v,-112]]}else o.hands=[[36,-102+tr],[-26,-98-tr]];
   const j=pp(a,-150,300);if(j>0&&j<1){dy=-Math.sin(j*Math.PI)*190;o.f=[[-40,-34],[36,-42]];o.hands=[[70,-206],[-64,-200]]}}
  x.save();x.translate(X(a),gy+(dy*z));x.scale(fs,fs);man({x:0,look:3,...o},t);x.restore();
  }
 // Steinchen
 if(t<T.c)for(let i=0;i<5;i++){const s=.7+i*.93,q=t-s;if(q>0&&q<1){const a=X(-760+i*30-q*330),b=Y(0)-820+q*q*820;if(b<gy-6)disc(a,b,8+i%3*4,'#2f1c70')}}
 if(z>.5&&t<T.c)for(let i=0;i<8;i++){const u=((t*.55+rnd(i))%1);x.globalAlpha=.4*Math.sin(u*Math.PI);line([[1180-u*1500,760+rnd(i+7)*560],[1180-u*1500+110,760+rnd(i+7)*560]],4,'#fff')}x.globalAlpha=1;
 // Tempolinien beim Zoomen
 const v=Math.abs(st(t+.03).lz-st(t-.03).lz)/.06;if(v>1.2){x.globalAlpha=cl((v-1.2)/3)*.4;for(let i=0;i<20;i++){const a=rnd(i)*6.28,r=520+rnd(i+30)*380,l=50+v*22;line([[540+Math.cos(a)*r,960+Math.sin(a)*r*1.3],[540+Math.cos(a)*(r+l),960+Math.sin(a)*(r+l)*1.3]],4,'#fff')}x.globalAlpha=1}
 tx(t,0,3.1,['So sieht ein','Jobwechsel aus.'],390,112,'#fff');tx(t,3.35,5.6,['Von ganz nah.'],390,124,'#fff');tx(t,7.15,10.35,['Oft sind es','ein paar Monate.'],390,112,NN);tx(t,10.75,13.75,['Und das ist dein','Arbeitsleben.'],390,112,NN);tx(t,14.0,17.2,['So viel kommt','noch danach.'],390,112,NN);tx(t,18.5,21.6,['Der erste Schritt','ist klein.'],390,112,NN);tx(t,21.85,99,['Such heute eine Stelle,','die zu dir passt.'],390,92,NN);
 const b=back(pp(t,22.9,.45));if(t>22.9){x.save();x.translate(540,1492);x.scale(b,b);rr(-440,-48,880,112,56,'#1fb04e');rr(-440,-56,880,112,56,GG);x.drawImage(LG,-404,-36,72,72);x.fillStyle=NN;x.font='700 40px P';x.letterSpacing='-1px';x.textAlign='left';x.textBaseline='middle';x.fillText('Gleiswechsel: Link in der Bio',-308,3);x.restore()}}
function tx(t,a,b,ls,y,size,cc){if(t<a-.01||t>b+.2)return;const f=1-pp(t,b,.2);x.save();x.font=`800 ${size}px P`;x.letterSpacing=(-.045*size)+'px';x.textAlign='left';x.textBaseline='alphabetic';let k=0;ls.forEach((l,i)=>{let u=(1080-x.measureText(l).width)/2;for(const w of l.split(' ')){const q=a===0?1:ou((t-a-k++*.06)/.36);x.globalAlpha=q*f;x.fillStyle=cc;x.fillText(w,u,y+i*size*1.05+(1-q)*40);u+=x.measureText(w+' ').width}});x.restore()}
const ready=(async()=>{await Promise.all(['800 40px P','700 40px P','600 40px I','700 40px I'].map(f=>document.fonts.load(f)));const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent((await(await fetch('logo.svg')).text()).replace('<svg','<svg width="160" height="160"'));await i.decode();LG=i;return 1})();
const shot=(t,q=.94)=>{draw(t);return c.toDataURL('image/jpeg',q).slice(23)};
