// t117 Die zweite Wand. Balkendiagramm aus Kisten: 37 Kisten Lohn. Weggeschoben. Dahinter steht eine zweite Wand, nur eine Kiste kleiner. Wende: auch die geht weg, das Tor wird grün.
function createFilm(THREE,W,H,canvas){
const DUR=15,G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',IN='#4D5F78',PU='#24364F',AP='#FFB38A',WH='#ffffff';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const back=(x,c=1.4)=>{x=clamp(x);return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const kf=(t,k)=>{if(t<=k[0][0])return k[0][1];for(let i=0;i<k.length-1;i++)if(t<k[i+1][0])return mix(k[i][1],k[i+1][1],io(t,k[i][0],k[i+1][0]));return k[k.length-1][1]};
const gl=document.createElement('canvas');gl.width=W;gl.height=H;
const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
const s=new THREE.Scene(),bg=new THREE.Color(G);s.background=bg;const cam=new THREE.PerspectiveCamera(26,W/H,1,120);
s.add(new THREE.HemisphereLight(0xffffff,0xa9bcd0,1.75));
const sun=new THREE.DirectionalLight(0xffffff,2.0);sun.position.set(7,14,12);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-10,right:10,top:11,bottom:-8,near:1,far:50});sun.shadow.radius=6;sun.shadow.bias=-.0006;sun.shadow.normalBias=.02;s.add(sun);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.65,...o}),C=x=>new THREE.Color(x);
const add=(g,m,x,y,z,p)=>{const b=new THREE.Mesh(g,m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
function rg(w,h,d,rad=.05){const v=.025,a=w/2-v,b=h/2-v,q=new THREE.Shape();q.moveTo(-a+rad,-b);q.lineTo(a-rad,-b);q.quadraticCurveTo(a,-b,a,-b+rad);q.lineTo(a,b-rad);q.quadraticCurveTo(a,b,a-rad,b);q.lineTo(-a+rad,b);q.quadraticCurveTo(-a,b,-a,b-rad);q.lineTo(-a,-b+rad);q.quadraticCurveTo(-a,-b,-a+rad,-b);
 const g=new THREE.ExtrudeGeometry(q,{depth:d-2*v,bevelEnabled:true,bevelSize:v,bevelThickness:v,bevelSegments:3,curveSegments:5});g.translate(0,h/2,-d/2+v);return g}
const La=c=>new THREE.MeshLambertMaterial({color:c}),flM=La(PU);add(new THREE.BoxGeometry(80,.4,60),flM,0,-.2,0,s);
// Hallenwand mit Tor
const GX=-.65,wM=La(PU);const WZ=-3.2;add(new THREE.BoxGeometry(20,14,.4),wM,GX-1.55-10,7,WZ,s);add(new THREE.BoxGeometry(20,14,.4),wM,GX+1.55+10,7,WZ,s);add(new THREE.BoxGeometry(3.1,9,.4),wM,GX,4.9+4.5,WZ,s);
const grM=new THREE.MeshBasicMaterial({color:GR}),gz=new THREE.Mesh(new THREE.PlaneGeometry(4,6),grM);gz.position.set(GX,2.4,WZ-.5);s.add(gz);
const door=new THREE.Group();s.add(door);const dM=M(RA);for(let i=0;i<9;i++)add(new THREE.BoxGeometry(3.2,.5,.12),dM,GX,.28+i*.55,WZ-.22,door);
const lane=new THREE.Mesh(new THREE.PlaneGeometry(1,1),grM);lane.rotation.x=-Math.PI/2;s.add(lane);
// Kistenwände: 4 pro Reihe, 37 und 36
const BW=.6,BH=.5,PH=.26,bg_=rg(BW-.025,BH-.02,.66),tg=new THREE.BoxGeometry(.11,.16,.02);
function wall(n,cols,tc,pc,z){const g=new THREE.Group();g.position.z=z;s.add(g);const pm=M(pc);add(rg(2.5,.1,.9,.02),pm,0,.16,0,g);for(const x of[-1.05,0,1.05])add(new THREE.BoxGeometry(.24,.16,.9),pm,x,.08,0,g);
 const ms=cols.map(c=>M(c)),tm=M(tc);const bs=[];for(let i=0;i<n;i++){const ro=Math.floor(i/4),co=i%4,b=new THREE.Group();b.userData={ro,x:i==36?.32:(co-1.5)*BW,y:PH+ro*BH,j:((i*7)%5-2)*.006};add(bg_,ms[(i*5+ro)%ms.length],0,0,0,b);const u=new THREE.Mesh(tg,tm);u.position.set(0,.4,.335);b.add(u);g.add(b);bs.push(b)}return{g,bs}}
const A=wall(37,[WH,WH,'#EEF2F6',MU],IN,IN,0),B=wall(36,[IN,RA,IN,PU],MU,MU,-.95);
// Schilder
function sign(a,b,bgc,fg,p){const k=document.createElement('canvas');k.width=1000;k.height=440;const x=k.getContext('2d');x.fillStyle=bgc;x.fillRect(0,0,1000,440);x.fillStyle=fg;x.textAlign='center';x.font='800 112px Inter';x.letterSpacing='-4px';x.fillText(a,500,140);x.font='800 230px Inter';x.letterSpacing='-9px';x.fillText(b,500,368);
 const tx=new THREE.CanvasTexture(k);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;const g=new THREE.Group();add(rg(2.1,.94,.08,.03),M(bgc),0,-.47,0,g);const m=new THREE.Mesh(new THREE.PlaneGeometry(2.0,.88),new THREE.MeshBasicMaterial({map:tx}));m.position.z=.05;g.add(m);p.add(g);return g}
const sA=sign('Lohn','37 %',G,WH,A.g),sB=sign('Toxische Kultur','36 %',WH,G,B.g);
// Figur
const f=new THREE.Group();f.scale.setScalar(1.28);s.add(f);const up=new THREE.Group();f.add(up);const vM=M(AP),hM=M(MU),lM=M(IN),kM=M(G);
add(new THREE.CapsuleGeometry(.32,.6,8,28),vM,0,1.05,0,up);const hd=new THREE.Group();hd.position.y=1.86;up.add(hd);add(new THREE.SphereGeometry(.27,30,22),hM,0,0,0,hd);
add(new THREE.SphereGeometry(.285,30,16,0,7,0,Math.PI*.48),kM,0,.03,0,hd);const vi=add(new THREE.CylinderGeometry(.24,.24,.04,28),kM,0,.05,.16,hd);
const arm=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.36,1.36,0);up.add(a);add(new THREE.CapsuleGeometry(.1,.62,6,14),vM,0,-.36,0,a);add(new THREE.SphereGeometry(.12,16,12),hM,0,-.74,0,a);return a});
const leg=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.17,.62,0);f.add(a);add(new THREE.CapsuleGeometry(.12,.42,6,14),lM,0,-.3,0,a);return a});
const PAN=[[0,3.85,['Der Lohn stimmt.','Trotzdem willst','du weg?'],0,104],[3.95,7.35,['37 % gehen wegen','zu tiefem Lohn.'],1,104],[7.4,10.95,['36 % wegen','toxischer Kultur.'],1,104],[11.1,15.1,['Schreib heute auf:','Lohn oder Kultur?'],0,100]];
const c=canvas.getContext('2d');
function text(t){c.textAlign='left';c.textBaseline='alphabetic';
 PAN.forEach(([a,b,l,hell,fs],i)=>{if(t<a||t>=b)return;const k=i==0?1:back((t-a)/.4),o=(i==0?1:clamp((t-a)/.2))*(i==3?1:clamp((b-t)/.12));
  c.globalAlpha=o;c.fillStyle=hell?G:WH;c.font=`800 ${fs}px Inter`;c.letterSpacing=(-fs*.035)+'px';l.forEach((x,j)=>c.fillText(x,92,350+j*fs*1.1+(1-k)*36));c.globalAlpha=1});
 const q=clamp((t-4.22)/.2)*clamp((10.85-t)/.2);if(q>0){c.globalAlpha=q;c.fillStyle=IN;c.font='500 30px Inter';c.letterSpacing='-.4px';c.fillText('Kündigungsgründe, Deutschland. 1 Kiste = 1 %',96,1400);c.fillText('Quelle: Randstad Arbeitsbarometer 2025',96,1440);c.globalAlpha=1}
 if(t>12.3){const k=back((t-12.3)/.4),y=1336+(1-k)*30;c.globalAlpha=clamp((t-12.3)/.25);c.fillStyle=GR;c.beginPath();c.roundRect(96,y,888,108,18);c.fill();
  c.fillStyle=G;c.font='800 42px Inter';c.letterSpacing='-1px';c.fillText('Link in der Bio',136,y+69);c.strokeStyle=G;c.lineWidth=7;c.beginPath();c.moveTo(880,y+54);c.lineTo(938,y+54);c.moveTo(922,y+38);c.lineTo(938,y+54);c.lineTo(922,y+70);c.stroke();c.globalAlpha=1}}
