// t133 Drei Kabinen. Drei Köche gehen in drei Umkleidekabinen. Vorhang eins: Koch. Vorhang zwei: Koch. Wende: Vorhang drei, ein anderer Beruf, und die Bühne füllt sich zu 34,5 % grün (Bühne = 100 Latten = alle, die die Stelle gewechselt haben).
function createFilm(THREE,W,H,canvas){
const DUR=15,G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',IN='#4D5F78',AP='#FFB38A',HI='#8EC5FF',WH='#ffffff';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const back=(x,c=1.4)=>{x=clamp(x);return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const gl=document.createElement('canvas');gl.width=W;gl.height=H;
const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
const C=x=>new THREE.Color(x),s=new THREE.Scene(),bg=C(AP);s.background=bg;const cam=new THREE.PerspectiveCamera(26,W/H,1,120);
s.add(new THREE.HemisphereLight(0xffffff,0xeef2f6,1.9));
const sun=new THREE.DirectionalLight(0xffffff,1.9);sun.position.set(-5,12,13);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-7,right:7,top:8,bottom:-5,near:1,far:40});sun.shadow.radius=5;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;s.add(sun);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.7,...o});
const add=(g,m,x,y,z,p=s)=>{const b=new THREE.Mesh(g,m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
const box=(w,h,d,m,x,y,z,p=s)=>add(new THREE.BoxGeometry(w,h,d),m,x,y,z,p);
const SP=2.2,SW=6.75,CH=3.7;
// Bühne: 100 Latten
const cW=C(WH),cL=C(LI),cM=C(MU),cGr=C(GR),cN=C(G),cA=C(AP);
const tiles=[];const tw=SW/100;
for(let i=0;i<100;i++){const m=M(WH,{emissive:GR,emissiveIntensity:0});const b=box(tw*.86,.62,2.7,m,SW/2-tw*(i+.5),-.31,.45);tiles.push(b)}
// 34,5: die 35. Latte ist zur Hälfte grün
const half=box(tw*.43,.625,2.705,M(GR,{emissive:GR,emissiveIntensity:.35}),SW/2-tw*34.25,-.31,.45);half.visible=false;
box(SW,.5,2.6,M(MU),0,-.3,.45);
// Kabinen
const cab=[-1,0,1].map(k=>{const g=new THREE.Group();g.position.set(k*SP,0,-.35);s.add(g);const w=2.05,wm=M(WH);
 box(.12,CH,1.6,wm,-w/2+.06,CH/2,0,g);box(.12,CH,1.6,wm,w/2-.06,CH/2,0,g);box(w,CH,.1,M(RA),0,CH/2,-.78,g);
 box(w+.06,.42,.24,M(G),0,CH-.05,.78,g);
 const cu=new THREE.Group();cu.position.set(-w/2+.14,0,.66);g.add(cu);const fm=M(HI),n=9,fw=(w-.28)/n;
 for(let i=0;i<n;i++){const f=add(new THREE.CylinderGeometry(fw*.62,fw*.62,CH-.45,18),fm,fw*(i+.5),(CH-.45)/2+.05,i%2?.05:-.03,cu);f.userData.i=i}
 return{g,cu}});
// Personen
const toqG=()=>{const g=new THREE.Group(),m=M(WH);add(new THREE.CylinderGeometry(.27,.25,.3,28),m,0,.13,0,g);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;add(new THREE.SphereGeometry(.17,20,16),m,Math.cos(a)*.17,.38,Math.sin(a)*.17,g)}add(new THREE.SphereGeometry(.2,20,16),m,0,.44,0,g);add(new THREE.CylinderGeometry(.262,.262,.07,28),M(G),0,.03,0,g);return g};
const helG=()=>{const g=new THREE.Group(),m=M(HI,{roughness:.4});add(new THREE.SphereGeometry(.33,32,20,0,7,0,1.57),m,0,0,0,g);const br=add(new THREE.CylinderGeometry(.42,.42,.045,36),m,0,.0,.06,g);br.scale.z=1.12;const ri=add(new THREE.TorusGeometry(.33,.045,12,32,Math.PI),M(WH),0,0,0,g);ri.rotation.y=Math.PI/2;return g};
function per(col,apron){const g=new THREE.Group(),bm=M(col);s.add(g);const up=new THREE.Group();g.add(up);
 add(new THREE.CapsuleGeometry(.36,.62,10,28),bm,0,.95,0,up);
 if(apron){box(.44,.5,.06,M(G),0,.72,.345,up);for(const y of[1.12,1.28])for(const x of[-.09,.09])add(new THREE.SphereGeometry(.03,10,8),M(G),x,y,.345,up)}
 else{const q=add(new THREE.CylinderGeometry(.375,.375,.13,32),M(G),0,.72,0,up);for(const x of[-.18,.18]){const v=box(.09,.55,.05,M(WH),x,1.1,.335,up);v.rotation.x=-.05}}
 const hd=new THREE.Group();hd.position.set(0,1.55,0);up.add(hd);add(new THREE.SphereGeometry(.31,32,24),M(MU),0,.22,0,hd);for(const x of[-.105,.105])add(new THREE.SphereGeometry(.038,12,10),new THREE.MeshBasicMaterial({color:G}),x,.25,.29,hd);
 const sm=add(new THREE.TorusGeometry(.085,.018,8,20,Math.PI),new THREE.MeshBasicMaterial({color:G}),0,.17,.292,hd);sm.rotation.z=Math.PI;sm.castShadow=false;
 const hat=new THREE.Group();hat.position.set(0,.42,-.02);hd.add(hat);
 const ar=[-1,1].map(q=>{const p=new THREE.Group();p.position.set(q*.38,1.3,0);up.add(p);add(new THREE.CapsuleGeometry(.105,.42,6,16),bm,0,-.25,0,p);const h=add(new THREE.SphereGeometry(.12,16,12),M(MU),0,-.55,0,p);return p});
 const lg=[-1,1].map(q=>{const p=new THREE.Group();p.position.set(q*.17,.42,0);g.add(p);add(new THREE.CapsuleGeometry(.12,.2,6,14),M(RA),0,-.18,0,p);return p});
 return{g,up,hd,hat,ar,lg}}
const P=[per(WH,1),per(WH,1),per(WH,1)],N=per(HI,0);P.forEach(p=>{p.tq=toqG();p.hat.add(p.tq)});const hel=helG();N.hat.add(hel);
// Hammer
const ham=new THREE.Group();N.ar[1].add(ham);ham.position.set(0,-.55,0);box(.07,.75,.07,M(MU),0,-.3,.0,ham).position.set(0,.0,.3);ham.children[0].rotation.x=Math.PI/2;box(.34,.17,.17,M(WH),0,0,.68,ham);
// fliegende Kleider über den Kabinen
const fly=[0,1,2].map(k=>{const q=toqG();s.add(q);return q}),flh=helG();s.add(flh);
const S=1.25;[...P,N].forEach(p=>p.g.scale.setScalar(S));fly.forEach(q=>q.scale.setScalar(S));flh.scale.setScalar(S);
const PAN=[[0,4.0,['Neue Stelle.','Neuer Beruf?'],G],[4.0,7.15,['Zu spät dafür?'],G],[7.2,11.25,['','Mehr als jede','dritte Person.'],WH],[11.25,15.1,['Frag heute jemanden,','wie der Wechsel war.'],G]];
const c=canvas.getContext('2d');
function text(t){c.textAlign='left';c.textBaseline='alphabetic';
 PAN.forEach(([a,b,l,col],i)=>{if(t<a||t>=b)return;const k=i==0?1:back((t-a)/.4),o=(i==0?1:clamp((t-a)/.22))*(i==3?1:clamp((b-t)/.12));
  c.globalAlpha=o;c.fillStyle=col;const fs=i==3?90:112;c.font=`800 ${fs}px Inter`;c.letterSpacing=(-fs*.035)+'px';const y0=345+(1-k)*36;
  if(i==2){const v=34.5*io(t,7.35,8.75);c.fillStyle=GR;c.font='800 190px Inter';c.letterSpacing='-7px';c.fillText(v.toFixed(1).replace('.',',')+' %',86,400+(1-k)*36);c.fillStyle=col;c.font='800 88px Inter';c.letterSpacing='-3px';c.fillText(l[1],92,508);c.fillText(l[2],92,600)}
  else l.forEach((x,j)=>c.fillText(x,92,y0+j*(fs+8)));c.globalAlpha=1});
 if(t>7.9&&t<11.25){c.globalAlpha=clamp((t-7.9)/.3)*clamp((11.25-t)/.12);c.fillStyle=MU;c.font='500 30px Inter';c.letterSpacing='0px';['Schweiz: Von allen, die 2022 bis 2023 die Stelle','wechselten, orientierten sich 34,5 % beruflich neu.','Quelle: BFS, Arbeitskräfteerhebung SAKE'].forEach((x,j)=>c.fillText(x,92,1376+j*37));c.globalAlpha=1}
 if(t>12.2){const k=back((t-12.2)/.4),y=1336+(1-k)*30;c.globalAlpha=clamp((t-12.2)/.25);c.fillStyle=G;c.beginPath();c.roundRect(96,y,888,108,18);c.fill();
  c.fillStyle='#fff';c.font='800 42px Inter';c.letterSpacing='-1px';c.fillText('Link in der Bio',136,y+69);c.strokeStyle='#fff';c.lineWidth=7;c.beginPath();c.moveTo(880,y+54);c.lineTo(938,y+54);c.moveTo(922,y+38);c.lineTo(938,y+54);c.lineTo(922,y+70);c.stroke();c.globalAlpha=1}}
const OPEN=[2.45,4.75,7.35];
function pose(p,x,z,ry,t,{walk=0,cheer=0,nod=0,hop=0}){p.g.position.set(x,Math.abs(Math.sin(t*9))*.07*walk+hop,z);p.g.rotation.y=ry;const sw=Math.sin(t*9);p.lg[0].rotation.x=sw*.75*walk;p.lg[1].rotation.x=-sw*.75*walk;
 p.ar[0].rotation.set(-sw*.7*walk,0,-.16-2.3*cheer-.2*cheer*Math.sin(t*9));p.ar[1].rotation.set(sw*.7*walk,0,.16+2.3*cheer+.2*cheer*Math.sin(t*9));p.hd.rotation.set(nod,0,Math.sin(t*2.1+x)*.05)}
function draw(t){
 const dark=(t>=7.2&&t<11.25)?io(t,7.2,7.45):0,EN=t>=11.25,q=t-11.25;
 bg.copy(cA).lerp(cN,dark);
 // hinein, umziehen, heraus
 [0,1,2].forEach(k=>{const p=P[k],x=(k-1)*SP,ent=io(t,-.55+k*.1,.75+k*.1),op=OPEN[k],o=t<op?0:back((t-op)/.45,1.1);
  const shut=io(t,.75+k*.1,1.15+k*.1);let w=1-shut;w=t<op?mix(.16,1,shut):mix(1,.16,o);cab[k].cu.scale.x=w;
  const busy=(t>1.1+k*.1&&t<op)?1:0,amp=k==2&&t>4.9?1.9:1;cab[k].cu.children.forEach((f,i)=>f.position.z=(i%2?.05:-.03)+busy*.09*amp*Math.sin(t*15+i*1.7+k)*Math.max(0,Math.sin(t*3.1+k*2)+.35));
  cab[k].g.rotation.z=busy*.013*amp*Math.sin(t*19+k)*(k==2&&t>5.6?1.6:1);
  p.g.visible=!(k==2&&t>2);
  const out=t>op?back((t-op-.1)/.5,1.2):0;
  pose(p,x,mix(mix(2.5,-.35,ent),1.0,out),t<op-.3?mix(Math.PI,Math.PI,ent):0,t,{walk:t<op?(1-io(t,.6,.8)):0,cheer:k<2?.0:0,hop:t>op?Math.abs(Math.sin((t-op)*8))*.18*(1-io(t,op+.3,op+.8)):0});
  // Mütze fliegt über die Kabine
  const f=fly[k],per=1.35,u=((t-1.25-k*.42)%per)/per,vis=t>1.25+k*.42&&t<op-.25&&u<.7;f.visible=vis;const uu=u/.7;f.position.set(x+(uu-.5)*.7,CH-.45+4*uu*(1-uu)*1.05,-.35);f.rotation.z=uu*6.28;p.tq.visible=true});
 const u3=((t-5.35)%1.05)/1.05;flh.visible=t>5.35&&t<7.1&&u3<.8;{const uu=u3/.8;flh.position.set(SP-.2+.4*uu,CH-.45+4*uu*(1-uu)*1.1,-.1);flh.rotation.set(.3,0,-uu*6.28)}if(t>5.3)fly[2].visible=false;
 N.g.visible=t>6;const o3=t>7.35?back((t-7.45)/.55,1.3):0;
 pose(N,SP,mix(-.35,1.0,o3),0,t,{cheer:io(t,7.6,7.95)*(1-io(t,10.2,10.7)),hop:t>7.6?Math.abs(Math.sin((t-7.6)*6))*.32*(1-io(t,9.2,10)):0});
 if(t>8&&t<11.25)[0,1].forEach(k=>{P[k].g.rotation.y=.75*io(t,8,8.5);P[k].hd.rotation.x=-.1});
 // Bühne füllt sich
 const fill=(t>=7.2&&!EN)?34.5*io(t,7.35,8.75):0;tiles.forEach((b,i)=>{const on=i<34&&fill>=i+1;const f=on?1:0;b.material.color.copy(cW).lerp(cGr,f);b.material.emissiveIntensity=.3*f;b.position.y=-.31+(on?.12*Math.max(0,1-Math.abs(fill-i-3)/4):0)});half.visible=fill>34.4;
 // Schluss: Koch fragt, sie tauschen die Hüte
 P[0].hat.position.set(0,.42,-.02);N.hat.position.set(0,.42,-.02);P[0].hat.rotation.z=N.hat.rotation.z=0;ham.visible=t>7.45;P[1].g.visible=true;
 if(EN){const w=io(q,-.3,.6);P[1].g.visible=false;[1].forEach(k=>cab[k].cu.scale.x=1);cab[2].cu.scale.x=.16;ham.visible=false;
  const sp=io(q,.3,.6),sw=io(q,1.75,2.35),j=io(q,2.35,2.6)*(1-io(q,3.2,3.7));const hp=Math.abs(Math.sin((q-2.35)*7))*.22*j;
  pose(P[0],mix(-SP,-.82,w),1.35,mix(.9,.6,w),t,{walk:1-w,cheer:j,hop:hp});pose(N,mix(SP,.82,w),1.35,-mix(.9,.6,w),t,{walk:1-w,cheer:j,hop:hp*.8});
  if(q<2.2){const g=io(q,.35,.7)*(1-io(q,1.1,1.5));P[0].ar[1].rotation.set(-1.3*g-.15*Math.sin(q*9)*g,0,.2);const g2=io(q,1.0,1.35);N.ar[0].rotation.set(-1.1*g2-.3*Math.sin(q*8)*g2,0,-.25);N.hd.rotation.x=.12*Math.sin(q*9)*g2}
  // Hüte tauschen im Bogen
  P[0].g.updateMatrixWorld(true);N.g.updateMatrixWorld(true);const a=new THREE.Vector3(0,.42,-.02),b=a.clone();P[0].hd.localToWorld(a);N.hd.localToWorld(b);
  const pa=a.clone().lerp(b,sw);pa.y+=Math.sin(Math.PI*sw)*1.0;const pb=b.clone().lerp(a,sw);pb.y+=Math.sin(Math.PI*sw)*.45;pb.z+=Math.sin(Math.PI*sw)*.5;
  P[0].hat.position.copy(P[0].hd.worldToLocal(pa));N.hat.position.copy(N.hd.worldToLocal(pb));P[0].hat.rotation.z=-6.283*sw;N.hat.rotation.z=6.283*sw}
 const pu=io(t,7.0,8.0);
 if(!EN){const az=mix(-.08,.05,clamp(t/11));cam.fov=26;const D=mix(mix(28.9,27.9,io(t,0,7)),28.4,pu);cam.position.set(Math.sin(az)*D,4.0,Math.cos(az)*D);cam.lookAt(0,1.15,0);cam.setViewOffset(W,H,0,mix(-82,-60,pu),W,H)}
 else{cam.fov=26;cam.position.set(-.5+.25*q,3.0,21.6-.15*q);cam.lookAt(0,1.55,0);cam.setViewOffset(W,H,0,-45,W,H)}
 cam.updateProjectionMatrix();r.render(s,cam);c.drawImage(gl,0,0);text(t)}
return{draw,DUR}}
