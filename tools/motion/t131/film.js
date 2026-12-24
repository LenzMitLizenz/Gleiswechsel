// t131 Nebenan. Eine Person steht im Lager und schaut zum Tor hinaus. Ein Gleis schiesst quer über die Karte, von Pin zu Pin, immer weiter weg. Dann zieht es sich zurück. Wende: sie klopft an die Tür im eigenen Haus, sie geht auf, der grüne Weg ist drei Schritte lang. Abstrakte Gleiskarte, keine echte Karte.
function createFilm(THREE,W,H,canvas){
const DUR=15,G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',IN='#4D5F78',HI='#8EC5FF',SO='#FFD166',WH='#ffffff';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const back=(x,c=1.4)=>{x=clamp(x);return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const Y0=610,VH=H-Y0,gl=document.createElement('canvas');gl.width=W;gl.height=VH;
const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,VH,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
const C=x=>new THREE.Color(x),s=new THREE.Scene(),bg=C(HI);s.background=bg;const cam=new THREE.PerspectiveCamera(30,W/VH,1,200);
s.add(new THREE.HemisphereLight(0xffffff,0xc9dcf0,1.9));
const sun=new THREE.DirectionalLight(0xffffff,1.9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:60});sun.shadow.radius=5;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;s.add(sun,sun.target);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.7,...o}),B=c=>new THREE.MeshBasicMaterial({color:c});
const add=(g,m,x,y,z,p)=>{const b=new THREE.Mesh(g,m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
function rb(w,h,d,rad,m,x,y,z,p){const v=Math.min(.05,h/3),a=w/2-v,b=d/2-v;rad=Math.min(rad,a*.9,b*.9);const q=new THREE.Shape();q.moveTo(-a+rad,-b);q.lineTo(a-rad,-b);q.quadraticCurveTo(a,-b,a,-b+rad);q.lineTo(a,b-rad);q.quadraticCurveTo(a,b,a-rad,b);q.lineTo(-a+rad,b);q.quadraticCurveTo(-a,b,-a,b-rad);q.lineTo(-a,-b+rad);q.quadraticCurveTo(-a,-b,-a+rad,-b);
 const g=new THREE.ExtrudeGeometry(q,{depth:Math.max(.01,h-2*v),bevelEnabled:true,bevelSize:v,bevelThickness:v,bevelSegments:3,curveSegments:6});g.rotateX(-Math.PI/2);g.translate(0,v,0);return add(g,m,x,y,z,p)}
// Grund mit Schatten
const gM=B(HI),gr=new THREE.Mesh(new THREE.PlaneGeometry(300,300).rotateX(-Math.PI/2),gM);s.add(gr);
const shM=new THREE.ShadowMaterial({color:G,opacity:.22}),gs=new THREE.Mesh(new THREE.PlaneGeometry(300,300).rotateX(-Math.PI/2),shM);gs.position.y=.012;gs.receiveShadow=true;s.add(gs);
// Gleis in die Ferne
const V=(x,z)=>new THREE.Vector3(x,0,z),cv=new THREE.CatmullRomCurve3([V(-1.9,-.6),V(-1.9,-4),V(-1.9,-7),V(1.6,-13),V(-2.4,-21),V(2.2,-29),V(.2,-36),V(0,-42)],false,'centripetal'),N=600;
function rib(w,y,m,o=0){const pos=[],idx=[];for(let i=0;i<=N;i++){const p=cv.getPointAt(i/N),q=cv.getTangentAt(i/N),nx=-q.z,nz=q.x;pos.push(p.x+nx*(o-w/2),y,p.z+nz*(o-w/2),p.x+nx*(o+w/2),y,p.z+nz*(o+w/2));if(i<N){const k=i*2;idx.push(k,k+2,k+1,k+1,k+2,k+3)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);m.side=THREE.DoubleSide;const e=new THREE.Mesh(g,m);s.add(e);return e}
const gleis=[rib(1.5,.1,B(G)),rib(.2,.12,B(SO),-.42),rib(.2,.12,B(SO),.42)];
const tip=add(new THREE.SphereGeometry(.62,28,20),M(SO),0,.7,0,s);
// Pins
const sM=M(SO),dM=M(G),wM=M(WH);function pin(k){const g=new THREE.Group();s.add(g);const c=add(new THREE.ConeGeometry(.72,1.9,36),sM,0,.95,0,g);c.rotation.x=Math.PI;add(new THREE.SphereGeometry(.92,32,24),sM,0,2.35,0,g);const o=new THREE.Group();o.position.set(0,2.72,.8);o.rotation.x=-.42;g.add(o);add(new THREE.BoxGeometry(.98,.62,.24),dM,0,0,0,o);const hk=add(new THREE.TorusGeometry(.2,.055,10,24,Math.PI),dM,0,.31,0,o);add(new THREE.BoxGeometry(.98,.07,.26),wM,0,.02,0,o);g.userData.k=k;return g}
const PI=[[3.9,-12.6,1.2,1.25],[-4.7,-21.2,1.45,1.95],[4.5,-29.2,1.45,2.55],[0,-44.6,1.8,3.15]],pins=PI.map(p=>{const g=pin(p[2]);g.position.set(p[0],0,p[1]);return g});
const mM=M(MU),rM=M(RA),iM=M(IN),lM=M(LI);
// Häuserblöcke, wachsen nur dort, wo kein Text steht
const bl=[];let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;const pts=[];for(let i=0;i<=90;i++)pts.push(cv.getPointAt(i/90));
for(let x=-21;x<=21;x+=3.1)for(let z=9;z>=-56;z-=3.2){const a=rnd(),b=rnd(),c=rnd();if(pts.some(p=>Math.hypot(p.x-x,p.z-z)<2.9))continue;if(Math.abs(x)<6.2&&z>-6&&z<5.6)continue;if(PI.some(p=>Math.hypot(p[0]-x,p[1]-z)<2.7))continue;if(a<.14)continue;
 const g=new THREE.Group();g.position.set(x,0,z);s.add(g);rb(1.9+b*.5,.5+c*c*2.1,2+a*.5,.14,c>.72?mM:a>.6?lM:wM,0,0,0,g);bl.push(g)}
// Das eigene Haus, aufgeschnitten: links Lager, rechts Planung
const hs=new THREE.Group();s.add(hs);const boM=M(G,{roughness:.95});rb(8.3,.16,5.5,.1,boM,0,0,0,hs);
const HW=2.25,w=(ww,dd,x,z,h=HW)=>rb(ww,h,dd,.05,wM,x,.14,z,hs);
w(.2,5.4,-4.05,0);w(.2,5.4,4.05,0);w(1.2,.2,-3.45,-2.6);w(1.35,.2,-.35,-2.6);w(3.7,.2,2.2,-2.6);
w(.2,2.35,.35,-1.52);w(.2,1.45,.35,1.97);// Trennwand mit Türlücke z -.35..1.25
const tuer=new THREE.Group();tuer.position.set(.35,.16,-.33);hs.add(tuer);const tB=add(new THREE.BoxGeometry(.13,2.0,1.54),iM,0,1.0,.78,tuer);add(new THREE.SphereGeometry(.1,16,12),sM,-.13,.95,1.35,tuer);add(new THREE.SphereGeometry(.1,16,12),sM,.13,.95,1.35,tuer);
// Lager: Gestell mit Kisten, Sackkarre
for(const y of[.5,1.25])add(new THREE.BoxGeometry(.95,.08,3.6),iM,-3.42,y,.45,hs);for(const z of[-1.3,.45,2.2])for(const x of[-3.85,-3.0])add(new THREE.BoxGeometry(.08,1.9,.08),iM,x,1.05,z,hs);
[[.18,-.8,mM],[.18,.1,wM],[.18,1.5,mM],[.56,-.7,wM],[.56,1.0,sM],[1.3,-.2,mM],[1.3,.8,wM],[1.3,1.7,mM]].forEach(([y,z,m])=>rb(.68,.55,.66,.06,m,-3.42,y,z,hs));
rb(.9,.6,.8,.06,wM,-2.0,.16,1.95,hs);rb(.72,.5,.66,.06,mM,-2.0,.77,1.95,hs);
// Planung: Tisch, zwei Bildschirme, Tafel mit Weg
rb(2.6,.1,.95,.05,lM,2.25,.95,-1.95,hs);for(const x of[1.1,3.4])add(new THREE.BoxGeometry(.1,.8,.8),mM,x,.55,-1.95,hs);
const scr=[1.72,2.78].map(x=>{const g=new THREE.Group();g.position.set(x,1.6,-2.15);hs.add(g);add(new THREE.BoxGeometry(.95,.68,.07),rM,0,0,0,g);add(new THREE.BoxGeometry(.1,.3,.1),rM,0,-.45,0,g);const f=add(new THREE.BoxGeometry(.83,.56,.02),B(WH),0,0,.05,g);f.castShadow=false;for(let i=0;i<3;i++){const b=add(new THREE.BoxGeometry([.55,.38,.48][i],.08,.02),B(i==1?SO:IN),-.06-(.05*i),.15-i*.15,.07,g);b.castShadow=false}return f});
// Figuren
function fig(col,hair){const g=new THREE.Group();s.add(g);const up=new THREE.Group();g.add(up);const m=M(col),h=M(hair),lg=M(MU);add(new THREE.CapsuleGeometry(.36,.56,8,28),m,0,1.02,0,up);const hd=new THREE.Group();hd.position.y=1.92;up.add(hd);add(new THREE.SphereGeometry(.36,30,22),m,0,0,0,hd);const ha=add(new THREE.SphereGeometry(.385,30,20,0,6.3,0,1.5),h,0,.03,-.03,hd);ha.rotation.x=-.42;
 for(const q of[-1,1]){const e=add(new THREE.SphereGeometry(.05,12,10),dM,q*.13,.0,.33,hd);e.castShadow=false}
 const arm=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.42,1.38,0);up.add(a);add(new THREE.CapsuleGeometry(.11,.6,6,14),m,0,-.33,0,a);return a}),leg=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.17,.6,0);g.add(a);add(new THREE.CapsuleGeometry(.125,.36,6,14),lg,0,-.29,0,a);return a});return{g,up,hd,arm,leg,ha}}
