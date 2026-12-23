// t107 Ruhige Nacht. Eine Station von oben, in jedem Zimmer geht das Licht an, eine Person rennt. Wende: Kamera steigt, alle ihre Wege leuchten.
function createFilm(THREE,W,H,canvas){
const DUR=15,G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',IN='#4D5F78',PU='#24364F';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const back=x=>{x=clamp(x);const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const gl=document.createElement('canvas');gl.width=W;gl.height=H;
const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
const s=new THREE.Scene();s.background=new THREE.Color(G);const cam=new THREE.PerspectiveCamera(34,W/H,.5,90);
s.add(new THREE.HemisphereLight(0xffffff,0x33465f,1.7));
const sun=new THREE.DirectionalLight(0xffffff,1.9);sun.position.set(-5,14,6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-10,right:10,top:12,bottom:-12,near:1,far:40});sun.shadow.radius=5;sun.shadow.bias=-.0006;s.add(sun);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.8,...o});
const box=(w,h,d,m,x,y,z,p=s)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
// Grundriss: Gang entlang z, vier Zimmer je Seite
const N=4,D=2.55,CW=1.05,RW=2.55,Z0=-D*N/2,wh=.85,wt=.11;
const flo=M(RA),wall=M(MU,{roughness:.7}),X=CW+RW;
box(2*X+.5,.3,D*N+2.3,M(PU),0,-.17,.45);                      // Sockel
box(2*CW,.04,D*N+1.7,M(IN),0,0,.6);
const rooms=[];
for(const sd of[-1,1])for(let i=0;i<N;i++){const zc=Z0+D*(i+.5),xc=sd*(CW+RW/2);
 const fm=M(RA,{emissive:LI,emissiveIntensity:0});const f=box(RW-.02,.04,D-.02,fm,xc,0,zc);f.castShadow=false;
 box(RW,wh,wt,wall,xc,wh/2,Z0+D*i);if(i==N-1)box(RW,wh,wt,wall,xc,wh/2,Z0+D*N);
 box(wt,wh,D+wt,wall,sd*X,wh/2,zc);
 box(wt,wh,D-1.0,wall,sd*CW,wh/2,Z0+D*i+(D-1.0)/2);           // Wand mit Türlücke vorn
 // Bett
 const b=new THREE.Group();b.position.set(sd*(X-1.02),0,zc-.32);b.rotation.y=sd>0?0:Math.PI;s.add(b);
 box(1.55,.2,.86,M(IN),0,.2,0,b);box(1.5,.16,.8,M('#ffffff'),0,.38,0,b);box(.34,.12,.6,M(LI),.52,.51,0,b);
 const bl=box(.98,.17,.84,M(MU),-.24,.45,0,b);const hd=new THREE.Mesh(new THREE.SphereGeometry(.17,24,18),M(IN));hd.position.set(.45,.64,0);hd.castShadow=true;b.add(hd);
 box(.07,.62,.86,M(IN),.8,.36,0,b);
 // Rufleuchte über der Tür
 const lm=new THREE.MeshBasicMaterial({color:IN});const lp=new THREE.Mesh(new THREE.SphereGeometry(.15,20,16),lm);lp.position.set(sd*CW,wh+.17,Z0+D*(i+1)-1.15);s.add(lp);
 const pl=new THREE.PointLight(0xeef2f6,0,4.2,1.6);pl.position.set(xc,1.5,zc);s.add(pl);
 rooms.push({sd,i,zc,fm,lm,pl,hd,door:[sd*CW,Z0+D*(i+1)-.5],bed:[sd*(CW+.62),zc+.42],on:[]})}
