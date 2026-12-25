// t180 Achtundneunzig. Reine Funktion der Zeit: frame(t). Palette: Variante B, Apricot nur für die Menschen.
const N='#0B1A2E',W='#FFFFFF',L='#EEF2F6',M='#A9BCD0',G='#39E06A',S='#4D5F78',R='#33465F',D='#24364F',A='#FFB38A',PIT='#CBD6E2';
const c=document.getElementById('c'),x=c.getContext('2d'),cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,k)=>a+(b-a)*k;
const E=k=>{k=cl(k);return k*k*(3-2*k)},ph=(t,a,d)=>E((t-a)/d),back=k=>{k=cl(k);const q=k-1;return 1+2.7*q*q*q+1.7*q*q},rnd=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),col=(a,b,k)=>{const p=hex(a),q=hex(b);return `rgb(${p.map((v,i)=>Math.round(mix(v,q[i],k)))})`};
// Kamera: [t, Trennlinie, BodenA, MassA, MitteA, ZählerA, BodenB, MassB, MitteB, ZählerB]
const K=[[0,1030,850,1,540,600,1500,1,540,1180],[4.7,1030,850,1,540,600,1500,1,540,1180],[5.2,440,395,.55,540,150,1130,1.42,395,600],[8.9,440,395,.55,540,150,1130,1.42,560,600],[9.3,1520,1130,1.3,470,400,1840,.8,540,1600],[11.7,1520,1130,1.3,470,400,1840,.8,540,1600],[12.1,430,390,.55,540,150,1130,1.36,420,600],[13.0,430,390,.55,540,150,1130,1.36,420,600],[14.6,430,390,.55,540,150,1130,1.36,680,600],[15.0,430,390,.55,540,150,1130,1.36,680,600],[15.6,880,795,.82,540,515,1235,.82,540,950],[30,880,795,.82,540,515,1235,.82,540,950]];
function cam(t){let i=0;while(t>K[i+1][0])i++;const a=K[i],b=K[i+1],k=E((t-a[0])/(b[0]-a[0]));return a.map((v,j)=>mix(v,b[j],k))}
// Würfe
const TP=[[0,0],[1.0,1],[2.3,2],[4.3,5],[5.4,10],[7.4,30],[9.2,62],[11.0,98],[99,98]];
const cnt=t=>{let i=0;while(t>TP[i+1][0])i++;const a=TP[i],b=TP[i+1];return mix(a[1],b[1],(t-a[0])/(b[0]-a[0]))};
const tk=n=>{let i=0;while(TP[i+1][1]<n)i++;const a=TP[i],b=TP[i+1];return mix(a[0],b[0],(n-a[1])/(b[1]-a[1]))};
const PH=[0];for(let i=1;i<1400;i++){const t=i/60;PH.push(PH[i-1]+Math.min((cnt(t)-cnt(t-1/60))*60,5.2)/60)}
const phase=t=>PH[Math.min(1399,Math.round(t*60))];
function line(p,w,s){x.lineWidth=w;x.strokeStyle=s;x.lineCap=x.lineJoin='round';x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke()}
function limb(a,b,l1,l2,bend,w,s){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);const m=l1+l2-.5;if(d>m){dx*=m/d;dy*=m/d;d=m;b=[a[0]+dx,a[1]+dy]}
 const k=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-k*k))*bend,j=[a[0]+dx/d*k-dy/d*h,a[1]+dy/d*k+dx/d*h];
 x.lineWidth=w;x.strokeStyle=s;x.lineCap='round';x.beginPath();x.moveTo(...a);x.quadraticCurveTo(j[0]*1.25-(a[0]+b[0])*.125,j[1]*1.25-(a[1]+b[1])*.125,...b);x.stroke();return b}
