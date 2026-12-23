// t111 Wenn sechs gehen. Acht Leute tragen ein Sofa, sechs laufen weg. Schnitt in den Laden: dieselben zwei unter einem Berg Pakete. Wende: ein Paket wird grün und bleibt oben, der Rest wird abgestellt.
function createFilm(THREE,W,H,canvas){
const DUR=14.5,G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',IN='#4D5F78',PU='#24364F',AP='#FFB38A',WH='#ffffff';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const back=(x,c=1.4)=>{x=clamp(x);return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const gl=document.createElement('canvas');gl.width=W;gl.height=H;
const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
const s=new THREE.Scene();const bg=new THREE.Color(G);s.background=bg;const cam=new THREE.PerspectiveCamera(30,W/H,1,120);
s.add(new THREE.HemisphereLight(0xffffff,0xa9bcd0,1.75));
const sun=new THREE.DirectionalLight(0xffffff,2.0);sun.position.set(5,16,10);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-8,near:1,far:50});sun.shadow.radius=6;sun.shadow.bias=-.0006;sun.shadow.normalBias=.02;s.add(sun);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.65,...o});
const add=(g,m,x,y,z,p)=>{const b=new THREE.Mesh(g,m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
// abgerundeter Quader, Mitte unten
function rg(w,h,d,rad=.12){const v=.05,a=w/2-v,b=h/2-v,q=new THREE.Shape();q.moveTo(-a+rad,-b);q.lineTo(a-rad,-b);q.quadraticCurveTo(a,-b,a,-b+rad);q.lineTo(a,b-rad);q.quadraticCurveTo(a,b,a-rad,b);q.lineTo(-a+rad,b);q.quadraticCurveTo(-a,b,-a,b-rad);q.lineTo(-a,-b+rad);q.quadraticCurveTo(-a,-b,-a+rad,-b);
 const g=new THREE.ExtrudeGeometry(q,{depth:d-2*v,bevelEnabled:true,bevelSize:v,bevelThickness:v,bevelSegments:4,curveSegments:8});g.translate(0,h/2,-d/2+v);return g}
const flM=M(PU,{roughness:.95});const fl=add(new THREE.BoxGeometry(80,.4,14),flM,0,-.2,-1.5,s);
const stM=new THREE.MeshStandardMaterial({color:RA,roughness:.95});const st=[];for(let i=0;i<14;i++){const b=add(new THREE.BoxGeometry(.09,.02,13.9),stM,0,.011,-1.5,s);b.castShadow=false;st.push(b)}
// Last
const load=new THREE.Group();s.add(load);const sofa=new THREE.Group();load.add(sofa);const sM=M(AP,{roughness:.8});
add(rg(5.3,.6,2.0,.15),sM,0,0,0,sofa);add(rg(5.3,1.75,.55,.2),sM,0,.1,-.8,sofa);for(const x of[-2.45,2.45])add(rg(.62,1.2,2.05,.2),sM,x,.1,.02,sofa);for(const x of[-1.07,1.07])add(rg(2.08,.42,1.5,.14),sM,x,.58,.22,sofa);
const kar=add(rg(1.25,.95,1.05,.05),M(WH),1.15,1.0,.2,sofa);kar.rotation.y=.25;const kb=add(rg(.24,.97,1.07,.05),M(MU),1.15,1.0,.2,sofa);kb.rotation.y=.25;
const la=new THREE.Group();la.position.set(-1.35,1.0,.15);la.rotation.z=.1;sofa.add(la);add(new THREE.CylinderGeometry(.32,.36,.1,32),M(MU),0,.05,0,la);add(new THREE.CylinderGeometry(.045,.045,1.2,16),M(MU),0,.65,0,la);add(new THREE.CylinderGeometry(.33,.55,.62,40),M(WH),0,1.45,0,la);
// Pakete: [b,h,t, x,y,z(auf der Last), Zielx,Ziely,Zielz, Farbe]
const P=[[2.3,1.15,1.7,0,.16,0,0,0,0,WH],[1.35,1.0,1.6,-1.9,.16,0,-2.35,0,-2.5,MU],[1.35,1.2,1.6,1.9,.16,0,2.35,0,-2.5,IN],[1.7,.9,1.5,-1.55,1.33,0,-2.35,1.0,-2.5,WH],[1.5,.8,1.5,.15,1.31,0,2.35,1.2,-2.5,MU],[1.4,1.0,1.4,1.7,1.36,0,2.35,2.0,-2.5,WH],[1.5,.85,1.4,-.95,2.23,0,-2.35,1.9,-2.5,IN],[1.4,.8,1.3,.65,2.21,0,0,0,-2.7,MU],[1.1,.7,1.2,-.1,3.08,0,0,.8,-2.7,WH]];
const pal=add(rg(5.4,.16,1.9,.05),M(RA),0,0,0,load);
const set=new THREE.Group();s.add(set);
const box=P.map((p,i)=>{const g=new THREE.Group();s.add(g);const m=M(p[9]);add(rg(p[0],p[1],p[2],.05),m,0,0,0,g);const tm=M(p[9]==MU?WH:MU);const tp=add(rg(.26,p[1]+.02,p[2]+.02,.05),tm,0,-.01,0,g);return{g,m,tm,tp,p}});
// Regale im Laden
const shM=M(WH),itm=[M(MU),M(IN),M(RA),M(WH)];
for(const X of[-6.2,-2.07,2.07,6.2]){for(const x of[-2,2])add(new THREE.BoxGeometry(.12,4.6,.9),shM,X+x,2.3,-5.2,set);for(let k=0;k<4;k++){add(new THREE.BoxGeometry(4,.1,.95),shM,X,.35+k*1.1,-5.2,set);for(let j=0;j<6;j++){const h=.38+((j*7+k*5+Math.round(X))%4+4)%4*.11;add(new THREE.BoxGeometry(.46,h,.5),itm[((j*3+k*2)%4)],X-1.6+j*.64,.4+k*1.1+h/2,-5.1,set)}}}
// Figuren
const BM=M(WH),HM=M(MU),LM=M(IN),AM=M(AP,{transparent:true,opacity:0,roughness:.8});
function fig(){const g=new THREE.Group();s.add(g);const up=new THREE.Group();g.add(up);const bo=add(new THREE.CapsuleGeometry(.31,.62,8,28),BM,0,1.05,0,up);const he=add(new THREE.SphereGeometry(.27,30,22),HM,0,1.88,.02,up);
 const ap=add(new THREE.CapsuleGeometry(.335,.36,8,28,),AM,0,.9,.03,up);ap.castShadow=false;
 const arm=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.36,1.38,0);up.add(a);add(new THREE.CapsuleGeometry(.095,.78,6,14),BM,0,.42,0,a);a.rotation.z=-q*.1;return a});
 const leg=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.16,.62,0);g.add(a);add(new THREE.CapsuleGeometry(.115,.42,6,14),LM,0,-.3,0,a);return a});return{g,up,arm,leg,ap}}
