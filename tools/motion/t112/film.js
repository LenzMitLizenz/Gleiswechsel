// t112 Sechs von zehn. Zwei Wagen, je sechs von zehn Punkten. Einer wartet, bis alle zehn da sind. Der andere fährt los und lädt die vier fehlenden an den Stationen auf. Abstrakte Gleiskarte, keine echte Karte.
function createFilm(THREE,W,H,canvas){
const DUR=15,G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',IN='#4D5F78',PU='#24364F',AP='#FFB38A',WH='#ffffff';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const back=(x,c=1.4)=>{x=clamp(x);return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const Y0=620,VH=H-Y0;const gl=document.createElement('canvas');gl.width=W;gl.height=VH;
const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,VH,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
const s=new THREE.Scene(),bg=new THREE.Color(G);s.background=bg;const cam=new THREE.PerspectiveCamera(30,W/VH,1,200);
s.add(new THREE.HemisphereLight(0xffffff,0xa9bcd0,1.75));
const sun=new THREE.DirectionalLight(0xffffff,2.0);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=5;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;s.add(sun,sun.target);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.65,...o}),C=x=>new THREE.Color(x);
const add=(g,m,x,y,z,p)=>{const b=new THREE.Mesh(g,m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
function rb(w,h,d,rad,m,x,y,z,p){const v=.05,a=w/2-v,b=d/2-v,q=new THREE.Shape();q.moveTo(-a+rad,-b);q.lineTo(a-rad,-b);q.quadraticCurveTo(a,-b,a,-b+rad);q.lineTo(a,b-rad);q.quadraticCurveTo(a,b,a-rad,b);q.lineTo(-a+rad,b);q.quadraticCurveTo(-a,b,-a,b-rad);q.lineTo(-a,-b+rad);q.quadraticCurveTo(-a,-b,-a+rad,-b);
 const g=new THREE.ExtrudeGeometry(q,{depth:Math.max(.01,h-2*v),bevelEnabled:true,bevelSize:v,bevelThickness:v,bevelSegments:3,curveSegments:8});g.rotateX(-Math.PI/2);g.translate(0,v,0);return add(g,m,x,y,z,p)}
// Grund und Karte
const gM=new THREE.MeshBasicMaterial({color:G}),gr=new THREE.Mesh(new THREE.PlaneGeometry(260,260).rotateX(-Math.PI/2),gM);s.add(gr);
const shM=new THREE.ShadowMaterial({color:G,opacity:.25}),gs=new THREE.Mesh(new THREE.PlaneGeometry(260,260).rotateX(-Math.PI/2),shM);gs.position.y=.012;gs.receiveShadow=true;s.add(gs);
const V=(x,z)=>new THREE.Vector3(x,0,z);
const cB=new THREE.CatmullRomCurve3([V(1.75,8),V(1.75,0),V(1.75,-6),V(-1.2,-13),V(-3.6,-20),V(-.6,-27.5),V(3.4,-34.5),V(1.6,-42),V(0,-48),V(0,-54),V(0,-60)],false,'centripetal');
const cA=new THREE.CatmullRomCurve3([V(-1.75,8),V(-1.75,0),V(-1.75,-4.5),V(-1.75,-8),V(-1.2,-13)],false,'centripetal');
const LB=cB.getLength(),N=700;
function rib(cv,w,y,m,n=N,o=0){const pos=[],idx=[];for(let i=0;i<=n;i++){const p=cv.getPointAt(i/n),q=cv.getTangentAt(i/n),nx=-q.z,nz=q.x;pos.push(p.x+nx*(o-w/2),y,p.z+nz*(o-w/2),p.x+nx*(o+w/2),y,p.z+nz*(o+w/2));if(i<n){const k=i*2;idx.push(k,k+2,k+1,k+1,k+2,k+3)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);m.side=THREE.DoubleSide;const e=new THREE.Mesh(g,m);s.add(e);return e}
const bedM=new THREE.MeshBasicMaterial({color:RA}),raM=new THREE.MeshBasicMaterial({color:MU}),grM=new THREE.MeshBasicMaterial({color:GR});
for(const cv of[cA,cB]){rib(cv,2.0,.02,bedM);rib(cv,.13,.05,raM,N,-.6);rib(cv,.13,.05,raM,N,.6)}
const grn=rib(cB,2.0,.035,grM);
const grR=[rib(cB,.13,.055,new THREE.MeshBasicMaterial({color:WH}),N,-.6),rib(cB,.13,.055,new THREE.MeshBasicMaterial({color:WH}),N,.6)];
const uz=z=>{let a=0,b=1;for(let i=0;i<40;i++){const m=(a+b)/2;cB.getPointAt(m).z>z?a=m:b=m}return a};
// Häuserblöcke
const hM=[M(PU),M(RA),M(PU)];const sa=[];for(let i=0;i<=80;i++){sa.push(cB.getPointAt(i/80));sa.push(cA.getPointAt(i/80))}
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const riv=new THREE.CatmullRomCurve3([V(-40,-26),V(-16,-22),V(-6,-25.5),V(4,-24),V(14,-27),V(40,-22)]);const rvM=new THREE.MeshBasicMaterial({color:PU});rib(riv,3.4,.008,rvM,300);for(let i=0;i<=60;i++)sa.push(riv.getPointAt(i/60));
for(let x=-24;x<=24;x+=3.2)for(let z=8;z>=-72;z-=3.4){if(sa.some(p=>Math.hypot(p.x-x,p.z-z)<3.5))continue;if(Math.abs(x)<6&&z<-46)continue;if(rnd()<.12)continue;const w=2.1+rnd()*.5,d=2.2+rnd()*.6;rb(w,.35+rnd()*rnd()*2.0,d,.14,hM[Math.floor(rnd()*3)],x,0,z,s)}
// Wagen
const hol=[];function wagon(dress){const g=new THREE.Group();s.add(g);const dk=M(IN),ho=M(G,{roughness:.9}),wl=M(G);
 rb(2.35,.42,6.4,.25,dk,0,.42,0,g);for(const x of[-.75,.75])for(const z of[-2.2,-.9,1.0,2.3]){const w=add(new THREE.CylinderGeometry(.34,.34,.2,24).rotateZ(Math.PI/2),wl,x,.36,z,g)}
 const sl=[];for(let i=0;i<10;i++){const x=i%2?.5:-.5,z=2.55-Math.floor(i/2)*.98;const h=add(new THREE.BoxGeometry(.8,.02,.8),ho,x,.85,z,g);h.castShadow=false;sl.push([x,.86,z])}
 const P=new THREE.Group();P.position.set(0,.84,-2.55);g.add(P);const bo=M(dress),he=M(dress);const up=new THREE.Group();P.add(up);add(new THREE.CapsuleGeometry(.42,.75,8,28),bo,0,.8,0,up);add(new THREE.SphereGeometry(.4,30,22),he,0,1.95,0,up);
 const arm=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.45,1.2,0);up.add(a);add(new THREE.CapsuleGeometry(.12,.62,6,14),bo,0,-.36,0,a);a.rotation.z=q*.25;return a});
 return{g,sl,up,arm,bo,he,dk}}
