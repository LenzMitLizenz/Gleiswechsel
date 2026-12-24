// t121 Zu viele Halte. Abstrakte Gleiskarte: du fährst beim «Erzählen Sie von sich» jeden Umweg, das Gegenüber schläft ein. Wende: gerade grüne Strecke mit drei Halten.
function createFilm(THREE,W,H,canvas){
const G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',IN='#4D5F78',PU='#24364F',AP='#FFB38A',WH='#ffffff';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const back=(x,c=1.4)=>{x=clamp(x);return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const gl=document.createElement('canvas');gl.width=W;gl.height=H;
const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
const s=new THREE.Scene(),bg=new THREE.Color(G);s.background=bg;const cam=new THREE.PerspectiveCamera(30,W/H,1,120);
s.add(new THREE.HemisphereLight(0xffffff,0xa9bcd0,1.75));
const sun=new THREE.DirectionalLight(0xffffff,2.0);sun.position.set(-6,14,11);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:50});sun.shadow.radius=6;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;s.add(sun);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.65,...o}),C=x=>new THREE.Color(x);
const add=(g,m,x,y,z,p)=>{const b=new THREE.Mesh(g,m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
const cG=C(G),cL=C(LI),cW=C(WH),cM=C(MU),cR=C(RA),cP=C(PU),cI=C(IN),cGr=C(GR),cA=C(AP);
const c=canvas.getContext('2d');
function text(t,PAN,BT){c.textAlign='left';c.textBaseline='alphabetic';const n=PAN.length-1;
 PAN.forEach(([a,b,l,col,fs,tag],i)=>{if(t<a||t>=b)return;const k=i==0?1:back((t-a)/.4),o=(i==0?1:clamp((t-a)/.2))*(i==n?1:clamp((b-t)/.12));
  c.globalAlpha=o;c.fillStyle=col;c.font=`800 ${fs}px Inter`;c.letterSpacing=(-fs*.035)+'px';l.forEach((x,j)=>c.fillText(x,92,350+j*fs*1.08+(1-k)*36));
  if(tag){const w=c.measureText(l[l.length-1]).width;c.fillStyle=MU;c.font='500 34px Inter';c.letterSpacing='0px';c.fillText(tag,92+w+24,350+(l.length-1)*fs*1.08)}c.globalAlpha=1});
 if(t>BT){const k=back((t-BT)/.4),y=1336+(1-k)*30;c.globalAlpha=clamp((t-BT)/.25);c.fillStyle=GR;c.beginPath();c.roundRect(96,y,888,108,18);c.fill();
  c.fillStyle=G;c.font='800 42px Inter';c.letterSpacing='-1px';c.fillText('Link in der Bio',136,y+69);c.strokeStyle=G;c.lineWidth=7;c.beginPath();c.moveTo(880,y+54);c.lineTo(938,y+54);c.moveTo(922,y+38);c.lineTo(938,y+54);c.lineTo(922,y+70);c.stroke();c.globalAlpha=1}}
function sh(w,d,rad,bite=0){const a=w/2,b=d/2,q=new THREE.Shape();q.moveTo(-a+rad,-b);
 // Biss vorne rechts: drei Bögen
 if(bite){const R=bite;for(let i=0;i<=48;i++){const f=Math.PI-i/48*Math.PI/2,rr=R*(1-.09*Math.pow(Math.abs(Math.sin(i/48*Math.PI*3)),.7));q.lineTo(a+Math.cos(f)*rr,-b+Math.sin(f)*rr)}}
 else{q.lineTo(a-rad,-b);q.quadraticCurveTo(a,-b,a,-b+rad)}
 q.lineTo(a,b-rad);q.quadraticCurveTo(a,b,a-rad,b);q.lineTo(-a+rad,b);q.quadraticCurveTo(-a,b,-a,b-rad);q.lineTo(-a,-b+rad);q.quadraticCurveTo(-a,-b,-a+rad,-b);return q}
function ex(w,h,d,rad,bite=0,v=.08){const g=new THREE.ExtrudeGeometry(sh(w-2*v,d-2*v,rad,bite),{depth:Math.max(.01,h-2*v),bevelEnabled:true,bevelSize:v,bevelThickness:v,bevelSegments:4,curveSegments:14});g.rotateX(-Math.PI/2);g.translate(0,v,0);return g}
const tex=(txt,w,h,fs,col,bgc)=>{const q=document.createElement('canvas');q.width=w;q.height=h;const x=q.getContext('2d');x.clearRect(0,0,w,h);x.fillStyle=col;x.font=`800 ${fs}px Inter`;x.textAlign='center';x.textBaseline='middle';x.letterSpacing=(-fs*.03)+'px';x.fillText(txt,w/2,h/2+fs*.04);const T=new THREE.CanvasTexture(q);T.colorSpace=THREE.SRGBColorSpace;T.anisotropy=8;return T};
// Strecke: Umwege (Kringel) und gerade Strecke
const DUR=14.5,Z0=5.6,Z1=-5.2;
const gM=new THREE.MeshLambertMaterial({color:G}),gr=new THREE.Mesh(new THREE.PlaneGeometry(120,120).rotateX(-Math.PI/2),new THREE.ShadowMaterial({color:'#0B1A2E',opacity:.3}));gr.receiveShadow=true;s.add(gr);
const P=[[0,5.6],[1.5,4.2],[2.3,2.4],[1.2,.9],[-.6,1.4],[-.9,3.2],[-2.3,3.6],[-2.6,1.6],[-1.6,-.2],[.3,-1.0],[2.1,-.9],[2.6,-2.5],[1.1,-3.1],[-.4,-2.0],[-2.0,-1.8],[-2.6,-3.0]].map(p=>new THREE.Vector3(p[0],0,p[1]));
const CU=new THREE.CatmullRomCurve3(P,false,'centripetal'),N=700,CP=[...Array(N+1)].map((_,i)=>CU.getPointAt(i/N)),CT=CP.map((_,i)=>CU.getTangentAt(i/N));
function ribbon(off,w,h,y){const pos=[],ix=[];for(let i=0;i<=N;i++){const p=CP[i],q=CT[i],nx=-q.z,nz=q.x;for(const[a,b]of[[off-w,0],[off-w,h],[off+w,h],[off+w,0]])pos.push(p.x+nx*a,y+b,p.z+nz*a);if(i<N){const k=i*4;for(const j of[0,1,2])ix.push(k+j,k+j+1,k+j+4,k+j+1,k+j+5,k+j+4)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();return g}
const raM=M(WH,{side:THREE.DoubleSide}),swM=M(IN);const TG=new THREE.Group();s.add(TG);
const rails=[-.36,.36].map(o=>add(ribbon(o,.055,.1,.07),raM,0,0,0,TG));
const NS=112,sl=new THREE.InstancedMesh(new THREE.BoxGeometry(1.12,.07,.17),swM,NS);sl.receiveShadow=true;TG.add(sl);const O=new THREE.Object3D();
// gerade grüne Strecke
const SG=new THREE.Group();s.add(SG);const gbM=M(GR,{emissive:GR,emissiveIntensity:.25});const LEN=Z0+1.6-Z1+.2;const band=add(ex(2.5,.12,1,.02,.015),gbM,0,0,0,SG);
const r2=[-.36,.36].map(o=>add(new THREE.BoxGeometry(.11,.1,1),M(WH),o,.17,0,SG));
// Schilder
const sign=(txt,x,z,w)=>{const g=new THREE.Group();g.position.set(x,0,z);s.add(g);add(new THREE.CylinderGeometry(.05,.05,1.5,14),M(MU),0,.75,0,g);add(new THREE.BoxGeometry(w,.62,.1),M(G),0,1.6,0,g);add(new THREE.BoxGeometry(w+.1,.72,.06),M(WH),0,1.6,-.03,g);const l=add(new THREE.PlaneGeometry(w,.6),new THREE.MeshBasicMaterial({map:tex(txt,w*300,180,122,WH)}),0,1.6,.06,g);l.castShadow=l.receiveShadow=false;l.material.transparent=true;if(txt=='Schule')g.children.forEach((m,i)=>{if(i)m.position.y-=.65;else{m.scale.y=.57;m.position.y=.43}});return g};
const SI=[['Geburt',2.75,1.0,1.5,.085],['Schule',-2.0,4.75,1.5,.345],['Ferien',-2.6,-.35,1.4,.52],['Hobbys',2.55,-3.75,1.6,.735]].map(a=>({g:sign(a[0],a[1],a[2],a[3]),u:a[4]}));
// drei Halte
const ST=[2.2,-.5,-3.1],FL=ST.map((z,i)=>{const g=new THREE.Group();g.position.set(1.75,0,z);s.add(g);add(new THREE.CylinderGeometry(.06,.06,1.5,14),M(IN),0,.75,0,g);add(new THREE.CylinderGeometry(.56,.56,.14,48).rotateX(Math.PI/2),M(G),0,1.85,0,g);const l=add(new THREE.PlaneGeometry(.9,.9),new THREE.MeshBasicMaterial({map:tex(''+(i+1),300,300,250,WH),transparent:true}),0,1.85,.08,g);l.castShadow=l.receiveShadow=false;return g});
const kn=M(G);
function person(body,skin){const g=new THREE.Group(),up=new THREE.Group();g.add(up);const bM=M(body),sM=M(skin,{roughness:.8});add(new THREE.CapsuleGeometry(.42,.62,10,32),bM,0,.62,0,up);
 const hd=new THREE.Group();hd.position.set(0,1.34,0);up.add(hd);add(new THREE.SphereGeometry(.4,36,28),sM,0,.32,0,hd);
 const arm=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.43,1.1,0);up.add(a);add(new THREE.CapsuleGeometry(.12,.5,8,16),bM,0,-.3,0,a);add(new THREE.SphereGeometry(.13,18,14),sM,0,-.64,0,a);return a});
 return{g,up,hd,arm,bM,sM}}
const face=(hd,f)=>{const e=[-.13,.13].map(q=>add(new THREE.SphereGeometry(.045,14,12),kn,q,.36,f*.375,hd));return e};
// Wagen mit dir, von hinten gesehen, du drehst dich beim Reden
const CA=new THREE.Group();s.add(CA);const caM=M(WH);add(ex(1.25,.5,1.75,.22,0,.06),caM,0,.3,0,CA);add(ex(1.3,.14,1.8,.22,0,.04),M(IN),0,.28,0,CA);
const wh=[];for(const x of[-.5,.5])for(const z of[-.55,.55])wh.push(add(new THREE.CylinderGeometry(.22,.22,.12,28).rotateZ(Math.PI/2),M(IN),x,.27,z,CA));
const ME=person(AP,WH);ME.g.position.set(0,.45,0);ME.g.scale.setScalar(1.05);CA.add(ME.g);
const hair=M(IN);add(new THREE.SphereGeometry(.43,32,22,0,Math.PI*2,0,Math.PI*.52),hair,0,.36,0,ME.hd);add(new THREE.SphereGeometry(.17,20,16),hair,0,.72,-.22,ME.hd);face(ME.hd,1);
// Gegenüber am Tisch
const TA=new THREE.Group();TA.position.set(0,0,Z1-1.0);s.add(TA);const tM=M(WH);add(ex(3.7,.18,1.25,.12,0,.05),tM,0,1.05,.65,TA);for(const x of[-1.55,1.55])add(new THREE.BoxGeometry(.16,1.05,.9),M(IN),x,.52,.65,TA);
const pap=add(new THREE.BoxGeometry(.6,.03,.8),M(MU),1.0,1.25,.65,TA);const cup=add(new THREE.CylinderGeometry(.16,.13,.3,28),M(MU),-1.15,1.38,.75,TA);
const YO=person(IN,WH);YO.g.position.set(0,.62,-.35);YO.g.scale.setScalar(1.25);TA.add(YO.g);add(new THREE.SphereGeometry(.425,32,22,0,Math.PI*2,0,Math.PI*.42),M(MU),0,.35,-.03,YO.hd);const ey=face(YO.hd,1);
const ZZ=[0,1,2].map(i=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:tex('z',256,256,250,G),transparent:true,depthWrite:false}));s.add(p);return p});
const PAN=[[0,3.9,['«Erzählen Sie von','sich.» Wo beginnst du?'],WH,85],[4.0,6.6,['Zu viele Halte.'],G,112],[6.8,10.3,['«Ich kann …','Ich suche …','Darum hier.»'],G,100],[10.5,14.6,['Schreib heute','deine drei Sätze.'],WH,104]];
const v=new THREE.Vector3(),q0=new THREE.Vector3();
const TW=6.75;
function draw(t){
 const lite=io(t,3.8,4.2)*(1-io(t,10.2,10.65)),en=io(t,10.3,11.3);bg.copy(cG).lerp(cL,lite);gr.material.opacity=mix(.55,.2,lite);
 raM.color.copy(cW).lerp(cI,lite);swM.color.copy(cI).lerp(cM,lite);
 // Fahrt durch die Umwege
 const u=.03+.95*clamp(t/6.5)*(1-.0),uu=Math.min(.975,u),ahead=Math.min(1,uu+.13+.02*Math.sin(t*3));
 const gone=io(t,6.45,6.95);TG.visible=gone<1;TG.position.y=-.35*gone;const n=Math.floor(ahead*N);rails.forEach(m=>m.geometry.setDrawRange(0,n*18));raM.transparent=swM.transparent=gone>0;raM.opacity=swM.opacity=1-gone;
 for(let i=0;i<NS;i++){const f=(i+.5)/NS,k=Math.round(f*N),p=CP[k],d=CT[k],sc=clamp((ahead-f)/.03);O.position.set(p.x,.035,p.z);O.rotation.set(0,Math.atan2(d.x,d.z),0);O.scale.setScalar(Math.max(.0001,back(sc)));O.updateMatrix();sl.setMatrixAt(i,O.matrix)}sl.instanceMatrix.needsUpdate=true;
 SI.forEach((o,i)=>{const a=(o.u-.03)/.95*6.5-.45,k=(i==0?1:back((t-a)/.4)*(t>a?1:0))*(1-ez((t-6.45)/.3));o.g.visible=k>.01;o.g.scale.setScalar(Math.max(.01,k))});
 // gerade Strecke schiesst durch
 const sg=io(t,TW-.1,TW+.45),L=Math.max(.01,LEN*sg);SG.visible=sg>0;const cut=mix(0,LEN-3.5,en),L2=Math.max(.01,L-cut),mz=Z0+1.6-cut-L2/2;band.scale.z=L2;band.position.set(0,0,mz);r2.forEach(m=>{m.scale.z=L2;m.position.z=mz});
 const stop=[7.95,8.85,9.75];
 FL.forEach((g,i)=>{const a=stop[i]-.12,k=back((t-a)/.4,2)*(t>a?1:0)*(1-io(t,10.2,10.6));g.visible=k>.08;g.scale.setScalar(Math.max(.01,k));g.rotation.y=Math.atan2(cam.position.x-g.position.x,cam.position.z-g.position.z)});
 // Wagen
 const k=Math.round(uu*N),p=CP[k],d=CT[k];let x=p.x,z=p.z,y=0,ry=Math.atan2(d.x,d.z);
 const j=clamp((t-6.7)/.6);
 if(t>6.7){const e=ez(j);x=mix(p.x,0,e);z=mix(p.z,Z0-1.2,e);y=Math.sin(j*Math.PI)*2.6;let a0=ry;const tgt=Math.PI;while(a0-tgt>Math.PI)a0-=2*Math.PI;while(a0-tgt<-Math.PI)a0+=2*Math.PI;ry=mix(a0,tgt,e);
  const zs=[Z0-1.2,ST[0]+.1,ST[1]+.1,ST[2]+.05];let zz=zs[0];stop.forEach((h,i)=>{zz=mix(zz,zs[i+1],io(t,h-.62,h+.02))});if(j>=1||t>7.33)z=zz;y+=j>=1?.11:.11*e}
 const land=t>7.3?Math.exp(-(t-7.3)*9)*Math.sin((t-7.3)*28)*.1:0;const rat=t<6.7?.018*Math.sin(t*34):0;
 CA.position.set(x,y+rat-Math.abs(land)*.4,z);CA.rotation.set(0,ry,t<6.7?.035*Math.sin(t*9):0);wh.forEach(w=>w.rotation.x=t*7);
 // du redest: Arme und Kopf
 const talk=t<6.6?1:0,beat=stop.reduce((a,h)=>a+(t>h?Math.exp(-(t-h)*4)*Math.min(1,(t-h)*12):0),0);
 ME.hd.rotation.set(.06*Math.sin(t*11)*talk,mix(0,.75*Math.sin(t*1.7),talk),.06*Math.sin(t*6)*talk);
 const hi=io(t,10.0,10.4)*1;ME.arm[0].rotation.set(-1.1*talk-.5*Math.sin(t*8)*talk-beat*.7-.0*hi,0,-.35-.75*talk-.3*Math.sin(t*7)*talk);ME.arm[1].rotation.set(-1.2*talk+.5*Math.sin(t*8+1)*talk-beat*1.3-hi*(1.75+.0),0,.35+.75*talk+.3*Math.cos(t*7)*talk);
 // Gegenüber schläft ein und wacht auf
 const nod=t<2.2?0:t<5.35?clamp((t-2.2)/3.15):1;let sleep=(.55*nod+.13*Math.sin(Math.max(0,t-2.2)*3.2)*nod*(t<5.35?1:0));const fall=ez((t-5.35)/.3);sleep=mix(sleep,1.18,fall);const wake=back((t-6.95)/.35,2)*(t>6.95?1:0);sleep*=1-wake;
 YO.up.rotation.x=sleep*.55;YO.up.position.y=-fall*(1-wake)*.12;YO.hd.rotation.x=sleep*.62-.0;YO.hd.rotation.z=.3*fall*(1-wake);const ny=beat*.22;YO.hd.rotation.x+=ny;
 YO.arm[0].rotation.set(-1.15+.5*fall*(1-wake),0,-.15);YO.arm[1].rotation.set(-1.15+.5*fall*(1-wake)-hi*.45,0,.15);
 ey.forEach(e=>{const c1=Math.max(clamp((nod-.35)*2.2),fall)*(1-clamp(wake));e.scale.set(1+c1*.5,mix(1,.18,c1),1)});
 const bl=t>5.4?Math.exp(-(t-5.4)*8)*Math.sin((t-5.4)*30)*.07*(t<6.6?1:0):0;cup.position.y=1.38+Math.abs(bl);pap.rotation.y=.15+bl;
 ZZ.forEach((m,i)=>{const w=((t-4.3)*.62+i/3)%1,on=clamp((t-4.3-i*.35)/.3)*(1-clamp((t-6.7)/.2));m.visible=on>0&&t>4.3;const sz=.5+.75*Math.max(0,w);m.scale.setScalar(sz);m.position.set(1.0+w*1.3+.12*Math.sin(w*9),2.5+w*1.2,Z1-.6);m.material.opacity=on*Math.sin(Math.PI*clamp(w));m.quaternion.copy(cam.quaternion)});
 // Kamera
 const up=io(t,3.5,5.0),fw=io(t,6.9,9.6);
 const el=mix(mix(.56,.66,up),mix(.55,.40,en),fw),D=mix(mix(27.5,30,up),mix(24.5,21.8,en),fw),cz=mix(mix(-.4,-.3,up),mix(-2.4,-4.4,en),fw),cy=mix(0,1.0,Math.max(fw*.6,en)),az=mix(.10*Math.sin(t*.45),mix(-.16,-.42,en),fw);
 cam.position.set(Math.sin(az)*Math.cos(el)*D,cy+Math.sin(el)*D,cz+Math.cos(az)*Math.cos(el)*D);cam.lookAt(0,cy,cz);cam.setViewOffset(W,H,0,mix(mix(mix(-238,-238,up),-325,io(t,6.5,7.1)*(1-.45*fw)),-12,en),W,H);
 ME.bM.color.copy(cA).lerp(cW,io(t,6.6,6.95));YO.bM.color.copy(cI).lerp(cM,en);
 r.render(s,cam);c.drawImage(gl,0,0);text(t,PAN,11.9);
}
return{draw,DUR}}
