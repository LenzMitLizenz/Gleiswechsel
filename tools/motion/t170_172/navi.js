import {THREE,W,H,PI,v,cl,ss,mix,eo,eio,back,el,key,rnd,M,F,SPH,CYL,CONE,BOX,rb,mesh,grp,stage,INK,eye,sticker,button,grad,hex,run} from './lib.js';
// Das Navi. Auto parkiert seit sieben Jahren, die Jahre rasen vorbei, dann neue Route.
const {scene,cam,ren,sun,hemi,c,x}=stage(34,14);const T2=11.15,CTA=13.2;
const A=grp(scene),B=grp(scene);
// ---- car
function car(p){const g=grp(p),b=grp(g),Y=M(0xffc21f),Wm=M(0xffffff),D=M(0x1b1140);mesh(rb(2.5,.95,3.9,.38),Y,b,0,.98,0);const cab=mesh(rb(2.1,1.05,2.1,.42),Wm,b,0,1.78,-.35);mesh(rb(1.84,.62,.2,.09),D,b,0,1.82,.66);mesh(rb(2.16,.55,1.35,.09),D,b,0,1.82,-.35);mesh(rb(1.84,.55,.2,.09),D,b,0,1.82,-1.36);mesh(rb(2.62,.26,.5,.12),Wm,b,0,.62,1.8);mesh(rb(2.62,.26,.5,.12),Wm,b,0,.68,-1.8);
 for(const s of[-1,1])mesh(SPH,M(0xff5a3c),b,s*.9,1.1,-1.93,[.2,.16,.08]);
 const w=[];for(const s of[-1,1])for(const z of[-1.2,1.2]){const q=grp(g,s*1.2,.5,z);mesh(CYL,D,q,0,0,0,[.5,.36,.5]).rotation.z=PI/2;mesh(CYL,Wm,q,s*.03,0,0,[.24,.37,.24]).rotation.z=PI/2;mesh(BOX,Y,q,s*.2,0,0,[.03,.36,.09]);w.push(q)}
 const e=[-1,1].map(s=>eye(b,.42,0xffc21f,s*.68,1.2,1.78));const mo=mesh(new THREE.TorusGeometry(.26,.055,10,24,PI),F(0x1b1140),b,0,.82,2.1);
 return{g,b,w,cab,set(o){e.forEach((q,i)=>q(o.lx||0,o.ly||0,o.open??1,(i?-1:1)*(o.tilt||0),o.happy||0));mo.rotation.z=(o.mouth??1)>0?PI:0;mo.position.y=(o.mouth??1)>0?.92:.74;mo.scale.y=Math.max(.12,Math.abs(o.mouth??1));b.position.y=(o.y||0);b.rotation.set(o.rx||0,0,o.rz||0);b.scale.set(1+(o.sq||0)*.6,1-(o.sq||0),1+(o.sq||0)*.3);w.forEach(q=>q.rotation.x=o.roll||0)}}}