const cuG=(()=>{const t=new THREE.Group();const m=rb(.72,.72,.72,.1,M(WH),0,0,0,t);return m.geometry})();
const A=wagon(MU),B=wagon(AP);const cu=(o,i,m)=>{const c=add(cuG,m,o.sl[i][0],o.sl[i][1],o.sl[i][2],o.g);return c};
const wM=M(WH);const ca=[],cb=[];for(let i=0;i<6;i++){ca.push(cu(A,i,wM));cb.push(cu(B,i,wM))}
// Stationen
const ST=[-11.5,-20,-29,-37.5],SD=[1,1,-1,-1],HT=[7.75,8.3,8.85,9.4];const stM=M(RA),st=[];
ST.forEach((z,i)=>{const u=uz(z),p=cB.getPointAt(u),q=cB.getTangentAt(u),n=new THREE.Vector3(-q.z,0,q.x).multiplyScalar(2.6*SD[i]);const g=new THREE.Group();g.position.set(p.x+n.x,0,p.z+n.z);g.rotation.y=Math.atan2(-q.x,-q.z);s.add(g);rb(2.2,.5,3.4,.2,stM,0,0,0,g);rb(.95,.42,.95,.1,M(IN),0,.5,0,g);const m=M(WH);const c=new THREE.Mesh(cuG,m);c.castShadow=true;s.add(c);st.push({u,g,c,m,from:new THREE.Vector3(p.x+n.x,.92,p.z+n.z)})});
// Halle am Ziel
const hl=new THREE.Group();hl.position.set(0,0,-57.5);s.add(hl);const hw=M(MU),hw2=M(WH),dr=new THREE.MeshBasicMaterial({color:WH});
for(const q of[-1,1])rb(2.6,3.9,4.4,.1,hw,q*2.95,0,0,hl);rb(8.5,1.2,4.4,.1,hw,0,3.8,0,hl);
for(let i=0;i<3;i++){const q=new THREE.Shape();q.moveTo(-1.4,0);q.lineTo(1.4,0);q.lineTo(1.4,1.3);q.closePath();const g=new THREE.ExtrudeGeometry(q,{depth:4.2,bevelEnabled:false});g.translate(0,0,-2.1);add(g,hw2,-2.8+i*2.8,5,0,hl)}
const back1=add(new THREE.PlaneGeometry(3.3,3.8),dr,0,1.9,1.2,hl);back1.castShadow=false;const door=add(new THREE.BoxGeometry(3.3,3.8,.15),M(IN),0,1.9,1.75,hl);
// Uhr beim Wartenden
const ck=new THREE.Group();ck.position.set(-4.0,0,-2.2);s.add(ck);add(new THREE.CylinderGeometry(.1,.1,3.6,14),M(IN),0,1.8,0,ck);const fc=new THREE.Group();fc.position.set(0,4.1,0);fc.rotation.x=-.5;ck.add(fc);add(new THREE.CylinderGeometry(1.15,1.15,.28,48).rotateX(Math.PI/2),M(IN),0,0,0,fc);add(new THREE.CylinderGeometry(.98,.98,.06,48).rotateX(Math.PI/2),M(WH),0,0,.14,fc);
const hd=(l,w)=>{const g=new THREE.Group();g.position.z=.2;fc.add(g);const b=add(new THREE.BoxGeometry(w,l,.04),M(G),0,l/2-.05,0,g);b.castShadow=false;return g},h1=hd(.55,.14),h2=hd(.82,.1);
const PAN=[[0,4.0,['6 von 10 Punkten','im Inserat.','Bewerben?'],WH,102],[4.05,7.1,['Einer wartet','auf alle zehn.'],G,104],[7.2,10.25,['Die andere lernt','vier unterwegs.'],G,104],[10.6,15.1,['Öffne heute das','weggeklickte Inserat','nochmals.'],WH,92]];
const c=canvas.getContext('2d');
function text(t){c.textAlign='left';c.textBaseline='alphabetic';
 PAN.forEach(([a,b,l,col,fs],i)=>{if(t<a||t>=b)return;const k=i==0?1:back((t-a)/.4),o=(i==0?1:clamp((t-a)/.2))*(i==3?1:clamp((b-t)/.12));
  c.globalAlpha=o;c.fillStyle=col;c.font=`800 ${fs}px Inter`;c.letterSpacing=(-fs*.035)+'px';l.forEach((x,j)=>c.fillText(x,92,350+j*fs*1.08+(1-k)*36));
  if(i==0){c.fillStyle=MU;c.font='500 34px Inter';c.letterSpacing='0px';c.fillText('Beispiel',656,350+2*fs*1.08)}c.globalAlpha=1});
 if(t>12.2){const k=back((t-12.2)/.4),y=1336+(1-k)*30;c.globalAlpha=clamp((t-12.2)/.25);c.fillStyle=GR;c.beginPath();c.roundRect(96,y,888,108,18);c.fill();
  c.fillStyle=G;c.font='800 42px Inter';c.letterSpacing='-1px';c.fillText('Link in der Bio',136,y+69);c.strokeStyle=G;c.lineWidth=7;c.beginPath();c.moveTo(880,y+54);c.lineTo(938,y+54);c.moveTo(922,y+38);c.lineTo(938,y+54);c.lineTo(922,y+70);c.stroke();c.globalAlpha=1}}
