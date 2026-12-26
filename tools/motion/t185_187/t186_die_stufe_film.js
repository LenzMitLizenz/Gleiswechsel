const CY=4.2,L_=12.6,DX=690,DW=206,DH=338,BH=398,NN='#0b1437',ENZ='#2a4bff',GG='#35e06a',AP='#ff9a5c';
const pp=(t,a,d)=>cl((t-a)/d),io=k=>{k=cl(k);return k*k*(3-2*k)},ou=k=>1-Math.pow(1-cl(k),3);
const trainX=s=>s<2.55?0:s<3.36?1750*Math.pow((s-2.55)/.9,2.2):-1750*Math.pow(1-cl((s-3.3)/.86),2.3);
const doorO=s=>ou(pp(s,.02,.34))*(1-io(pp(s,2.2,.3)));
const kf2=(t,...K)=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1];return mix(a[1],b[1],io((t-a[0])/(b[0]-a[0]||1)))};
const walk=(px,ph,am)=>[[px-26+Math.sin(ph)*34*am,-7-Math.max(0,Math.cos(ph))*20*am],[px+26-Math.sin(ph)*34*am,-7-Math.max(0,-Math.cos(ph))*20*am]];
const ZW={arm:'#ff7a59',arm2:'#e2603f',body:'#ff8d6b',legs:'#aebcff',shoe:'#ffffff',hc:'#2b1b3d',skin:'#f2b48c'},MA={arm:'#1fb9a5',arm2:'#159484',body:'#24ccb6',legs:'#22306f',shoe:'#ffffff',hc:'#6a2c1c',skin:'#b9744f',hair:1};
function cloud(a,b,s,f){x.fillStyle=f;for(const [u,v,r] of[[-60,8,34],[-18,-14,48],[36,-4,42],[76,12,28]])disc(a+u*s,b+v*s,r*s,f);rr(a-90*s,b+8*s,190*s,34*s,17*s,f)}
function hills(y,cols,seed){cols.forEach((q,i)=>{x.fillStyle=q;x.beginPath();x.moveTo(0,y+400);for(let a=0;a<=1080;a+=20)x.lineTo(a,y+i*46-Math.sin(a*.0042*(1+i*.35)+seed+i*2)*46-Math.sin(a*.011+seed*2+i)*14);x.lineTo(1080,y+400);x.fill()})}
function tree(a,b,s,f){x.fillStyle='#6d4430';x.fillRect(a-5*s,b-18*s,10*s,20*s);x.fillStyle=f;for(let i=0;i<3;i++){x.beginPath();x.moveTo(a-(42-i*9)*s,b-(14+i*32)*s);x.lineTo(a,b-(78+i*32)*s);x.lineTo(a+(42-i*9)*s,b-(14+i*32)*s);x.fill()}}
function car(P,h,ox,open,inside,pal,t,seed){const X=DX+ox,F=P-h,top=F-BH;if(X>2700||X<-1400)return;
 // Stelzen und Räder
 for(const q of[-640,-330,340,650]){const a=X+q;if(h>60){const n=Math.ceil(h/70);for(let i=0;i<n;i++){const w=34-i*3,y0=F+i*h/n;rr(a-w/2,y0-4,w,h/n+8,6,i%2?'#ffc93c':'#ffb020')}rr(a-34,F-4,68,18,8,NN)}
  for(const d of[-46,46]){disc(a+d,P-20,34,NN);disc(a+d,P-20,20,'#dfe7ff');const r=ox*.03+(d>0?1:0);line([[a+d-Math.cos(r)*17,P-20-Math.sin(r)*17],[a+d+Math.cos(r)*17,P-20+Math.sin(r)*17]],5,NN)}rr(a-80,P-52,160,18,9,'#22306f')}
 rr(X-880,F-26,1760,34,14,'#22306f');
 // Kasten
 rr(X-880,top,1760,BH-10,[70,70,26,26],'#ffffff');x.save();x.beginPath();x.roundRect(X-880,top,1760,BH-10,[70,70,26,26]);x.clip();x.fillStyle=pal.band;x.fillRect(X-880,F-120,1760,120);x.fillStyle=GG;x.fillRect(X-880,F-132,1760,12);x.fillStyle='#e4ebff';x.fillRect(X-880,top,1760,30);x.restore();
 // Fenster mit Leuten
 for(const [i,q] of[-740,-520,-300,300,520,740].entries()){const a=X+q;x.save();x.beginPath();x.roundRect(a-88,top+64,176,150,30);x.clip();x.fillStyle=pal.glass;x.fillRect(a-88,top+64,176,150);const r=rnd(i+seed);if(r>.25){const sk=['#f2b48c','#b9744f','#ffd0a8','#8d5636'][Math.floor(r*39)%4],hc=['#2b1b3d','#c9853a','#ffffff','#6a2c1c'][Math.floor(r*57)%4],by=Math.sin(t*2*Math.PI/2.1+i*2)*3;rr(a-46,top+182+by,92,70,30,['#ff8d6b','#24ccb6','#ffc93c','#8ea2ff'][Math.floor(r*83)%4]);disc(a,top+146+by,37,sk);x.fillStyle=hc;x.beginPath();x.arc(a,top+142+by,39,Math.PI,2*Math.PI);x.fill();disc(a-8,top+148+by,4,NN);disc(a+12,top+148+by,4,NN)}x.fillStyle='rgba(255,255,255,.28)';x.beginPath();x.moveTo(a-60,top+64);x.lineTo(a-20,top+64);x.lineTo(a-70,top+214);x.lineTo(a-110,top+214);x.fill();x.restore();x.lineWidth=7;x.strokeStyle='#c7d3fb';x.beginPath();x.roundRect(a-88,top+64,176,150,30);x.stroke()}
 // Tür
 const l=X-DW/2;x.save();x.beginPath();x.roundRect(l,F-DH,DW,DH,[26,26,0,0]);x.clip();x.fillStyle='#ffe9c9';x.fillRect(l,F-DH,DW,DH);x.fillStyle='#ffd79a';x.fillRect(l,F-34,DW,34);line([[X+66,F-DH],[X+66,F]],9,'#ffb020');if(inside)inside(X,F);
 const o=open*DW/2;for(const k of[0,1]){const a=k?X+o:X-DW/2-o;x.fillStyle='#f4f7ff';x.fillRect(a,F-DH,DW/2,DH);x.fillStyle='rgba(142,170,255,.55)';x.beginPath();x.roundRect(a+16,F-DH+34,DW/2-32,186,18);x.fill();x.strokeStyle='#c7d3fb';x.lineWidth=5;x.stroke();x.fillStyle='#c7d3fb';x.fillRect(k?a:a+DW/2-4,F-DH,4,DH)}x.restore();x.lineWidth=9;x.strokeStyle=NN;x.beginPath();x.roundRect(l,F-DH,DW,DH,[26,26,0,0]);x.stroke();
 rr(X-DW/2-22,F-4,DW+44,20,8,open>.05?GG:'#8ea2ff');disc(X+DW/2+34,F-150,13,open>.05?GG:'#c7d3fb');
 if(h>60)for(let i=0;i<1;i++){}
}
function fig(P,a,dy,flip,o,t){x.save();x.translate(a,P+dy);if(flip)x.scale(-1,1);const p={x:0,lean:2,look:0,mouth:6,...o,hands:o.hands||[[36,-102],[-26,-98]],f:o.f};const hd=man(p,t);if(o.hat)o.hat(hd);if(o.after)o.after(hd);x.restore();return [a+(flip?-1:1)*hd[0],P+dy+hd[1]]}
const toque=h=>{for(const [u,v,r] of[[-26,-72,24],[0,-84,29],[27,-72,24]])disc(h[0]+u,h[1]+v,r,'#fff');rr(h[0]-36,h[1]-66,72,34,6,'#fff');line([[h[0]-36,h[1]-38],[h[0]+36,h[1]-38]],6,'#c7d3fb')};
const helm=h=>{x.fillStyle='#ffc93c';x.beginPath();x.arc(h[0],h[1]-16,44,Math.PI,2*Math.PI);x.fill();rr(h[0]-50,h[1]-22,108,13,6,'#ffb020');rr(h[0]-8,h[1]-62,16,40,7,'#ffb020')};
function pigeon(a,b,s,fl,peck,flip){x.save();x.translate(a,b);x.scale(flip?-s:s,s);x.fillStyle='#6f7fb8';x.beginPath();x.moveTo(-30,-26);x.lineTo(-66,-16);x.lineTo(-34,-10);x.fill();x.beginPath();x.ellipse(0,-24,36,20,-.12,0,7);x.fill();const hy=-52+peck*36,hx=30+peck*12;x.fillStyle='#4fae9c';x.beginPath();x.moveTo(12,-34);x.lineTo(hx-10,hy);x.lineTo(hx+10,hy+4);x.lineTo(34,-22);x.fill();disc(hx,hy,14,'#6f7fb8');disc(hx+4,hy-3,4,'#fff');disc(hx+5,hy-3,2.4,NN);x.fillStyle='#ffb020';x.beginPath();x.moveTo(hx+12,hy-3);x.lineTo(hx+26,hy+2);x.lineTo(hx+12,hy+5);x.fill();if(fl){const w=Math.sin(fl*34);x.fillStyle='#8f9ed2';x.beginPath();x.moveTo(-18,-34);x.quadraticCurveTo(-34,-34-62*w,-58,-34-74*w);x.quadraticCurveTo(0,-40-40*w,20,-30);x.fill()}else{x.fillStyle='#8f9ed2';x.beginPath();x.ellipse(-8,-26,25,12,.1,0,7);x.fill();line([[-4,-6],[-4,0]],4,'#ff7a59');line([[9,-6],[9,0]],4,'#ff7a59')}x.restore()}
const HT=[42,150,296];
function top_(t){const k=Math.floor(t/CY)%3,s=t%CY,P=770,h=HT[s>3.33?(k+1)%3:k];x.save();x.beginPath();x.rect(0,0,1080,P);x.clip();
 let g=x.createLinearGradient(0,0,0,P);g.addColorStop(0,'#2236b0');g.addColorStop(.55,'#5a63e6');g.addColorStop(1,'#ffb3a0');x.fillStyle=g;x.fillRect(0,0,1080,P);disc(870,300,58,'#fff1dc');cloud(210,330,1,'rgba(255,255,255,.22)');cloud(640,215,.8,'rgba(255,255,255,.16)');hills(600,['#4450c4','#37419f','#2c3585'],1);for(const [a,q] of[[70,1],[150,.8],[930,1.1],[1020,.85]])tree(a,740,q,'#252d73');
 car(P,h,trainX(s),doorO(s),null,{band:ENZ,glass:'#b9c8ff'},t,3);x.restore();
 plat(P,'«Ich überleg’s mir noch.»');
 // Figur
 const gust=s>2.7&&s<4.1?Math.sin((s-2.7)/1.4*Math.PI):0;let a=330,o={...ZW,brow:-5,mouth:-5},dy=0,ph=0,am=0;
 const go=[[.2,330],[.72,k==0?512:k==1?500:508],[2.12,k==0?512:k==1?500:508],[2.95,330]];a=kf2(s,...go);if((s>.2&&s<.72)||(s>2.12&&s<2.95)){ph=a*.075;am=1}o.f=walk(0,ph,am);o.lean=2-gust*12;
 if(am){const w=Math.sin(ph)*30;o.hands=[[20-w,-108],[-10+w,-108]]}
 const hold=io(pp(s,.78,.25))*(1-io(pp(s,1.98,.18)));
 if(hold>0){if(k==0){const wob=Math.sin(s*15)*6*hold;o.f=[[-26,-7],[mix(26,84,hold),mix(-7,-h-9-(s>1.2&&s<1.55?18*Math.sin((s-1.2)/.35*Math.PI):0),hold)]];o.lean=mix(2,16,hold)+wob;o.hands=[[mix(36,70,hold),mix(-102,-176+wob*2,hold)],[mix(-26,-74,hold),mix(-98,-170-wob*2,hold)]];o.look=4}
  else if(k==1){o.lean=mix(2,20,hold);const tst=Math.sin(s*9)*7;o.hands=[[mix(36,86,hold),mix(-102,-h-10+tst,hold)],[mix(-26,70,hold),mix(-98,-h-2-tst,hold)]];o.look=5;o.brow=-7;o.f=[[-30,-7],[30,-7-Math.max(0,Math.sin(s*9))*16*hold]]}
  else{const j=[1.0,1.42].reduce((v,q)=>v+(s>q&&s<q+.34?Math.sin((s-q)/.34*Math.PI):0),0);dy=-j*54;o.lean=6;o.hands=[[mix(36,46,hold),mix(-102,-272,hold)],[mix(-26,18,hold),mix(-98,-266,hold)]];o.look=4;o.brow=-8;o.sweat=s>1.1;o.f=[[-24,-5+j*4],[24,-5+j*4]]}}
 else if(s>=2.1&&s<4.2){o.mouth=-8;if(s>2.95){const sg=Math.sin(pp(s,3.0,.9)*Math.PI);o.tired=.55*sg}}
 if(s<.2||s>2.95){const b=Math.sin(t*2*Math.PI/2.1)*2;o.hands=[[36,-102+b],[-26,-98-b]]}
 const hd=fig(P,a,dy,false,o,t);
 // Taube
 if(k==0&&s>2.8){const q=ou(pp(s,2.8,.9));pigeon(mix(-80,176,q),P-6-Math.sin((1-q)*1.4)*250,1,q<1?t:0,0)}
 if(k==1||(k==2&&s<.86)){const pk=Math.max(0,Math.sin(t*2*Math.PI/1.05))**3*(s<2.6?1:.0);pigeon(176+(k==1?Math.sin(s*1.5)*0:0),P-6,1,0,pk)}
 if(k==2&&s>=.86){if(s<1.0+.9){const q=io(pp(s,.86,.8));pigeon(mix(176,hd[0]-4,q),mix(P-6,hd[1]-40,q)-Math.sin(q*Math.PI)*120,1,q<1?t:0,0)}else if(s<3.35)pigeon(hd[0]-4,hd[1]-40,1,0,s>2.5&&s<2.9?.35*Math.sin((s-2.5)/.4*Math.PI):0);else{const q=(s-3.35)/.85;pigeon(hd[0]-4-q*q*520,hd[1]-40-q*430,1,t,0,true)}}
 wind(P,s,'rgba(255,255,255,.5)')}
