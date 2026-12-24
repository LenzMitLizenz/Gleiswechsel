// t104 Was geht stattdessen? Ein Zug steht vor der Schranke «Lohn». Er fährt schon zurück, dann zieht die Kamera auf: daneben liegen drei Gleise.
function createFilm(THREE,W,H,canvas){
const DUR=15, G='#0B1A2E', MU='#A9BCD0', GR='#39E06A', LI='#EEF2F6', RA='#33465F', IN='#4D5F78', PU='#24364F';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), ez=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)}, io=(t,a,b)=>ez((t-a)/(b-a));
const back=x=>{x=clamp(x);const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const gl=document.createElement('canvas');gl.width=W;gl.height=H;
const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);
r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
const s=new THREE.Scene();s.background=new THREE.Color('#0F1C5C');
const cam=new THREE.PerspectiveCamera(36,W/H,.5,90);
s.add(new THREE.HemisphereLight(0xffffff,0x33465f,1.6));
const sun=new THREE.DirectionalLight(0xffffff,2.5);sun.position.set(-6,13,9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-12,right:12,top:14,bottom:-14,near:1,far:40});sun.shadow.radius=6;sun.shadow.bias=-.0006;s.add(sun);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.75,...o});
const box=(w,h,d,m)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.castShadow=b.receiveShadow=true;return b};
const floor=new THREE.Mesh(new THREE.PlaneGeometry(120,120),new THREE.ShadowMaterial({opacity:.5}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;s.add(floor);
// Gleise: x-Versatz als Funktion von z. Weiche bei SW, danach parallel
const SW=6.2, PAR=-.9, off=[0,-2.6,2.6,5.2];
const tx=(i,z)=>{if(!off[i])return 0;const e=PAR-0;const u=clamp((SW-z)/(SW-e));return off[i]*u*u*(3-2*u)};
const END=-7.5;
const ang=(i,z)=>Math.atan2(tx(i,z-.02)-tx(i,z+.02),.04);     // Richtung beim Fahren nach -z
const railM=M(MU,{roughness:.4}), tieM=M('#3A50C8');
const tracks=[0,1,2,3].map(i=>{const g=new THREE.Group();const z0=i?SW:24;
 const n=Math.round((z0-END)/.62);const ties=new THREE.InstancedMesh(new THREE.BoxGeometry(1.5,.09,.24),tieM,n);const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();
 for(let k=0;k<n;k++){const z=z0-k*.62-.3;e.set(0,-ang(i,z),0);q.setFromEuler(e);m.compose(new THREE.Vector3(tx(i,z),.05+i*.004,z),q,new THREE.Vector3(1,1,1));ties.setMatrixAt(k,m)}
 ties.receiveShadow=true;g.add(ties);
 for(const sd of[-.45,.45]){const pts=[];for(let z=z0;z>=END;z-=.2){const a=ang(i,z);pts.push(new THREE.Vector3(tx(i,z)+sd*Math.cos(a),.16,z+sd*Math.sin(a)))}
  const tube=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),160,.05,8),railM);tube.castShadow=true;g.add(tube)}
 s.add(g);return g});
// grüner Weg (Kurs)
const PICK=2, segs=[];const gm=new THREE.MeshBasicMaterial({color:GR});
for(let z=SW+.4;z>=END;z-=.1){const b=new THREE.Mesh(new THREE.BoxGeometry(.3,.05,.125),gm);b.position.set(tx(PICK,z),.13,z);b.rotation.y=-ang(PICK,z);b.visible=false;s.add(b);segs.push(b)}
// Schilder
function sign(txt,x,z){const c=document.createElement('canvas');c.width=640;c.height=280;const k=c.getContext('2d');k.fillStyle='#FFD257';k.fillRect(0,0,640,280);
 k.fillStyle=G;k.font='800 '+(txt.length>5?158:178)+'px Inter';k.letterSpacing='-5px';k.textAlign='center';k.textBaseline='middle';k.fillText(txt,320,150);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
 const g=new THREE.Group(),sd=M('#FFD257');const p=new THREE.Mesh(new THREE.BoxGeometry(2.3,1.03,.12),[sd,sd,sd,sd,new THREE.MeshStandardMaterial({map:t,roughness:.8}),sd]);p.position.y=2.05;p.castShadow=true;g.add(p);
 for(const q of[-.98,.98]){const l=box(.1,1.6,.1,M(IN));l.position.set(q,.8,-.02);g.add(l)}
 g.position.set(x,0,z);s.add(g);return g}
const SZ=-4.2;const sg=[sign('Lohn',0,SZ),sign('Ferien',off[1],SZ),sign('Kurs',off[2],SZ),sign('Pensum',off[3],SZ)];
// Schranke
const bar=new THREE.Group();bar.position.set(-1.25,1.0,-2.0);s.add(bar);
for(let k=0;k<7;k++){const b=box(.4,.22,.14,M(k%2?'#FF9A5C':'#ffffff'));b.position.x=.2+k*.4;bar.add(b)}
const cw=box(.5,.36,.3,M('#FF9A5C'));cw.position.x=-.3;bar.add(cw);
const post=box(.34,1.25,.34,M(MU));post.position.set(-1.25,.62,-2.0);s.add(post);
const rest=box(.16,.95,.16,M(IN));rest.position.set(1.4,.47,-2.0);s.add(rest);
// Zug: Lok + Wagen, von hinten gesehen
function car(len,front){const g=new THREE.Group();const b=box(1.22,1.05,len,M('#ffffff',{roughness:.45}));b.position.y=.92;g.add(b);
 const roof=box(1.06,.14,len-.16,M('#4F6BFF'));roof.position.y=1.5;g.add(roof);
 const band=box(1.25,.36,len-.3,M(G,{roughness:.25}));band.position.y=1.08;g.add(band);
 for(let i=-1;i<2;i++){const d=box(1.27,.4,.09,M('#ffffff'));d.position.set(0,1.08,i*len/4);g.add(d)}
 const rear=box(.86,.4,.05,M(G,{roughness:.25}));rear.position.set(0,1.1,len/2+.01);g.add(rear);
 const skirt=box(1.24,.16,len-.02,M('#2A4BFF'));skirt.position.y=.46;g.add(skirt);
 for(const z of[-len*.3,len*.3]){const w=box(.95,.3,.55,M(PU));w.position.set(0,.3,z);g.add(w)}
 s.add(g);return g}