const disc=(a,b,r,f)=>{x.fillStyle=f;x.beginPath();x.arc(a,b,r,0,7);x.fill()};
const rr=(a,b,w,h,r,f)=>{x.fillStyle=f;x.beginPath();x.roundRect(a,b,w,h,r);x.fill()};
function plane(a,b,ro,s,dark,sc=1){x.save();x.translate(a,b);x.rotate(ro);x.scale(s*sc,s);x.lineJoin='round';x.lineWidth=3.2/s*s;x.strokeStyle=N;
 x.fillStyle=M;x.beginPath();x.moveTo(44,0);x.lineTo(-34,6);x.lineTo(-22,24);x.closePath();x.fill();x.stroke();
 x.fillStyle=W;x.beginPath();x.moveTo(44,0);x.lineTo(-40,-22);x.lineTo(-28,4);x.closePath();x.fill();x.stroke();x.restore()}
// Figur: p = {x,lean,hy,hands:[[x,y],[x,y]],look,mouth,tired,hair,body,legs}
function man(p,t){const q=p.tired||0,hip=[p.x-4*q,-92+16*q+(p.dy||0)],sh=[p.x+p.lean+16*q,-172+30*q+(p.dy||0)],hd=[sh[0]+6+14*q,sh[1]-56+12*q];
 const f=[[p.x-30,-7+(p.dy||0)],[p.x+30,-7+(p.dy||0)]];
 limb(hip,f[0],50,50,-1,25,p.legs);limb(hip,f[1],50,50,-1,25,p.legs);for(const o of f){rr(o[0]-14,o[1]-10,44,18,9,p.shoe)}
 const h2=limb([sh[0]-6,sh[1]+6],p.hands[1],46,48,p.b2||1,21,p.arm2);disc(...h2,13,A);
 line([hip,[sh[0],sh[1]+10]],60,p.body);
 if(p.back)p.back(h2);
 if(p.hair==1){disc(hd[0]-24,hd[1]-34,19,p.hc)}
 disc(...hd,41,A);x.fillStyle=p.hc;x.beginPath();x.arc(hd[0],hd[1],43,Math.PI*.93,Math.PI*1.86);x.quadraticCurveTo(hd[0]+6,hd[1]-20,hd[0]-20,hd[1]-10);x.quadraticCurveTo(hd[0]-28,hd[1]+4,hd[0]-42,hd[1]+8);x.fill();
 const bl=(t*1.0+p.x*.01)%2.7<.12?.12:1,ex=hd[0]+10+(p.look||0);for(const e of[0,21]){x.fillStyle=N;x.beginPath();x.ellipse(ex+e,hd[1]-2,4.6,6.6*bl,0,0,7);x.fill()}
 if(p.brow)for(const e of[0,21])line([[ex+e-7,hd[1]-16-(e?-p.brow:p.brow)],[ex+e+7,hd[1]-16+(e?-p.brow:p.brow)]],4,N);
 x.lineWidth=4;x.strokeStyle=N;if(p.talk&&Math.sin(t*22)>-.3){x.fillStyle=N;x.beginPath();x.ellipse(ex+12,hd[1]+18,7,6+3*Math.sin(t*22),0,0,7);x.fill()}else{x.beginPath();const m=p.mouth??6;x.moveTo(ex+2,hd[1]+17);x.quadraticCurveTo(ex+12,hd[1]+17+m,ex+22,hd[1]+17);x.stroke()}
 if(p.sweat)for(let i=0;i<3;i++){const u=(t*1.6+i/3)%1;x.fillStyle=M;x.beginPath();x.ellipse(hd[0]-46-u*30-i*5,hd[1]-30+u*46-i*16,4.5,8,.5,0,7);x.fill()}
 const h1=limb([sh[0]+4,sh[1]+8],p.hands[0],46,48,p.b1||1,21,p.arm);disc(...h1,14,A);if(p.front)p.front(h1);return hd}
