// t113 Eine Woche ohne dich. Eine Person hält das ganze Haus. Jeder Schritt zum Koffer, und alles kippt. Wende: zwei andere stehen darunter, das Haus bleibt gerade, die Person geht in die Ferien.
function createFilm(THREE,W,H,canvas){
const DUR=15,G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',IN='#4D5F78',PU='#24364F',AP='#FFB38A',WH='#ffffff';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const back=(x,c=1.4)=>{x=clamp(x);return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const gl=document.createElement('canvas');gl.width=W;gl.height=H;
const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
const s=new THREE.Scene(),bg=new THREE.Color(G);s.background=bg;const cam=new THREE.PerspectiveCamera(30,W/H,1,120);
s.add(new THREE.HemisphereLight(0xffffff,0xa9bcd0,1.8));
const sun=new THREE.DirectionalLight(0xffffff,1.9);sun.position.set(6,15,13);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-10,right:10,top:11,bottom:-8,near:1,far:50});sun.shadow.radius=6;sun.shadow.bias=-.0006;sun.shadow.normalBias=.02;s.add(sun);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.65,...o}),C=x=>new THREE.Color(x);
const add=(g,m,x,y,z,p)=>{const b=new THREE.Mesh(g,m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
function rg(w,h,d,rad=.1){const v=.04,a=w/2-v,b=h/2-v,q=new THREE.Shape();q.moveTo(-a+rad,-b);q.lineTo(a-rad,-b);q.quadraticCurveTo(a,-b,a,-b+rad);q.lineTo(a,b-rad);q.quadraticCurveTo(a,b,a-rad,b);q.lineTo(-a+rad,b);q.quadraticCurveTo(-a,b,-a,b-rad);q.lineTo(-a,-b+rad);q.quadraticCurveTo(-a,-b,-a+rad,-b);
 const g=new THREE.ExtrudeGeometry(q,{depth:d-2*v,bevelEnabled:true,bevelSize:v,bevelThickness:v,bevelSegments:4,curveSegments:8});g.translate(0,h/2,-d/2+v);return g}
const flM=M(PU,{roughness:.95});add(new THREE.BoxGeometry(80,.4,40),flM,0,-.2,10.5,s);
// Bau: Boden, Haus, Kisten
const HU=3.12;const piv=new THREE.Group();s.add(piv);const ld=new THREE.Group();piv.add(ld);
const sl=M(IN),wa=M(WH),ro=M(MU),win=M(G),dk=M(IN);
add(rg(6.3,.6,2.7,.12),sl,0,0,0,ld);
const hs=new THREE.Group();hs.position.set(0,.6,-.1);ld.add(hs);add(rg(3.3,1.55,2.0,.06),wa,0,0,0,hs);
{const q=new THREE.Shape();q.moveTo(-2.0,0);q.lineTo(2.0,0);q.lineTo(0,1.25);q.closePath();const g=new THREE.ExtrudeGeometry(q,{depth:2.3,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:3});g.translate(0,1.55,-1.15);add(g,ro,0,0,0,hs)}
add(new THREE.BoxGeometry(.42,1.0,.42),wa,.95,2.45,-.3,hs);
add(rg(.72,1.1,.1,.05),win,-.85,.02,1.0,hs);const wi=[];for(const x of[.35,1.1])wi.push(add(rg(.56,.6,.1,.05),win,x,.55,1.0,hs));
const kM=M(MU),kN=M(WH);const k1=add(rg(.95,.85,1.0,.06),kM,-2.35,.6,.3,ld),k2=add(rg(.75,.65,.85,.06),kN,2.3,.6,.35,ld),k3=add(new THREE.CylinderGeometry(.09,.09,2.1,18).rotateZ(Math.PI/2),kN,0,0,0,ld);k3.visible=false;
// Figuren mit Helm
const Z=1.36;function fig(cb,ch,cl){const g=new THREE.Group();g.scale.setScalar(Z);s.add(g);const up=new THREE.Group();g.add(up);const b=M(cb),h=M(ch),l=M(cl);
 add(new THREE.CapsuleGeometry(.32,.6,8,28),b,0,1.05,0,up);const hd=new THREE.Group();hd.position.y=1.86;up.add(hd);add(new THREE.SphereGeometry(.27,30,22),h,0,0,0,hd);
 const hm=M(WH);add(new THREE.SphereGeometry(.31,30,16,0,7,0,Math.PI/2),hm,0,.05,0,hd);add(new THREE.CylinderGeometry(.37,.37,.05,30),hm,0,.06,.05,hd);
 const arm=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.38,1.36,0);up.add(a);add(new THREE.CapsuleGeometry(.1,.74,6,14),b,0,.42,0,a);return a});
 const leg=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.17,.62,0);g.add(a);add(new THREE.CapsuleGeometry(.12,.42,6,14),l,0,-.3,0,a);return a});return{g,up,hd,arm,leg,b,h,l,hm}}
