// t128 Neue Kulisse. Zwei Köche verlassen dieselbe alte Küche. Einer geht direkt durch die Tür: Die Fassade kippt um, dahinter steht dieselbe alte Küche. Der andere schaut zuerst hinein und geht weiter. Wende: Er fragt, die Tür geht auf, grüner Boden rollt heraus.
function createFilm(THREE,W,H,canvas){
const G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',IN='#4D5F78',PU='#24364F',FL='#C9B6FF',AP='#FFB38A',WH='#ffffff';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const back=(x,c=1.4)=>{x=clamp(x);return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const gl=document.createElement('canvas');gl.width=W;gl.height=H;
const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
const s=new THREE.Scene(),bg=new THREE.Color(FL);s.background=bg;const cam=new THREE.PerspectiveCamera(30,W/H,1,120);
s.add(new THREE.HemisphereLight(0xffffff,0xa9bcd0,1.75));
const sun=new THREE.DirectionalLight(0xffffff,2.0);sun.position.set(-6,14,11);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-11,right:11,top:9,bottom:-9,near:1,far:50});sun.shadow.radius=6;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;s.add(sun);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.65,...o}),C=x=>new THREE.Color(x);
const add=(g,m,x,y,z,p)=>{const b=new THREE.Mesh(g,m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
const cG=C(G),cL=C(LI),cW=C(WH),cM=C(MU),cR=C(RA),cP=C(PU),cI=C(IN),cGr=C(GR),cF=C(FL),cA=C(AP);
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
const tex=(txt,w,h,fs,col,bgc)=>{const q=document.createElement('canvas');q.width=w;q.height=h;const x=q.getContext('2d');x.clearRect(0,0,w,h);x.fillStyle=col;x.font=`800 ${fs}px Inter`;x.textAlign='center';x.textBaseline='middle';x.letterSpacing=(-fs*.03)+'px';x.fillText(txt,w/2,h/2+fs*.04);const T=new THREE.CanvasTexture(q);T.colorSpace=THREE.SRGBColorSpace;T.anisotropy=8;return T};
const DUR=15;
const shM=new THREE.ShadowMaterial({color:G,opacity:.2}),ground=new THREE.Mesh(new THREE.PlaneGeometry(90,60).rotateX(-Math.PI/2),shM);ground.receiveShadow=true;s.add(ground);
const HX=8.4,HZ=-3,FW=3.1,FH=4.1,DW=1.55,DH=2.75;
// Alte Küche: Herd, Dampf, schiefer Tellerturm. Überall genau dieselbe.
const TEL=[];function kitchen(x,z){const g=new THREE.Group();g.position.set(x,0,z);s.add(g);const h=M(IN),d=M(G),m=M(MU);add(new THREE.BoxGeometry(1.35,1.05,.95),h,-.35,.53,0,g);add(new THREE.BoxGeometry(.95,.5,.06),d,-.35,.5,.48,g);add(new THREE.BoxGeometry(1.45,.1,1.05),d,-.35,1.1,0,g);
 add(new THREE.CylinderGeometry(.36,.33,.5,32),m,-.35,1.4,.02,g);const lid=add(new THREE.CylinderGeometry(.39,.39,.07,32),d,-.35,1.69,.02,g);add(new THREE.SphereGeometry(.08,14,10),m,0,.08,0,lid);
 const tw=[...Array(13)].map((_,i)=>add(new THREE.CylinderGeometry(.36,.26,.085,30),i%3==1?m:M(WH),.78,.06+i*.115,.05,g));
 const pf=[...Array(6)].map((_,i)=>{const p=new THREE.Mesh(new THREE.SphereGeometry(.3,20,14),new THREE.MeshStandardMaterial({color:WH,roughness:1,transparent:true}));g.add(p);return p});return{g,lid,tw,pf}}
function anim(k,t,on=1){k.lid.position.y=1.69+.07*Math.abs(Math.sin(t*13))*on;k.lid.rotation.z=.12*Math.sin(t*13)*on;k.tw.forEach((p,i)=>{p.position.x=.78+.0045*i*i*Math.sin(t*2.6)+.035*Math.sin(i*2.3);p.rotation.z=-.004*i*Math.sin(t*2.6)});
 k.pf.forEach((p,i)=>{const w=(t*.55+i/6)%1;p.visible=on>.02;p.position.set(-.35+.22*Math.sin(w*6+i*2),1.8+w*1.55,.02);p.scale.setScalar(.35+w*.95);p.material.opacity=.9*on*Math.sin(Math.PI*Math.min(1,w*1.05))})}
const K0=kitchen(0,3.9),K1=kitchen(-1.8,HZ-1.05),K2=kitchen(1.9,HZ-1.05);
// Fassade: Brett mit Türloch, hinten nur Latten
function facade(x,deep){const g=new THREE.Group();g.position.set(x,0,HZ);s.add(g);const wM=M(AP),aM=M(WH),nM=M(G),bM=M(IN);wM.emissive.set(AP);wM.emissiveIntensity=.12;
 const q=new THREE.Shape();q.moveTo(-FW/2,0);q.lineTo(-DW/2,0);q.lineTo(-DW/2,DH);q.lineTo(DW/2,DH);q.lineTo(DW/2,0);q.lineTo(FW/2,0);q.lineTo(FW/2,FH);q.lineTo(-FW/2,FH);q.closePath();
 const ge=new THREE.ExtrudeGeometry(q,{depth:.14,bevelEnabled:false});add(ge,wM,0,0,-.07,g);
 for(let i=0;i<8;i++){const w=FW*1.04/8;add(new THREE.BoxGeometry(w,.5,.12),i%2?nM:aM,-FW*.52+w*(i+.5),DH+.27,.13,g);add(new THREE.CylinderGeometry(w/2,w/2,.12,20,1,false,Math.PI/2,Math.PI).rotateX(Math.PI/2).rotateZ(0),i%2?nM:aM,-FW*.52+w*(i+.5),DH+.02,.13,g)}
 add(new THREE.BoxGeometry(1.25,.56,.08),nM,0,FH-.4,.11,g);const l=add(new THREE.PlaneGeometry(1.2,.54),new THREE.MeshBasicMaterial({map:tex('Neu',480,216,170,WH),transparent:true}),0,FH-.4,.16,g);l.castShadow=l.receiveShadow=false;
 for(const x of[-1,1])add(new THREE.BoxGeometry(.4,.8,.08),nM,x*1.16,1.55,.07,g);
 if(!deep)for(const x of[-1.15,1.15]){add(new THREE.BoxGeometry(.13,FH-.3,.1),bM,x,FH/2,-.12,g)}if(!deep)add(new THREE.BoxGeometry(FW-.3,.13,.1),bM,0,DH+.5,-.12,g);
 const dr=new THREE.Group();dr.position.set(-DW/2,0,-.05);g.add(dr);const leaf=add(new THREE.BoxGeometry(DW-.04,DH-.04,.07),nM,DW/2,DH/2,0,dr);add(new THREE.SphereGeometry(.07,14,10),aM,DW-.22,1.25,.07,dr);
 return{g,dr,wM,aM,nM}}
const F1=facade(-1.8),F2=facade(1.9),F3=facade(HX,1);
// Haus 3 ist echt: Wände, Dach, helle Küche
const hM=M(WH);const HD=2.7;{const g=F3.g;for(const x of[-1,1])add(new THREE.BoxGeometry(.12,FH,HD),hM,x*(FW/2-.06),FH/2,-HD/2-.07,g);add(new THREE.BoxGeometry(FW,FH,.12),hM,0,FH/2,-HD-.07,g);add(new THREE.BoxGeometry(FW+.25,.16,HD+.35),F3.nM,0,FH+.08,-HD/2-.05,g);
 add(new THREE.BoxGeometry(.09,1.0,1.3),F3.nM,FW/2+.02,1.9,-HD/2,g)}
const caM=M(GR,{emissive:GR,emissiveIntensity:.25}),ca=add(new THREE.BoxGeometry(FW,.07,1),caM,HX,.035,0,s);
// Köche
const hat=(p,m)=>{add(new THREE.CylinderGeometry(.36,.38,.3,30),m,0,.72,-.03,p.hd);const b=add(new THREE.SphereGeometry(.47,30,20),m,0,.98,-.03,p.hd);b.scale.y=.62};
const A=person(IN,WH,WH,G),B=person(WH,WH,WH,G),N1=person(MU,WH,WH,G),N2=person(RA,WH,WH,G);const SC=.8;[A,B,N1,N2].forEach(p=>{hat(p,p.hM);p.g.scale.setScalar(SC)});
const apr=[B].map(p=>{});
const PAN=[[0,3.55,['Neuer Job,','alter Ärger?'],G,138],[3.65,6.85,['Vorne neu.','Hinten wie vorher.'],G,108],[6.98,10.85,['«Darf ich einen','halben Tag','mitlaufen?»'],WH,114],[10.95,15.1,['Frag heute nach','einem Schnuppertag.'],G,88]];
const kf=(t,k)=>{if(t<=k[0][0])return k[0][1];for(let i=0;i<k.length-1;i++)if(t<k[i+1][0])return mix(k[i][1],k[i+1][1],io(t,k[i][0],k[i+1][0]));return k[k.length-1][1]};
function walk(p,t,k){p.g.position.y=Math.abs(Math.sin(t*9))*.09*k;const w=Math.sin(t*9)*.7*k;p.legs[0].rotation.x=w;p.legs[1].rotation.x=-w;p.arm[0].rotation.set(-w*.9,0,-.14);p.arm[1].rotation.set(w*.9,0,.14)}
const PZ=HZ+1.42,FALL=3.95;
function draw(t){
 const nt=io(t,6.6,7.0)*(1-io(t,10.8,11.1)),en=io(t,10.8,11.1);
 bg.copy(cF).lerp(cG,nt);shM.opacity=.2+.25*nt;
 [K0,K1,K2].forEach(k=>anim(k,t));K0.g.visible=t<7.2;
 // A: Tür auf, die ganze Fassade kippt über ihn, er steht genau im Türloch
 const wa=clamp((t-.05)/2.6),wA=t<2.65?1:0,za=mix(2.9,PZ,wa);A.g.position.set(-1.8,0,za);A.g.rotation.y=Math.PI;walk(A,t,wA);
 F1.dr.rotation.y=2.95*io(t,2.75,3.35);if(t>2.6&&t<3.3)A.arm[1].rotation.x=-1.5*io(t,2.6,2.8)*(1-io(t,3.05,3.3));
 const f=clamp((t-3.35)/(FALL-3.35)),ang=Math.PI/2*Math.pow(f,2.4),bo=t>FALL?.075*Math.exp(-(t-FALL)*5)*Math.abs(Math.sin((t-FALL)*11)):0;F1.g.rotation.x=ang-bo;F1.g.position.y=.2*f;
 const sh=t>FALL?Math.exp(-(t-FALL)*6)*Math.sin((t-FALL)*34):0,sag=io(t,4.3,4.8);
 A.g.position.y+=t>FALL&&t<FALL+.35?.35*Math.sin(Math.PI*(t-FALL)/.35):0;const tu=io(t,4.35,4.75);A.g.rotation.y=Math.PI-tu*2.75;A.hd.rotation.x=.3*sag;A.up.rotation.x=.1*sag;A.arm[0].rotation.z-=.1*sag;if(t>FALL){const u=io(t,FALL,FALL+.12)*(1-sag);A.arm[0].rotation.z-=1.9*u;A.arm[1].rotation.z+=1.9*u}
 if(t>4.9){A.hd.rotation.y=.35*Math.sin((t-4.9)*2.6)}
 // B: bleibt stehen, schaut zuerst hinein, geht weiter zum nächsten Haus
 const zb=mix(mix(2.9,.5,clamp((t-.05)/1.75)),PZ-.05,io(t,4.55,5.1)),st=1-clamp((t-1.8)/.1),w2=(t>4.6&&t<5.05)?1:0,go=clamp((t-6.05)/1.25),wg=t>6.05&&t<7.3?1:0,xb=mix(1.9,HX,go);
 B.g.position.set(xb,0,zb+.45*Math.sin(Math.PI*go));walk(B,t,Math.max(st,w2,wg*1.15));
 let ry=Math.PI;const lookA=io(t,2.3,2.7)*(1-io(t,4.45,4.75));ry+=lookA*.95;const bk=io(t,5.75,6.05)*(1-io(t,7.2,7.45));ry=mix(ry,Math.PI/2,bk);const fr=io(t,9.3,9.8);ry=mix(ry,Math.PI*2-.15,fr);B.g.rotation.y=ry;
 if(t>FALL&&t<4.5)B.g.position.y+=.3*Math.sin(Math.PI*clamp((t-FALL)/.35));
 F2.dr.rotation.y=1.75*io(t,5.0,5.35)*(1-io(t,5.8,6.05));const pk=io(t,5.0,5.2)*(1-io(t,5.55,5.8));B.up.rotation.x=.22*pk;B.hd.rotation.y=.55*Math.sin((t-5.35)*13)*io(t,5.3,5.4)*(1-io(t,5.7,5.85));if(t>4.95&&t<5.9)B.arm[1].rotation.x=-1.5*pk;
 // Haus 3: fragen, Tür auf, grüner Boden rollt heraus
 const ask=io(t,7.35,7.55)*(1-io(t,7.85,8.1));if(t>7.3){B.arm[1].rotation.x=-1.6*ask-.25*Math.sin(t*22)*ask}
 F3.dr.rotation.y=1.9*io(t,7.75,8.1);const gr=io(t,7.85,8.45),len=Math.max(.01,gr*mix(4.9,4.2,en));ca.visible=gr>.001;ca.scale.z=len;ca.position.z=HZ-1.6+len/2;ca.scale.x=mix(.46,1.16,io(t,8.05,8.6));caM.color.copy(cGr).lerp(cW,en);caM.emissive.copy(cGr).lerp(cW,en);
 F3.wM.color.copy(cW).lerp(cA,en);F3.wM.emissive.copy(cW).lerp(cA,en);F3.wM.emissiveIntensity=mix(.28,.12,en);hM.emissive.copy(F3.wM.emissive);hM.emissiveIntensity=F3.wM.emissiveIntensity;F3.nM.color.copy(cI).lerp(cG,en);hM.color.copy(cW).lerp(cA,en);
 const o1=clamp((t-8.1)/.75),o2=clamp((t-8.45)/.75);N1.g.position.set(mix(HX,HX-1.05,o1*o1),0,mix(HZ-1.2,PZ+.35,o1));N2.g.position.set(mix(HX,HX+1.1,o2*o2),0,mix(HZ-1.6,PZ+.35,o2));walk(N1,t,o1<1?1:0);walk(N2,t+.2,o2<1?1:0);N1.g.visible=N2.g.visible=t>7.6;N1.g.rotation.y=mix(0,.75,o1)*(1-fr*.8);N2.g.rotation.y=mix(0,-.75,o2)*(1-fr*.8);
 const wv=(p,a,k)=>{const h=io(t,a,a+.3)*(1-io(t,a+1.1,a+1.4)*0);p.arm[k].rotation.z+=(k?1:-1)*h*(2.45+.22*Math.sin(t*10+k));p.g.position.y+=.18*Math.abs(Math.sin((t-a)*6))*h*(1-io(t,a+.9,a+1.1))};
 if(t>8.8)wv(N1,8.85,0);if(t>9.1)wv(N2,9.15,1);if(t>9.7)wv(B,9.75,1);
 // Kamera
 const mv=io(t,6.15,7.35),cx=mix(kf(t,[[0,0],[4.4,0],[5.2,.35],[6.1,.35]]),HX+.05,mv),D=kf(t,[[0,27],[2.6,25.5],[6.1,25],[7.35,20.5],[10.8,21],[11.5,24.5]]),el=kf(t,[[0,.40],[3.3,.34],[4.5,.42],[6.1,.40],[7.4,.24],[15,.24]]),az=kf(t,[[0,.08],[4,-.05],[6.1,.12],[7.4,.36],[10.8,.26],[15,.2]]),cy=1.7+sh*.12;
 cam.position.set(cx+Math.sin(az)*Math.cos(el)*D,cy+Math.sin(el)*D,-1.4+Math.cos(az)*Math.cos(el)*D);cam.lookAt(cx,cy,-1.4);cam.setViewOffset(W,H,0,kf(t,[[0,-190],[3.4,-150],[6.2,-150],[7.35,-225],[10.8,-225],[11.5,-40]]),W,H);
 sun.position.set(cx-6,14,11);sun.target.position.set(cx,0,0);sun.target.updateMatrixWorld();
 r.render(s,cam);c.drawImage(gl,0,0);text(t,PAN,12.05);
}
return{draw,DUR}}
