// Der Schneeball: 200 Franken im Monat. 25.0 s
const NN='#0b1437',GG='#35e06a',END=25.0;const pp=(t,a,d)=>cl((t-a)/d),io=k=>{k=cl(k);return k*k*(3-2*k)},ou=k=>1-Math.pow(1-cl(k),3);
const T0=3.2,T1=12.6,UP=16.3,UPD=1.3,X0=2.6,LEN=170,FX=1.0;
// Hang: Höhe (nach unten positiv) aus der Steigung aufsummiert
const GR=[];{let y=0;for(let i=0;i<=2600;i++){const w=i/10-20;const s=.40*io((w-2.2)/7)*(1-io((w-138)/36))+.05*Math.sin(w*.33)*io((w-10)/10)*(1-io((w-130)/20));GR.push(y);y+=s*.1}}
const gy=w=>{const i=cl((w+20)*10,0,2598),a=Math.floor(i);return mix(GR[a],GR[a+1],i-a)},sl=w=>(gy(w+.2)-gy(w-.2))/.4;
const NS=600,PX=[0];for(let i=1;i<=NS;i++){const u=i/NS,v=u<.8?Math.pow(u/.8,1.25):Math.pow(1-(u-.8)/.2,.8);PX.push(PX[i-1]+(v||0))}for(let i=0;i<=NS;i++)PX[i]*=LEN/PX[NS]||1;{const m=PX[NS];for(let i=0;i<=NS;i++)PX[i]*=LEN/m}
const R0=.12,R1=9,rad=u=>R0*Math.pow(R1/R0,u),scr=u=>38+282*u;
const TH=[0];for(let i=1;i<=NS;i++)TH.push(TH[i-1]+(PX[i]-PX[i-1])/rad(i/NS));
const at=(A,u)=>{const i=cl(u)*NS,a=Math.min(NS-1,Math.floor(i));return mix(A[a],A[a+1],i-a)};
const uOf=t=>cl((t-T0)/(T1-T0));
// Sachen, die mitrollen: [u, Zeichner, Grösse]
const IT=[[.30,'muenze',1.2],[.38,'velo',1.35],[.47,'koffer',1.3],[.55,'buch',1.5],[.62,'zelt',1.6],[.69,'gitarre',1.7],[.75,'schirm',2.0],[.81,'ski',2.2],[.87,'koffer2',2.4]];
function item(n){x.lineJoin='round';switch(n){
 case'muenze':disc(0,-.5,.5,'#e8a800');disc(0,-.5,.38,YE);break;
 case'velo':for(const a of[-.55,.55]){x.lineWidth=.09;x.strokeStyle=NN;x.beginPath();x.arc(a,-.36,.34,0,7);x.stroke()}line([[-.55,-.36],[-.2,-.95],[.36,-.95],[0,-.36],[-.55,-.36]],.1,'#ff5a4e');line([[0,-.36],[-.22,-1.06]],.09,'#ff5a4e');line([[.55,-.36],[.34,-1.15],[.55,-1.18]],.09,'#ff5a4e');line([[-.36,-1.08],[-.1,-1.08]],.12,NN);break;
 case'koffer':case'koffer2':{const k=n=='koffer'?['#ff7a3d','#c94f1a']:['#17c3b2','#0e8d80'];rr(-.6,-1.0,1.2,.95,.16,k[0]);rr(-.36,-1.0,.12,.95,0,k[1]);rr(.24,-1.0,.12,.95,0,k[1]);x.lineWidth=.1;x.strokeStyle=k[1];x.beginPath();x.arc(0,-1,.22,Math.PI,0);x.stroke();break}
 case'buch':rr(-.5,-.9,1,.24,.05,'#6b3df5');rr(-.42,-.62,1,.24,.05,YE);rr(-.55,-.34,1.05,.3,.05,'#ff5fa2');break;
 case'zelt':x.fillStyle='#ffc93c';x.beginPath();x.moveTo(-.95,0);x.lineTo(0,-1.2);x.lineTo(.95,0);x.fill();x.fillStyle='#d18a00';x.beginPath();x.moveTo(-.28,0);x.lineTo(0,-.8);x.lineTo(.28,0);x.fill();break;
 case'gitarre':disc(0,-.38,.38,'#b8642b');disc(0,-.88,.27,'#b8642b');disc(0,-.55,.13,NN);rr(-.06,-1.95,.12,1.2,.03,'#5a2f14');rr(-.12,-2.1,.24,.24,.05,'#5a2f14');break;
 case'schirm':rr(-.04,-1.6,.08,1.6,.02,'#fff');x.fillStyle='#ff5a4e';x.beginPath();x.arc(0,-1.3,.9,Math.PI,0);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(-.32,-1.3);x.quadraticCurveTo(-.3,-2,0,-2.2);x.quadraticCurveTo(.3,-2,.32,-1.3);x.fill();break;
 case'ski':line([[-.25,0],[-.25,-1.9],[-.1,-2.1]],.14,'#2a4bff');line([[.2,0],[.2,-1.9],[.35,-2.1]],.14,'#ff5fa2');break}}