const P=fig(SO,G),K=fig(WH,IN);add(new THREE.SphereGeometry(.17,18,14),dM,0,.36,-.2,P.hd);
// Der kurze Weg, grün
const gM2=B(GR),weg=add(new THREE.BoxGeometry(1,.05,1.0),gM2,0,.19,.42,hs);weg.castShadow=false;const X0=-1.5,X1=2.35;
const PAN=[[0,4.05,['Du suchst weit weg.','Und nebenan?'],G,96],[4.05,7.5,['Manchmal ist','der Weg kürzer.'],G,110],[7.5,11.3,['«Was braucht es,','um hier','anzufangen?»'],WH,104],[11.3,15.1,['Frag heute eine','Person nebenan.'],G,108]];
const c=canvas.getContext('2d');
function text(t){c.textAlign='left';c.textBaseline='alphabetic';
 PAN.forEach(([a,b,l,col,fs],i)=>{if(t<a||t>=b)return;const k=i==0?1:back((t-a)/.35),o=(i==0?1:clamp((t-a)/.12))*(i==3?1:clamp((b-t)/.1));
  c.globalAlpha=o;c.fillStyle=col;c.font=`800 ${fs}px Inter`;c.letterSpacing=(-fs*.035)+'px';l.forEach((x,j)=>c.fillText(x,92,345+j*fs*1.08+(1-k)*30));c.globalAlpha=1});
 if(t>12.2){const k=back((t-12.2)/.4),y=1330+(1-k)*30;c.globalAlpha=clamp((t-12.2)/.25);c.fillStyle=G;c.beginPath();c.roundRect(96,y,888,112,18);c.fill();
  c.fillStyle=WH;c.font='800 42px Inter';c.letterSpacing='-1px';c.fillText('Link in der Bio',136,y+71);c.strokeStyle=WH;c.lineWidth=7;c.beginPath();c.moveTo(880,y+56);c.lineTo(938,y+56);c.moveTo(922,y+40);c.lineTo(938,y+56);c.lineTo(922,y+72);c.stroke();c.globalAlpha=1}}
