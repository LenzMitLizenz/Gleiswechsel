// t122 Vorher gefragt? Ein neues Regal kracht vor das Tor im Lager, du gehst Runde um Runde aussen herum. Wende: jemand fragt, das Regal rollt zur Seite, der Weg zum Tor wird grün.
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
const DUR=14.5;
const wallM=new THREE.MeshLambertMaterial({color:G}),flM=M(PU,{roughness:.9});const wall=add(new THREE.PlaneGeometry(80,40),wallM,0,18,-5.6,s);wall.castShadow=false;const fl=add(new THREE.PlaneGeometry(80,60).rotateX(-Math.PI/2),flM,0,0,20,s);fl.castShadow=false;
// Tor
const fr=M(MU),opM=M(MU,{emissive:GR,emissiveIntensity:0});const op=add(new THREE.PlaneGeometry(3.4,4.0),opM,0,2.0,-5.55,s);op.castShadow=false;
for(const x of[-1.85,1.85])add(new THREE.BoxGeometry(.3,4.3,.4),fr,x,2.15,-5.45,s);add(new THREE.BoxGeometry(4,.5,.5),fr,0,4.25,-5.42,s);
const slat=[0,1,2].map(i=>add(new THREE.BoxGeometry(3.4,.2,.12),M(WH),0,3.88-i*.23,-5.4,s));
const stM=M(GR,{emissive:GR,emissiveIntensity:.25});const strip=add(new THREE.BoxGeometry(3.4,.04,1),stM,0,.02,0,s);strip.castShadow=false;
// Regal
const RG=new THREE.Group();s.add(RG);const rM=M(WH),RW=4.0,RH=2.9,RD=1.1;for(const x of[-RW/2,RW/2])for(const z of[-RD/2,RD/2])add(new THREE.BoxGeometry(.14,RH,.14),M(IN),x,RH/2,z,RG);
for(const y of[.3,1.2,2.1,2.95])add(new THREE.BoxGeometry(RW+.2,.12,RD+.16),rM,0,y,0,RG);
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const bc=[IN,MU,WH,RA];for(const y of[.36,1.26,2.16]){let x=-RW/2+.15;while(x<RW/2-.6){const w=.5+rnd()*.45,h=.4+rnd()*.32;if(x+w>RW/2-.08)break;const m=add(new THREE.BoxGeometry(w,h,.85),M(bc[Math.floor(rnd()*4)]),x+w/2,y+h/2,0,RG);add(new THREE.BoxGeometry(.09,h+.01,.86),M(LI),x+w/2,y+h/2,0,RG);x+=w+.1}}
const NG=new THREE.Group();NG.position.y=3.0;RG.add(NG);const nb=add(new THREE.BoxGeometry(1.7,.8,.12),M(G),0,.45,.4,NG);add(new THREE.BoxGeometry(1.82,.92,.08),M(WH),0,.45,.36,NG);const nt=add(new THREE.PlaneGeometry(1.6,.75),new THREE.MeshBasicMaterial({map:tex('Neu',512,240,200,WH),transparent:true}),0,.45,.47,NG);nt.castShadow=nt.receiveShadow=false;
// Staub beim Aufprall
const du=new THREE.InstancedMesh(new THREE.SphereGeometry(.2,14,10),M(MU,{roughness:1}),22),O=new THREE.Object3D();s.add(du);
const kn=M(G);
function person(body,skin,hairC,leg){const g=new THREE.Group(),up=new THREE.Group();s.add(g);g.add(up);const bM=M(body),sM=M(skin,{roughness:.8}),lM=M(leg);const legs=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.2,.62,0);g.add(a);add(new THREE.CapsuleGeometry(.15,.32,8,16),lM,0,-.28,0,a);return a});
 add(new THREE.CapsuleGeometry(.42,.55,10,32),bM,0,1.12,0,up);const hd=new THREE.Group();hd.position.set(0,1.82,0);up.add(hd);add(new THREE.SphereGeometry(.4,36,28),sM,0,.3,0,hd);const hM=M(hairC);add(new THREE.SphereGeometry(.43,32,22,0,Math.PI*2,0,Math.PI*.45),hM,0,.33,-.02,hd);
 const eyes=[-.13,.13].map(q=>add(new THREE.SphereGeometry(.05,14,12),kn,q,.32,.375,hd));
 const arm=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.46,1.5,0);up.add(a);add(new THREE.CapsuleGeometry(.125,.5,8,16),bM,0,-.3,0,a);add(new THREE.SphereGeometry(.135,18,14),sM,0,-.66,0,a);return a});return{g,up,hd,arm,legs,bM,sM,hM,lM}}