const F=[];const xs=[-2.05,-.7,.7,2.05];for(let i=0;i<8;i++)F.push({...fig(),x:xs[i%4],z:i<4?.62:-.62,stay:i==0||i==3,ph:i*1.3});
const lv={1:[.55,1],5:[1.0,-1],7:[1.4,1],2:[1.8,-1],4:[2.2,-1],6:[2.55,1]};F.forEach((f,i)=>{if(lv[i]){f.at=lv[i][0];f.dir=lv[i][1]}});
// Strecke
const sp=t=>2.6*(1-io(t,.6,2.4))+2.3*io(t,8.8,9.6);const DS=[0];for(let i=1;i<=1600;i++)DS.push(DS[i-1]+sp(i/100)*.01);const dist=t=>{const k=clamp(t*100,0,1599),i=Math.floor(k);return mix(DS[i],DS[i+1],k-i)};
const PAN=[[0,3.5,['Was wäre, wenn','sechs Helfer gehen?'],WH,94],[3.55,6.65,['Im Job heisst das','Normalbetrieb.'],G,104],[6.75,10.2,['«Wir sind zwei.','Was hat Vorrang?»'],G,100],[10.45,14.6,['Frag das vor der','nächsten Schicht.'],WH,104]];
const c=canvas.getContext('2d');
function text(t){c.textAlign='left';c.textBaseline='alphabetic';
 PAN.forEach(([a,b,l,col,fs],i)=>{if(t<a||t>=b)return;const k=i==0?1:back((t-a)/.4),o=(i==0?1:clamp((t-a)/.2))*(i==3?1:clamp((b-t)/.12));
  c.globalAlpha=o;c.fillStyle=col;c.font=`800 ${fs}px Inter`;c.letterSpacing=(-fs*.035)+'px';l.forEach((x,j)=>c.fillText(x,92,350+j*fs*1.1+(1-k)*36));c.globalAlpha=1});
 if(t>11.9){const k=back((t-11.9)/.4),y=1336+(1-k)*30;c.globalAlpha=clamp((t-11.9)/.25);c.fillStyle=GR;c.beginPath();c.roundRect(96,y,888,108,18);c.fill();
  c.fillStyle=G;c.font='800 42px Inter';c.letterSpacing='-1px';c.fillText('Link in der Bio',136,y+69);c.strokeStyle=G;c.lineWidth=7;c.beginPath();c.moveTo(880,y+54);c.lineTo(938,y+54);c.moveTo(922,y+38);c.lineTo(938,y+54);c.lineTo(922,y+70);c.stroke();c.globalAlpha=1}}