function wind(P,s,q){if(s<2.75||s>3.6)return;const u=(s-2.75)/.85;for(let i=0;i<7;i++){const a=(-300+u*1900+rnd(i+4)*700-350),b=P-60-rnd(i+20)*300,l=130+rnd(i)*150;x.globalAlpha=Math.sin(u*Math.PI)*.8;line([[a,b],[a+l,b]],5,q)}x.globalAlpha=1}
function bottom(t){const k=Math.floor(t/CY)%3,s=t%CY,P=1350,h=42,T0=880;x.save();x.beginPath();x.rect(0,T0,1080,P-T0);x.clip();
 let g=x.createLinearGradient(0,T0,0,P);g.addColorStop(0,'#ffa35f');g.addColorStop(1,'#ffe08a');x.fillStyle=g;x.fillRect(0,T0,1080,P-T0);x.save();x.translate(880,1040);x.rotate(t*2*Math.PI/12.6);for(let i=0;i<12;i++){x.rotate(Math.PI/6);rr(-7,-118,14,34,7,'#fff1b8')}x.restore();disc(880,1040,70,'#fff6d6');cloud(230,960,.9,'rgba(255,255,255,.75)');hills(1210,['#ffc46b','#7bd3a4','#4fbd8b'],4);for(const [a,q] of[[60,1],[140,.75],[960,.9],[1040,1.1]])tree(a,1330,q,'#2f9c74');
 const hat=s>3.33?[null,toque,helm][(k+1)%3]:[null,toque,helm][k],arr=s>3.33?(k+1)%3:k;
 let place='',a=0,dy=0,fl=false,o={...MA,mouth:10,brow:-2},hop=0;const J=(q,x0,x1,y0,y1)=>{a=mix(x0,x1,q);dy=mix(y0,y1,q)-Math.sin(q*Math.PI)*58;o.f=[[-34,-26],[30,-34]];o.hands=[[62,-190],[-58,-184]]};
 const wv=()=>{const b=Math.sin(s*16)*18;o.hands=[[52+b*.6,-214],[-24,-100]]},idle=()=>{const b=Math.sin(t*2*Math.PI/1.05)*3;o.hands=[[36,-104+b],[-26,-100-b]]},wk=()=>{const ph=a*.075,w=Math.sin(ph)*32;o.f=walk(0,ph,1);o.hands=[[20-w,-112],[-10+w,-112]]};
 if(s>3.33)place=arr==0?'out':'in';
 if(k==0&&s<=3.33){if(s<.72){place='out';a=kf2(s,[.16,330],[.7,512]);s>.16?wk():idle()}else if(s<1.05){place='out';J(pp(s,.72,.33),512,DX,0,-h)}else{place='in';s>1.2?wv():idle()}}
 if(k==1&&s<=3.33){o.hat=toque;if(s<.4)place='in';else if(s<.72){place='out';fl=true;J(pp(s,.4,.32),DX,452,-h,0)}else if(s<1.62){place='out';a=452;const u=pp(s,.92,.56),up=Math.sin(u*Math.PI);o.hands=[[74,-132-(u>0&&u<.15?26*Math.sin(u/.15*Math.PI):0)],[-34,-120]];o.front=q=>{line([[q[0],q[1]],[q[0]+46,q[1]]],9,NN);rr(q[0]+40,q[1]-8,96,15,7,NN);x.save();x.translate(q[0]+88,q[1]-12-up*190);x.rotate(u*Math.PI*2);x.fillStyle='#ffc46b';x.beginPath();x.ellipse(0,0,38,8,0,0,7);x.fill();x.fillStyle='#e8963a';x.beginPath();x.ellipse(0,-3,31,4.5,0,0,7);x.fill();x.restore()};o.look=4}else if(s<1.95){place='out';J(pp(s,1.62,.33),452,DX,0,-h)}else{place='in';wv()}}
 if(k==2){o.hat=s<1.45?helm:null;if(s<.4)place='in';else if(s<.72){place='out';fl=true;J(pp(s,.4,.32),DX,460,-h,0)}else{place='out';a=kf2(s,[2.2,460],[2.9,330]);const j=pp(s,.95,.36);if(j>0&&j<1){dy=-Math.sin(j*Math.PI)*70;o.hands=[[66,-222],[-60,-218]];o.f=[[-34,-22],[34,-30]]}else if(s<1.35)idle();else if(s<1.75){const q=pp(s,1.38,.2);o.hands=[[mix(20,92,q),mix(-250,-178,q)],[-26,-98]]}else if(s>2.2&&s<2.9){wk()}else if(s<2.6)wv();else if(s>3.3)idle();else wv()}}
 if(k==2&&s>3.33){o.hat=null;a=330;place='out'}
 const ins=place=='in'?(X,F)=>{const q={...o};if(s>3.33||s<.4){q.hat=hat;const b=Math.sin(s*9)*3;q.hands=[[36,-104+b],[-26,-100-b]]}fig(F,X,0,false,q,t)}:null;
 car(P,h,trainX(s),doorO(s),ins,{band:'#ff7a59',glass:'#ffe7c4'},t,11);x.restore();plat(P,'«Ich schau mal rein.»');
 if(place=='out')fig(P,a,dy,fl,o,t);
 if(k==2&&s>1.5&&s<1.95){const q=pp(s,1.5,.42);x.save();if(q>.8){x.beginPath();x.rect(DX-DW/2,0,DW,1920);x.clip()}x.translate(mix(552,DX+10,q),mix(P-190,P-h-150,q)-Math.sin(q*Math.PI)*120);x.rotate(q*7);helm([0,20]);x.restore()}
 wind(P,s,'rgba(255,255,255,.75)')}