const me=fig(AP,MU,RA),o1=fig(IN,MU,RA),o2=fig(IN,MU,RA);
// Koffer
const kf=new THREE.Group();s.add(kf);const kfM=M(WH);add(rg(1.0,1.15,.45,.14),kfM,0,.12,0,kf);for(const y of[.42,.7,.98])add(new THREE.BoxGeometry(.9,.035,.03),M(MU),0,y,.235,kf);const hdl=add(new THREE.TorusGeometry(.2,.05,12,24,Math.PI),M(IN),0,1.27,0,kf);for(const x of[-.35,.35])add(new THREE.SphereGeometry(.09,16,12),M(G),x,.08,.05,kf);
const PAN=[[0,4.0,['Eine Woche Ferien.','Läuft es ohne dich?'],WH,102],[4.05,7.1,['Unersetzlich heisst:','Vertretung fehlt.'],G,98],[7.2,10.3,['«Wer kann das','ausser mir?»'],G,108],[10.6,15.1,['Zeig heute jemandem','einen Handgriff.'],WH,88]];
const c=canvas.getContext('2d');
function text(t){c.textAlign='left';c.textBaseline='alphabetic';
 PAN.forEach(([a,b,l,col,fs],i)=>{if(t<a||t>=b)return;const k=i==0?1:back((t-a)/.4),o=(i==0?1:clamp((t-a)/.2))*(i==3?1:clamp((b-t)/.12));
  c.globalAlpha=o;c.fillStyle=col;c.font=`800 ${fs}px Inter`;c.letterSpacing=(-fs*.035)+'px';l.forEach((x,j)=>c.fillText(x,92,350+j*fs*1.1+(1-k)*36));c.globalAlpha=1});
 if(t>12.2){const k=back((t-12.2)/.4),y=1336+(1-k)*30;c.globalAlpha=clamp((t-12.2)/.25);c.fillStyle=GR;c.beginPath();c.roundRect(96,y,888,108,18);c.fill();
  c.fillStyle=G;c.font='800 42px Inter';c.letterSpacing='-1px';c.fillText('Link in der Bio',136,y+69);c.strokeStyle=G;c.lineWidth=7;c.beginPath();c.moveTo(880,y+54);c.lineTo(938,y+54);c.moveTo(922,y+38);c.lineTo(938,y+54);c.lineTo(922,y+70);c.stroke();c.globalAlpha=1}}
const cG=C(G),cL=C(LI),cW=C(WH),cM=C(MU),cR=C(RA),cP=C(PU),cI=C(IN),cGr=C(GR);
const kf_=(t,k)=>{if(t<=k[0][0])return k[0][1];for(let i=0;i<k.length-1;i++)if(t<k[i+1][0])return mix(k[i][1],k[i+1][1],io(t,k[i][0],k[i+1][0]));return k[k.length-1][1]};
const wob=(t,f,p)=>Math.sin(t*f+p)*.6+Math.sin(t*f*1.7+p*2.3)*.4;
const X=[[.5,0],[1.7,1.15],[2.35,1.3],[3.05,-.12],[3.4,0],[4.3,0],[5.2,-1.2],[5.7,-1.35],[6.3,.12],[6.6,0]];
const TH=[[.6,0],[1.8,.13],[2.45,.27],[3.15,-.05],[3.5,.015],[3.8,0],[4.35,0],[5.25,-.14],[5.8,-.29],[6.4,.06],[6.75,-.015],[7.0,0]];
const S1=[[1.9,0],[2.6,-.42],[5.2,-.42],[5.9,.3]],S2=[[1.9,0],[2.65,-.45],[5.2,-.45],[5.85,.42]];
function pose(f,t,x,z,y,hold,walk,dir,ph,sq){f.g.position.set(x,Math.abs(Math.sin(t*9+ph))*.07*walk+y,z);f.g.rotation.y=dir*walk*1.25;f.up.position.y=-.42*sq;
 const sw=Math.sin(t*9+ph)*.75*walk;f.leg.forEach((l,k)=>{const q=k?1:-1;l.position.y=.62-.27*sq;l.scale.y=1-.4*sq;l.rotation.x=q*sw;l.rotation.z=q*(.12+.5*sq)*(1-walk)});
 f.arm.forEach((a,k)=>{const q=k?1:-1;a.rotation.z=-q*mix(2.85,-.12-.35*sq,hold);a.rotation.x=(1-hold)*-q*sw*1.1;a.scale.y=mix(.85,1,hold)})}