const cH=C(HI),cG=C(G),cR=C(RA),pv=new THREE.Vector3(),tg=new THREE.Vector3();
function draw(t){
 const ni=io(t,7.3,7.65)*(1-io(t,11.15,11.45)),fin=io(t,11.1,11.9);bg.copy(cH).lerp(cG,ni);gM.color.copy(bg);shM.opacity=.22+.2*ni;boM.color.copy(cG).lerp(cR,ni);
 // Gleis raus und zurück
 const u=t<3.7?.02+.98*(.12*io(t,.05,.9)+.88*io(t,.45,3.15)):1-io(t,4.15,5.35)*1.0;const sh=u>.003;gleis.forEach(m=>{m.visible=sh;m.geometry.setDrawRange(0,Math.floor(clamp(u)*N)*6)});
 const tp=cv.getPointAt(clamp(u));tip.visible=sh&&u>.05;tip.scale.setScalar(clamp((u-.05)/.08,.01));tip.position.set(tp.x,.72+Math.abs(Math.sin(t*7))*.12*(t<3.2?1:0),tp.z);
 pins.forEach((g,i)=>{const a=PI[i][3],k=back((t-a)/.38,2.2)*(t>a?1:0)*(1-io(t,[5.0,4.85,4.7,4.45][i]-.1,[5.0,4.85,4.7,4.45][i]+.25));g.visible=k>.01;g.scale.setScalar(Math.max(.01,k*PI[i][2]));g.position.y=Math.abs(Math.sin((t-a)*5))*.25*(i==3?1:.4)});
 // Kamera
 const fw=t<3.7?io(t,.35,3.2):1-io(t,4.15,5.5),nah=io(t,5.0,6.1),wd=io(t,7.35,8.5);
 const tz=mix(-.3,-45.2,fw),px=cv.getPointAt(clamp(fw)).x;
 let tx=mix(-.15,px*.45,clamp(fw*5));tx=mix(tx,.1,wd);const D=mix(mix(mix(22,25,Math.sin(Math.PI*clamp(fw))*.9+.45*fw),20.8,nah),22.4,wd)+.6*fin;
 const az=mix(mix(-.42,0,clamp(fw*4)),-.05,wd)+.03*Math.sin(t*.6),el=mix(mix(.82,.88,fw),.92,wd);
 tg.set(tx,.7,tz);cam.position.set(tg.x+Math.sin(az)*Math.cos(el)*D,tg.y+Math.sin(el)*D,tg.z+Math.cos(az)*Math.cos(el)*D);cam.lookAt(tg);cam.setViewOffset(W,VH,0,mix(70,290,fin),W,VH);cam.updateMatrixWorld();
 sun.position.set(tg.x-7,17,tg.z+9);sun.target.position.copy(tg);
 // Blöcke: unter dem Text und unter dem Knopf klein
 bl.forEach(g=>{pv.set(g.position.x,1.2,g.position.z).project(cam);let k=ez((.97-pv.y)/.42);if(fin>0||t>11)k*=mix(1,ez((pv.y+.3)/.3),fin);k=1-Math.pow(1-clamp((k-.12)/.88),3);g.visible=k>.12;g.scale.setScalar(Math.max(.01,k))});
 // Person
 const kn=t>6.15&&t<7.05?Math.max(0,Math.sin((t-6.15)/.3*Math.PI*1))*1:0;
 const w1=io(t,5.45,6.05),w2=io(t,8.55,10.0);const x=mix(mix(-1.75,-.55,w1),1.95,w2),z=mix(.75,.42,w1)-.75*io(t,9.4,10.0);const run=Math.sin(Math.PI*clamp((t-5.45)/.6))*.6+Math.sin(Math.PI*clamp((t-8.55)/1.45));
 let fa=mix(Math.PI,Math.PI/2,io(t,5.35,5.75));fa=mix(fa,Math.PI*.78,io(t,9.7,10.2));fa=mix(fa,.12,io(t,11.2,11.8));
 P.g.position.set(x,.17+Math.abs(Math.sin(t*12))*.1*run,z);P.g.rotation.y=fa;const sw=Math.sin(t*12)*.75*run;P.leg.forEach((l,i)=>l.rotation.x=(i?1:-1)*sw);
 const look=1-io(t,5.2,5.5),wv=io(t,11.7,12.1);
 P.arm[1].rotation.set(mix(-sw*.8,-2.45,look)-1.45*io(t,5.95,6.12)*(1-io(t,7.1,7.4))-.35*kn-2.7*wv,0,mix(.16,-.55,look)+.35*wv+Math.sin(t*9)*.22*wv);P.arm[0].rotation.set(sw*.8,0,-.16);
 P.hd.rotation.x=.12*look;P.hd.rotation.y=.18*Math.sin(t*2.2)*look;
 P.up.rotation.x=.12*run;
 // Kollegin
 const kt=io(t,7.85,8.35);let kf=mix(Math.PI,-Math.PI/2+.25,kt);kf=mix(kf,-Math.PI*.8,io(t,9.8,10.3));kf=mix(kf,-.2,io(t,11.25,11.85));K.g.position.set(3.3,.17+Math.abs(Math.sin((t-7.9)*9))*.14*(t>7.9&&t<8.6?1:0),mix(-1.05,-.55,kt));K.g.rotation.y=kf;
 const kw=io(t,8.1,8.4)*(1-io(t,9.6,9.9)),zg=io(t,10.1,10.5)*(1-io(t,11.1,11.4)),tip2=(1-kt);
 K.arm[1].rotation.set(-1.1*tip2+Math.sin(t*16)*.1*tip2-1.5*zg-2.6*io(t,11.9,12.3),0,.16+.2*io(t,11.9,12.3)+Math.sin(t*9+1)*.2*io(t,11.9,12.3));K.arm[0].rotation.set(-1.1*tip2-Math.sin(t*16)*.1*tip2-2.75*kw,0,-.16-(.25+Math.sin(t*13)*.28)*kw);
 // Tür und kurzer Weg
 const auf=back((t-7.55)/.5,1.1)*(t>7.55?1:0);tuer.rotation.y=auf*1.62+(kn>.6?-.012:0);
 const g1=io(t,7.75,8.5);weg.visible=g1>.002;weg.scale.x=Math.max(.001,(X1-X0)*g1);weg.position.x=X0+(X1-X0)*g1/2;
 scr.forEach((m,i)=>m.material.color.set(WH));
 r.render(s,cam);c.fillStyle='#'+bg.getHexString();c.fillRect(0,0,W,H);c.drawImage(gl,0,Y0);text(t)}
return{draw,DUR}}