box(2*CW,wh,wt,wall,0,wh/2,Z0);
// Uhr am Ende des Gangs
const uhr=new THREE.Group();uhr.position.set(0,1.5,Z0-.1);uhr.rotation.x=-.5;s.add(uhr);
const di=new THREE.Mesh(new THREE.CylinderGeometry(.82,.82,.12,64),M('#ffffff',{emissive:'#ffffff',emissiveIntensity:.25}));di.rotation.x=Math.PI/2;di.castShadow=true;uhr.add(di);
const ri=new THREE.Mesh(new THREE.TorusGeometry(.82,.07,16,64),M(IN));ri.position.z=.05;uhr.add(ri);
for(let k=0;k<12;k++){const q=new THREE.Mesh(new THREE.BoxGeometry(k%3?.035:.06,k%3?.1:.17,.02),new THREE.MeshBasicMaterial({color:G}));const a=k*Math.PI/6;q.position.set(Math.sin(a)*.66,Math.cos(a)*.66,.08);q.rotation.z=-a;uhr.add(q)}
const hand=(l,w)=>{const g=new THREE.Group();const m=new THREE.Mesh(new THREE.BoxGeometry(w,l,.02),new THREE.MeshBasicMaterial({color:G}));m.position.y=l/2-.06;g.add(m);g.position.z=.11;uhr.add(g);return g};const hh=hand(.42,.09),mh=hand(.62,.055);
// Weg durch die Nacht
const order=[[1,3],[0,1],[1,0],[0,3],[1,2],[0,0],[1,1],[0,2],[1,3],[0,1]].map(([a,b])=>rooms[a*N+b]);
const T0=-.35,T1=7.45,step=(T1-T0)/order.length,HOME=[0,Z0+D*N-.35];
const key=[{t:T0-.3,p:HOME}];
order.forEach((o,k)=>{const a=T0+k*step,lane=((k%5)-2)*.21,dz=((k*2)%3-1)*.13,z=o.door[1]+dz;const pz=key[key.length-1].p[1];
 key.push({t:a+.10*step,p:[lane,mix(pz,z,.25)]},{t:a+.40*step,p:[lane*.9+o.sd*.1,z]},{t:a+.52*step,p:[o.door[0],z]},{t:a+.68*step,p:[o.bed[0],o.bed[1]+dz]},{t:a+.80*step,p:[o.bed[0]+.05*o.sd,o.bed[1]+dz-.06]},{t:a+.95*step,p:[o.door[0],z-.14]});
 o.on.push([a-.62-(k%3)*.18,a+.78*step])});
key.push({t:T1+.25,p:[.1,Z0+D*N-.9]},{t:T1+.7,p:HOME});
const pos=t=>{if(t>=key[key.length-1].t)return HOME;let i=0;while(i<key.length-2&&key[i+1].t<t)i++;const a=key[Math.max(0,i-1)],b=key[i],c=key[i+1],d=key[Math.min(key.length-1,i+2)];const u=clamp((t-b.t)/(c.t-b.t));
 return[0,1].map(q=>{const m1=(c.p[q]-a.p[q])/(c.t-a.t+1e-6)*(c.t-b.t)*.8,m2=(d.p[q]-b.p[q])/(d.t-b.t+1e-6)*(c.t-b.t)*.8,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*b.p[q]+(u3-2*u2+u)*m1+(-2*u3+3*u2)*c.p[q]+(u3-u2)*m2})};