function draw(t){
 const lite=io(t,3.8,4.25)*(1-io(t,10.15,10.6)),L=(m,a,b)=>m.color.copy(a).lerp(b,lite);bg.copy(cG).lerp(cL,lite);L(flM,cP,cW);L(wa,cW,cW);L(ro,cM,cM);L(dk,cI,cI);
 const gq=io(t,8.75,9.15),rq=gq*(1-io(t,10.2,10.6));sl.color.copy(cI).lerp(cGr,gq);sl.emissive.copy(cGr);sl.emissiveIntensity=.25*gq;ro.color.copy(cM).lerp(cGr,rq);ro.emissive.copy(cGr);ro.emissiveIntensity=.25*rq;L(kN,cW,cW);kfM.color.copy(cW).lerp(cI,lite);
 const free=io(t,7.9,8.4),let_=io(t,8.5,8.8),pr=(1-free);
 const x=kf_(t,X),th=kf_(t,TH)+wob(t,29,0)*.006*pr*(1+2.5*Math.abs(kf_(t,TH))/.25),tired=io(t,5.9,6.6)*(1-free);
 const sag=.10*Math.abs(wob(t,3.1,1))*pr+.28*tired,hop=.14*Math.sin(Math.PI*io(t,7.9,8.5))+.10*Math.sin(Math.PI*clamp((t-8.75)/.4));
 const yy=HU-sag+hop;piv.position.set(x*pr,yy,0);piv.rotation.z=th;ld.position.x=-x*pr;
 k1.position.x=-2.2+kf_(t,S1);k2.position.x=2.3+kf_(t,S2)*1.0;
 
 // Hauptfigur: hält, dann Arme runter, Koffer, weg nach rechts
 const kx=2.55;let mx=x,mz=0,walk=clamp(Math.abs(kf_(t+.04,X)-kf_(t-.04,X))*9),dir=Math.sign(kf_(t+.04,X)-kf_(t-.04,X));const go=io(t,8.8,9.45),off=Math.pow(clamp((t-9.55)/1.0),1.5);
 if(t>8.8){mx=mix(0,1.65,go)+6*off;mz=1.75*io(t,8.8,9.2);walk=clamp(Math.sin(Math.PI*clamp((t-8.8)/.65))*1.4)+(t>9.55?1:0);walk=Math.min(1,walk);dir=1}
 pose(me,t,mx,mz,0,1-let_,t<8.8?walk*.45:walk,dir,0,clamp(sag*1.6)*(1-let_));me.g.visible=mx<6;me.hd.rotation.z=-.35*io(t,.2,.6)*(1-io(t,2.4,2.8));me.up.rotation.z=-.12*th*3;
 const kw=t>9.55?6*off:0;kf.position.set(kx+kw,kw>0?.12+Math.abs(Math.sin(t*9))*.08:0,1.75);kf.rotation.z=.12*Math.sin(t*9)*(kw>0?1:0)-.05*Math.sin(t*5)*(t<3?1:0);kf.visible=kf.position.x<6.5;
 // Kolleginnen kommen dazu
 [[o1,-1,6.9,7.85],[o2,1,7.05,8.0]].forEach(([f,q,a,b],i)=>{const u=io(t,a,b);f.g.visible=t>a;const w=Math.sin(Math.PI*clamp((t-a)/(b-a)));pose(f,t,q*mix(6.2,2.1,u),-.15,0,io(t,b-.25,b+.05),clamp(w*1.5),-q,i*1.4,clamp(-hop*.5)+.03);f.l.color.copy(cM).lerp(cR,lite);f.b.color.copy(cW).lerp(cI,lite);if(i==0)me.l.color.copy(cM).lerp(cR,lite);f.up.scale.y=1+hop*.2});
 const e1=io(t,3.7,4.6),e2=io(t,6.9,8.2),e3=io(t,10.0,11.2);
 const ang=mix(mix(.26,.02,io(t,0,4)),mix(-.2,.14,io(t,6.4,10)),io(t,3.8,6))*(1-.0*e3)+.02*Math.sin(t),D=mix(mix(mix(24.6,23.6,io(t,0,3.6)),24.6,e1),25,e2)+6*e3,cy=3.15;
 cam.position.set(Math.sin(ang)*D,cy+1.7,Math.cos(ang)*D);cam.lookAt(0,cy,0);cam.setViewOffset(W,H,0,mix(-150,-10,e3),W,H);
 r.render(s,cam);c.drawImage(gl,0,0);text(t)}
return{draw,DUR}}