const c1=car(2.5),c2=car(2.5),link=box(.3,.2,.5,M(IN));s.add(link);
const place=(o,i,z,rz=0)=>{const x1=tx(i,z-.8),x2=tx(i,z+.8);o.position.set((x1+x2)/2,.02,z);o.rotation.set(0,-Math.atan2(x1-x2,1.6),rz)};
// Fahrt: Mitte der Lok auf der z-Achse
const B0=.95,HIT=B0+.55, REV0=4.0,REV1=7.0, GO0=10.3,GO1=12.6;
const posZ=t=>{ if(t<REV0){const u=clamp(t/1.75);return 6.2-(6.2-.35)*(1-Math.pow(1-u,2.4))}
 if(t<GO0)return .35+(8.2-.35)*io(t,REV0,REV1); return 8.2-(8.2+2.2)*io(t,GO0,GO1)};
const PAN=[[0,4.0,['«Beim Lohn geht','gerade nichts.»']],[4.0,7.0,['Und jetzt?','Nicken und gehen?']],[7.0,11.8,['Frag: «Was geht','stattdessen?»']],[11.8,15.1,['Schreib heute','drei Dinge auf.']]];
const ctx=canvas.getContext('2d');
function text(t){ctx.textAlign='left';ctx.textBaseline='alphabetic';
 PAN.forEach(([a,b,l],i)=>{if(t<a||t>=b)return;const k=i==0?1:back((t-a)/.4),o=(i==0?1:clamp((t-a)/.22))*(i==3?1:clamp((b-t)/.12));
  ctx.globalAlpha=o;ctx.fillStyle='#fff';ctx.font='800 98px Inter';ctx.letterSpacing='-3.6px';l.forEach((x,j)=>ctx.fillText(x,92,348+j*108+(1-k)*36));ctx.globalAlpha=1});
 if(t>12.5){const k=back((t-12.5)/.4),y=1336+(1-k)*30;ctx.globalAlpha=clamp((t-12.5)/.25);ctx.fillStyle=GR;ctx.beginPath();ctx.roundRect(96,y,888,108,18);ctx.fill();
  ctx.fillStyle=G;ctx.font='800 40px Inter';ctx.letterSpacing='-1px';ctx.fillText('Link in der Bio',136,y+68);ctx.strokeStyle=G;ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(880,y+54);ctx.lineTo(938,y+54);ctx.moveTo(922,y+38);ctx.lineTo(938,y+54);ctx.lineTo(922,y+70);ctx.stroke();ctx.globalAlpha=1}}
const POP=[0,8.6,9.1,9.6], SWT=9.9;
function draw(t){
 const f=clamp((t-B0)/(HIT-B0));bar.rotation.z=t<HIT?1.35*(1-f*f):.13*Math.exp(-(t-HIT)*5)*Math.abs(Math.sin((t-HIT)*13));
 const z=posZ(t),i=t>=GO0?PICK:0;place(c1,i,z);place(c2,i,z+2.75);
 const br=t>1.2&&t<REV0?.05*Math.exp(-(t-1.75)*4)*Math.sin((t-1.75)*16)*(t>1.75):0;c1.rotation.x=br;
 link.position.set((c1.position.x+c2.position.x)/2,.55,z+1.37);link.rotation.y=(c1.rotation.y+c2.rotation.y)/2;
 // Nebengleise fahren aus dem Dunkel herein, wenn die Kamera aufzieht
 [1,2,3].forEach(k=>{const u=io(t,7.0+(k-1)*.3,8.0+(k-1)*.3);tracks[k].visible=u>0;tracks[k].position.y=-.35*(1-u);tracks[k].scale.z=1;
  const p=back((t-POP[k])/.45);sg[k].visible=t>POP[k];sg[k].scale.set(1,Math.max(.01,p),1)});
 const n=io(t,SWT,GO0+.3)*segs.length;segs.forEach((b,k)=>b.visible=k<n&&(b.position.z<3.4-3.2*io(t,12.0,12.5)||t<12));
 const a=io(t,0,4),b=io(t,6.9,8.9),c=io(t,10.4,13.2);
 const L=(p,q,u)=>p+(q-p)*u;
 cam.position.set(L(L(4.6,3.9,a),1.3,b),L(L(4.7,5.0,a),18.7,b)-.3*c,L(L(12.6,12.2,a),21.4,b)-.4*c);
 cam.lookAt(L(.1,1.3,b),L(1.0,0,b),L(-.6,.6,b));cam.setViewOffset(W,H,0,L(-190,-130,b),W,H);
 r.render(s,cam);ctx.drawImage(gl,0,0);
 text(t)}
return {draw,DUR}}
