// t123 Nur acht (v2). 100 Angestellte hüpfen, Reihe um Reihe sackt zusammen, der Zähler fällt von 100 auf 8, unter den acht wachsen weisse Säulen. Wende: unter der Figur, die weiss, wobei sie die Zeit vergisst, wächst die neunte, als einzige grün. v2: acht Säulen weiss statt grün, Tafel 2 auf Nachtblau, Tafelzeiten mit Reserve.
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
const tex=(txt,w,h,fs,col,bgc)=>{const q=document.createElement('canvas');q.width=w;q.height=h;const x=q.getContext('2d');x.clearRect(0,0,w,h);x.fillStyle=col;x.font=`800 ${fs}px Inter`;x.textAlign='center';x.textBaseline='middle';x.letterSpacing=(-fs*.03)+'px';x.fillText(txt,w/2,h/2+fs*.04);const T=new THREE.CanvasTexture(q);T.colorSpace=THREE.SRGBColorSpace;T.anisotropy=8;return T};const DUR=15;const KN=[[0,0],[4.2,4.02],[7.32,7.22],[10.78,10.5],[15,14.7]],tau=x=>{for(let i=1;i<KN.length;i++)if(x<=KN[i][0])return KN[i-1][1]+(x-KN[i-1][0])/(KN[i][0]-KN[i-1][0])*(KN[i][1]-KN[i-1][1]);return 14.7};
const wallM=new THREE.MeshLambertMaterial({color:G}),flM=M(PU,{roughness:.9});const wall=add(new THREE.PlaneGeometry(120,60),wallM,0,18,-16,s);wall.castShadow=false;const fl=add(new THREE.PlaneGeometry(120,80).rotateX(-Math.PI/2),flM,0,0,20,s);fl.castShadow=false;
Object.assign(sun.shadow.camera,{left:-11,right:11,top:13,bottom:-11,far:60});sun.shadow.camera.updateProjectionMatrix();sun.target.position.set(0,0,-4);s.add(sun.target);
// Menge: 100 Personen als Instanzen
const N=100,HERO=4,EIGHT=[11,18,33,47,50,65,72,88],isE=i=>EIGHT.includes(i);
const im=(g,m,n=N)=>{const q=new THREE.InstancedMesh(g,m,n);q.castShadow=q.receiveShadow=true;q.frustumCulled=false;s.add(q);return q};
const w1=()=>M(WH);
const iB=im(new THREE.CapsuleGeometry(.33,.5,8,24),w1()),iH=im(new THREE.SphereGeometry(.31,28,20),w1()),iR=im(new THREE.SphereGeometry(.335,28,18,0,Math.PI*2,0,Math.PI*.45),w1()),iA=im(new THREE.CapsuleGeometry(.1,.42,6,14),w1(),N*2),iE=im(new THREE.SphereGeometry(.042,12,10),w1(),N*2),iP=im(new THREE.CapsuleGeometry(.12,.25,6,12),w1(),N*2);
const root=new THREE.Object3D(),up=new THREE.Object3D(),bo=new THREE.Object3D(),hd=new THREE.Object3D(),hf=new THREE.Object3D(),ha=new THREE.Object3D(),arms=[-1,1].map(()=>[new THREE.Object3D(),new THREE.Object3D()]),eyes=[-1,1].map(()=>new THREE.Object3D()),legs=[-1,1].map(()=>new THREE.Object3D());
root.add(up);up.add(bo);bo.position.y=.86;up.add(hd);hd.add(hf);hf.position.y=.24;hd.add(ha);ha.position.set(0,.265,-.015);
arms.forEach(([p,m],k)=>{up.add(p);p.position.set((k?1:-1)*.36,1.16,0);p.add(m);m.position.y=-.26});eyes.forEach((e,k)=>{hd.add(e);e.position.set((k?1:-1)*.1,.26,.29)});legs.forEach((l,k)=>{root.add(l);l.position.set((k?1:-1)*.15,.25,0)});
const px=i=>(i%10-4.5)*1.06+(Math.floor(i/10)%2?.26:-.26),pz=i=>-Math.floor(i/10)*1.12+1.2;
const h=i=>{const q=Math.sin(i*127.1+3)*43758.5;return q-Math.floor(q)};
const drop=i=>1.75+1.9*clamp((Math.floor(i/10)*.55+(i%10)*.35+h(i)*2.2)/10.3);
// Säulen
const pG=new THREE.BoxGeometry(1.02,1,1.02),pM=M(GR,{emissive:GR,emissiveIntensity:.22}),pW=M(WH,{emissive:WH,emissiveIntensity:.3});const PI=[...EIGHT,HERO].map(i=>{const m=add(pG,i===HERO?pM:pW,px(i),0,pz(i),s);return m});
// Tafel mit Zähler
const BD=new THREE.Group();s.add(BD);BD.position.set(1.75,1.5,3.0);BD.scale.setScalar(.5);for(const x of[-2.2,2.2])add(new THREE.BoxGeometry(.28,3.6,.2),M(MU),x,-1.6,-.15,BD);BD.rotation.x=-.32;add(new THREE.BoxGeometry(6.4,3.4,.3),M(WH),0,1.7,0,BD);const BZ=0;
const nc=document.createElement('canvas');nc.width=768;nc.height=396;const nx=nc.getContext('2d'),nT=new THREE.CanvasTexture(nc);nT.colorSpace=THREE.SRGBColorSpace;nT.anisotropy=8;const np=add(new THREE.PlaneGeometry(6.0,3.09),new THREE.MeshBasicMaterial({map:nT}),0,1.7,.17,BD);np.castShadow=np.receiveShadow=false;
function num(v){nx.fillStyle=G;nx.fillRect(0,0,768,396);nx.fillStyle=WH;nx.textAlign='center';nx.textBaseline='middle';nx.font='800 330px Inter';nx.letterSpacing='-12px';nx.fillText(v,378,214);nT.needsUpdate=true}
// Uhr der Hauptfigur
const CK=new THREE.Group();s.add(CK);add(new THREE.CylinderGeometry(.78,.78,.14,56).rotateX(Math.PI/2),M(G),0,0,0,CK);add(new THREE.CylinderGeometry(.66,.66,.1,56).rotateX(Math.PI/2),M(WH),0,0,.05,CK);
for(let i=0;i<12;i++){const a=i/12*Math.PI*2;add(new THREE.BoxGeometry(.05,.05,.03),M(IN),Math.cos(a)*.54,Math.sin(a)*.54,.11,CK)}
const hnd=(w,l)=>{const g=new THREE.Group();g.position.z=.13;CK.add(g);add(new THREE.BoxGeometry(w,l,.03),M(G),0,l/2-.05,0,g);return g};const h1=hnd(.08,.36),h2=hnd(.055,.55);
const PAN=[[0,4.15,['100 Angestellte.','Wie viele sind','voll dabei?'],WH,100],[4.25,7.25,['Nur acht.'],WH,150],[7.38,10.72,['Wobei vergisst','du die Zeit?'],G,112],[10.82,15.1,['Schreib es auf.','Davon mehr.'],WH,112]];
const K=new THREE.Color();
function draw(T){const t=tau(T);
 const lite=io(t,6.95,7.3)*(1-io(t,10.25,10.7)),en=io(t,10.3,11.3),c2=io(t,7.0,8.1);bg.copy(cG).lerp(cW,lite);wallM.color.copy(cG).lerp(cW,lite);flM.color.copy(cP).lerp(cL,lite);
 let left=0;
 for(let i=0;i<N;i++){const e=isE(i),he=i===HERO,d=drop(i);let sl=e?0:io(t,d,d+.4);if(sl<.5)left++;
  const wake=he?io(t,8.0,8.9):0;sl*=1-wake;
  // am Schluss heben alle den Kopf
  const lookUp=io(t,10.4,11.2)*(he||e?0:1);
  const pi=e?EIGHT.indexOf(i):8,rise=e?back((t-4.15-pi*.07)/.65,1.3)*(t>4.15+pi*.07?1:0):he?back((t-9.15)/.7,1.3)*(t>9.15?1:0):0,ht=e?1.1+Math.floor(i/10)*.2:he?1.35:0,y=rise*ht*(e?mix(1,.45,c2):1);
  if(e||he){PI[pi].visible=rise>.005;PI[pi].scale.y=Math.max(.01,y);PI[pi].position.y=y/2}
  const ex=1-sl,ph=t*7.5-Math.floor(i/10)*.55-(i%10)*.3,joy=he&&t>4?(t<9.2?wake*.45:1-.2*en):e&&t>6.9?.6:1;const j=Math.max(0,Math.sin(ph))*.42*ex*joy*(i===HERO?1:1);
  root.position.set(px(i),y+j,pz(i));root.rotation.set(0,he?0:Math.sin(i)*.12,0);root.scale.setScalar(1);
  up.position.y=-.3*sl;up.rotation.x=.2*sl;bo.scale.set(1+.1*sl,1-.12*sl,1+.1*sl);
  hd.position.set(0,1.38-.12*sl,.02+.16*sl);hd.rotation.set(.62*sl*(1-.85*lookUp)-.12*ex*joy-.2*lookUp,he?.0:Math.sin(t*2+i)*.12*ex,0);
  arms.forEach(([p],k)=>{const q=k?1:-1,ar=ex*joy;p.rotation.set(-.25*sl,0,q*(.18+ar*(2.35+.3*Math.sin(ph+k*1.3))))});
  root.updateMatrixWorld(true);iB.setMatrixAt(i,bo.matrixWorld);iH.setMatrixAt(i,hf.matrixWorld);iR.setMatrixAt(i,ha.matrixWorld);arms.forEach(([,m],k)=>iA.setMatrixAt(i*2+k,m.matrixWorld));eyes.forEach((m,k)=>iE.setMatrixAt(i*2+k,m.matrixWorld));legs.forEach((m,k)=>iP.setMatrixAt(i*2+k,m.matrixWorld));
  if(he)K.copy(cA).lerp(cW,io(t,8.75,9.12));else{K.set(['#ffffff','#8EC5FF','#FFD166','#8FA3FF'][(i*7+Math.floor(i/10))%4]);if(!e)K.lerp(cI,sl)}
  iB.setColorAt(i,K);iA.setColorAt(i*2,K);iA.setColorAt(i*2+1,K);
  if(he)K.copy(cW);else K.copy(cW).lerp(cM,e?0:sl*.8);iH.setColorAt(i,K);K.copy(he?cG:i%2?cI:cR);iR.setColorAt(i,K);K.copy(cG);iE.setColorAt(i*2,K);iE.setColorAt(i*2+1,K);K.copy(cR);iP.setColorAt(i*2,K);iP.setColorAt(i*2+1,K);}
 for(const q of[iB,iH,iR,iA,iE,iP]){q.instanceMatrix.needsUpdate=true;q.instanceColor.needsUpdate=true}
 num(left);const bs=1-io(t,7.0,7.35);BD.visible=bs>.01;BD.position.y=1.5-4*(1-bs);
 const ck=back((t-7.35)/.4,1.8)*(t>7.35?1:0)*(1-io(t,8.95,9.2));CK.visible=ck>.01;CK.scale.setScalar(Math.max(.01,ck));CK.position.set(px(HERO)+.02,2.95+Math.sin(t*3)*.05,pz(HERO)+.1);const tt=Math.max(0,t-7.5),an=-(tt*1.2+tt*tt*7);h2.rotation.z=an;h1.rotation.z=an/12-1;
 const el=mix(mix(.62,.6,io(t,3.6,5)),mix(.3,.24,en),c2),D=mix(mix(39,37,io(t,0,7)),mix(15,21.5,en),c2),az=mix(mix(-.16,.12,clamp(t/7.2)),mix(.22,-.12,io(t,8.4,11.6)),c2),tx=mix(0,px(HERO),c2),ty=mix(1.0,mix(1.75,1.7,en),c2),tz=mix(-4.2,pz(HERO),c2);
 cam.position.set(tx+Math.sin(az)*Math.cos(el)*D,ty+Math.sin(el)*D,tz+Math.cos(az)*Math.cos(el)*D);cam.lookAt(tx,ty,tz);cam.setViewOffset(W,H,0,mix(-60,mix(-300,-38,en),c2),W,H);
 r.render(s,cam);c.drawImage(gl,0,0);text(T,PAN,12.15);
 if(T>4.4&&T<7.25){c.globalAlpha=clamp((T-4.4)/.3)*clamp((7.25-T)/.12);c.fillStyle=MU;c.font='600 30px Inter';c.letterSpacing='0px';c.fillText('Von 100 Angestellten in der Schweiz sind 8 engagiert.',92,412);c.fillText('Quelle: Gallup, State of the Global Workplace 2026',92,452);c.globalAlpha=1}
}
return{draw,DUR}}