const pn=C(G),cG=C(G),cL=C(LI),cW=C(WH),cM=C(MU),cR=C(RA),cP=C(PU),cI=C(IN),cGr=C(GR),cA_=C(AP),v3=new THREE.Vector3();
const U0=uz(0),UE=uz(-52.6);
// Fahrt: Start 5.9, vorbei an den Stationen genau zu HT, Ankunft 11.4
const K=[[5.7,U0],[6.9,uz(-5)],...HT.map((h,i)=>[h,st[i].u]),[11.3,UE]];
function prog(t){if(t<=K[0][0])return U0;if(t>=11.3)return UE;const n=K.length,m=K.map((k,i)=>i==0||i==n-1?0:Math.min(2.4*Math.min((K[i][1]-K[i-1][1])/(K[i][0]-K[i-1][0]),(K[i+1][1]-K[i][1])/(K[i+1][0]-K[i][0])),(K[i+1][1]-K[i-1][1])/(K[i+1][0]-K[i-1][0])));
 let i=0;while(t>K[i+1][0])i++;const h=K[i+1][0]-K[i][0],x=(t-K[i][0])/h,x2=x*x,x3=x2*x;return(2*x3-3*x2+1)*K[i][1]+(x3-2*x2+x)*h*m[i]+(-2*x3+3*x2)*K[i+1][1]+(x3-x2)*h*m[i+1]}
