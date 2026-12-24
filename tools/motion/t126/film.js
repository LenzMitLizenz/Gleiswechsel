// t126 Anderes Team. Drehbühne: Eine Person fragt, das alte Team steht mit dem Rücken da. Die Bühne dreht sich, dieselbe Arbeit, andere Leute, und alle drei kommen an den Tisch.
function createFilm(THREE,W,H,canvas){
const G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',IN='#4D5F78',PU='#24364F',HI='#8EC5FF',SO='#FFD166',WH='#ffffff';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const back=(x,c=1.4)=>{x=clamp(x);return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const gl=document.createElement('canvas');gl.width=W;gl.height=H;
const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
const s=new THREE.Scene(),bg=new THREE.Color(HI);s.background=bg;const cam=new THREE.PerspectiveCamera(30,W/H,1,120);
s.add(new THREE.HemisphereLight(0xffffff,0xa9bcd0,1.75));
const sun=new THREE.DirectionalLight(0xffffff,2.0);sun.position.set(-6,14,11);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:50});sun.shadow.radius=6;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;s.add(sun);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.65,...o}),C=x=>new THREE.Color(x);
const add=(g,m,x,y,z,p)=>{const b=new THREE.Mesh(g,m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
const cG=C(G),cL=C(LI),cW=C(WH),cM=C(MU),cR=C(RA),cP=C(PU),cI=C(IN),cGr=C(GR),cH=C(HI);
const c=canvas.getContext('2d');

function text(t,PAN,BT){c.textAlign='left';c.textBaseline='alphabetic';const n=PAN.length-1;
 PAN.forEach(([a,b,l,col,fs],i)=>{if(t<a||t>=b)return;const k=i==0?1:back((t-a)/.4),o=(i==0?1:clamp((t-a)/.2))*(i==n?1:clamp((b-t)/.12));
  c.globalAlpha=o;c.fillStyle=col;c.font=`800 ${fs}px Inter`;c.letterSpacing=(-fs*.035)+'px';l.forEach((x,j)=>c.fillText(x,92,350+j*fs*1.08+(1-k)*36));c.globalAlpha=1});
 if(t>BT){const k=back((t-BT)/.4),y=1336+(1-k)*30;c.globalAlpha=clamp((t-BT)/.25);c.fillStyle=G;c.beginPath();c.roundRect(96,y,888,108,18);c.fill();
  c.fillStyle=WH;c.font='800 42px Inter';c.letterSpacing='-1px';c.fillText('Link in der Bio',136,y+69);c.strokeStyle=GR;c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(872,y+54);c.lineTo(938,y+54);c.moveTo(918,y+34);c.lineTo(938,y+54);c.lineTo(918,y+74);c.stroke();c.globalAlpha=1}}
const kn=M(G);function person(body,skin,hairC,leg){const g=new THREE.Group(),up=new THREE.Group();s.add(g);g.add(up);const bM=M(body),sM=M(skin,{roughness:.8}),lM=M(leg);const legs=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.2,.62,0);g.add(a);add(new THREE.CapsuleGeometry(.15,.32,8,16),lM,0,-.28,0,a);return a});
 add(new THREE.CapsuleGeometry(.42,.55,10,32),bM,0,1.12,0,up);const hd=new THREE.Group();hd.position.set(0,1.82,0);up.add(hd);add(new THREE.SphereGeometry(.4,36,28),sM,0,.3,0,hd);const hM=M(hairC);add(new THREE.SphereGeometry(.43,32,22,0,Math.PI*2,0,Math.PI*.45),hM,0,.33,-.02,hd);
 const eyes=[-.13,.13].map(q=>add(new THREE.SphereGeometry(.05,14,12),kn,q,.32,.375,hd));
 const arm=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.46,1.5,0);up.add(a);add(new THREE.CapsuleGeometry(.125,.5,8,16),bM,0,-.3,0,a);add(new THREE.SphereGeometry(.135,18,14),sM,0,-.66,0,a);return a});return{g,up,hd,arm,legs,bM,sM,hM,lM}}