const C1=car(A);
// ---- shot A: car park
const gA=mesh(new THREE.PlaneGeometry(120,80).rotateX(-PI/2),M(0x7a5cff),A,0,0,0);gA.castShadow=false;
const lot=mesh(new THREE.PlaneGeometry(4.6,7).rotateX(-PI/2),M(0x5b3fe0),A,0,.012,-.2);lot.castShadow=false;for(const s of[-1,1])mesh(BOX,F(0xffffff),A,s*2.3,.03,-.2,[.14,.02,7]);
const house=grp(A,1.2,0,-15);mesh(rb(10.5,9.2,5,.3),M(0xff6f91),house,0,4.6,0);const win=[];for(let r=0;r<3;r++)for(let k=0;k<4;k++){const f=F(0xfff1a8);mesh(BOX,f,house,-3.45+k*2.3,3.2+r*2.05,2.52,[1.35,1.35,.06]);win.push(f)}mesh(rb(1.5,1.9,.3,.2),M(0x1b1140),house,0,.9,2.5);
const flag=grp(A,3.7,0,-3);mesh(CYL,M(0xffffff),flag,0,2.6,0,[.08,5.2,.08]);const P=grp(flag,0,5,0);mesh(rb(1.7,1.7,.2,.3),M(0x2a4bff),P,0,0,.1);{const k=document.createElement('canvas');k.width=k.height=256;const q=k.getContext('2d');q.fillStyle='#fff';q.font='800 220px Arial';q.textAlign='center';q.textBaseline='middle';q.fillText('P',128,140);const t=new THREE.CanvasTexture(k);t.colorSpace=THREE.SRGBColorSpace;mesh(new THREE.PlaneGeometry(1.5,1.5),F(0xffffff,{map:t,transparent:true}),P,0,0,.22)}
// growth
const gr=[],GC=[0x35e06a,0x18b77a,0x8ee04a];for(let i=0;i<90;i++){const a=rnd(i)*PI*2,R=1.55+rnd(i+200)*1.3,m=mesh(CONE,M(GC[i%3]),A,Math.cos(a)*R*.95,0,Math.sin(a)*R*1.45,[.1,1,.1]);m.rotation.set((rnd(i+5)-.5)*.5,0,(rnd(i+9)-.5)*.5);gr.push([m,(Math.sin(a)>.35?.5:1)*(.5+rnd(i+50)*1.25),rnd(i+77)])}
const fl=[],FC=[0xff5fa2,0xffffff,0xff8a3d,0x8fe3ff];for(let i=0;i<22;i++){const a=rnd(i+300)*PI*2,g=grp(A,Math.cos(a)*(1.7+rnd(i+310)),0,Math.sin(a)*(2.3+rnd(i+320)));if(Math.sin(a)>.3&&Math.abs(Math.cos(a))<.62)g.position.x+=Math.sign(Math.cos(a)||1)*1.5;mesh(CYL,M(0x18b77a),g,0,.5,0,[.04,1,.04]);for(let k=0;k<5;k++)mesh(SPH,M(FC[i%4]),g,Math.cos(k*1.257)*.17,1.02+Math.sin(k*1.257)*.17,0,[.12,.12,.07]);mesh(SPH,M(0xffd257),g,0,1.02,.06,.09);fl.push([g,rnd(i+330)])}
const snow=mesh(SPH,M(0xffffff),C1.b,0,2.28,-.35,[1.1,.4,1.1]),tick=[];for(let i=0;i<7;i++){const q=mesh(BOX,F(i%2?0xffffff:0xffe08a),C1.b,-.55+i*.17,2.0+(i%3)*.05,.8,[.36,.5,.02]);q.rotation.set(-.12,0,(rnd(i+3)-.5)*.7);tick.push(q)}
function bird(p,col){const g=grp(p);mesh(SPH,M(col),g,0,.3,0,[.3,.3,.4]);mesh(SPH,M(col),g,0,.62,.2,.22);mesh(CONE,M(0xff8a3d),g,0,.6,.5,[.08,.24,.08]).rotation.x=PI/2;for(const s of[-1,1])mesh(SPH,F(0x0b1437),g,s*.1,.68,.38,.04);const w=[-1,1].map(s=>{const q=grp(g,s*.24,.42,0);mesh(SPH,M(0xffffff),q,s*.16,0,-.05,[.2,.06,.26]);return q});return{g,fly(t,on){w.forEach((q,i)=>q.rotation.z=(i?1:-1)*(on?Math.sin(t*34)*.9:.0)-(i?1:-1)*(on?0:1.1))}}}
const nest=grp(C1.b,0,2.3,-.35);mesh(new THREE.TorusGeometry(.5,.17,10,26).rotateX(PI/2),M(0xb5713a),nest,0,.12,0);const bd=[bird(nest,0x2a9dff),bird(nest,0xff5fa2),bird(nest,0x35e0c0)];bd[1].g.scale.setScalar(.6);bd[2].g.scale.setScalar(.6);
// ---- shot B: landscape
const hillC=[0xff5fa2,0x8b5cff,0x18c4b0,0xff8a3d,0xffc21f,0x35b3ff];const gB=mesh(new THREE.PlaneGeometry(500,400).rotateX(-PI/2),M(0x18c4b0),B,0,-.02,-120);gB.castShadow=false;
const cur=new THREE.CatmullRomCurve3([v(0,.05,16),v(0,.05,6),v(3.5,.05,-6),v(-4,.05,-20),v(5,.05,-36),v(-5,.05,-54),v(4,.05,-76),v(-5,.05,-104),v(6,.05,-140),v(0,.05,-190)]);
function ribbon(w,y,m){const n=420,p=[],ix=[];for(let i=0;i<=n;i++){const q=cur.getPoint(i/n),d=cur.getTangent(i/n),s=v(-d.z,0,d.x).normalize();for(const k of[-1,1])p.push(q.x+s.x*k*w,y,q.z+s.z*k*w);if(i<n){const a=i*2;ix.push(a,a+2,a+1,a+1,a+2,a+3)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();m.side=THREE.DoubleSide;const o=mesh(g,m,B);o.castShadow=false;return o}
ribbon(3.1,.02,F(0xffffff));ribbon(2.75,.04,M(0x3b2a9e));const route=ribbon(.55,.07,F(0x35e06a));
for(let i=0;i<62;i++){const s=i%2?1:-1,z=6-i*2.9,R=4+rnd(i+40)*7,off=8+rnd(i+60)*9+R*.75;const px=cur.getPoint(cl((16-z)/206)).x;const h=mesh(SPH,M(hillC[(i*5+Math.floor(i/3))%6]),B,px+s*off,-R*.25,z-4,[R,R*(.55+rnd(i+90)*.5),R]);h.castShadow=false}
for(let i=0;i<95;i++){const z=6-i*1.75,s=rnd(i+7)>.5?1:-1,px=cur.getPoint(cl((16-z)/206)).x,g=grp(B,px+s*(6.8+rnd(i+11)*5),0,z);const k=.7+rnd(i+13)*.8;mesh(CYL,M(0x7a3b1d),g,0,.5*k,0,[.13*k,1*k,.13*k]);i%3?mesh(SPH,M([0xff8a3d,0xff5fa2,0x35e06a,0xffd257][i%4]),g,0,1.6*k,0,[.8*k,.95*k,.8*k]):mesh(CONE,M([0x8b5cff,0x118d80][i%2]),g,0,1.9*k,0,[.8*k,2.2*k,.8*k])}
const sunD=mesh(new THREE.CircleGeometry(26,64),F(0xfff3b0),B,0,20,-230),sun2=mesh(new THREE.CircleGeometry(36,64),F(0xffd257),B,0,20,-231);const C2=car(B);
const SKY=[['#7ad7ff','#fff0b3'],['#ff8a5c','#ffd98a'],['#8b5cff','#ff9ecb'],['#19c3b2','#d7ff9e'],['#ff5fa2','#ffc68a'],['#3b6bff','#9fe8ff'],['#ff7a3d','#ffe07a'],['#6f3bff','#ff8fb8']],GND=['#7a5cff','#a03cff','#2a4bff','#ff6f61','#12a594','#ff5fa2','#5b3fe0','#7a3bd1'];
function draw(t){const a=t<T2;A.visible=a;B.visible=!a;
 if(a){const yr=t<2.1?0:cl((t-2.1)/(4.45-2.1))*7,n=Math.floor(yr),k=ss(.55,1,yr-n),i=Math.min(7,n),j=Math.min(7,n+1),sh=t>9.45?1:0;
  grad(x,[[0,hex(SKY[i][0],SKY[j][0],k)],[.62,hex(SKY[i][1],SKY[j][1],k)],[1,hex(SKY[i][1],SKY[j][1],k)]]);gA.material.color.set(hex(GND[i],GND[j],k));lot.material.color.set(hex(GND[i],GND[j],k)).multiplyScalar(.74);
  // clouds race
  x.fillStyle='rgba(255,255,255,.85)';for(let q=0;q<5;q++){const X=((q*340+(t*30+yr*620))%1700)-300,Y=560+q*74;x.beginPath();x.arc(X,Y,46,0,7);x.arc(X+58,Y-22,60,0,7);x.arc(X+124,Y,48,0,7);x.rect(X,Y,124,48);x.fill()}
  const G=yr/7,arr=t<.42?1-Math.pow(1-t/.42,2.2):1,off=mix(16,0,arr);C1.g.position.set(0,0,-off*.0);C1.g.position.x=mix(-2.7,0,arr);C1.g.rotation.y=mix(1.1,0,eo(t/.5))+0;
  const burst=t>9.45?cl((t-9.45)/.5):0,shk=t>9.4&&t<10.1?Math.sin(t*95)*.07*(1-cl((t-9.7)/.4)):0;
  gr.forEach(([m,h,d],q)=>{const g=h*back(cl((G*1.25-d*.25)))*(1-eo(burst*1.4));m.scale.set(.1*Math.min(1,g*2),Math.max(.001,g),.1*Math.min(1,g*2));m.position.y=g/2;m.visible=g>.01;m.rotation.z=(rnd(q+9)-.5)*.5+Math.sin(t*2.2+q)*.06});
  fl.forEach(([g,d],q)=>{const s=back(cl((yr-2.5-d*3.5)/.6))*(1-eo(burst*1.4));g.visible=s>.01;g.scale.setScalar(Math.max(.01,s));g.rotation.z=Math.sin(t*2+q)*.1});
  const w=Math.max(0,Math.sin((yr-.55)*PI*2*.5))*(yr>0&&yr<7?1:0);snow.scale.y=.45*w+.001;snow.visible=w>.04;
  tick.forEach((q,i)=>{const s=back(cl((yr-i-.4)/.3));const fo=burst*(3+i);q.visible=s>.01&&burst<.98;q.scale.set(.36*s,.5*s,.02);q.position.set(-.55+i*.17+(rnd(i+3)-.5)*fo*2.2,2.0+(i%3)*.05+fo*1.3-burst*burst*3,.8+fo*.6);q.rotation.z=(rnd(i+3)-.5)*.7+fo*1.7});
  const ns=back(cl((yr-3)/.5))*(burst<.9?1:0);nest.visible=ns>.01;nest.scale.setScalar(Math.max(.01,ns));nest.position.y=2.26+(snow.visible?.3*w:0);
  bd.forEach((q,i)=>{const on=burst>0,s=i?back(cl((yr-5-i*.5)/.4))*.6:1;q.g.visible=s>.01;q.g.scale.setScalar(Math.max(.01,s));q.g.position.set((i==0?0:i==1?-.34:.34)+burst*(i-1)*3.4,.12+burst*(3.4+i),(i?.22:-.1)+burst*1.5);q.g.rotation.y=(i-1)*.3+Math.sin(t*3+i*2)*.25;q.fly(t,on||(t>4.7&&t<5.2&&i==0))});
  win.forEach((m,i)=>m.color.set(rnd(i+Math.floor(yr*2)*31)>.45?'#fff1a8':'#c94a78'));
  const sleep=ss(2.3,3.6,t)*(1-ss(6.95,7.2,t)),bl=(t%2.7)<.1&&sleep<.1?0:1;
  C1.set({lx:key(t,[[0,0],[1.1,0],[1.35,-.8],[2.0,-.6],[2.3,0],[4.8,0],[5.05,-1],[6.4,-1],[6.95,0],[7.3,.35],[8.2,1],[9.2,0]]),ly:key(t,[[0,0],[1.35,.7],[2.2,0],[5.05,.9],[6.4,.8],[7.0,0],[7.3,.8],[9.2,0]]),open:Math.min(bl,key(t,[[0,1.1],[1.2,1.05],[2.2,1],[3.2,.38],[6.8,.42],[7.1,1.15]])),tilt:sleep*.25,mouth:key(t,[[0,1],[1.2,1],[1.5,.2],[2.4,-.5],[6.9,-.7],[7.3,.15],[8.6,.5],[9.5,1.1]]),happy:ss(9.6,9.9,t)*.6,sq:el(t,.42,20,6)*.13+el(t,9.45,26,5)*.12,rz:shk,y:-.12*G*(1-burst)+Math.abs(Math.sin(t*16))*.05*(t>9.9?1:0),roll:off*2});
  const z=key(t,[[0,13.8],[2,13.2],[4.5,14.2],[7,12.2],[9.3,10.8],[11.15,10.2]]);cam.position.set(key(t,[[0,3.2],[4.5,-2.2],[7,1.6],[11.2,.8]]),key(t,[[0,3.4],[4.5,4.2],[7,3.0],[11.2,2.6]]),z);cam.lookAt(0,2.55,0);sun.position.set(-7+yr*1.5%5,13,9);sun.target.position.set(0,0,0);
  cam.setViewOffset(W,H,0,-120,W,H)}
 else{const u=t-T2,q=eio(u/3.4);grad(x,[[0,'#4b2bd6'],[.3,'#ff5fa2'],[.5,'#ffb03a'],[1,'#ffe9a0']]);route.geometry.setDrawRange(0,Math.floor(420*eo(u/1.6))*6);
  const s=mix(.055,.40,Math.pow(cl(u/5),1.25)),p=cur.getPoint(s),d=cur.getTangent(s),d2=cur.getTangent(Math.min(1,s+.02));C2.g.position.copy(p);C2.g.rotation.y=Math.atan2(d.x,d.z);C2.set({roll:u*30,rz:cl((d2.x-d.x)*3,-.14,.14),y:Math.abs(Math.sin(u*13))*.06,mouth:1.2});
  const cs=Math.max(0,s-.062),cp=cur.getPoint(cs);cam.position.set(mix(1.5,0,q)+p.x*.55,mix(4.2,10.5,q),p.z+mix(11.5,20,q));cam.lookAt(p.x*.55,mix(1.6,3.4,q),p.z-mix(8,14,q));cam.setViewOffset(W,H,0,mix(60,540,q),W,H);sun.position.set(p.x-9,16,p.z+10);sun.target.position.copy(p);sunD.position.set(cam.position.x,mix(20,30,q),p.z-215);sun2.position.set(cam.position.x,mix(20,30,q),p.z-216);sunD.scale.setScalar(1+.03*Math.sin(t*3))}
 sun.target.updateMatrixWorld();ren.render(scene,cam);x.drawImage(ren.domElement,0,0);
 sticker(x,t,{a:-1,b:2.0,l:['Ziel','erreicht!'],Y:270,fs:150,bg:['#2A4BFF','#fff'],fg:['#fff',INK]});
 if(t>=2.1&&t<4.65){const yr=Math.min(7,1+Math.floor(cl((t-2.1)/2.35)*6.999)),u=((t-2.1)/2.35*7)%1,k=1+.16*(1-cl(u*3));x.save();x.font='800 330px P';x.letterSpacing='-14px';x.textAlign='center';x.fillStyle='#fff';x.translate(W/2-150,560);x.scale(k,k);x.shadowColor='rgba(11,20,55,.35)';x.shadowOffsetY=12;x.fillText(yr,0,0);x.restore();sticker(x,t,{a:2.1,b:4.65,l:[yr==1?'Jahr':'Jahre'],X:560,Y:400,fs:120,bg:'#FFD257',rot:.04})}
 sticker(x,t,{a:4.75,b:6.85,l:['Weiter','parkieren?'],Y:270,fs:150,bg:['#fff','#FF5FA2'],fg:[INK,'#fff']});
 sticker(x,t,{a:6.95,b:9.2,l:['Oder ein','neues Ziel?'],Y:270,fs:140,bg:['#fff','#FFD257']});
 if(t>=9.3&&t<11.05){const k=back((t-9.3)/.3);x.save();x.translate(W/2,430);x.scale(k,k);x.fillStyle='#fff';x.beginPath();x.roundRect(-460,-110,920,220,50);x.fill();x.lineWidth=12;x.strokeStyle='#2A4BFF';x.stroke();x.fillStyle='#4A5680';x.font='500 40px I';x.letterSpacing='0px';x.textAlign='left';x.fillText('Neues Ziel',-400,-36);x.fillStyle=INK;x.font='800 92px P';x.letterSpacing='-3px';const s='Ich will …'.slice(0,Math.floor(cl((t-9.5)/.7)*10));x.fillText(s,-404,68);if(Math.floor(t*3)%2==0)x.fillRect(-394+x.measureText(s).width,-10,8,92);x.restore()}
 sticker(x,t,{a:T2+.1,b:CTA-.05,l:['Neue Route!'],Y:300,fs:150,bg:'#35E06A',rot:-.03});
 sticker(x,t,{a:CTA,l:['Dein neues Ziel?','Schreib heute','einen Satz auf.'],Y:270,fs:112,bg:['#FFD257','#fff','#fff'],rot:-.012});button(x,t,CTA+.7,1310)}
{const f=new FontFace('I','url(Inter-Medium.otf)',{weight:'500'});f.load().then(q=>document.fonts.add(q)).then(()=>run(draw,c))}