const cowP=X0+LEN+R1+3.6;
function cow(t){const up=io(pp(t,T1-.2,.4)),ch=Math.sin(t*9)*.05;x.fillStyle='#fff';for(const a of[-1.0,-.7,.6,.9])rr(a-.11,-.9,.22,.9,.06,'#6a3a22');rr(-1.25,-2.0,2.5,1.25,.45,'#8a4f2e');x.fillStyle='#fff';disc(-.35,-1.5,.36,'#fff3dc');disc(.55,-1.2,.26,'#fff3dc');line([[1.2,-1.75],[1.5,-1.3+Math.sin(t*3)*.1]],.09,'#6a3a22');
 x.save();x.translate(-1.25,-1.85);x.rotate(mix(-.75,.12,up));rr(-.95,-.42,1.1,.7,.28,'#8a4f2e');rr(-1.12,-.22,.5,.52,.2,'#ffd3c2');disc(-1.0,.02,.05,NN);disc(-.45,-.2,.15,'#fff');disc(-.5-.02*up,-.2-.03*up,.085,NN);line([[-.1,-.42],[-.25,-.78]],.12,'#fff3dc');line([[.1,-.4],[.12,-.78]],.12,'#fff3dc');if(up>.5&&pp(t,T1,.1))line([[-.98,.18+ch*.0],[-.74,.18]],.05,NN);x.restore();rr(-1.32,-1.45+Math.abs(Math.sin(t*7))*.04*(1-pp(t,T1+1,.6)),.36,.38,.08,YE)}
function pine(X,Y,s,f,f2){for(const [a,h] of[[.95,0],[.75,.85],[.52,1.6]]){x.fillStyle=f;x.beginPath();x.moveTo(X-a*s,Y-(h+.3)*s);x.lineTo(X,Y-(h+1.75)*s);x.lineTo(X+a*s,Y-(h+.3)*s);x.fill();if(h>1){x.fillStyle=f2;x.beginPath();x.moveTo(X-a*s*.42,Y-(h+1.14)*s);x.lineTo(X,Y-(h+1.75)*s);x.lineTo(X+a*s*.42,Y-(h+1.14)*s);x.fill()}}rr(X-.12*s,Y-.35*s,.24*s,.4*s,0,'#5a3a63')}
function house(X,Y,s,w,f,ro){rr(X-w/2*s,Y-3.4*s,w*s,3.6*s,0,f);x.fillStyle=ro;x.beginPath();x.moveTo(X-(w/2+.7)*s,Y-3.2*s);x.lineTo(X,Y-6*s);x.lineTo(X+(w/2+.7)*s,Y-3.2*s);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(X-(w/2+.8)*s,Y-3.5*s);x.lineTo(X,Y-6.6*s);x.lineTo(X+(w/2+.8)*s,Y-3.5*s);x.lineTo(X+(w/2+.6)*s,Y-3.9*s);x.lineTo(X,Y-6.1*s);x.lineTo(X-(w/2+.6)*s,Y-3.9*s);x.fill();for(const a of[-1,1])rr(X+(a*w*.25-.5)*s,Y-2.4*s,1*s,1.05*s,.08*s,'#ffe08a')}
const HE={arm:'#ffb92e',arm2:'#e89a10',body:'#ffc93c',legs:'#2a3aa8',shoe:'#ffffff',hc:'#2b1b3d',skin:'#b9744f',hair:1};
function camera(t){// Weltpunkt, Zoom, Schirmpunkt
 const u=uOf(t),w=X0+at(PX,u),R=rad(u),z=scr(u)/R;const A={w:1.0,h:gy(1)-1.0,z:285,sx:500,sy:1120},Bb={w,h:gy(w)-R,z,sx:mix(470,430,u),sy:mix(1230,1120,u)};
 const mixc=(a,b,k)=>{const o={sx:mix(a.sx,b.sx,k),sy:mix(a.sy,b.sy,k),z:Math.exp(mix(Math.log(a.z),Math.log(b.z),k))};o.w=mix(a.w,b.w,k);o.h=mix(a.h,b.h,k);return o};
 if(t<UP)return mixc(A,Bb,io(pp(t,T0-.1,1.0)));
 const k=io(pp(t,UP,UPD)),F={w:1.0,h:gy(1)-1.0,z:300,sx:500,sy:1110};// Rückflug: am Hang entlang, Zoom läuft nach
 const o={sx:mix(Bb.sx,F.sx,k),sy:mix(Bb.sy,F.sy,k)};o.w=mix(Bb.w,F.w,1-Math.pow(1-k,2.6));o.z=Math.exp(mix(Math.log(Bb.z),Math.log(F.z),Math.pow(k,1.9)));o.h=mix(gy(o.w)-mix(R,1,k),F.h,Math.pow(k,5));return o}