const ME=person(AP,WH,IN,IN),PL=person(IN,WH,MU,RA);
// Schild der Mütze
add(new THREE.CylinderGeometry(.3,.3,.06,28,1,false,-Math.PI/2,Math.PI).rotateY(0),ME.hM,0,.42,.26,ME.hd);
// Sackkarre mit Paketen
const TR=new THREE.Group();ME.g.add(TR);TR.position.set(0,0,.95);const mt=M(MU);for(const x of[-.34,.34])add(new THREE.CylinderGeometry(.045,.045,1.55,12).rotateX(-.12),mt,x,.95,-.36,TR);add(new THREE.BoxGeometry(.95,.07,.7),mt,0,.2,0,TR);const wl=[-.45,.45].map(x=>add(new THREE.CylinderGeometry(.2,.2,.12,24).rotateZ(Math.PI/2),M(IN),x,.2,-.3,TR));
const pk=(w,h,d,y)=>{add(new THREE.BoxGeometry(w,h,d),M(WH),0,y+h/2,.08,TR);add(new THREE.BoxGeometry(.13,h+.012,d+.012),M(IN),0,y+h/2,.08,TR)};pk(1.05,.72,.85,.25);pk(.85,.55,.7,.98);
// Plan der Planerin
const PN=new THREE.Group();PL.g.add(PN);PN.position.set(0,1.18,.62);PN.rotation.x=-.75;add(new THREE.BoxGeometry(1.0,.72,.04),M(WH),0,0,0,PN);for(const[x,y,w,h]of[[-.22,.12,.36,.05],[.2,.12,.2,.05],[0,-.02,.7,.05],[-.12,-.16,.5,.05]])add(new THREE.BoxGeometry(w,h,.05),M(IN),x,y,0,PN);
// Sprechblase
const qb=new THREE.Group();s.add(qb);const qs=new THREE.Shape();qs.absarc(0,0,.62,0,Math.PI*2);add(new THREE.ExtrudeGeometry(qs,{depth:.1,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:3,curveSegments:40}),M(G),0,0,0,qb);const qt=add(new THREE.PlaneGeometry(.95,.95),new THREE.MeshBasicMaterial({map:tex('?',300,300,260,WH),transparent:true}),0,0,.15,qb);qt.castShadow=false;add(new THREE.SphereGeometry(.12,20,14),M(G),.45,-.68,.05,qb);
// Runde
const CU=new THREE.CatmullRomCurve3([[0,2.7],[2.6,1.7],[3.15,-1.2],[2.5,-3.9],[0,-4.4],[-2.5,-3.9],[-3.15,-1.2],[-2.6,1.7]].map(p=>new THREE.Vector3(p[0],0,p[1])),true,'centripetal');
const LP=u=>{const l=Math.floor(u),p=CU.getPointAt(u-l),k=1-.075*l;return{x:p.x*k,z:(p.z+1.2)*k-1.2,d:CU.getTangentAt(u-l)}};
const ND=66,NL=3,da=new THREE.InstancedMesh(new THREE.BoxGeometry(.15,.03,.3),M(IN),ND*NL);da.receiveShadow=true;s.add(da);const daM=da.material;daM.transparent=true;
const T1=2.1,T2=6.35,U=t=>NL*Math.pow(clamp((t-T1)/(T2-T1)),1.3);
const PAN=[[0,3.9,['Alles neu geplant.','Wurdest du gefragt?'],WH,98],[4.0,7.05,['Jetzt gehst du','aussen herum.'],G,108],[7.2,10.3,['«Fragt uns, bevor','ihr umstellt.»'],G,104],[10.5,14.6,['Sag heute, was','im Weg steht.'],WH,108]];
const wr=(a,b,u)=>{let d=b-a;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return a+d*u};
function draw(t){
 const lite=io(t,3.8,4.2)*(1-io(t,10.2,10.65)),en=io(t,10.3,11.2);bg.copy(cG).lerp(cW,lite);wallM.color.copy(cG).lerp(cW,lite);flM.color.copy(cP).lerp(cL,lite);fr.color.copy(cI).lerp(cM,lite);
 const land=.72,q=t<land?Math.pow(t/land,2.2):1,imp=t>land?Math.exp(-(t-land)*6)*Math.sin((t-land)*30):0;
 // Regal
 const mv=io(t,7.3,8.05),rot=io(t,7.45,8.05);RG.position.set(mix(0,-3.35,mv)+(1-q)*4.3-Math.abs(imp)*.16,Math.abs(imp)*.06,mix(-2.1,-2.9,mv));RG.rotation.set(0,rot*Math.PI/2,imp*.045+(1-q)*Math.min(1,t*3)*-.05);RG.scale.set(1+Math.abs(imp)*.02,1-Math.abs(imp)*.04,1);
 const nk=back((t-.95)/.35,2)*(t>.95?1:0);NG.visible=nk>.01;NG.scale.setScalar(Math.max(.01,nk));
 for(let i=0;i<22;i++){const u=clamp((t-land)/.8),a=i/22*Math.PI*2+.1;O.position.set(Math.cos(a)*(2.1+u*1.5+(i%3)*.25),.12+u*.35*(i%4)/4,-2.1+Math.sin(a)*(.6+u*1.4));O.scale.setScalar(t>land&&u<1?(.6+(i%5)*.2)*Math.sin(Math.PI*Math.pow(u,.5)):.0001);O.rotation.set(0,0,0);O.updateMatrix();du.setMatrixAt(i,O.matrix)}du.instanceMatrix.needsUpdate=true;
 // Tor und grüner Weg
 const g1=io(t,7.55,7.95),g2=io(t,7.7,8.4);opM.color.copy(cM).lerp(cGr,g1);opM.emissiveIntensity=.25*g1;const L=mix(9.6,5.3,en)*g2;strip.visible=g2>0;strip.scale.z=Math.max(.01,L);strip.position.z=-5.5+L/2;
 // du
 let x=0,z,ry=Math.PI,sp=1,look=0;
 if(t<T1){const a=1-Math.pow(1-clamp(t/.8),2);z=mix(4.6,1.2,a)+io(t,.95,1.6)*1.5;sp=t<.75?1:t<1.6?-.7:.0;look=t>1.0?.75*Math.sin((t-1.0)*5.2)*io(t,1,1.2):0;ry=wr(Math.PI,Math.PI/2,io(t,1.75,2.15))}
 else if(t<T2){const p=LP(Math.min(NL-.0001,U(t)));x=p.x;z=p.z;ry=Math.atan2(p.d.x,p.d.z);sp=1+U(t)*.5}
 else{const p=LP(NL-.0001),e=io(t,T2,6.8);x=mix(p.x,0.75,e);z=mix(p.z,2.2,e);ry=wr(Math.PI/2,-Math.PI/2,io(t,T2+.05,6.75));sp=0;
  const f=io(t,7.95,9.1);x=mix(x,0,io(t,7.8,8.3));z=mix(z,-4.1,f);ry=wr(ry,Math.PI,io(t,7.75,8.05));if(t>7.9&&t<9.1)sp=1.4;
  const h=io(t,9.75,11.0);z=mix(z,-1.9,h);ry=wr(ry,-.0+.0,io(t,9.3,9.8));x=mix(x,.75,h);if(t>9.75&&t<10.95)sp=1}
 const w=t*11*Math.abs(sp),am=Math.min(1,Math.abs(sp))*.6;ME.g.position.set(x,Math.abs(Math.sin(w))*.05*Math.min(1,Math.abs(sp))+(t>land&&t<1.2?Math.max(0,Math.sin((t-land)/.4*Math.PI))*.35:0),z);ME.g.rotation.y=ry;ME.legs[0].rotation.x=Math.sin(w)*am;ME.legs[1].rotation.x=-Math.sin(w)*am;ME.hd.rotation.y=look;
 const pt=io(t,6.85,7.1)*(1-io(t,7.75,7.95)),wv=io(t,11.0,11.4);
 ME.arm[0].rotation.set(mix(-1.05,-.9,pt),0,0);ME.arm[1].rotation.set(mix(-1.05,-2.1,pt)-wv*1.9,0,.0+wv*(.35+.22*Math.sin(t*7))+pt*.35);ME.up.rotation.x=.1*Math.min(1,Math.abs(sp));wl.forEach(m=>m.rotation.x=w);
 // Planerin
 const pi=io(t,5.95,6.75);PL.g.visible=t>5.9;PL.g.position.set(mix(-3.4,-1.35,pi),0,mix(8.5,2.6,pi)-io(t,10,10.8)*3.7);PL.g.position.x+=io(t,10,10.8)*-.15;PL.g.rotation.y=mix(mix(Math.PI*.9,Math.PI/2+.1,io(t,6.4,6.8)),.25,io(t,9.9,10.5));const pw=pi>0&&pi<1?1:(t>10&&t<10.8?1:0);PL.legs[0].rotation.x=Math.sin(t*12)*.5*pw;PL.legs[1].rotation.x=-Math.sin(t*12)*.5*pw;PL.arm.forEach(a=>a.rotation.x=-.85);PL.hd.rotation.y=-.9*io(t,7.35,7.7)*-1*(1-io(t,9.7,10.1));PL.hd.rotation.x=.16*Math.abs(Math.sin((t-7.1)*7))*(t>7.1&&t<8?1:0);
 const qk=back((t-6.6)/.35,2)*(t>6.6?1:0)*(1-io(t,7.25,7.45));qb.visible=qk>.01;qb.scale.setScalar(Math.max(.01,qk*1.0));qb.position.set(-1.9,3.6,2.4);
 // Spur
 const u0=t<T1?0:U(t);daM.opacity=1-io(t,7.3,7.75);da.visible=daM.opacity>0;daM.color.copy(cM).lerp(cI,lite);for(let i=0;i<ND*NL;i++){const u=(i+.5)/ND,on=u<u0?1:0,p=LP(u);O.position.set(p.x,.025,p.z);O.rotation.set(0,Math.atan2(p.d.x,p.d.z),0);O.scale.setScalar(on?1:.0001);O.updateMatrix();da.setMatrixAt(i,O.matrix)}da.instanceMatrix.needsUpdate=true;
 // Kamera
 const c2=io(t,3.4,5.0),c3=io(t,7.2,8.4);const el=mix(mix(mix(.36,.58,c2),.46,c3),.27,en),D=mix(mix(mix(25,28.5,c2),26,c3),25.5,en),cz=mix(mix(-.6,-1.0,c2),-1.4,en),az=mix(mix(.22,-.06,c2),mix(.12,.3,en),c3)+.03*Math.sin(t*.7),sy=t>land?imp*.07:0;
 cam.position.set(Math.sin(az)*Math.cos(el)*D,1.4+Math.sin(el)*D+sy,cz+Math.cos(az)*Math.cos(el)*D);cam.lookAt(0,1.4+sy,cz);cam.setViewOffset(W,H,0,mix(-190,-95,en),W,H);
 ME.bM.color.copy(cA).lerp(cW,io(t,7.2,7.6));
 r.render(s,cam);c.drawImage(gl,0,0);text(t,PAN,11.9);
}
return{draw,DUR}}
