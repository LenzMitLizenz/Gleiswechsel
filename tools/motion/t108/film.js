// t108 Drei Wörter zu viel. Ein Papierflieger soll über die Lücke. «vielleicht», «nur», «kurz» hängen dran, er stürzt ab. Wende: ohne Anhang fliegt er rüber.
function createFilm(THREE,W,H,canvas){
const G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',IN='#4D5F78',PU='#24364F',WH='#FFFFFF';
const V2=/b2/.test(location.search); // B.2: Grund Nachtblau statt Blau
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ez=v=>{v=clamp(v);return v*v*v*(v*(6*v-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const back=v=>{v=clamp(v);const c=1.5;return 1+(c+1)*Math.pow(v-1,3)+c*Math.pow(v-1,2)};
const gl=document.createElement('canvas');const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.setClearColor(V2?G:'#3C57C9');
const s=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,W/H,.5,120);
s.add(new THREE.HemisphereLight(0xeef2f6,0xffffff,2.0));const su=new THREE.DirectionalLight(0xffffff,2.1);su.position.set(-5,12,9);su.castShadow=true;su.shadow.mapSize.set(2048,2048);Object.assign(su.shadow.camera,{left:-10,right:10,top:9,bottom:-9,near:1,far:40});su.shadow.radius=5;su.shadow.bias=-.0006;s.add(su);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.85,...o});
const FY=-3.6,EX=2.7;
const box=(w,h,d,m,x,y,z,p=s)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
for(const q of[-1,1]){box(9,24,3.4,M('#FFB877'),q*(EX+4.5),-12.02,-1.1);box(9.06,.16,3.46,M('#FFE3C7'),q*(EX+4.5),.0,-1.1)}
box(2*EX,20,5,M(V2?PU:'#5B7CFF'),0,FY-10,-.6);
// Figuren
function fig(x,d,col){const g=new THREE.Group();g.position.set(x,.08,0);s.add(g);
 const b=new THREE.Mesh(new THREE.CapsuleGeometry(.4,.75,8,28),M(col));b.position.y=1.02;b.castShadow=true;g.add(b);
 const k=new THREE.Mesh(new THREE.SphereGeometry(.36,32,24),M('#FFB877'));k.position.y=2.12;k.castShadow=true;g.add(k);
 const h=new THREE.Mesh(new THREE.SphereGeometry(.385,32,24,0,7,0,1.45),M(V2?IN:G));h.position.y=2.17;h.rotation.z=d*.35;g.add(h);
 for(const z of[.13,.33]){const e=new THREE.Mesh(new THREE.SphereGeometry(.045,12,10),new THREE.MeshBasicMaterial({color:G}));e.position.set(d*(z<.2?.345:.2),2.1,z<.2?.13:.31);g.add(e)}
 for(const q of[-1,1]){const l=new THREE.Mesh(new THREE.CapsuleGeometry(.14,.3,6,12),M(IN));l.position.set(q*.19,.28,0);l.castShadow=true;g.add(l)}
 const arm=new THREE.Group();arm.position.set(0,1.45,.36);g.add(arm);const a=new THREE.Mesh(new THREE.CapsuleGeometry(.12,.62,6,14),M(col));a.position.x=d*.42;a.rotation.z=Math.PI/2;a.castShadow=true;arm.add(a);const ha=new THREE.Mesh(new THREE.SphereGeometry(.14,16,12),M('#FFB877'));ha.position.x=d*.86;arm.add(ha);
 return{g,arm,d}}
const A=fig(-3.75,1,WH),B=fig(3.95,-1,'#FFC533');
// Flieger, Nase in +x
const pl=new THREE.Group();s.add(pl);
const tri=(a,b,c,m)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([...a,...b,...c],3));g.computeVertexNormals();const q=new THREE.Mesh(g,m);q.castShadow=true;pl.add(q)};
const pw=M('#FFFFFF',{side:2,roughness:.7}),pm=M('#FFFFFF',{side:2}),pk=M('#DCE5EE',{side:2});
for(const q of[1,-1]){tri([1.25,0,0],[-1.05,.1,.07*q],[-1.05,.34,.98*q],q>0?pw:pm);tri([1.25,0,0],[-1.05,.1,.07*q],[-.95,-.46,0],pk)}
// Zettel mit Klammer
const CW=1.94,CH=.56;
const cards=['vielleicht','nur','kurz'].map((w,i)=>{const c=document.createElement('canvas');c.width=776;c.height=224;const x=c.getContext('2d');x.fillStyle='#FFC533';x.fillRect(0,0,776,224);x.fillStyle='#0B1A2E';x.font='800 128px Inter';x.letterSpacing='-4px';x.textAlign='center';x.textBaseline='middle';x.fillText(w,425,108);
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;const g=new THREE.Group();s.add(g);
 const mm=['#FFC533','#FFC533','#FFC533','#FFC533'].map(q=>M(q));const m=new THREE.Mesh(new THREE.BoxGeometry(CW,CH,.05),[...mm,new THREE.MeshBasicMaterial({map:tx}),M(MU)]);m.castShadow=true;g.add(m);
 const cv=new THREE.CatmullRomCurve3([[-.07,-.14],[-.07,.2],[0,.27],[.07,.2],[.07,-.08],[.02,-.13],[-.03,-.08],[-.03,.12]].map(([a,b])=>new THREE.Vector3(a-.8,b+CH/2,.06)));const k=new THREE.Mesh(new THREE.TubeGeometry(cv,60,.02,8),M(IN,{metalness:.3,roughness:.4}));g.add(k);return g});