const pts=[];for(let t=T0;t<=T1+.7;t+=.02){const p=pos(t);pts.push(new THREE.Vector3(p[0],.09,p[1]))}
const SEG=2600,tg=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),SEG,.055,6);const tm=new THREE.MeshBasicMaterial({color:GR,transparent:true});const trail=new THREE.Mesh(tg,tm);s.add(trail);
// Figur
const nu=new THREE.Group();s.add(nu);const bo=new THREE.Mesh(new THREE.CapsuleGeometry(.27,.5,8,24),M('#ffffff',{emissive:'#ffffff',emissiveIntensity:.18}));bo.position.y=.6;bo.castShadow=true;nu.add(bo);
const ko=new THREE.Mesh(new THREE.SphereGeometry(.23,28,20),M(MU));ko.position.y=1.3;ko.castShadow=true;nu.add(ko);
const ha=new THREE.Mesh(new THREE.SphereGeometry(.245,28,20,0,7,0,1.5),M(G));ha.position.y=1.33;ha.rotation.x=-.35;nu.add(ha);const du=new THREE.Mesh(new THREE.SphereGeometry(.11,20,14),M(G));du.position.set(0,1.5,-.17);nu.add(du);
const legs=[-1,1].map(q=>{const l=new THREE.Mesh(new THREE.CapsuleGeometry(.09,.2,6,12),M(IN));l.position.set(q*.13,.2,0);l.castShadow=true;nu.add(l);return l});
const PAN=[[0,3.1,['Hattest du eine','ruhige Nacht?']],[3.1,7.4,['Im Rapport steht:','«Nichts passiert.»']],[7.4,10.8,['Nichts passiert, weil','du überall warst.']],[10.8,15.1,['Sag heute im Rapport,','was los war.']]];
const c=canvas.getContext('2d');
function text(t){c.textAlign='left';c.textBaseline='alphabetic';
 PAN.forEach(([a,b,l],i)=>{if(t<a||t>=b)return;const k=i==0?1:back((t-a)/.4),o=(i==0?1:clamp((t-a)/.22))*(i==3?1:clamp((b-t)/.12));
  c.globalAlpha=o;c.fillStyle='#fff';c.font='800 90px Inter';c.letterSpacing='-3.2px';l.forEach((x,j)=>c.fillText(x,92,340+j*100+(1-k)*36));c.globalAlpha=1});
 if(t>12.0){const k=back((t-12)/.4),y=1336+(1-k)*30;c.globalAlpha=clamp((t-12)/.25);c.fillStyle=GR;c.beginPath();c.roundRect(96,y,888,108,18);c.fill();
  c.fillStyle=G;c.font='800 40px Inter';c.letterSpacing='-1px';c.fillText('Link in der Bio',136,y+68);c.strokeStyle=G;c.lineWidth=7;c.beginPath();c.moveTo(880,y+54);c.lineTo(938,y+54);c.moveTo(922,y+38);c.lineTo(938,y+54);c.lineTo(922,y+70);c.stroke();c.globalAlpha=1}}
const cI=new THREE.Color(IN),cW=new THREE.Color('#ffffff');let ph=0;
function draw(t){
 const p=pos(t),q=pos(t+.03),v=Math.hypot(q[0]-p[0],q[1]-p[1])/.03;
 const run=clamp(v/3);nu.position.set(p[0],.02+Math.abs(Math.sin(t*17))*.1*run,p[1]);
 let dx=0,dz=0;for(let k=-3;k<=3;k++){const a=pos(t+k*.025),b=pos(t+k*.025+.03);dx+=b[0]-a[0];dz+=b[1]-a[1]}
 const still=1-clamp(Math.hypot(dx,dz)*6);nu.rotation.set(0,0,0);const ang=Math.atan2(dx,dz);nu.rotation.y=t>T1+.5?0:ang;bo.rotation.x=.16*run;legs[0].rotation.x=Math.sin(t*17)*.9*run;legs[1].rotation.x=-legs[0].rotation.x;
 rooms.forEach(o=>{let e=0;o.on.forEach(([a,b])=>{e=Math.max(e,io(t,a,a+.12)*(1-io(t,b,b+.22)))});const bl=.75+.25*Math.sin(t*20+o.i);
  o.fm.emissiveIntensity=.55*e;o.pl.intensity=5*e;o.lm.color.copy(cI).lerp(cW,e*bl);o.hd.rotation.y=e;o.hd.position.y=.64+.1*e});
 const hrs=mix(23,31,clamp(t/7.5));hh.rotation.z=-hrs*Math.PI/6;mh.rotation.z=-hrs*2*Math.PI;
 // Wende: Wege leuchten
 const g=io(t,7.5,9.7);trail.visible=g>0;tg.setDrawRange(0,Math.floor(SEG*g)*36);
 const a=io(t,-1.5,7.2),b=io(t,7.3,9.6),e=io(t,10.4,12.4);
 const us=1-io(t,7.6,8.3);uhr.visible=us>0;uhr.scale.setScalar(Math.max(.01,us));
 cam.position.set(mix(mix(6.6,5.0,a),0,b),mix(mix(16.8,17.2,a),25.6,b),mix(mix(16.6,16.4,a),19.6,b));cam.lookAt(mix(.25,0,b),0,mix(.2,.45,b));
 cam.setViewOffset(W,H,0,mix(-200,mix(-10,6,e),b),W,H);
 r.render(s,cam);c.drawImage(gl,0,0);text(t)}
return{draw,DUR}}