const phone=h=>{x.save();x.translate(h[0]+2,h[1]-8);x.rotate(-.35);rr(-9,-24,19,44,6,N);rr(-6,-20,13,34,3,M);x.restore()};
function bubble(s,bx,by,tx,ty,k,fill,ink,size=44){if(k<=0)return;x.font=`700 ${size}px I`;const ls=s.split('\n'),w=Math.max(...ls.map(l=>x.measureText(l).width))+60,h=ls.length*size*1.22+42;bx=cl(bx,40+w/2,1040-w/2);const z=back(k);x.save();x.translate(tx,ty);x.scale(z,z);x.translate(-tx,-ty);
 x.fillStyle=fill;x.beginPath();x.moveTo(tx,ty);const e=cl(tx,bx-w/2+50,bx+w/2-50);x.lineTo(e-22,by+h/2-4);x.lineTo(e+22,by+h/2-4);x.fill();rr(bx-w/2,by-h/2,w,h,26,fill);x.fillStyle=ink;x.textAlign='center';x.textBaseline='middle';ls.forEach((l,i)=>x.fillText(l,bx,by+(i-(ls.length-1)/2)*size*1.22+2));x.restore()}
function counter(cx,y,n1,w1,n2,w2,z,ink,sub,hot,al){if(al<=0)return;x.globalAlpha=al;x.textBaseline='alphabetic';const row=(n,w,yy,sz,cc)=>{x.font=`800 ${sz}px I`;const a=x.measureText(n).width;x.font=`700 ${sz*.72}px I`;const b=x.measureText(w).width,g=sz*.28,s0=cx-(a+b+g)/2;x.textAlign='left';x.fillStyle=cc;x.font=`800 ${sz}px I`;x.fillText(n,s0,yy);x.font=`700 ${sz*.72}px I`;x.fillText(w,s0+a+g,yy)};row(n1,w1,y,56*z,sub);row(n2,w2,y+62*z,56*z,ink);x.globalAlpha=1}
function title(ls,y,size,k,ink){x.font=`800 ${size}px I`;x.letterSpacing=(-.03*size)+'px';x.textAlign='left';x.textBaseline='alphabetic';ls.forEach((l,i)=>{const q=E(k*1.25-i*.25);x.globalAlpha=q;x.fillStyle=ink;x.fillText(l,84,y+i*size*1.08+(1-q)*26)});x.globalAlpha=1;x.letterSpacing='0px'}
function ground(bg,rock,edge,pit,h){x.fillStyle=pit;x.fillRect(395,0,430,h);x.fillStyle=rock;x.beginPath();x.moveTo(-900,0);x.lineTo(388,0);x.quadraticCurveTo(402,0,402,14);x.lineTo(402,h);x.lineTo(-900,h);x.fill();x.beginPath();x.moveTo(2000,0);x.lineTo(832,0);x.quadraticCurveTo(818,0,818,14);x.lineTo(818,h);x.lineTo(2000,h);x.fill();line([[-900,3],[392,3]],7,edge);line([[828,3],[2000,3]],7,edge)}
function door(o,frame,leaf,sign,ink,glow){if(o>0&&glow){const g=x.createLinearGradient(1010,0,760,0);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.globalAlpha=o;x.fillStyle=g;x.beginPath();x.moveTo(905,-222);x.lineTo(905,0);x.lineTo(740,0);x.fill();x.globalAlpha=1}
 rr(893,-238,134,238,10,frame);x.fillStyle=o>0?W:leaf;x.fillRect(905,-226,110,226);const w=110*(1-.82*o);x.fillStyle=leaf;x.beginPath();x.moveTo(1015,-226);x.lineTo(1015-w,-226-14*o);x.lineTo(1015-w,14*o);x.lineTo(1015,0);x.fill();disc(1015-w+16,-110,7,ink);rr(875,-304,170,50,12,sign);x.fillStyle=ink==N?W:N;x.font='700 29px I';x.textAlign='center';x.textBaseline='middle';x.fillText('Neuer Job',960,-278)}