// Flugbahnen
const V=a=>new THREE.CatmullRomCurve3(a.map(([x,y])=>new THREE.Vector3(x,y,.55)),false,'centripetal');
const P1=V([[-2.5,2.05],[-1.6,2.3],[-.6,1.9],[.15,.4],[.42,-1.5],[.55,FY+1.12]]);
const REST=[.55,FY+1.12],P2=V([REST,[1.0,-1.1],[.9,1.0],[-.35,2.3],[-1.45,1.35],[-.6,.35],[1.0,1.0],[1.75,1.72],[2.4,1.6]]);
const CR=2.35,FL0=6.3,FL1=9.0;
const trail=new THREE.Mesh(new THREE.TubeGeometry(P2,700,.055,10),new THREE.MeshBasicMaterial({color:GR}));trail.position.z=-.12;s.add(trail);
const u1=t=>{const v=clamp(t/CR);return .1+.9*(.55*v+.45*v*v*v)},u2=t=>{const v=clamp((t-FL0)/(FL1-FL0));return ez(v)*.5+.5*(1-Math.pow(1-v,1.7))};
const ang=(c,u)=>{const q=c.getTangentAt(clamp(u,0.001,.999));return Math.atan2(q.y,q.x)};
const RA0=ang(P1,1);
const RELE=[4.2,4.8,5.4];
const restC=[[-.95,FY+1.62,.09],[-1.12,FY+1.0,-.07],[-.86,FY+.37,.03]];
const PAN=[[0,3.6,['«Ich wollte vielleicht','nur kurz fragen ...»']],[3.6,6.2,['Drei Wörter','zu viel.']],[6.2,9.8,['«Ich möchte über','meinen Lohn reden.»']],[9.8,15.1,['Sag den Satz heute','einmal laut.']]];
const c=canvas.getContext('2d');
function text(t){c.textAlign='left';c.textBaseline='alphabetic';
 PAN.forEach(([a,b,l],i)=>{if(t<a||t>=b)return;const k=i==0?1:back((t-a)/.4),o=(i==0?1:clamp((t-a)/.22))*(i==3?1:clamp((b-t)/.12));
  c.globalAlpha=o;c.fillStyle='#FFFFFF';c.font='800 92px Inter';c.letterSpacing='-3.3px';l.forEach((q,j)=>{window.TW=Math.max(window.TW||0,c.measureText(q).width);c.fillText(q,i==0||i==2?(j?92:62):92,350+j*102+(1-k)*36)});c.globalAlpha=1});
 if(t>12.2){const k=back((t-12.2)/.4),y=1336+(1-k)*30;c.globalAlpha=clamp((t-12.2)/.25);c.beginPath();c.roundRect(96,y,888,108,18);c.fillStyle=GR;c.fill();
  c.fillStyle=G;c.font='800 40px Inter';c.letterSpacing='-1px';c.fillText('Link in der Bio',136,y+68);c.strokeStyle=G;c.lineWidth=7;c.lineCap='butt';c.lineJoin='miter';c.beginPath();c.moveTo(880,y+54);c.lineTo(938,y+54);c.moveTo(922,y+38);c.lineTo(938,y+54);c.lineTo(922,y+70);c.stroke();c.globalAlpha=1}}