const tex=(txt,w,h,fs,col,bgc)=>{const q=document.createElement('canvas');q.width=w;q.height=h;const x=q.getContext('2d');x.clearRect(0,0,w,h);x.fillStyle=col;x.font=`800 ${fs}px Inter`;x.textAlign='center';x.textBaseline='middle';x.letterSpacing=(-fs*.03)+'px';x.fillText(txt,w/2,h/2+fs*.04);const T=new THREE.CanvasTexture(q);T.colorSpace=THREE.SRGBColorSpace;T.anisotropy=8;return T};const DUR=15;
const shM=new THREE.ShadowMaterial({color:G,opacity:.2}),ground=new THREE.Mesh(new THREE.PlaneGeometry(90,60).rotateX(-Math.PI/2),shM);ground.position.y=-.36;ground.receiveShadow=true;s.add(ground);
// Drehbühne mit Trennwand
const DZ=-2.0,R=3.35,ST=new THREE.Group();s.add(ST);ST.position.set(0,0,DZ);
const topM=M(WH),rimM=M(G),waM=M(G);add(new THREE.CylinderGeometry(R,R,.12,96),topM,0,-.06,0,ST);add(new THREE.CylinderGeometry(R,R,.24,96),rimM,0,-.24,0,ST);
add(new THREE.BoxGeometry(2*R-.1,3.3,.16),waM,0,1.65,0,ST);
for(let i=0;i<24;i++){const a=i/24*Math.PI*2,m=add(new THREE.BoxGeometry(.1,.1,.05),topM,Math.sin(a)*(R+.01),-.24,Math.cos(a)*(R+.01),ST);m.rotation.y=a}
// Fester Platz davor: Tisch und Arbeit
const taM=M(G),T1=add(new THREE.BoxGeometry(2.1,.14,1.15),taM,.15,1.0,2.75,s);for(const x of[-.75,1.05])for(const z of[2.35,3.15])add(new THREE.BoxGeometry(.11,.95,.11),taM,x,.48,z,s);
const BO=new THREE.Group();s.add(BO);const boM=M(WH);add(new THREE.BoxGeometry(.95,.75,.75),boM,0,.375,0,BO);const baM=M(IN);add(new THREE.BoxGeometry(.2,.76,.76),baM,0,.375,0,BO);
const P=person(SO,WH,G,RA);
const OLD=[0,1,2].map(()=>person(IN,MU,G,G)),NEW=[0,1,2].map(i=>person(WH,MU,[G,RA,G][i],IN));
P.bM.emissive.set(SO);P.bM.emissiveIntensity=.16;OLD.forEach(p=>{p.bM.emissive.set(IN);p.bM.emissiveIntensity=.25});
// Sprechblase
const bub=new THREE.Group();s.add(bub);const buM=new THREE.MeshBasicMaterial({color:WH});const qs=new THREE.Shape();qs.absarc(0,0,.78,-Math.PI*.62,Math.PI*1.18,false);qs.lineTo(-.72,-1.02);bub.add(new THREE.Mesh(new THREE.ShapeGeometry(qs,48),buM));
const q1=new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.3),new THREE.MeshBasicMaterial({map:tex('?',400,400,330,G),transparent:true}));q1.position.z=.02;bub.add(q1);
const ck=document.createElement('canvas');ck.width=ck.height=400;{const x=ck.getContext('2d');x.strokeStyle=G;x.lineWidth=58;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(95,215);x.lineTo(172,290);x.lineTo(310,125);x.stroke()}const ckT=new THREE.CanvasTexture(ck);ckT.colorSpace=THREE.SRGBColorSpace;
const q2=new THREE.Mesh(new THREE.PlaneGeometry(1.25,1.25),new THREE.MeshBasicMaterial({map:ckT,transparent:true}));q2.position.z=.03;bub.add(q2);
const PAN=[[0,4.15,['Gleiche Arbeit.','Anderes Team.','Bleibst du?'],G,116],[4.3,7.4,['Nur das Team','wechselt.'],G,122],[7.55,11.17,['Ja? Dann liegt','es am Umfeld.'],WH,122],[11.25,15.1,['Schreib heute auf:','Arbeit oder Umfeld?'],G,96]];
const SL=[[-1.55,1.25],[.35,1.75],[2.1,1.15]];// Plätze auf der Bühne
const TG=[[.3,1.4,.05],[1.6,1.75,-.6],[2.0,3.15,-1.25]],JT=[6.15,6.45,6.75],ORD=[0,1,2];
function draw(t){
 const end=t>=11.2,nt=end?0:io(t,7.35,7.65);
 bg.copy(cH).lerp(cG,nt);rimM.color.copy(cG).lerp(cI,nt);waM.color.copy(cG).lerp(cR,nt);taM.color.copy(cG).lerp(cI,nt);shM.opacity=.2+.15*nt;
 // Bühne
 const u=clamp((t-4.2)/1.15),rot=end?-Math.PI/2*back((t-11.2)/.8,.9):Math.PI*(u<1?ez(u)+.035*Math.sin(u*Math.PI)*0:1)+(t>5.35?.05*Math.exp(-(t-5.35)*6)*Math.sin((t-5.35)*18):0);ST.rotation.y=rot;
 const onSt=(p,x,z,ry,y=0)=>{const a=rot;p.g.position.set(x*Math.cos(a)+z*Math.sin(a),y,DZ-x*Math.sin(a)+z*Math.cos(a));p.g.rotation.y=a+ry};
 OLD.forEach((p,i)=>{const gl=i==1?io(t,.95,1.25)*(1-io(t,1.6,1.9)):0,away=io(t,2.6+i*.12,3.1+i*.12),step=away>0&&away<1?Math.abs(Math.sin(away*Math.PI*2))*.12:0;
  onSt(p,SL[i][0],SL[i][1]-away*.35,Math.PI+[.25,-.1,-.3][i],step);p.hd.rotation.set(.28,gl*1.5,0);p.up.rotation.x=.03*Math.sin(t*1.7+i);
  p.arm[0].rotation.set(-1.25+.05*Math.sin(t*9+i),0,.3);p.arm[1].rotation.set(-1.25,0,-.3);p.g.visible=true});
 NEW.forEach((p,i)=>{const a=JT[i]-.42,k=end?0:clamp((t-a)/.42),e=k*k*(3-2*k);onSt(p,-SL[i][0],-SL[i][1],Math.PI+[.15,0,-.2][i]);
  if(k>0){const g=p.g.position,x=mix(g.x,TG[i][0],e),z=mix(g.z,TG[i][1],e);g.set(x,Math.sin(k*Math.PI)*1.0,z);p.g.rotation.y=mix(0,TG[i][2],e)}
  const lk=end?0:io(t,5.6+i*.06,5.8+i*.06),l=k>=1?Math.exp(-(t-JT[i])*7)*Math.sin((t-JT[i])*20)*.1:0,joy=end?0:io(t,7.6,7.9)*(1-io(t,8.9,9.3));
  p.up.scale.set(1-l*.5,1+l,1-l*.5);p.hd.rotation.set(.12*lk-.12*joy,k>0?0:-.35*lk*(i-0),0);const w=Math.sin(k*Math.PI)*1.2;
  const wk=k>=1&&t>8.9?1:0;p.arm[0].rotation.set(-.9*io(t,8.9,9.3)*wk+.15*wk*Math.sin(t*6+i),0,-.12-w-joy*(2.3+.12*Math.sin(t*9+i)));p.arm[1].rotation.set(-.9*io(t,8.9,9.3)*wk+.15*wk*Math.cos(t*6+i),0,.12+w+joy*(2.3+.12*Math.cos(t*9+i)));p.legs.forEach((q,j)=>q.rotation.x=Math.sin(k*Math.PI)*(j?-.7:.7))});
 // Hauptfigur
 const up1=t<2?mix(.62,1,io(t,0,.35)):1-io(t,2.0,2.45),up2=end?0:io(t,5.5,5.8)*(1-io(t,8.9,9.3)),rs=Math.max(t<2.5?up1:0,up2),sl=end?0:io(t,2.1,2.8)*(1-io(t,5.4,5.75)),joy=end?0:io(t,7.6,7.85)*(1-io(t,8.9,9.3)),wk=end?0:io(t,8.9,9.3);
 P.g.position.set(-1.35,Math.abs(Math.sin((t-7.6)*7))*.22*joy,2.95);P.g.rotation.y=mix(.55,.85,wk)+.05*Math.sin(t*1.6);
 P.up.rotation.x=.2*sl;P.hd.rotation.set(.5*sl-.18*rs*(1-joy),(t<2.2?.45*Math.sin(clamp(t/2)*Math.PI*2):0)+(end?.35*Math.sin((t-11.2)*1.5):0),0);
 P.arm[0].rotation.set(-.5*wk-.35*(1-rs),0,-.1-2.5*joy);P.arm[1].rotation.set(-.35*(1-rs)*(1-sl)-.6*wk,0,.1+rs*(2.72+.16*Math.sin(t*11)));P.legs.forEach(l=>l.rotation.x=0);
 // Arbeit: gleicher Karton, gleicher Tisch
 const hb=wk*Math.abs(Math.sin((t-9.3)*4.5))*.38;BO.position.set(.2,1.07+hb,2.75);BO.rotation.y=.15+.12*wk*Math.sin((t-9.3)*4.5);
 // Blase
 let k=0;if(t<2.6)k=t<.4?mix(.75,1,back(t/.4)):1-io(t,2.15,2.45);else if(!end&&t>5.6)k=back((t-5.6)/.35)*(1+.45*(t>7.55?back((t-7.55)/.4,2.2):0));
 const gr=!end&&t>7.55;bub.visible=k>.02;bub.scale.setScalar(Math.max(.01,k));bub.position.set(gr?-1.0:-.95,gr?4.2:3.62,3.3);if(gr)bub.position.y+=.35*0;buM.color.copy(gr?cGr:cW);q1.visible=!gr;q2.visible=gr;bub.rotation.z=.05*Math.sin(t*3);
 // Kamera
 const az=end?mix(-.05,.05,clamp((t-11.2)/3.8)):mix(.2,-.16,ez(t/7.5))+.012*(t>7.5?(t-7.5)*2:0),el=.27,D=end?mix(26.2,25.6,clamp((t-11.2)/3.8)):mix(mix(23.6,22.2,clamp(t/4)),23.4,io(t,4.1,5.2));
 const cx=.05,cy=1.65,cz=0;cam.position.set(cx+Math.sin(az)*Math.cos(el)*D,cy+Math.sin(el)*D,cz+Math.cos(az)*Math.cos(el)*D);cam.lookAt(cx,cy,cz);cam.setViewOffset(W,H,0,end?20:-130,W,H);bub.quaternion.copy(cam.quaternion);
 r.render(s,cam);c.drawImage(gl,0,0);text(t,PAN,12.2);
}
return{draw,DUR}}