const cG=C(G),cL=C(LI),cW=C(WH),cM=C(MU),cR=C(RA),cP=C(PU),cI=C(IN),cA=C(AP),cN=C('#0a182b');
const AX=[[4.25,0],[4.6,-.22],[4.95,-.22],[6.55,-3.2]],BX=[[8.35,0],[9.3,2.15]];
const PX=[[0,.75],[1.7,.75],[2.7,1.72],[4.25,1.72],[4.6,1.5],[4.95,1.5],[6.55,-1.48],[6.95,-1.3],[7.35,-1.1],[7.95,-1.1],[8.3,-1.72],[9.3,.43],[9.75,2.1],[11.1,2.1],[12.3,GX]];
const PZ=[[1.5,1.35],[2.7,.1],[6.6,.1],[7.0,.35],[7.9,.35],[8.3,-.8],[9.25,-.8],[9.6,.6],[11.1,.6],[12.3,-.2],[15,-1.3]];
function lean(w,t,X,hit){const v=(kf(t+.05,X)-kf(t-.05,X))*10,p=t-X[X.length-1][0],o=p>0?-.05*Math.exp(-p*5)*Math.cos(p*15):0;w.bs.forEach(b=>{const u=b.userData;b.position.x=u.x-v*.012*u.ro+o*u.ro*.5*Math.sign(X[X.length-1][1])*-1;b.rotation.z=v*.006;b.rotation.y=u.j*4})}
function draw(t){
 const lite=io(t,3.75,4.2)*(1-io(t,10.75,11.2)),L=(m,a,b)=>m.color.copy(a).lerp(b,lite);bg.copy(cG).lerp(cL,lite);L(flM,cN,cW);L(wM,cN,cL);L(dM,cR,cM);
 const ax=kf(t,AX),bx=kf(t,BX);A.g.position.x=ax;B.g.position.x=bx;B.g.visible=t>4.2;lean(A,t,AX);lean(B,t,BX);
 A.bs.forEach((b,i)=>{const u=b.userData,t0=i<26?-1:(i-26)*.11-.2,q=clamp((t-t0)/.34);b.position.y=u.y+(1-q*q)*1.1;b.visible=t>t0;b.scale.setScalar(.2+.8*clamp(q*2.2));if(q>=1){const e=t-t0-.34;b.position.y+=Math.abs(Math.sin(e*16))*.07*Math.exp(-e*8)}
  if(i==36){b.position.y+=.55*Math.sin(Math.PI*clamp((t-7.75)/.38))+.12*Math.sin(Math.PI*clamp((t-8.13)/.2));b.position.x+=-Math.sign(1)*0}});
 B.bs.forEach(b=>{const u=b.userData;b.position.y=u.y+.10*Math.sin(Math.PI*clamp((t-6.95-u.ro*.018)/.24))});
 const p1=back((t-4.0)/.4),p2=back((t-7.3)/.4);sA.visible=t>4.0;sB.visible=t>7.3;sA.position.set(0,3.5,.42);sB.position.set(0,3.5,.42);sA.scale.setScalar(Math.max(.01,p1));sB.scale.setScalar(Math.max(.01,p2));
 // Tor auf, Bahn nach vorn
 const op=io(t,9.5,10.0);door.position.y=op*5;door.visible=op<.98;gz.visible=t>9.45;const lf=io(t,9.8,10.4),le=.01+lf*4.3;lane.visible=lf>0;lane.scale.set(2.5,le,1);lane.position.set(GX,.012,WZ-.5+le/2);
 // Figur
 const x=kf(t,PX),z=kf(t,PZ),dx=(kf(t+.04,PX)-kf(t-.04,PX))/.08,dz=(kf(t+.04,PZ)-kf(t-.04,PZ))/.08,v=Math.hypot(dx,dz),wk=clamp(v*.9);
 const push=Math.max(io(t,3.7,4.2)*(1-io(t,6.45,6.75)),io(t,8.2,8.35)*(1-io(t,9.25,9.35)));const pd=t<7.5?-1:1;
 const jump=.5*Math.sin(Math.PI*clamp((t-7.0)/.36));f.position.set(x,Math.abs(Math.sin(t*10))*.06*wk*(1-push)+jump,z);
 let ry=wk>.05?Math.atan2(dx,dz):0;ry=mix(ry*clamp(wk*1.5),pd*Math.PI/2,push);const lookB=io(t,6.75,7.0)*(1-io(t,7.85,8.1));ry=mix(ry,Math.PI*.72,lookB);if(t<1.6)ry=mix(Math.PI*.86,Math.PI*.62,io(t,1.0,1.6));f.rotation.y=ry;
 up.rotation.x=.34*push+.05*Math.sin(t*11)*push;hd.rotation.x=-.42*(1-io(t,1.4,1.9))-.2*push-.35*lookB;hd.rotation.y=.0;
 const sw=Math.sin(t*10)*.8*wk;leg.forEach((l,k)=>{const q=k?1:-1;l.rotation.x=q*sw+(push>.5&&wk<.1?q*.45:0)});
 arm.forEach((a,k)=>{const q=k?1:-1;a.rotation.x=mix(-q*sw*.8,-1.75,push)-lookB*2.4*(t<8.1?1:0)*clamp((t-6.95)/.2);a.rotation.z=q*.14*(1-push)});
 vM.color.copy(cA).lerp(cW,io(t,10.75,11.1));lM.color.copy(cM).lerp(cI,lite);kM.color.copy(cI).lerp(cG,lite);
 // Kamera
 const D=kf(t,[[0,24.5],[3.6,23.2],[4.25,28.6],[6.6,29.5],[8.2,28.6],[9.6,33],[11,33],[15,31.5]]),cx=kf(t,[[0,.15],[4.4,.25],[6.7,-1.62],[8.2,-1.62],[9.6,GX],[14.8,GX]]),ang=kf(t,[[0,.13],[3.8,-.03],[5,0],[7,.03],[8.5,.07],[10.4,0],[14.8,0]]);
 cam.position.set(cx+Math.sin(ang)*D,4.7,Math.cos(ang)*D);cam.lookAt(cx,3.0,0);cam.setViewOffset(W,H,0,kf(t,[[0,-110],[3.7,-110],[4.6,75],[10.8,75],[11.5,95]]),W,H);
 r.render(s,cam);c.drawImage(gl,0,0);text(t)}
return{draw,DUR}}
