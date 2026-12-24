// t125 Nur an der Kasse. Eine Person schiebt Ware durch den Scanner, «Ich bin nur an der Kasse.» Dann fährt sie selbst durch: Der Scanner findet drei Dinge, jede Kiste hebt sie höher, Scanner und Band werden grün.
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
const tex=(txt,w,h,fs,col,bgc)=>{const q=document.createElement('canvas');q.width=w;q.height=h;const x=q.getContext('2d');x.clearRect(0,0,w,h);x.fillStyle=col;x.font=`800 ${fs}px Inter`;x.textAlign='center';x.textBaseline='middle';x.letterSpacing=(-fs*.03)+'px';x.fillText(txt,w/2,h/2+fs*.04);const T=new THREE.CanvasTexture(q);T.colorSpace=THREE.SRGBColorSpace;T.anisotropy=8;return T};const kn=M(G);function person(body,skin,hairC,leg){const g=new THREE.Group(),up=new THREE.Group();s.add(g);g.add(up);const bM=M(body),sM=M(skin,{roughness:.8}),lM=M(leg);const legs=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.2,.62,0);g.add(a);add(new THREE.CapsuleGeometry(.15,.32,8,16),lM,0,-.28,0,a);return a});
 add(new THREE.CapsuleGeometry(.42,.55,10,32),bM,0,1.12,0,up);const hd=new THREE.Group();hd.position.set(0,1.82,0);up.add(hd);add(new THREE.SphereGeometry(.4,36,28),sM,0,.3,0,hd);const hM=M(hairC);add(new THREE.SphereGeometry(.43,32,22,0,Math.PI*2,0,Math.PI*.45),hM,0,.33,-.02,hd);
 const eyes=[-.13,.13].map(q=>add(new THREE.SphereGeometry(.05,14,12),kn,q,.32,.375,hd));
 const arm=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.46,1.5,0);up.add(a);add(new THREE.CapsuleGeometry(.125,.5,8,16),bM,0,-.3,0,a);add(new THREE.SphereGeometry(.135,18,14),sM,0,-.66,0,a);return a});return{g,up,hd,arm,legs,bM,sM,hM,lM}}const DUR=15;