const land=i=>{const X=440+rnd(i)*345,f=Math.pow(i/98,.82),y=212-f*(210+70*(1-Math.pow((X-610)/200,2)))+rnd(i+9)*22;return[X,y,(rnd(i+3)-.5)*2.4]};
function city(X0,f,win,sd){let X=X0;for(let i=0;i<17;i++){const w=78+rnd(i*sd+1)*66,h=70+rnd(i*sd+2)*230;x.fillStyle=f;x.fillRect(X,-h,w,h);if(rnd(i*sd+4)>.6)x.fillRect(X+w/2-3,-h-34,6,34);x.fillStyle=win;for(let a=0;a<Math.floor((w-16)/24);a++)for(let b=0;b<Math.floor((h-20)/34);b++)if(rnd(i*31+a*7+b*13+sd)>.55)x.fillRect(X+14+a*24,-h+18+b*34,11,16);X+=w+6}}
function lane(t,y0,y1,bg,fn){x.save();x.beginPath();x.rect(0,y0,1080,y1-y0);x.clip();x.fillStyle=bg;x.fillRect(0,y0,1080,y1-y0);fn();x.restore()}
function frame(t){const k=cam(t),[,sp,ga,sa,ca,za,gb,sb,cb,zb]=k;const eve=ph(t,14.7,.9),bgA=col(L,N,eve);x.globalAlpha=1;
 const toA=X=>540+(X-ca)*sa,toB=X=>540+(X-cb)*sb,n=Math.floor(cnt(t)+1e-6);
 // ---- oben: er
 lane(t,0,sp,bgA,()=>{x.save();x.translate(540,ga);x.scale(sa,sa);x.translate(-ca,0);
  // Sonne sinkt und wird Mond
  x.globalAlpha=1-eve;disc(890,-545+t*8,78,W);x.globalAlpha=1;city(-260,col('#DFE7EF','#14263F',eve),col('#F7FAFC','#2A3F5C',eve),3);
  ground(bgA,col('#DDE5ED',D,eve),col(N,M,eve),col(PIT,'#122640',eve),700);door(0,col(N,M,eve),col(S,R,eve),col(N,M,eve),eve>.5?W:N);
  const ink=eve;for(let i=1;i<=n;i++){const a=tk(i),d=i<6?.85:.6,u=(t-a)/d,q=land(i),wall=rnd(i+5)<.4;if(u>=1)plane(q[0],q[1],q[2],.92);else if(i!=n+99){const P=v=>{const X0=330,Y0=-205,X1=wall?815:q[0]+40,Y1=wall?-150-rnd(i)*90:-330;const m=1-v;return[m*m*X0+2*m*v*X1+v*v*q[0],m*m*Y0+2*m*v*Y1+v*v*q[1]]};const p=P(u),z=P(u+.03);
    if(n>8)for(let g=1;g<4;g++){const w=P(Math.max(0,u-g*.045));x.globalAlpha=.16;disc(...w,9-2*g,eve>.5?W:S)}x.globalAlpha=1;plane(...p,Math.atan2(z[1]-p[1],z[0]-p[0]),.92)}}
  const f=phase(t),u=f-Math.floor(f),arm=t<11?(u<.55?E(u/.55):1-E((u-.55)/.45)):0;const act=t<11?1:0,q=ph(t,11.0,.5)*(1-ph(t,17.0,.5)),call=ph(t,17.1,.5);
  const reach=[mix(300,mix(262,318,1-arm),act),mix(-118,mix(-262,-196,1-arm),act)];const h1=[mix(reach[0],292,call),mix(reach[1],-214,call)];
  const sweat=t>6.5&&t<15,hd=man({x:240,lean:act*(12-22*arm),dy:0,hands:[h1,[mix(208,284,q),mix(-104,-88,q)]],tired:q,brow:t>5?4*(1-call):0,mouth:call>.5?6:t>8?-6:t>2?1:6,talk:(t>3&&t<4.2)||(t>11.05&&t<11.7)||t>17.7,sweat,hair:0,hc:N,body:S,arm:col('#5E7290','#6F84A3',eve),arm2:'#42536B',legs:col(N,R,eve),shoe:col(N,M,eve),look:0,
    front:h=>{if(call>.4)phone(h);else if(act&&(u>.55||n<1)&&t<11)plane(h[0]+10,h[1]-10,-.25,.8)}},t);
  // Korb mit Stapel
  rr(80,-96,104,96,12,col(N,R,eve));for(let i=0;i<6;i++)rr(88+i%2*3,-108-i*11*(1-t/40),86,9,3,i%2?W:M);
  x.restore()});
 // ---- unten: sie
 const sig=ph(t,12.35,.15),ride=E((t-12.75)/1.75),carX=mix(238,792,ride),open=ph(t,13.9,.5);
 lane(t,sp,1920,N,()=>{x.save();x.translate(540,gb);x.scale(sb,sb);x.translate(-cb,0);
  for(let i=0;i<26;i++){x.globalAlpha=.25+.35*Math.sin(t*2+i)**2;disc(rnd(i)*1500-200,-300-rnd(i+40)*420,2.6,M)}x.globalAlpha=1;
  city(-300,'#14263F','#3A506F',1);ground(N,D,M,'#07111F',900);for(const v of[150,330,520]){line([[-500,v],[330,v+14]],5,R);line([[880,v+30],[1700,v+18]],5,R)}door(open,M,R,M,W,true);
  // erster Flieger, auch bei ihr daneben
  if(t>1.15){const u=cl((t-1.15)/.9),m=1-u,p=[m*m*330+2*m*u*560+u*u*520,m*m*-205+2*m*u*-330+u*u*640];if(u<1)plane(...p,mix(-.3,1.3,u),.92)}
  // Gleis
  const rail=col(W,G,sig);line([[-900,-3],[400,-3]],9,R);line([[820,-3],[1500,-3]],9,R);
  [['Fragen',7.15],['Zuhören',7.75],['Anpassen',8.35]].forEach(([w,a],i)=>{const q=(t-a)/.42;if(q<=0)return;const X=400+i*140,dy=q<1?-420*(1-q*q):-10*Math.exp(-(q-1)*5)*Math.abs(Math.sin((q-1)*11));x.save();x.translate(X,dy);for(let s=0;s<4;s++)rr(12+s*34,-1,18,20,4,S);line([[4,-4],[136,-4]],11,rail);x.globalAlpha=1-ph(t,12.0,.3);rr(7,38,126,44,12,W);x.fillStyle=N;x.font='700 24px I';x.textAlign='center';x.textBaseline='middle';x.fillText(w,70,61);x.restore()});
  if(sig>0){line([[60,-4],[400,-4]],11,rail);line([[820,-4],[900,-4]],11,rail)}
  // Signal
  line([[372,0],[372,-205]],10,M);rr(346,-292,52,96,18,D);x.lineWidth=5;x.strokeStyle=M;x.beginPath();x.roundRect(346,-292,52,96,18);x.stroke();disc(372,-267,14,sig>.5?R:M);disc(372,-222,14,sig>.5?G:R);if(sig>.5){x.globalAlpha=.25*(1+.3*Math.sin(t*9));disc(372,-222,34,G);x.globalAlpha=1}
  // Wagen
  const on=ph(t,11.9,.4);if(on>0){x.save();x.translate(carX,0);x.globalAlpha=on;rr(-72,-40,144,22,8,S);disc(-44,-16,15,M);disc(44,-16,15,M);for(const w of[-44,44])line([[w-9*Math.cos(carX/15),-16-9*Math.sin(carX/15)],[w+9*Math.cos(carX/15),-16+9*Math.sin(carX/15)]],4,N);x.restore()}
  const up=on*-40,call=ph(t,2.9,.4)*(1-ph(t,6.95,.3)),thr=t<1.7?E((t-.75)/.35)*(1-E((t-1.1)/.25)):0,work=ph(t,7,.2)*(1-ph(t,8.9,.3)),sheet=ph(t,11.7,.3),bu=Math.sin(ph(t,14.45,.5)*Math.PI);
  let h=[mix(300,250,thr),mix(-128,-262,thr)];h=[mix(h[0],290,call),mix(h[1],-216,call)];const pt=(t*1.7)%1;h=[mix(h[0],334,work),mix(h[1],-150-40*Math.sin(t*10)*work,work)];h=[mix(h[0],carX+66,sheet),mix(h[1],-150+up,sheet)];
  const X=t>11.9?carX:238;man({x:X,lean:thr*-10+work*10+ride*(1-ride)*-40,dy:up-26*bu*0,hands:[h,[X-30,-100+up]],brow:0,mouth:t>12.4?13:t>1.9&&t<2.9?-4:6,talk:t>5.1&&t<6.8,hair:1,hc:'#1D3352',body:W,arm:L,arm2:M,legs:S,shoe:M,look:t>5&&t<7?2:0,
   front:q=>{if(call>.5)phone(q);else if(t<1.15)plane(q[0]+10,q[1]-10,-.25,.8);else if(sheet>.5){x.save();x.translate(q[0]+16,q[1]-22);x.rotate(.1);rr(-26,-36,54,70,5,W);x.lineWidth=3;x.strokeStyle=N;x.strokeRect(-26,-36,54,70);for(let i=0;i<4;i++)rr(-17,-24+i*13,i==3?20:36,5,2,i?M:N);x.restore()}}},t);
  x.restore()});
 // Trennlinie
 x.fillStyle=N;x.fillRect(0,sp-5,1080,10);
 // Zähler
 const vA=Math.min(1,cl((ga-420)/200)),z=mix(.95,1.25,cl((sa-1)/.3)),pc=cl(1-Math.abs(sp-440)/300);
 const ans=t>7.0?1:0;counter(toA(sa>1.05?610:610),za,String(n),n==1?'Bewerbung':'Bewerbungen',String(ans),ans==1?'Antwort':'Antworten',z,col(N,W,eve),col(S,M,eve),0,vA*(t>9.0&&t<9.3?1:1));
 const io=(a,b)=>cl((t-a)/.22)*(t>b?1-cl((t-b)/.15):1);
 const nb=t>14.4?2:t>1.15?1:0,ok=t>14.4;counter(sp<700?540:mix(toB(610),toB(545),ph(t,15,.5)),zb,String(nb),nb==1?'Bewerbung':'Bewerbungen',ok?'1':'0',ok?'Gespräch':'Antworten',mix(.95,1.25,cl((sb-1)/.3)),W,M,0,cl((1500-zb)/60)*(1-io(5.05,7.05)));
 // Sprechblasen
 bubble('Gibst du auf?',300,ga-345*sa-28,toA(290),ga-262*sa,io(2.95,4.55),eve>.5?W:N,W,44);
 bubble('«Was zählt bei dieser\nStelle am meisten?»',560,640,toB(292),gb-262*sb,io(5.2,7.0),W,N,48);
 bubble('Nummer 98.\nGleicher Text.',560,640,toA(300),ga-232*sa,io(11.0,11.75),N,W,48);
 const wm=io(9.45,10.6);if(wm>0){x.save();x.globalAlpha=cl(wm);x.font='700 40px I';const w=x.measureText('«Wir melden uns.»').width+56,X=1040-w+(1-E(wm))*200;rr(X,690,w,84,24,S);x.fillStyle=W;x.textAlign='left';x.textBaseline='middle';x.fillText('«Wir melden uns.»',X+28,733);x.restore()}
 // Titel
 if(t<2.85)title(['Wer bekommt','das Gespräch?'],345,104,1-cl((t-2.6)/.2),N);
 if(t>15.4&&t<17.35)title(['Er schickt mehr.','Sie fragt zuerst.'],325,98,cl((t-15.4)/.5)*(1-cl((t-17.15)/.2)),W);
 if(t>17.35){title(['Ruf heute an und frag:','«Was zählt am meisten?»'],320,80,cl((t-17.35)/.5),W);
  const b=back((t-17.8)/.4);if(t>17.8){x.save();x.translate(540,1392);x.scale(b,b);rr(-456,-52,912,104,18,G);x.fillStyle=N;x.font='800 40px I';x.textAlign='left';x.textBaseline='middle';x.fillText('Link in der Bio',-416,2);line([[348,0],[410,0]],7,N);line([[388,-20],[410,0],[388,20]],7,N);x.restore()}}
}
window.frame=frame;window.jpg=q=>c.toDataURL('image/jpeg',q);document.fonts.load('800 20px I').then(()=>Promise.all([document.fonts.load('700 20px I'),document.fonts.load('500 20px I')])).then(()=>{frame(0);window.ready=1});
