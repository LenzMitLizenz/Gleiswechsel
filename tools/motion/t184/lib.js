const N='#0B1A2E',W='#FFFFFF',L='#EEF2F6',M='#A9BCD0',G='#39E06A',S='#4D5F78',R='#33465F',D='#24364F',A='#FFB38A',B='#B9744F',VI='#6B3DF5',PK='#FF5FA2',YE='#FFC93C',OR='#FF7A3D',BL='#2A4BFF',TU='#17C3B2',CR='#FFF3DC';
const c=document.getElementById('c'),x=c.getContext('2d'),cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,k)=>a+(b-a)*k;
const E=k=>{k=cl(k);return k*k*(3-2*k)},ph=(t,a,d)=>E((t-a)/d),back=k=>{k=cl(k);const q=k-1;return 1+2.7*q*q*q+1.7*q*q},rnd=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),col=(a,b,k)=>{const p=hex(a),q=hex(b);return `rgb(${p.map((v,i)=>Math.round(mix(v,q[i],k)))})`};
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
function man(p,t){const A=p.skin||'#FFB38A';const q=p.tired||0,hip=[p.x-4*q+(p.hx||0),-92+16*q+(p.dy||0)],sh=[p.x+p.lean+16*q,-172+30*q+(p.dy||0)],hd=[sh[0]+6+14*q,sh[1]-56+12*q];
 const f=p.f||[[p.x-30,-7+(p.dy||0)],[p.x+30,-7+(p.dy||0)]];
 limb(hip,f[0],50,50,-1,25,p.legs);limb(hip,f[1],50,50,-1,25,p.legs);for(const o of f){rr(o[0]-14,o[1]-10,44,18,9,p.shoe)}
 const h2=limb([sh[0]-6,sh[1]+6],p.hands[1],46,48,p.b2||1,21,p.arm2);disc(...h2,13,A);
 line([hip,[sh[0],sh[1]+10]],60,p.body);
 if(p.back)p.back(h2);
 if(p.hair==2){x.fillStyle=p.hc;x.beginPath();x.roundRect(hd[0]-50,hd[1]-30,46,88,22);x.fill()}if(p.hair==1){disc(hd[0]-24,hd[1]-34,19,p.hc)}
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

const env=(t,a,b)=>cl((t-a)/.22)*(t>b?1-cl((t-b)/.15):1);
const kf=(K,t)=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],k=E((t-a[0])/(b[0]-a[0]));return a.map((v,j)=>mix(v,b[j],k))};
const wave=(n,t,sp,a)=>Math.sin(t*sp+n)*a;
function button(t,t0){const b=back((t-t0)/.4);if(t<t0)return;x.save();x.translate(540,1392);x.scale(b,b);rr(-456,-52,912,104,18,G);x.fillStyle=N;x.font='800 40px I';x.textAlign='left';x.textBaseline='middle';x.fillText('Link in der Bio',-416,2);line([[348,0],[410,0]],7,N);line([[388,-20],[410,0],[388,20]],7,N);x.restore()}
function duck(a,b,s,ro){x.save();x.translate(a,b);x.rotate(ro);x.scale(s,s);x.fillStyle=YE;x.beginPath();x.ellipse(0,0,46,28,0,0,7);x.fill();x.beginPath();x.moveTo(-40,-6);x.lineTo(-64,-26);x.lineTo(-30,-20);x.fill();disc(28,-32,23,YE);x.fillStyle=OR;x.beginPath();x.moveTo(48,-38);x.lineTo(70,-28);x.lineTo(48,-22);x.fill();disc(34,-38,4,N);x.restore()}
function chip(s,a,b,size,fill,ink,k=1,al='c'){if(k<=0)return;x.save();x.font=`700 ${size}px I`;const w=x.measureText(s).width+size*1.1,h=size*1.75;x.translate(a,b);x.scale(k,k);rr(-w/2,-h/2,w,h,h*.32,fill);x.fillStyle=ink;x.textAlign='center';x.textBaseline='middle';x.fillText(s,0,2);x.restore()}
function two(ls,y,size,t,a,b,ink){title(ls,y,size,cl((t-a)/.5)*(1-cl((t-b)/.2)),ink)}
function start(){window.jpg=q=>c.toDataURL('image/jpeg',q);Promise.all(['800','700','500'].map(w=>document.fonts.load(w+' 20px I'))).then(()=>{frame(0);window.ready=1})}