const wallM=new THREE.MeshLambertMaterial({color:G}),flM=M(PU,{roughness:.9});const wall=add(new THREE.PlaneGeometry(140,70),wallM,0,18,-7,s);wall.castShadow=false;const fl=add(new THREE.PlaneGeometry(140,80).rotateX(-Math.PI/2),flM,0,0,20,s);fl.castShadow=false;
const B3=(w,h,d,m,x,y,z,p)=>add(new THREE.BoxGeometry(w,h,d),m,x,y,z,p);
const BT=1.15;// Höhe des Bandes
// Kassenband
const bM=M(IN),tM=M(G);B3(40,BT-.1,2.3,bM,0,(BT-.1)/2,0,s);B3(40,.1,2.0,tM,0,BT-.05,0,s);const slM=M(RA),sl=[...Array(30)].map(()=>{const m=B3(.07,.02,2.0,slM,0,BT+.005,0,s);m.castShadow=false;return m});
// Scanner-Tunnel mit Strichcode
const TU=new THREE.Group();s.add(TU);TU.position.set(0,BT,0);const tuM=M(WH);const tg=ex(2.7,3.5,2.7,.35);add(tg,tuM,0,0,0,TU);const holeM=M(G,{roughness:1});for(const q of[-1,1])add(new THREE.PlaneGeometry(2.0,2.9).rotateY(q*Math.PI/2),holeM,q*1.356,1.47,0,TU);
const bw=[.16,.08,.22,.08,.12,.26,.08,.16,.1],bars=[];let bx=-.86;const baM=M(G);for(const w of bw){bars.push(B3(w,1.5,.05,baM,bx+w/2,1.75,1.37,TU));bx+=w+.066}
const beam=new THREE.Mesh(new THREE.BoxGeometry(2.0,.09,.06),new THREE.MeshBasicMaterial({color:AP}));beam.material.color.set(MU);beam.position.set(0,1.75,1.42);TU.add(beam);
const lpM=M(MU,{emissive:WH,emissiveIntensity:0});add(new THREE.SphereGeometry(.24,24,16),lpM,0,3.55,0,TU);
// Einkauf
const it=[];const mk=f=>{const g=new THREE.Group();s.add(g);f(g);it.push(g)};
const milk=g=>{B3(.72,1.0,.72,M(WH),0,.5,0,g);const q=new THREE.Shape();q.moveTo(-.36,0);q.lineTo(0,.36);q.lineTo(.36,0);q.lineTo(-.36,0);const e=new THREE.ExtrudeGeometry(q,{depth:.72,bevelEnabled:false});e.translate(0,0,-.36);add(e,M(MU),0,1,0,g);B3(.73,.3,.73,M(IN),0,.45,0,g)},can=g=>{add(new THREE.CylinderGeometry(.36,.36,.85,32),M(MU),0,.43,0,g);add(new THREE.CylinderGeometry(.365,.365,.4,32),M(WH),0,.43,0,g)},brd=g=>{add(new THREE.CapsuleGeometry(.33,.7,10,24).rotateZ(Math.PI/2),M(WH),0,.33,0,g);for(const x of[-.3,0,.3])B3(.07,.05,.4,M(MU),x,.65,0,g)};
[can,milk,brd,can,milk].forEach(mk);
// Die Person an der Kasse
const P=person(AP,WH,IN,RA);
// Drei Kisten: was der Scanner findet
const BH=1.06,BX=['Einlernen','Schlichten','Abrechnen'].map(w=>{const g=new THREE.Group();s.add(g);const m=M(WH);add(ex(3.3,BH-.04,1.9,.12,0,.05),m,0,0,0,g);const l=new THREE.Mesh(new THREE.PlaneGeometry(3.1,.93),new THREE.MeshBasicMaterial({map:tex(w,1240,372,212,G),transparent:true}));l.position.set(0,BH/2,.957);g.add(l);return g});
const TB=[6.95,7.85,8.75];
const PAN=[[0,3.68,['«Ich bin nur','an der Kasse.»'],WH,122],[3.86,10.5,['Nur? Scann','dich mal selbst.'],G,122],[10.8,15.1,['Schreib heute','drei davon auf.'],WH,122]];
const SX=2.95,PX=-2.55;
function draw(t){
 const lite=t<8?io(t,3.62,3.92):1-io(t,10.45,10.85),en=io(t,10.4,11.5);
 bg.copy(cG).lerp(cW,lite);wallM.color.copy(cG).lerp(cW,lite);flM.color.copy(cP).lerp(cL,lite);
 const ride=t<4.75?0:Math.pow(clamp((t-4.75)/.95),1.5),g=io(t,6.2,6.6);
 let px=mix(PX,0,ride);px=mix(px,SX,1-Math.pow(1-clamp((t-6.3)/.5),2.4));
 // Band: läuft zuerst mit dem Einkauf, dann mit der Person
 const V=1.75,run=t<4.75?V*Math.min(t,3.7)+(t>3.7?V*.25*(1-Math.exp(-(t-3.7)*4)):0):V*3.95+(px-PX);sl.forEach((m,i)=>{let x=((i*.62+run)%18.6+18.6)%18.6-9.3+1.5;m.position.x=x;m.visible=Math.abs(x)>1.36});
 tM.color.copy(cG).lerp(cGr,g);slM.color.copy(cR).lerp(cGr,g);bM.color.copy(cI).lerp(cGr,g);tuM.color.copy(cW).lerp(cGr,g);for(const m of[bM,tuM,tM,slM]){m.emissive.copy(cGr);m.emissiveIntensity=.16*g}
 let hit=0;it.forEach((o,i)=>{const x=-.05-i*1.75+run-0.9;o.scale.setScalar(.78);o.position.set(x,BT,.45);o.visible=Math.abs(x)>1.0&&x<9&&t<5.3&&x>-6.5&&(i<3||x<PX+9)&&!(x<-1&&t>3.75);const d=x/V;if(Math.abs(d)<.16)hit=Math.max(hit,1-Math.abs(d)/.16);});
 // Tunnel: blinkt bei jeder Ware, rüttelt mit der Person
 const ins=clamp((t-5.45)/.15)*(1-clamp((t-6.25)/.12));lpM.color.copy(cM).lerp(cW,Math.max(hit,ins*(Math.sin(t*40)>0?1:0)));lpM.emissiveIntensity=Math.max(hit,ins*.6)*.8;if(g>0)lpM.color.lerp(cW,g);
 const pop=t>6.25?Math.exp(-(t-6.25)*7)*Math.sin((t-6.25)*22):0;TU.scale.set(1+.05*hit+.07*ins*Math.sin(t*31)-.1*pop,1-.03*hit+.06*ins*Math.sin(t*31+2)+.14*pop,1);TU.rotation.z=ins*.035*Math.sin(t*44);
 beam.position.y=1.75+.68*Math.sin(t*(ins>0?16:3.4));beam.visible=t<6.25;bars.forEach((b,i)=>b.scale.y=1+ins*.25*Math.sin(t*26+i*1.1));
 // Person
 const hop=clamp((t-3.95)/.6),hj=io(t,3.95,4.55),on=t>3.95;let lift=0;BX.forEach((b,i)=>{const k=t>TB[i]?back((t-TB[i])/.45,1.5):0;b.visible=k>.02;let y=BT;for(let j=i+1;j<3;j++)y+=BH*(t>TB[j]?back((t-TB[j])/.45,1.5):0);b.position.set(SX,y,0);b.scale.set(Math.max(.01,Math.min(1.04,.55+.45*k)),Math.max(.01,k),Math.max(.01,Math.min(1,.55+.45*k)));lift+=BH*k});
 const inT=t>5.25&&Math.abs(px)<1.15;P.g.visible=!inT;P.g.position.set(px,mix(.85,BT,hj)+Math.sin(hop*Math.PI)*1.1+lift,mix(-1.85,0,hj));
 const sq=t>4.55&&t<4.8?Math.sin((t-4.55)/.25*Math.PI)*.12:0;let sb=0;TB.forEach(b=>{const u=t-b-.3;if(u>0)sb+=Math.exp(-u*7)*Math.sin(u*20)*.07});P.up.scale.set(1+sq*.5,1-sq+sb,1+sq*.5);
 P.bM.color.copy(cA).lerp(cW,t>5.8?1:0);
 const joy=io(t,9.2,9.55),look=io(t,6.9,7.1)*(1-io(t,9.1,9.4));
 P.g.rotation.y=t<3.9?.18*Math.sin(t*2.2):t<5.8?mix(0,.95,io(t,4.4,4.75)):mix(.7,-.08,io(t,6.6,6.95));
 // Arme: schieben Ware, dann überrascht, dann hoch
 const ps=t<3.7?1:0,sw=Math.sin(t*V*Math.PI*2/1.75);P.arm[0].rotation.set(-1.0*ps+-.25*ps*sw,0,on?-.25-.5*Math.sin(hop*Math.PI)-joy*(2.25+.12*Math.sin(t*7)):0);P.arm[1].rotation.set(-1.0*ps+.25*ps*sw,0,on?.25+.5*Math.sin(hop*Math.PI)+joy*(2.25+.12*Math.cos(t*7)):0);
 P.legs.forEach((l,i)=>l.rotation.x=Math.sin(hop*Math.PI)*(i?-.7:.7));
 P.hd.rotation.set(t<3.7?.16+.1*sw:.5*look-.12*joy,0,t<3.7?.05*sw:0);
 // Kamera fährt mit
 const go=io(t,4.9,6.8);const cx=mix(mix(-1.5,1.2,go),1.55,en),cy=mix(mix(2.75,3.6,io(t,6.6,9.2)),3.75,en),D=mix(mix(mix(20.6,19.9,clamp(t/3.7)),26,go),36,en),el=mix(.17,.12,go),az=mix(mix(-.34,-.26,clamp(t/3.7)),mix(.12,-.12,clamp((t-6)/8)),go),off=mix(mix(-190,-215,go),75,en);
 cam.position.set(cx+Math.sin(az)*Math.cos(el)*D,cy+Math.sin(el)*D,Math.cos(az)*Math.cos(el)*D);cam.lookAt(cx,cy,0);cam.setViewOffset(W,H,0,off,W,H);sun.target.position.x=cx;sun.target.updateMatrixWorld();sun.position.x=cx-6;
 r.render(s,cam);c.drawImage(gl,0,0);text(t,PAN,12.1);
}
return{draw,DUR}}