const kf=(t,k)=>{if(t<=k[0][0])return k[0].slice(1);for(let i=0;i<k.length-1;i++)if(t<k[i+1][0]){const u=io(t,k[i][0],k[i+1][0]);return k[i].slice(1).map((a,j)=>mix(a,k[i+1][j+1],u))}return k[k.length-1].slice(1)};
function draw(t){
 const lite=io(t,3.8,4.25)*(1-io(t,10.1,10.6)),L=(m,a,b)=>m.color.copy(a).lerp(b,lite);
 L({color:bg},cP,cL);L(gM,cP,cL);shM.opacity=mix(.55,.2,lite);L(bedM,cG,cM);L(raM,cM,cW);L(rvM,cR,cM);L(hM[0],cR,cW);L(hM[1],cR,cL);L(hM[2],cR,cW);L(stM,cI,cR);L(hw,cM,cM);
 const u=prog(t),p=cB.getPointAt(u),q=cB.getTangentAt(u);B.g.position.set(p.x,0,p.z);B.g.rotation.y=Math.atan2(-q.x,-q.z);A.g.position.set(-1.75,0,0);
 const mv=clamp((prog(t+.03)-prog(t-.03))*400);B.g.position.y=Math.abs(Math.sin(t*13))*.03*mv;B.up.rotation.x=-.12*mv+.05*Math.sin(t*3);
 B.arm[1].rotation.z=mix(.25,2.5,io(t,5.0,5.4)*(1-io(t,6.6,7.0)))+.25*Math.sin(t*14)*io(t,5.2,5.5)*(1-io(t,6.4,6.8));
 // Rückenende des Wagens führt das Grün
 const gn=Math.floor(clamp((u-.0)*N,0,N)),g0=Math.floor(U0*N);const on=t>5.75;[grn,...grR].forEach(e=>{e.visible=on;e.geometry.setDrawRange(g0*6-Math.floor(3.2/LB*N)*6,Math.max(0,gn-g0+Math.floor(4.2/LB*N))*6)});
 // Punkte fallen in die Felder
 for(let i=0;i<6;i++){const a=-.2+i*.24;[ca,cb].forEach((o,k)=>{const x=clamp((t-a-k*.08)/.3),f=i<2?0:1-x*x;o[i].visible=i<2||t>a+k*.08-.02;o[i].position.y=.86+f*3.2;const sq=(t>a+.3+k*.08&&i>1)?Math.exp(-(t-a-.3-k*.08)*9)*.25*Math.sin((t-a-.3)*26):0;o[i].scale.set(1+sq*.5,1-sq,1+sq*.5)})}
 // Der Wartende schaut auf die vier leeren Felder, die Uhr rast
 A.up.rotation.y=Math.PI*io(t,4.0,4.5)+.25*Math.sin(t*2.2);A.up.rotation.x=.12*io(t,4.0,4.5);A.up.position.y=Math.abs(Math.sin(t*6))*.05*io(t,4.4,4.7);
 const w=4+Math.max(0,t-3.8)*7;h2.rotation.z=-w;h1.rotation.z=-w/6;
 // Aufladen
 const cg=1;grM.color.copy(cGr).lerp(cG,io(t,10.2,10.8));
 st.forEach((o,i)=>{const h=HT[i]-.12,x=clamp((t-h)/.5);B.g.updateMatrixWorld();const sl=B.sl[6+i];v3.set(...sl);B.g.localToWorld(v3);const e=x*x*(3-2*x);o.c.position.lerpVectors(o.from,v3,e);o.c.position.y+=Math.sin(Math.PI*x)*2.2+(x==0?.12+.12*Math.sin(t*5+i):0);o.c.rotation.set(0,B.g.rotation.y*e,Math.PI*e*SD[i]);if(x>=1)o.c.rotation.z=0;
  if(x>0&&x<1){o.c.rotation.z=2*Math.PI*e*SD[i]}const z=x>=1?Math.exp(-(t-h-.5)*8)*.25*Math.cos((t-h-.5)*24):0;o.c.scale.set(1+z*.4,1-z,1+z*.4);const gq=io(x,.05,.7)*cg;o.m.color.copy(cW).lerp(cGr,gq);o.m.emissive.copy(cGr);o.m.emissiveIntensity=.25*gq});
 for(const m of[B.bo,B.he])m.color.copy(cA_).lerp(cW,io(t,10.0,10.5));
 door.position.y=1.9+3.6*io(t,10.7,11.4);door.scale.y=1;door.visible=t<11.4;
 // Kamera: Ziel x,y,z, Azimut, Höhe, Distanz, Versatz
 const z=p.z,k=kf(t,[[0,0,.6,-.1,.14,.78,21.5,-20],[3.6,0,.6,-.1,.02,.74,20,-20],[4.7,-1.2,1.2,-.5,-.14,.70,19.5,-40],[5.9,-.5,1.2,-.9,-.06,.74,21,-30],[7.2,0,0,0,.1,.80,20.5,0],[8.9,0,0,0,.16,.84,23,0],[9.75,0,0,0,.0,1.04,80,0],[10.2,0,0,0,.0,1.02,78,0],[11.4,0,2.2,-53.5,.36,.40,36,265],[15,0,2.2,-53.5,.24,.38,34.5,262]]);
 const fo=io(t,5.9,7.2)*(1-io(t,10.2,11.4)),ov=io(t,8.9,9.75);let[tx,ty,tz,az,el,D,vo]=k;if(t>5.9&&t<11.4){const fx=mix(p.x*.85,0,ov),fz=mix(z-.6,-22.3,ov);tx=mix(tx,fx,fo);tz=mix(t<8?-1.2:-54,fz,fo);ty=mix(ty,.8,fo)}
 cam.position.set(tx+Math.sin(az)*Math.cos(el)*D,ty+Math.sin(el)*D,tz+Math.cos(az)*Math.cos(el)*D);cam.lookAt(tx,ty,tz);cam.setViewOffset(W,VH,0,vo,W,VH);
 const R=Math.max(11,D*.55);sun.target.position.set(tx,0,tz);sun.position.set(tx+9,24,tz+9);Object.assign(sun.shadow.camera,{left:-R,right:R,top:R,bottom:-R,near:1,far:80});sun.shadow.camera.updateProjectionMatrix();sun.target.updateMatrixWorld();
 r.render(s,cam);c.fillStyle='#'+pn.copy(cG).lerp(cW,lite).getHexString();c.fillRect(0,0,W,Y0);c.drawImage(gl,0,Y0);text(t)}
return{draw,DUR}}