function plat(P,txt){x.fillStyle='#f3f6ff';x.fillRect(0,P-8,1080,30);x.fillStyle='#ffc93c';for(let i=0;i<22;i++)x.fillRect(i*52-6,P-2,36,9);x.fillStyle=NN;x.fillRect(0,P+22,1080,88);x.font='800 56px P';x.letterSpacing='-2px';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText(txt,540,P+68);x.letterSpacing='0px'}
let LG;function base(t){x.fillStyle=NN;x.fillRect(0,0,1080,1920);bottom(t);top_(t);
 x.fillStyle='#17236b';x.fillRect(0,1460,1080,460);x.fillStyle='#22319a';for(let i=0;i<12;i++)x.fillRect(i*98-20,1530,58,64);x.fillStyle='#8ea2ff';x.fillRect(0,1540,1080,12);x.fillRect(0,1574,1080,12);if(LG){x.globalAlpha=.95;x.drawImage(LG,392,1660,54,54);x.font='800 38px P';x.letterSpacing='-1.6px';x.textAlign='left';x.textBaseline='middle';x.fillStyle='#fff';x.fillText('Gleiswechsel',460,1689);x.letterSpacing='0px';x.globalAlpha=1}}
const acc=new OffscreenCanvas(1080,1920),ax=acc.getContext('2d',{alpha:false});
function draw(t){t=((t%L_)+L_)%L_;const s=t%CY;if(s>2.72&&s<4.08){const n=5;for(let i=0;i<n;i++){base((t+(i/n-.4)*.62/30+L_)%L_);ax.globalAlpha=1/(i+1);ax.drawImage(c,0,0)}x.globalAlpha=1;x.drawImage(acc,0,0)}else base(t)}
const ready=(async()=>{await Promise.all(['800 40px P','600 40px I'].map(f=>document.fonts.load(f)));const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent((await(await fetch('logo.svg')).text()).replace('<svg','<svg width="160" height="160"'));await i.decode();LG=i;return 1})();
const shot=(t,q=.94)=>{draw(t);return cv.toDataURL('image/jpeg',q).slice(23)};
