// t134 Wer dreht an der Uhr? Zweimal «flexible Arbeitszeiten», zwei gleiche Uhren. Beide gehen auf: Oben sitzt die Kurbel nur beim Betrieb, unten gibt es eine zweite Kurbel für die Person (Wende, grün). Schluss: Oben kommt die zweite Kurbel dazu, die Uhr wird ruhig.
function createFilm(THREE,W,H,canvas){
const DUR=15,G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',RA='#33465F',IN='#4D5F78',SO='#FFD166',HI='#8EC5FF',WH='#ffffff',T3=7.6,T4=10.8;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const back=(x,c=1.4)=>{x=clamp(x);return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const gl=document.createElement('canvas');gl.width=W;gl.height=H;
const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
const C=x=>new THREE.Color(x),s=new THREE.Scene();s.background=C(HI);const cHI=C(HI),cN=C(G);const cam=new THREE.PerspectiveCamera(26,W/H,1,120);
s.add(new THREE.HemisphereLight(0xffffff,0xeef2f6,1.95));
const sun=new THREE.DirectionalLight(0xffffff,1.8);sun.position.set(-6,11,18);sun.target.position.set(0,3,0);s.add(sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-6,right:6,top:8,bottom:-7,near:1,far:45});sun.shadow.radius=5;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;s.add(sun);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.65,...o});
const add=(g,m,x,y,z,p=s)=>{const b=new THREE.Mesh(g,m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
const box=(w,h,d,m,x,y,z,p=s)=>add(new THREE.BoxGeometry(w,h,d),m,x,y,z,p);
const cyl=(a,h,m,p,z=0,n=48)=>{const c=add(new THREE.CylinderGeometry(a,a,h,n),m,0,0,z,p);c.rotation.x=Math.PI/2;return c};
function gear(R,n,m,p){const g=new THREE.Group();p.add(g);cyl(R,.16,m,g);for(let i=0;i<n;i++){const a=i/n*6.2832,b=box(R*.3,R*.26,.16,m,Math.cos(a)*R*1.06,Math.sin(a)*R*1.06,0,g);b.rotation.z=a}cyl(R*.34,.2,M(G),g);return g}
function crank(m,p){const g=new THREE.Group();p.add(g);const w=add(new THREE.TorusGeometry(.5,.085,14,48),m,0,0,0,g);for(let i=0;i<3;i++){const a=i/3*6.2832,b=box(.09,.5,.08,m,-Math.sin(a)*.25,Math.cos(a)*.25,0,g);b.rotation.z=a}cyl(.13,.2,m,g);const k=new THREE.Object3D();k.position.set(0,.5,0);g.add(k);g.k=k;return g}
function per(col,hair,apron){const g=new THREE.Group(),bm=M(col);const up=new THREE.Group();g.add(up);
 add(new THREE.CapsuleGeometry(.34,.56,10,28),bm,0,.92,0,up);
 if(apron){const q=add(new THREE.CylinderGeometry(.355,.39,.5,32),M(G),0,.66,0,up)}
 else box(.3,.36,.05,M(WH),0,1.0,.33,up);
 const hd=new THREE.Group();hd.position.set(0,1.5,0);up.add(hd);add(new THREE.SphereGeometry(.31,32,24),M(MU),0,.22,0,hd);
 const h=add(new THREE.SphereGeometry(.335,32,20,0,6.2832,0,1.45),M(hair),0,.25,-.03,hd);h.rotation.x=-.3;if(apron)add(new THREE.SphereGeometry(.14,18,14),M(hair),0,.6,-.12,hd);
 for(const x of[-.105,.105])add(new THREE.SphereGeometry(.04,12,10),new THREE.MeshBasicMaterial({color:G}),x,.2,.295,hd);
 const sm=add(new THREE.TorusGeometry(.085,.02,8,20,Math.PI),new THREE.MeshBasicMaterial({color:G}),0,.1,.292,hd);sm.castShadow=false;
 const ar=[-1,1].map(q=>{const p=new THREE.Group();p.position.set(q*.36,1.24,0);up.add(p);const a=add(new THREE.CapsuleGeometry(.1,.42,6,16),bm,0,-.27,0,p);const f=add(new THREE.SphereGeometry(.12,16,12),M(MU),0,-.6,0,p);p.a=a;p.f=f;return p});
 const lg=[-1,1].map(q=>{const p=new THREE.Group();p.position.set(q*.16,.42,0);g.add(p);add(new THREE.CapsuleGeometry(.115,.2,6,14),M(apron?IN:RA),0,-.2,0,p);return p});
 return{g,up,hd,ar,lg,sm}}
const DN=new THREE.Vector3(0,-1,0),v=new THREE.Vector3();
function reach(p,i,obj){const a=p.ar[i];p.g.updateMatrixWorld(true);obj.getWorldPosition(v);a.parent.worldToLocal(v).sub(a.position);const d=v.length();a.quaternion.setFromUnitVectors(DN,v.normalize());const k=clamp(d/.6,.75,1.5);a.a.scale.y=k;a.a.position.y=-.27*k;a.f.position.y=-.6*k}
function rest(p,i,x,z){const a=p.ar[i];a.rotation.set(x,0,z);a.a.scale.y=1;a.a.position.y=-.27;a.f.position.y=-.6}
const CY=1.62,RC=1.12;
function stage(){const S=new THREE.Group(),R=new THREE.Group();s.add(S);S.add(R);
 add(new THREE.CylinderGeometry(2.62,2.62,.2,96),M(WH),0,-.1,0,R).castShadow=false;add(new THREE.CylinderGeometry(2.63,2.63,.09,96),M(RA),0,-.24,0,R).castShadow=false;
 const wm=M(WH,{transparent:true});const wall=box(4.5,3.15,.12,wm,0,1.575,-.75,R);
 const ax=new THREE.Group();ax.position.set(.62,CY,0);R.add(ax);
 const cl=new THREE.Group();ax.add(cl);cyl(RC,.14,M(SO),cl);const rim=add(new THREE.TorusGeometry(RC,.1,16,72),M(RA),0,0,.02,cl);
 for(let i=0;i<12;i++){const a=i/12*6.2832,b=box(i%3?.05:.085,i%3?.12:.22,.05,M(G),Math.sin(a)*.88,Math.cos(a)*.88,.08,cl);b.rotation.z=-a}
 const hand=(l,w,z)=>{const g=new THREE.Group();cl.add(g);g.position.z=z;box(w,l,.05,M(G),0,l/2-.1,0,g);return g};const hh=hand(.6,.13,.13),mh=hand(.9,.085,.19);cyl(.11,.14,M(G),cl,.17);
 const post=box(.16,1,.16,M(RA),0,-RC-.05,-.12,cl);
 const g1=gear(.6,12,M(WH),ax),g2=gear(.36,9,M(SO),ax),sh=cyl(.055,1,M(MU),ax),kb=crank(M(IN),ax),kp=crank(M(GR,{emissive:GR,emissiveIntensity:.28}),ax);
 const sp=cyl(.055,1,M(MU),ax);
 const A=per(WH,G,1),B=per(IN,G,0);R.add(A.g,B.g);
 const tr=new THREE.Group();s.add(tr);add(new THREE.CylinderGeometry(.42,.4,.05,36),M(RA),0,0,0,tr);const cups=[-.17,.17].map(x=>{const c=new THREE.Group();c.position.set(x,.03,0);tr.add(c);add(new THREE.CylinderGeometry(.115,.09,.22,24),M(SO),0,.11,0,c);return c});
 return{S,R,wall,wm,ax,cl,hh,mh,post,g1,g2,sh,sp,kb,kp,A,B,tr,cups}}
const U=stage(),D=stage();
// Nachtblaue Fläche hinter der Schlussszene
const sh=new THREE.Shape(),pw=3.18,ph=2.05,pr=.22;sh.moveTo(-pw+pr,-ph);sh.lineTo(pw-pr,-ph);sh.quadraticCurveTo(pw,-ph,pw,-ph+pr);sh.lineTo(pw,ph-pr);sh.quadraticCurveTo(pw,ph,pw-pr,ph);sh.lineTo(-pw+pr,ph);sh.quadraticCurveTo(-pw,ph,-pw,ph-pr);sh.lineTo(-pw,-ph+pr);sh.quadraticCurveTo(-pw,-ph,-pw+pr,-ph);
const moon=new THREE.Mesh(new THREE.ShapeGeometry(sh),new THREE.MeshBasicMaterial({color:G}));moon.position.set(0,.95,-6);s.add(moon);
const PAN=[[0,4.1,['Flexible','Arbeitszeiten.','Wer dreht an der Uhr?']],[4.1,7.6,['Oben dreht','nur der Betrieb.']],[7.6,10.8,['Unten','drehst du mit.']],[10.8,15.1,['Frag heute:','«Wo kann ich','mitbestimmen?»']]];
const c=canvas.getContext('2d');
function text(t){c.textAlign='left';c.textBaseline='alphabetic';
 PAN.forEach(([a,b,l],i)=>{if(t<a||t>=b)return;const k=i==0?1:back((t-a)/.4),o=(i==0?1:clamp((t-a)/.22))*(i==3?1:clamp((b-t)/.12)),fs=i==0?88:l.length>2?92:104;
  c.globalAlpha=o;c.fillStyle=i==2?WH:G;c.font=`800 ${fs}px Inter`;c.letterSpacing=(-fs*.035)+'px';l.forEach((x,j)=>c.fillText(x,92,(l.length>2?326:345)+j*(fs+6)+(1-k)*32));c.globalAlpha=1});
 if(t>12.2){const k=back((t-12.2)/.4),y=1336+(1-k)*30;c.globalAlpha=clamp((t-12.2)/.25);c.fillStyle=G;c.beginPath();c.roundRect(96,y,888,108,18);c.fill();
  c.fillStyle='#fff';c.font='800 42px Inter';c.letterSpacing='-1px';c.fillText('Link in der Bio',136,y+69);c.strokeStyle='#fff';c.lineWidth=7;c.beginPath();c.moveTo(880,y+54);c.lineTo(938,y+54);c.moveTo(922,y+38);c.lineTo(938,y+54);c.lineTo(922,y+70);c.stroke();c.globalAlpha=1}}
const wild=t=>2.6*Math.sin(t*2.3+.4)+1.5*Math.sin(t*4.9)+.5*t;
// o: Öffnung 0..1, w: Wildheit 0..1, kp: zweite Kurbel 0..1, th: Winkel
function pose(X,t,o,w,kp,th,walkIn,cheer=0){
 X.R.rotation.y=-1.1*o+(1-o)*.0;X.R.position.x=mix(0,.05,o);X.ax.position.x=mix(.62,0,ez(o));
 X.wm.opacity=1-io(o,.05,.45);X.wall.visible=X.wm.opacity>.02;X.wall.castShadow=X.wm.opacity>.6;
 const ex=(z0,z1,d=0)=>mix(z0,z1,back((o-d)/(1-d),.9)*(o>d?1:0));
 X.cl.position.z=ex(-.55,.42);X.post.scale.y=(CY-RC+.1)*1;X.post.position.y=-RC-(CY-RC)/2+.02;
 X.g1.position.z=ex(-.9,-.32,.1);X.g2.position.z=ex(-.95,-.74,.2);X.kb.position.z=ex(-1.1,-1.42,.2);X.g2.position.y=0;
 X.sh.scale.y=Math.max(.01,X.cl.position.z-X.kb.position.z);X.sh.position.z=(X.cl.position.z+X.kb.position.z)/2;
 X.kp.visible=X.sp.visible=kp>.01;const zp=X.cl.position.z+.25+.9*kp;X.kp.position.z=zp;X.kp.scale.setScalar(Math.max(.01,kp*1.3));X.sp.scale.y=Math.max(.01,zp-X.cl.position.z);X.sp.position.z=(zp+X.cl.position.z)/2;
 X.mh.rotation.z=-th;X.hh.rotation.z=-th/4;X.g1.rotation.z=-th*.8;X.g2.rotation.z=th*1.3;X.kb.rotation.z=-th;X.kp.rotation.z=-th+1.6;
 // Betrieb hinter der Uhr
 X.B.g.position.set(0,0,mix(-1.75,-2.02,o));X.B.g.rotation.y=0;X.B.up.rotation.x=.12+.05*Math.sin(th);X.B.sm.rotation.z=kp>.9||w<.3?Math.PI:0;X.B.sm.position.y=kp>.9||w<.3?.14:.08;
 X.B.lg.forEach((l,i)=>l.rotation.x=(i?-.3:.3)*.6);
 // Person vorne
 const run=w*(1-walkIn),sw=Math.sin(t*15),px=mix(-1.6,0,walkIn),pz=mix(.75,2.2,walkIn);
 X.A.g.position.set(px+run*.22*Math.sin(t*3.1),Math.abs(sw)*.1*run+cheer*Math.abs(Math.sin(t*7))*.14,pz);X.A.g.rotation.y=mix(.35+run*.9*Math.sin(t*3.1),Math.PI,walkIn);
 X.A.lg[0].rotation.x=sw*.9*run;X.A.lg[1].rotation.x=-sw*.9*run;X.A.up.rotation.z=run*.13*Math.sin(t*6.2);X.A.hd.rotation.z=.05*Math.sin(t*2);
 X.A.sm.rotation.z=w<.5?Math.PI:0;X.A.sm.position.y=w<.5?.14:.08;
 X.R.updateMatrixWorld(true);reach(X.B,0,X.kb.k);reach(X.B,1,X.kb.k);
 rest(X.A,0,0,-.25-run*.5*Math.abs(sw));rest(X.A,1,0,2.8+run*.12*Math.sin(t*9));{const a=X.A.ar[1];a.a.scale.y=1.3;a.a.position.y=-.35;a.f.position.y=-.8}if(kp>.6&&walkIn>.8)reach(X.A,0,X.kp.k);
 X.A.g.updateMatrixWorld(true);X.A.ar[1].f.getWorldPosition(v);X.tr.scale.setScalar(X.S.scale.x);X.tr.position.set(v.x,v.y+.14,v.z);X.tr.rotation.set(0,0,run*.3*Math.sin(t*8));X.cups.forEach((q,i)=>{q.position.y=.03+run*.2*Math.abs(Math.sin(t*8+i*1.3));q.rotation.z=run*.35*Math.sin(t*11+i*2)})}
function draw(t){
 const EN=t>=T4,q=t-T4,ni=(t>=T3&&!EN)?io(t,T3,T3+.2):0;s.background.copy(cHI).lerp(cN,ni);
 moon.visible=EN;[D.S,D.tr].forEach(x=>x.visible=!EN);
 if(!EN){U.S.position.y=4.0;D.S.position.y=0;
  const ou=io(t,4.0,5.5),od=io(t,7.5,8.7);
  pose(U,t,ou,1,0,wild(t),0);pose(D,t,od,0,back((t-8.45)/.5,1.6)*(t>8.45?1:0),t*.75+.6,io(t,8.4,9.1));
  const f=io(t,4.0,5.2),g=io(t,7.5,8.7);cam.fov=26;const Dd=mix(mix(29.0,27.0,f),26.6,g),ly=mix(mix(4.45,4.75,f),3.75,g);cam.position.set(0,ly+4.2,Dd);cam.lookAt(0,ly,0);cam.clearViewOffset()}
 else{U.S.position.y=0;const kp=q>.75?back((q-.75)/.5,1.7):0,calm=io(q,1.0,1.9),t0=T4+1.0;
  const th=t<t0?wild(t):mix(wild(t0+(1-Math.exp(-(t-t0)*2.2))/2.2),wild(t0)+(t-t0)*1.1,calm);
  pose(U,t,1,1-calm,kp,th,io(q,.35,1.15),io(q,2.0,2.3)*(1-io(q,3.0,3.5)));
  cam.fov=26;cam.position.set(0,5.6,22.2-.12*q);cam.lookAt(0,1.62,0);cam.setViewOffset(W,H,0,-15,W,H)}
 cam.updateProjectionMatrix();r.render(s,cam);c.drawImage(gl,0,0);text(t)}
return{draw,DUR}}