function plane(t){ // Lage des Fliegers
 if(t<CR){const u=u1(t),p=P1.getPointAt(u);return{x:p.x,y:p.y,a:ang(P1,u),b:.12*Math.sin(t*5)}}
 if(t<FL0){const q=t-CR,w=Math.exp(-q*5)*Math.sin(q*26)*.16;let l=0;RELE.forEach(z=>{if(t>z)l+=.1*(1-Math.exp(-(t-z)*7)*Math.cos((t-z)*16))});const up=io(t,5.7,FL0);
  return{x:REST[0]-up*.02,y:REST[1]+l*.5*(1-up),a:mix(RA0+w+l*1.1,ang(P2,0),up),b:0}}
 const u=u2(t),p=P2.getPointAt(u);let a=ang(P2,u);const ld=io(t,FL1-.35,FL1);return{x:p.x,y:p.y+(t>FL1?hop(t)*1:0),a:mix(a,-.05,0),b:.25*Math.sin((t-FL0)*2.6)*(1-ld)}}
const hop=t=>{const q=t-FL1;return q>0&&q<1.2?Math.abs(Math.sin(q*Math.PI/.6))*.28*(1-q/1.2):0};
function draw(t){
 const p=plane(t);pl.position.set(p.x,p.y,.55);pl.rotation.set(.38+p.b,0,p.a,'ZXY');
 // Anhang: Kette, danach Haufen, danach weg
 const hang=Math.sin(t*4.2)*.1;const px=p.x-.35*Math.cos(p.a)+.4*Math.sin(p.a),py=p.y-.35*Math.sin(p.a)-.4*Math.cos(p.a);
 cards.forEach((g,i)=>{const lag=-.42+.5*io(t,1.1,2.1),an=lag*(1-.12*i)+hang*(1+i*.4),d=.5+i*.7;let x=px+Math.sin(an)*d,y=py-Math.cos(an)*d,z=.95,ro=an*.7;y=Math.max(y,restC[i][1]);
  const f=clamp((t-CR+.12)/.45),q=ez(f);x=mix(x,restC[i][0],q);y=mix(y,restC[i][1],q)+Math.sin(Math.PI*clamp((t-CR)/.5))*.35*(1-i*.25);ro=mix(ro,restC[i][2],q);
  const e=t-RELE[i];if(e>0){x-=e*4.6;y+=e*4.4-e*e*9;ro+=e*4.2;z+=e*1.4}else if(e>-.18)y+=Math.sin((e+.18)/.18*Math.PI)*.05;
  g.visible=e<1.1;g.position.set(x,y,z);g.rotation.set(0,0,ro)});
 trail.visible=t>FL0;trail.geometry.setDrawRange(0,Math.floor(700*clamp(u2(t)-.012))*60);
 // Figuren
 A.g.position.y=.08+Math.max(0,hop(t-.25))*.8;A.arm.rotation.z=mix(.75,-.95,io(t,0,.9))*(t<9?1:1)+io(t,9.2,9.6)*1.8;A.g.rotation.z=-.1*(1-io(t,.2,1))-.1*io(t,2.2,2.6)*(1-io(t,6.5,7.2));
 B.g.position.y=.08+hop(t);B.arm.rotation.z=-mix(-.9,.25,io(t,8.0,8.8));B.g.rotation.z=.1*io(t,8.2,8.9)*(1-io(t,9,9.5));
 // Kamera
 const f1=io(t,3.3,4.3),f2=io(t,6.2,7.6),f3=io(t,9.2,10.9);
 let fx=mix(p.x-.45,-.25,io(t,1.5,2.6)),fy=mix(p.y-.35,FY+1.75,io(t,1.6,2.7)),d=mix(15,14.5,f1);
 fx=mix(fx,.9,f2);fy=mix(fy,.75,f2);d=mix(d,22,f2);fx=mix(fx,.1,f3);fy=mix(fy,.55,f3);d=mix(d,32.5,f3)-io(t,10.5,15)*.7;
 const sh=t>CR?Math.exp(-(t-CR)*7)*Math.sin((t-CR)*48)*.09:0;
 cam.position.set(fx+d*.05,fy+d*.10+sh,d);cam.lookAt(fx,fy+sh,0);r.render(s,cam);c.drawImage(gl,0,0);text(t)}
return{draw}}