function speech(t,a){const k=back(pp(t,a,.4));if(t<=a)return;x.save();x.translate(560,800);x.scale(k,k);x.translate(-560,-800);x.fillStyle='#fff';x.beginPath();x.moveTo(556,812);x.lineTo(640,756);x.lineTo(700,756);x.fill();rr(150,560,780,206,44,'#fff');x.fillStyle=NN;x.font='800 60px P';x.letterSpacing='-2px';x.textAlign='center';x.textBaseline='middle';x.fillText('Ich möchte über',540,628);x.fillText('meinen Lohn reden.',540,698);x.restore()}
function txt(t,a,b,ls,y,size,ink){if(t<a-.01||t>b+.2)return;const f=1-pp(t,b,.2);x.save();x.font=`800 ${size}px P`;x.letterSpacing=(-.045*size)+'px';x.textAlign='left';x.textBaseline='alphabetic';let k=0;ls.forEach((l,i)=>{let X=(1080-x.measureText(l).width)/2;for(const w of l.split(' ')){const q=a===0?1:ou((t-a-k++*.06)/.36);x.globalAlpha=q*f;x.fillStyle=ink;x.fillText(w,X,y+i*size*1.05+(1-q)*40);X+=x.measureText(w+' ').width}});x.restore()}
const chf=n=>'CHF '+String(n).replace(/(\d)(?=(\d{3})+$)/g,"$1’");
let LG;
function draw(t){const C=camera(t),z=C.z,X=w=>C.sx+(w-C.w)*z,Y=h=>C.sy+(h-C.h)*z;const u=uOf(t),bw=X0+at(PX,u),R=rad(u),th=at(TH,u);x.globalAlpha=1;
 let g=x.createLinearGradient(0,0,0,1500);g.addColorStop(0,'#5b8cff');g.addColorStop(.6,'#a9c8ff');g.addColorStop(1,'#ffd9e6');x.fillStyle=g;x.fillRect(0,0,1080,1920);disc(900,890,140,'rgba(255,247,214,.5)');disc(900,890,100,'#fff7d6');
 // ferne Berge
 const pk=C.w*5;for(const [i,q] of['#93a9ee','#7a92e4'].entries()){x.fillStyle=q;x.beginPath();x.moveTo(0,1920);const o=pk*(.35+i*.3);for(let a=0;a<=1080;a+=12){const v=(a+o)*.004+i*2;const tri=Math.abs(((v*.63)%1+1)%1-.5)*2,tr2=Math.abs(((v*1.7+.3)%1+1)%1-.5)*2;x.lineTo(a,1090+i*110-tri*(300-i*70)-tr2*60)}x.lineTo(1080,1920);x.fill()}
 // Tannen hinten
 const w0=C.w-C.sx/z-6,w1=C.w+(1080-C.sx)/z+6;const step=z>120?3.1:z>60?4.2:7;for(let i=Math.floor(w0/step);i<=w1/step;i++){const s=(.9+rnd(i)*.9)*(z>120?1:z>60?1.3:1.9),w=i*step+rnd(i+7)*2;if(w>-.8&&w<4)continue;if(w>X0+LEN-14&&w<X0+LEN+34)continue;pine(X(w),Y(gy(w))-.35*z,Math.min(s*z,112+rnd(i)*36),'#3f5fc4','#dfe8ff')}
 for(const [w,s,ww,f,r] of[[-7,1.25,6,'#ffb27a','#a8443a'],[2.5,1.5,7,'#ffe1a8','#8a4b9a'],[24,1.35,6,'#ff9d9d','#4a56b8'],[33,1.2,6,'#ffd27a','#a8443a']]){const q=X0+LEN+w;if(X(q)>-500&&X(q)<1600&&z<70)house(X(q),Y(gy(q))-.8*z,z*s,ww,f,r)}
 // Sachen am Ball, der Schnee deckt sie unten zu
 const ball=()=>{const hop=Math.abs(Math.sin(at(PX,u)*.33+.6))*.10*R*io((u-.05)*6)*(1-io((u-.8)*8)),sq=1-.06*Math.sin(cl((t-T1+.1)/.35)*Math.PI),a=X(bw),b=Y(gy(bw)-R-hop),r=R*z;x.save();x.translate(a,b+r);x.scale(2-sq,sq);x.translate(0,-r);return {a,b,r}};
 if(t>=T0-.02&&t<UP+UPD){const {r}=ball();x.save();x.rotate(th);for(const [ui,n,s] of IT){if(u<ui)continue;const al=Math.PI/2-at(TH,ui)+Math.atan(sl(X0+at(PX,ui)));const gr=1+.9*io((u-ui)*3);x.save();x.rotate(al);x.translate(r*.93,0);x.rotate(Math.PI/2);x.scale(z*s*gr*.95,z*s*gr*.95);item(n);x.restore()}x.restore();x.restore()}
 // Schnee
 x.fillStyle='#fff';x.beginPath();x.moveTo(-10,1930);for(let a=-10;a<=1090;a+=10)x.lineTo(a,Y(gy(C.w+(a-C.sx)/z)));x.lineTo(1090,1930);x.fill();
 x.fillStyle='#dbe6ff';x.beginPath();x.moveTo(-10,1930);for(let a=-10;a<=1090;a+=10){const w=C.w+(a-C.sx)/z;x.lineTo(a,Y(gy(w))+(.55+.12*Math.sin(w*1.3))*z*Math.pow(300/z,.55))}x.lineTo(1090,1930);x.fill();
 const ds=z>150?.9:z>60?2.4:6;for(let i=Math.floor(w0/ds);i<=w1/ds;i++){const w=(i+rnd(i+3)*.8)*ds,d=(1+rnd(i+11)*2.2)*ds;const a=X(w),b=Y(gy(w)+d);x.save();x.translate(a,b);x.rotate(Math.atan(sl(w)));rr(0,0,(.4+rnd(i)*.7)*ds*z,Math.max(5,.05*ds*z),4,i%2?'#c3d4fb':'#fff');x.restore()}
 // Spur
 if(t>T0&&t<UP+UPD){x.lineWidth=Math.max(6,R*.5*z);x.strokeStyle='#c3d4fb';x.lineCap='round';x.beginPath();let f=1;for(let i=0;i<=80;i++){const w=mix(Math.max(X0,w0),bw,i/80);if(bw<w0)break;const a=X(w),b=Y(gy(w))+x.lineWidth*.42;f?x.moveTo(a,b):x.lineTo(a,b);f=0}x.stroke()}
 // Sachen, die noch im Schnee stehen
 for(const [ui,n,s] of IT){if(u>=ui||t>UP)continue;const w=X0+at(PX,ui),a=X(w);if(a<-300||a>1500)continue;x.save();x.translate(a,Y(gy(w))+.05*z);x.rotate(Math.atan(sl(w)));x.scale(z*s,z*s);item(n);x.restore()}
 if(X(cowP)<1400&&X(cowP)>-300){x.save();x.translate(X(cowP),Y(gy(cowP))+.1*z);x.scale(z*1.5,z*1.5);cow(t);x.restore()}
 // Figur
 const late=t>UP+.3;if(X(FX)>-400&&X(FX)<1500&&z>90){const s=z/140;x.save();x.translate(X(FX),Y(gy(FX))+6);x.scale(s,s);
  if(!late){const tw=t<2.6?Math.abs(Math.sin(t*Math.PI/.65)):0,hb=t<2.6?Math.pow(1-tw,3)*9:0;const dr=pp(t,2.75,.4),hold=1-io(pp(t,2.7,.25)),ro=pp(t,2.95,.35);man({x:0,lean:mix(2,14,io(pp(t,2.7,.4))),hands:[[mix(66,78,1-hold),mix(-168,-120,1-hold)+hb],[-34,-108]],look:3,mouth:t<2.7?-1:3,brow:t<2.4?-4:0,...HE},t);if(t<T0-.02){const h=[mix(74,(X0-FX)*140-0,io(ro)),mix(-196,-.12*140,Math.pow(dr,2))-tw*62+hb];disc(h[0],h[1],17,'#fff');x.lineWidth=3;x.strokeStyle='#8fa9e8';x.beginPath();x.arc(h[0],h[1],17,0,7);x.stroke()}}
  else{const sp=t>18.1&&t<20.3,go=io(pp(t,20.5,.4));man({x:0,lean:mix(4,8,go),hands:[sp?[70,-150+Math.sin(t*7)*12]:[mix(54,92,go),mix(-120,-226,go)],[-34,-108]],look:4,mouth:mix(4,9,go),talk:sp,...HE},t)}x.restore()}
 // Ball
 if(t>=T0-.02&&t<UP+UPD){const {a,b,r}=ball();
  disc(0,0,r,'#fff');x.save();x.beginPath();x.arc(0,0,r,0,7);x.clip();disc(-r*.16,-r*.2,r*1.0,'#fff');x.fillStyle='#c9d8ff';x.beginPath();x.arc(0,0,r*1.01,0,2*Math.PI);x.moveTo(-r*.2+r*1.02,-r*.24);x.arc(-r*.2,-r*.24,r*1.02,0,2*Math.PI,true);x.fill('evenodd');x.rotate(th);for(let i=0;i<9;i++){const q=rnd(i)*6.28,d=(.25+rnd(i+5)*.6)*r;x.save();x.rotate(q);x.lineWidth=Math.max(3,r*.03);x.strokeStyle='#b3c6f7';x.lineCap='round';x.beginPath();x.arc(d*.3,0,d,0,.5+rnd(i+9)*.5);x.stroke();x.restore()}x.restore();
  x.lineWidth=Math.max(3,r*.018);x.strokeStyle='#8fa9e8';x.beginPath();x.arc(0,0,r,0,7);x.stroke();x.restore();
  const v=(at(PX,Math.min(1,u+.004))-at(PX,Math.max(0,u-.004)));if(v>.02&&t>T0+.4)for(let i=0;i<22;i++){const q=(t*2.6+rnd(i))%1,s=r*(.05+.09*rnd(i+5))*(1-q);disc(a-r*.3-q*r*(1.2+rnd(i+2)),b+r-q*(1-q)*r*(1.6+2*rnd(i+8)),s,'#fff')}}
 // Text
 const sh=(a,h)=>{if(a<=0)return;const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,`rgba(91,140,255,${a})`);q.addColorStop(1,'rgba(91,140,255,0)');x.fillStyle=q;x.fillRect(0,0,1080,h)};
 txt(t,0,3.1,['200 Franken mehr.','Klingt nach wenig.'],330,106,NN);txt(t,3.35,5.7,['Pro Monat.','Jahr für Jahr.'],330,116,NN);
 const ca=io(pp(t,5.95,.3))*(1-pp(t,UP-.05,.2));if(ca>0){const yr=Math.max(1,Math.min(20,Math.round(1+19*Math.pow(pp(t,6.3,T1-6.35),1.15)))),fin=t>T1-.1,pu=1+.08*Math.sin(cl((t-T1)/.3)*Math.PI);x.save();x.globalAlpha=ca;x.textAlign='center';x.textBaseline='alphabetic';x.fillStyle=NN;x.font='800 62px P';x.letterSpacing='-2px';x.fillText(yr==1?'Nach 1 Jahr':`Nach ${yr} Jahren`,540,300);x.translate(540,430);x.scale(pu,pu);x.font='800 150px P';x.letterSpacing='-7px';x.fillText(chf(yr*2400),0,0);x.restore();x.save();x.globalAlpha=ca;x.fillStyle=NN;x.textAlign='center';x.font='600 30px I';x.fillText('Rechenbeispiel: CHF 200 brutto × 12 Monate,',540,496);x.fillText('ohne Zins und Teuerung.',540,536);x.restore()}
 if(t>UP+.6){txt(t,17.0,19.9,['Alles begann','mit einem Satz.'],330,112,NN);speech(t,18.0);txt(t,20.2,99,['Sag ihn','dieses Jahr.'],330,120,NN)}
 const b=back(pp(t,21.3,.45));if(t>21.3){x.save();x.translate(540,1492);x.scale(b,b);rr(-440,-48,880,112,56,'#1fb04e');rr(-440,-56,880,112,56,GG);if(LG)x.drawImage(LG,-404,-36,72,72);x.fillStyle=NN;x.font='700 40px P';x.letterSpacing='-1px';x.textAlign='left';x.textBaseline='middle';x.fillText('Gleiswechsel: Link in der Bio',-308,3);x.restore()}}
const ready=(async()=>{await Promise.all(['800 40px P','700 40px P','600 40px I','700 40px I'].map(f=>document.fonts.load(f)));const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent((await(await fetch('logo.svg')).text()).replace('<svg','<svg width="160" height="160"'));await i.decode();LG=i;return 1})();
const shot=(t,q=.94)=>{draw(t);return c.toDataURL('image/jpeg',q).slice(23)};
