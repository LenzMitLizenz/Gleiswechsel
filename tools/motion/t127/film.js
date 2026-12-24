// t127 Leiter ohne Sprossen. Auf der Baustelle steht eine Leiter ohne Sprossen: Eine Person springt, rutscht ab, der vage Wunsch knickt weg. Wende: drei Sätze werden zu drei Sprossen, die tragen, oben springt die Plattform auf Grün.
function createFilm(THREE,W,H,canvas){
const G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',IN='#4D5F78',PU='#24364F',HI='#8EC5FF',SO='#FFD166',WH='#ffffff';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const back=(x,c=1.4)=>{x=clamp(x);return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const gl=document.createElement('canvas');gl.width=W;gl.height=H;
const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
const s=new THREE.Scene(),bg=new THREE.Color(SO);s.background=bg;const cam=new THREE.PerspectiveCamera(30,W/H,1,120);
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

const shM=new THREE.ShadowMaterial({color:G,opacity:.22}),ground=new THREE.Mesh(new THREE.PlaneGeometry(90,60).rotateX(-Math.PI/2),shM);ground.receiveShadow=true;s.add(ground);
const cS=C(SO),LX=2.0,PY=5.1;
const box=(w,h,d,m,x,y,z,p=s)=>add(new THREE.BoxGeometry(w,h,d),m,x,y,z,p);
// Holme
const raM=M(G),plM=M(WH),stM=M(IN);for(const q of[-1,1])box(.24,PY+.55,.24,raM,q*LX,(PY+.55)/2,0);
// Rohbau: Boden oben, Stützen, Mauer aus Steinen
box(5.6,.52,2.4,plM,.2,PY-.26,-1.45);const plate=s.children[s.children.length-1];
const suM=M(WH,{emissive:WH,emissiveIntensity:.2});for(const q of[-1,1])for(const y of[1.02,2.36,3.70])box(.34,.3,.4,suM,q*(LX-.26),y,.04);// Stummel, wo Sprossen fehlen
const coM=M(WH,{emissive:WH,emissiveIntensity:.12});for(const x of[-2.2,2.6])box(.34,PY-.3,.34,coM,x,(PY-.3)/2,-2.2);
const brA=M(IN),brB=M(RA);for(let j=0;j<4;j++)for(let i=0;i<5;i++){const x=-1.75+i*.98+(j%2?.24:-.24);box(.92,.4,.42,(i+j)%3?brA:brB,x,.2+j*.44,-2.2)}
// Sprossen: Gummisprosse (vager Wunsch) und drei feste
const RW=LX*2-.24,RH=.62,RY=[1.02,2.36,3.70];
const lab=(t,i)=>{const q=document.createElement('canvas');q.width=1200;q.height=200;const x=q.getContext('2d');x.fillStyle=G;x.font='800 104px Inter';x.textAlign='left';x.textBaseline='middle';x.letterSpacing='-4px';x.fillStyle=IN;x.fillText(i+1,48,106);x.fillStyle=G;x.fillText(t,146,106);const T=new THREE.CanvasTexture(q);T.colorSpace=THREE.SRGBColorSpace;T.anisotropy=8;return T};
const RU=['Ich möchte …','Es kostet …','Danach kann ich …'].map((t,i)=>{const g=new THREE.Group();s.add(g);g.position.set(0,RY[i],.05);const m=M(WH,{emissive:WH,emissiveIntensity:.25});add(new THREE.BoxGeometry(RW,RH,.62),m,0,0,0,g);const p=new THREE.Mesh(new THREE.PlaneGeometry(RW,RW/6),new THREE.MeshBasicMaterial({map:lab(t,i),transparent:true}));p.position.z=.316;g.add(p);return g});
// vager Wunsch: dünner Streifen, der einknickt
const WG=new THREE.Group();s.add(WG);WG.position.set(0,1.05,.05);const wM=M(WH,{emissive:WH,emissiveIntensity:.2}),wl=new THREE.Group(),wr=new THREE.Group();WG.add(wl,wr);wl.position.x=-RW/2;wr.position.x=RW/2;add(new THREE.BoxGeometry(RW/2,.1,.5),wM,RW/4,0,0,wl);add(new THREE.BoxGeometry(RW/2,.1,.5),wM,-RW/4,0,0,wr);
// Figur mit Helm
const P=person(HI,WH,G,RA);P.bM.emissive.set(HI);P.bM.emissiveIntensity=.16;const heM=M(WH);
P.hM.color.set(IN);const brim=add(new THREE.CylinderGeometry(.52,.52,.06,40),P.hM,0,.47,.04,P.hd);P.hd.children[1].scale.setScalar(1.08);
const PAN=[[0,4.0,['«Entwicklung','möglich.» Wo sind','die Sprossen?'],G,106],[4.12,7.55,['«Irgendwann ein','Kurs?» Hält nicht.'],G,108],[7.7,11.45,['Drei Sätze tragen:'],WH,102],[11.62,15.1,['Schreib heute','deine drei Sätze.'],G,104]];
const RT=[8.15,9.05,9.95],PX=1.42;// Sprossen rasten ein; Figur steht rechts
const hop=(t,a,d,y0,y1,h)=>{const u=clamp((t-a)/d);return mix(y0,y1,u*u*(3-2*u))+Math.sin(u*Math.PI)*h};
const JP=[[8.42,.42,0,RY[0]+RH/2],[9.32,.42,RY[0]+RH/2,RY[1]+RH/2],[10.22,.42,RY[1]+RH/2,RY[2]+RH/2],[10.75,.5,RY[2]+RH/2,PY]];
function draw(t){
 const nt=io(t,7.55,7.85)*(1-io(t,11.3,11.6)),end=io(t,11.05,11.65);
 bg.copy(cS).lerp(cG,nt);raM.color.copy(cG).lerp(cI,nt);shM.opacity=.22+.2*nt;
 const gk=(t>8.15?1:0)*(1-io(t,11.3,11.55));plM.color.copy(cW).lerp(cGr,gk);plM.emissive.copy(cW).lerp(cGr,gk);plM.emissiveIntensity=.12+.18*gk;coM.color.copy(cW).lerp(cR,nt);coM.emissiveIntensity=.12*(1-nt);brA.color.copy(cI).lerp(cR,nt);brB.color.copy(cR).lerp(cP,nt);
 // feste Sprossen
 RU.forEach((g,i)=>{const k=clamp((t-RT[i]+.3)/.3),e=k*k;g.visible=k>0;const d=t-RT[i],q=d>0?Math.exp(-d*8)*Math.sin(d*34)*.05:0,ld=t-JP[i][0]-JP[i][1],w=ld>0?Math.exp(-ld*7)*Math.sin(ld*24)*.07:0;g.position.set(mix(-7,0,e)+q,RY[i]-w,mix(1.6,.05,e));g.rotation.z=(1-e)*.25});
 // Gummisprosse
 const wi=io(t,4.15,4.6),br=t>5.72?back((t-5.72)/.35,2.2)*1.15:t>5.45?.18*io(t,5.45,5.72):0;WG.visible=wi>0&&t<7.75;WG.position.x=mix(-7,0,wi);wl.rotation.z=-br;wr.rotation.z=br;
 // Figur
 let y=0,x=PX,z=.62,ry=0,rs=0,sl=0,sq=0,arL=0,arR=0,lk=0,wob=0;
 if(t<4.1){// zwei Sprünge, Rutschen am Holm
  for(const[a,h]of[[.25,1.5],[1.95,2.15]]){const u=t-a;if(u>=0&&u<1.62){if(u<.42){y=h*Math.sin(u/.42*Math.PI/2);rs=1;lk=.3}else if(u<.62){y=h;rs=1;wob=Math.sin(u*40)*.05}else{const v=clamp((u-.62)/.62);y=h*(1-v*v);rs=1-.5*v;wob=Math.sin(u*30)*.03;if(v>=1)sq=Math.exp(-(u-1.24)*7)*.22}}else if(u<0&&u>-.3)sq=.2*Math.sin((u+.3)/.3*Math.PI)}
  const nearR=clamp(y/.5);x=mix(PX,LX-.42,nearR);z=mix(.75,.55,nearR);lk=Math.max(lk,.25*(1-nearR));ry=.35*nearR;
  if(t>3.5){sl=io(t,3.5,3.9);}
 }else if(t<7.75){
  sl=1-io(t,4.15,4.5);const u=t-5.0;if(u<0)lk=.2;
  if(u>=0&&u<.45)y=hop(t,5.0,.45,0,1.12,.45);else if(u>=.45&&u<.72)y=1.12-.12*(u-.45)/.27;else if(u>=.72&&u<1.05){const v=(u-.72)/.33;y=1.0*(1-v*v);rs=1}else if(u>=1.05){sq=Math.exp(-(u-1.05)*6)*.35;sl=io(t,6.25,6.6)*(1-io(t,7.5,7.75))}
  z=mix(.75,.1,io(t,5.0,5.45))*(1)+(u>.72?.5*clamp((u-.72)/.3):0);if(u>.45&&u<.72)wob=Math.sin(u*50)*.06;
 }else{
  z=.75;lk=.25;for(const[a,d,y0,y1]of JP){if(t>=a){y=hop(t,a,d,y0,y1,.4);const u=(t-a)/d;rs=u<1?Math.sin(u*Math.PI)*.8:0;sq=u>=1?Math.exp(-(t-a-d)*9)*.16:0;z=y1==PY?mix(.6,-1.0,clamp(u)):mix(a==JP[0][0]?.75:.6,.6,clamp(u))}}
  if(t>11.25){const w=1-io(t,13.6,14.2)*.0;lk=0;rs=0;arL=.0;arR=1*io(t,11.4,11.8)*w;y=PY+Math.abs(Math.sin((t-11.25)*5))*.16*(1-io(t,12.4,13));}
  if(t>11.25)sq=0;
 }
 P.g.position.set(x+wob,y,z);P.g.rotation.y=ry;P.up.scale.set(1+sq*.6,1-sq,1+sq*.6);P.hd.rotation.set(.5*sl-lk,(t>12.3?.25*Math.sin((t-12.3)*1.6):0),0);P.up.rotation.x=.2*sl;
 P.arm[0].rotation.set(-.4*sl,0,-.14-2.6*rs-.0*arL);P.arm[1].rotation.set(-.4*sl,0,.14+2.6*rs+arR*(2.5+.25*Math.sin(t*9)));P.legs.forEach((l,j)=>l.rotation.x=(j?-1:1)*.5*rs);
 // Kamera
 const cl=io(t,7.6,11.2),az=mix(mix(-.2,.02,clamp(t/7.6)),mix(-.10,.0,end),cl),el=mix(.13,.10,cl),D=mix(mix(23.2,22.2,clamp(t/7)),mix(23.2,31.2,end),cl),cy=3.1;
 cam.position.set(Math.sin(az)*Math.cos(el)*D,cy+Math.sin(el)*D,Math.cos(az)*Math.cos(el)*D);cam.lookAt(.1,cy,0);cam.setViewOffset(W,H,0,mix(-170,-66,end),W,H);
 r.render(s,cam);c.drawImage(gl,0,0);text(t,PAN,12.2);
}
return{draw,DUR}}