const C=x=>new THREE.Color(x),cG=C(G),cL=C(LI),cP=C(PU),cW=C(WH),cR=C(RA),cM=C(MU),cGr=C(GR),cI=C(IN),v3=new THREE.Vector3();
const wob=(t,f,p)=>Math.sin(t*f+p)*.6+Math.sin(t*f*1.7+p*2.3)*.4;
function draw(t){
 const lite=io(t,3.4,3.85)*(1-io(t,10.12,10.45));bg.copy(cG).lerp(cL,lite);flM.color.copy(cP).lerp(cW,lite);stM.color.copy(cR).lerp(cM,lite);
 BM.color.copy(cW).lerp(cG,lite);LM.color.copy(cI).lerp(cR,lite);AM.opacity=lite;
 const d=dist(t);st.forEach((b,i)=>{b.position.x=((i*2-d)%28+28)%28-14});
 // Gewicht
 let sag=0,tilt=0;F.forEach(f=>{if(f.at){const u=io(t,f.at,f.at+.35);sag+=.075*u;tilt+=f.dir*.035*Math.sin(Math.PI*clamp((t-f.at)/.7))}});
 let hit=0;box.forEach((b,i)=>{const a=3.75+i*.13+.28;if(t>a)hit+=.09*Math.exp(-(t-a)*7)*Math.sin((t-a)*22)});
 const free=io(t,7.0,8.5),job=io(t,3.75,5.0);sag+=.2*job;sag*=(1-free);const hard=(io(t,1.6,2.8))*(1-io(t,7.1,8.0));
 const walk=clamp(sp(t)/2.4),bob=Math.abs(Math.sin(t*9))*.07*walk;
 const ly=2.32-sag-hit+bob+wob(t,31,1)*.022*hard+.12*free;tilt+=wob(t,5.2,2)*.03*hard*(1-.3*job)+wob(t,29,0)*.006*hard;
 load.position.set(0,ly,0);load.rotation.z=tilt;
 const so=1-io(t,3.3,3.6);sofa.visible=so>0;sofa.scale.set(Math.max(.01,so),Math.max(.01,so),Math.max(.01,so));sofa.position.y=(1-so)*.5;
 const ps=back((t-3.45)/.3)*(t>3.45?1:0)*(1-io(t,7.1,7.6));pal.visible=ps>.01;pal.scale.set(Math.max(.01,ps),1,Math.max(.01,ps));
 load.updateMatrixWorld();
 const gone=dist(t)-dist(8.7);
 box.forEach((b,i)=>{const[w,h,dp,x,y,z,tx,ty,tz]=b.p,a=3.75+i*.13;b.g.visible=t>a;if(!b.g.visible)return;
  const fall=1-Math.pow(clamp((t-a)/.28),2);v3.set(x,y,z).applyMatrix4(load.matrixWorld);let px=v3.x,py=v3.y+fall*1.9,pz=v3.z,rz=tilt;
  const pop=Math.max(.05,back((t-a)/.2,1));b.g.scale.setScalar(pop);
  if(i){const n=8-i,u=io(t,7.0+n*.13,7.62+n*.13);px=mix(px,tx,u)-Math.max(0,gone);py=mix(py,ty,u)+Math.sin(Math.PI*u)*.9;pz=mix(pz,tz,u);rz*=1-u}
  else{const u=back((t-7.75)/.6,1.8)*(t>7.75?1:0);b.g.scale.set(pop*(1+.42*u),pop*(1+.42*u),pop*(1+.12*u));py-=.12*io(t,7.1,7.6);const q=io(t,7.75,8.15);b.m.color.copy(cW).lerp(cGr,q);b.m.emissive.copy(cGr);b.m.emissiveIntensity=.28*q;b.tm.color.copy(cM).lerp(cW,q)}
  b.g.position.set(px,py,pz);b.g.rotation.set(0,0,rz)});
 set.visible=t>3.47&&t<10.2;set.position.set(-Math.max(0,gone)*.8,0,0);set.scale.y=Math.max(.001,back((t-3.45)/.6,.9)*(1-io(t,9.75,10.3)));
 // Figuren
 const cr=clamp((sag+hit)/.65);
 F.forEach((f,i)=>{let x=f.x,z=f.z,run=walk,face=Math.PI/2*.55,sq=cr*(f.stay?1:.6),carry=1,vis=true;
  if(f.at){const u=Math.max(0,t-f.at);carry=1-clamp(u/.15);if(u>0){const q=Math.max(0,u-.1);x+=f.dir*(q*1.6+q*q*7);z+=(f.z>0?1:-.6)*Math.min(q*2.2,1.2);run=1.3;face=f.dir*Math.PI/2;sq=0}vis=Math.abs(x)<9}
  else{x=mix(f.x,Math.sign(f.x)*1.42,Math.max(io(t,2.5,3.2)*.35,io(t,7.1,8.0)));z=mix(f.z,.25,io(t,2.4,3.2))}
  f.g.visible=vis;f.g.position.set(x+(f.stay?wob(t,27,i)*.02*hard:0),Math.abs(Math.sin(t*9+f.ph))*.06*run,z);f.g.rotation.y=face*(1-hard*.8*(f.stay?1:0));
  f.up.position.y=-.5*sq;f.up.rotation.x=.0;f.up.rotation.z=f.stay?-Math.sign(f.x)*.1*hard:0;
  const sw=Math.sin(t*(f.at&&t>f.at?22:9)+f.ph)*.75*run;f.leg.forEach((l,k)=>{const q=k?1:-1;l.position.y=.62-.32*sq;l.scale.y=1-.45*sq;l.rotation.x=q*sw;l.rotation.z=q*.55*sq});
  f.arm.forEach((a,k)=>{const q=k?1:-1;a.rotation.z=-q*mix(.1,-.5,sq*.6)*carry+(1-carry)*q*-2.6;a.rotation.x=(1-carry)*q*sw*1.2;const len=1-.12*sq;a.scale.y=len})});
 const e1=io(t,3.3,4.0),e2=io(t,7.2,8.8),e3=io(t,9.9,10.9);
 const ang=mix(mix(.30,.10,io(t,0,3.6)),-.16,io(t,3.6,9))+.0*t,D=mix(mix(mix(24.5,23,io(t,0,3.4)),28.4,e1),25.5,e2)+.8*e3,cy=mix(mix(2.6,3.7,e1),2.5,e2);
 cam.position.set(Math.sin(ang)*D,cy+3.4,Math.cos(ang)*D);cam.lookAt(0,cy,0);cam.setViewOffset(W,H,0,mix(mix(-60,-75,e1),-20,e2)+30*e3,W,H);
 r.render(s,cam);c.drawImage(gl,0,0);text(t)}
return{draw,DUR}}
