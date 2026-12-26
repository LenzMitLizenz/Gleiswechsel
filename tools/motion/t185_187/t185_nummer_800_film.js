const W=1080,H=1920,c=cv.getContext('2d',{alpha:false});
const NA='#0b1437',EN='#2a4bff',GR='#35e06a',AP='#ff9a5c',YE='#ffc93c';
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,k)=>a+(b-a)*k,p=(t,a,d)=>cl((t-a)/d),io=k=>{k=cl(k);return k*k*(3-2*k)},out=k=>1-Math.pow(1-cl(k),3),back=k=>{k=cl(k)-1;return 1+2.6*k*k*k+1.6*k*k},rnd=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const T={a:0,b:3,c:7.5,d:13,e:15.4,f:17.3,g:20.8,end:25.4};
let R,S,C,O={};const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const tex=(w,h,f)=>{const k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d');f(x,w,h);const t=new THREE.CanvasTexture(k);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;t.redraw=g=>{x.clearRect(0,0,w,h);g(x,w,h);t.needsUpdate=true};return t};
const mat=(col,o={})=>new THREE.MeshStandardMaterial({color:col,roughness:.62,metalness:0,...o});
const mesh=(g,m,x=0,y=0,z=0,par=S,sh=true)=>{const q=new THREE.Mesh(g,m);q.position.set(x,y,z);q.castShadow=sh;q.receiveShadow=true;par.add(q);return q};
function rbox(w,h,d,r){const s=new THREE.Shape(),a=w/2-r,b=h/2-r;s.absarc(a,b,r,0,Math.PI/2);s.absarc(-a,b,r,Math.PI/2,Math.PI);s.absarc(-a,-b,r,Math.PI,1.5*Math.PI);s.absarc(a,-b,r,1.5*Math.PI,2*Math.PI);const g=new THREE.ExtrudeGeometry(s,{depth:d-.04,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:5});g.translate(0,0,-(d-.04)/2);return g}
const face=(eye,blink=1,mouth=0,line='#4a62e8')=>(x,w,h)=>{x.strokeStyle=line;x.lineWidth=w*.022;x.lineJoin=x.lineCap='round';x.beginPath();x.moveTo(w*.05,h*.07);x.lineTo(w*.5,h*.4);x.lineTo(w*.95,h*.07);x.stroke();if(!eye)return;
 for(const e of[-1,1]){x.fillStyle='#fff';x.strokeStyle=NA;x.lineWidth=w*.012;x.beginPath();x.ellipse(w*(.5+e*.15),h*.56,w*.095,w*.105*blink+1,0,0,7);x.fill();x.stroke();if(blink>.3){x.fillStyle=NA;x.beginPath();x.arc(w*(.5+e*.15+(eye.x||0)*.035),h*.56+(eye.y||0)*w*.04,w*.052,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(w*(.5+e*.15+(eye.x||0)*.035+.018),h*.56+(eye.y||0)*w*.04-w*.02,w*.016,0,7);x.fill()}}
 x.strokeStyle=NA;x.lineWidth=w*.02;x.beginPath();x.moveTo(w*.42,h*.83);x.quadraticCurveTo(w*.5,h*(.83+mouth*.1),w*.58,h*.83);x.stroke()};
const number=(n,col,ink)=>(x,w,h)=>{x.fillStyle=col;x.fillRect(0,0,w,h);x.fillStyle=ink;x.textAlign='center';x.textBaseline='middle';x.font=`600 ${h*.12}px I`;x.fillText('Deine Nummer',w/2,h*.17);x.font=`800 ${h*(n>99?.5:.62)}px P`;x.fillText(n,w/2,h*.58)};
const sign=(top,big,ink=GR)=>(x,w,h)=>{x.fillStyle=NA;x.fillRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#cdd7ff';x.font=`600 ${h*.17}px I`;x.fillText(top,w/2,h*.2);x.fillStyle=ink;const s=big.length>4?.3:.58;x.font=`800 ${h*s}px P`;x.fillText(big,w/2,h*.62)};
const N=799,COL=17,slot=n=>{const k=n-1;return [((k%COL)-(COL-1)/2)*1.02+(rnd(n)-.5)*.22,4.1+Math.floor(k/COL)*.82+(rnd(n+50)-.5)*.18]};
const HZ=46;
async function init(){await Promise.all(['800 40px P','600 40px I'].map(f=>document.fonts.load(f)));
 R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.NoToneMapping;S=new THREE.Scene();S.background=new THREE.Color('#bcd2ff');S.fog=new THREE.Fog('#bcd2ff',45,95);C=new THREE.PerspectiveCamera(42,W/H,.1,160);
 O.hemi=new THREE.HemisphereLight('#ffffff','#a9b8f0',1.75);S.add(O.hemi);const L=O.sun=new THREE.DirectionalLight('#fff1dc',2.1);L.castShadow=true;L.shadow.mapSize.set(2048,2048);L.shadow.bias=-.0006;L.shadow.normalBias=.03;S.add(L,L.target);
 mesh(new THREE.PlaneGeometry(60,160),mat('#e6edff'),0,0,40,S,false).rotation.x=-Math.PI/2;
 // Leitlinie am Boden
 for(const x of[-9.6,9.6])mesh(new THREE.BoxGeometry(.18,.02,90),mat(YE),x,.01,46,S,false);
 // Wände mit Fenstern
 for(const s of[-1,1]){mesh(new THREE.BoxGeometry(.6,9,100),mat('#4d6bff'),s*11.6,4.5,46,S,false);for(let i=0;i<14;i++){mesh(rbox(3.6,4.6,.1,.5),new THREE.MeshBasicMaterial({color:'#eaf2ff'}),s*11.24,4.9,4+i*6.6,S,false).rotation.y=Math.PI/2;mesh(rbox(2.6,.5,.7,.2),mat(AP),s*10.6,.55,4+i*6.6)}}
 mesh(new THREE.BoxGeometry(24,18,.6),mat(EN),0,9,-3,S,false);
 // Schalter
 const G=O.desk=new THREE.Group();S.add(G);
 mesh(rbox(6.4,1.15,1.1,.14),mat(AP),0,.6,1.1,G);mesh(rbox(6.9,.16,1.5,.07),mat('#fff'),0,1.24,1.1,G);
 for(const s of[-1,1])mesh(rbox(.42,5.1,.9,.1),mat('#fff'),s*3.35,2.55,.7,G);mesh(rbox(7.3,1.9,.9,.2),mat(NA),0,5.5,.7,G);
 O.signT=tex(900,250,sign('Jetzt dran','35'));const sg=mesh(new THREE.PlaneGeometry(6.4,1.78),new THREE.MeshBasicMaterial({map:O.signT}),0,5.5,1.19,G,false);
 mesh(new THREE.BoxGeometry(6.4,3.4,.1),mat('#ffd9b8'),0,2.9,-1.6,G,false);
 O.shut=new THREE.Group();G.add(O.shut);for(let i=0;i<15;i++)mesh(rbox(6.3,.21,.07,.05),mat(i%2?'#dfe7ff':'#c9d6ff'),0,i*.225,0,O.shut);O.shut.position.set(0,4.6,.95);
 // Uhr
 const U=new THREE.Group();G.add(U);U.position.set(-2.1,3.75,-1.45);mesh(new THREE.CylinderGeometry(.5,.5,.1,40),mat('#fff'),0,0,0,U).rotation.x=Math.PI/2;mesh(new THREE.TorusGeometry(.5,.06,10,40),mat(NA),0,0,.05,U);O.hh=new THREE.Group();O.mh=new THREE.Group();U.add(O.hh,O.mh);mesh(new THREE.BoxGeometry(.07,.27,.03),mat(NA),0,.12,.09,O.hh);mesh(new THREE.BoxGeometry(.045,.4,.03),mat(NA),0,.18,.12,O.mh);
 // Mensch am Schalter
 const M=O.man=new THREE.Group();G.add(M);M.position.set(0,0,-.15);const skin=mat('#d99a6c');
 mesh(new THREE.CapsuleGeometry(.62,.8,8,20),mat('#17a08f'),0,1.35,0,M);const HD=O.head=new THREE.Group();HD.position.set(0,2.35,.05);M.add(HD);mesh(new THREE.SphereGeometry(.56,32,24),skin,0,.35,0,HD);const hr=mesh(new THREE.SphereGeometry(.6,32,16,0,7,0,1.35),mat('#3b2a4a'),0,.41,-.06,HD);hr.rotation.x=-.28;
 for(const s of[-1,1]){mesh(new THREE.TorusGeometry(.165,.026,8,28),mat(NA),s*.2,.36,.53,HD,false);mesh(new THREE.SphereGeometry(.055,14,10),new THREE.MeshBasicMaterial({color:NA}),s*.2,.35,.53,HD,false);mesh(new THREE.SphereGeometry(.11,14,10),skin,s*.56,.33,0,HD)}
 O.lids=[-1,1].map(s=>mesh(new THREE.BoxGeometry(.26,.16,.05),skin,s*.2,.47,.55,HD,false));mesh(new THREE.SphereGeometry(.085,12,10),mat('#c98658'),0,.24,.57,HD,false);O.smile=mesh(new THREE.TorusGeometry(.13,.024,8,20,Math.PI),mat(NA),0,.13,.53,HD,false);O.smile.rotation.z=Math.PI;O.yawn=mesh(new THREE.SphereGeometry(.1,14,10),mat(NA),0,.08,.5,HD,false);
 const arm=s=>{const g=new THREE.Group();g.position.set(s*.62,1.85,.05);M.add(g);const m=mesh(new THREE.CapsuleGeometry(.17,.75,6,12),mat('#128475'),0,-.42,0,g);mesh(new THREE.SphereGeometry(.19,14,10),skin,0,-.95,0,g);return g};O.al=arm(-1);O.ar=arm(1);const st=new THREE.Group();O.ar.add(st);st.position.set(0,-1.12,0);mesh(new THREE.CylinderGeometry(.07,.07,.26,12),mat('#b2743f'),0,0,0,st);mesh(new THREE.BoxGeometry(.3,.12,.24),mat(NA),0,-.17,0,st);
 mesh(new THREE.CylinderGeometry(.15,.13,.3,20),mat('#fff'),-1.9,1.47,1.0,G);O.pile=new THREE.Group();G.add(O.pile);for(let i=0;i<14;i++){const q=mesh(rbox(.8,.05,.56,.03),mat(i%3?'#fff':'#eef3ff'),2+(rnd(i)-.5)*.12,1.36+i*.055,1.05,O.pile);q.rotation.y=(rnd(i+9)-.5)*.3}
 O.cur=mesh(new THREE.PlaneGeometry(.95,.72),new THREE.MeshStandardMaterial({map:tex(256,190,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);face(0)(x,w,h)}),roughness:.7}),.45,1.335,1.2,G,false);O.cur.rotation.x=-Math.PI/2;
 // 799 Umschläge
 const bg=rbox(.7,.52,.12,.05),fg=new THREE.PlaneGeometry(.68,.5),im=(g,m,n=N)=>{const q=new THREE.InstancedMesh(g,m,n);q.castShadow=true;q.receiveShadow=true;q.frustumCulled=false;S.add(q);return q};const ft=f=>new THREE.MeshStandardMaterial({map:tex(256,190,f),transparent:true,roughness:.7});
 O.ib=im(bg,mat('#ffffff'));O.iF=im(fg,ft(face({x:0,y:-.3},1,.4)));O.iB=im(fg,ft(face(0)));O.iF.castShadow=O.iB.castShadow=false;O.il=im(new THREE.CapsuleGeometry(.032,.2,3,6),mat(NA),N*2);
 const pal=['#ffffff','#ffffff','#f3f6ff','#dfe8ff','#fff1e4'];for(let i=0;i<N;i++)O.ib.setColorAt(i,new THREE.Color(pal[Math.floor(rnd(i+3)*5)]));
 // Du
 const Y=O.you=new THREE.Group();S.add(Y);O.yb=mesh(bg,mat(YE),0,0,0,Y);O.yT=tex(512,376,face({x:0,y:0},1,-.6,'#c98a00'));mesh(fg,new THREE.MeshStandardMaterial({map:O.yT,transparent:true}),0,0,.075,Y,false);O.yL=[-1,1].map(s=>{const g=new THREE.Group();g.position.set(s*.16,-.24,0);Y.add(g);mesh(new THREE.CapsuleGeometry(.036,.2,4,8),mat(NA),0,-.12,0,g);mesh(rbox(.13,.07,.19,.03),mat('#fff'),0,-.25,.04,g);return g});
 O.yA=new THREE.Group();O.yA.position.set(.36,.02,.04);Y.add(O.yA);mesh(new THREE.CapsuleGeometry(.03,.24,4,8),mat(NA),.1,.06,.04,O.yA).rotation.z=-1;
 O.tk=new THREE.Group();O.tk.position.set(.3,.22,.1);O.yA.add(O.tk);O.tT=tex(400,300,number(800,'#fff',NA));O.tm=mesh(new THREE.PlaneGeometry(.52,.39),new THREE.MeshStandardMaterial({map:O.tT,roughness:.8,emissive:'#fff',emissiveIntensity:.12,emissiveMap:O.tT}),0,0,0,O.tk);mesh(new THREE.PlaneGeometry(.52,.39),mat('#e9eefc'),0,0,-.004,O.tk).rotation.y=Math.PI;
 const K=O.koffer=new THREE.Group();Y.add(K);K.position.set(-.5,-.2,.05);mesh(rbox(.36,.27,.13,.05),mat(EN),0,0,0,K);mesh(new THREE.TorusGeometry(.075,.018,8,16,Math.PI),mat(NA),0,.14,0,K);mesh(new THREE.BoxGeometry(.37,.05,.14),mat(GR),0,-.02,0,K);
 // Nummernautomat
 const D=O.disp=new THREE.Group();S.add(D);D.position.set(1.25,0,HZ-.1);mesh(new THREE.CylinderGeometry(.06,.06,1,14),mat(NA),0,.5,0,D);mesh(new THREE.CylinderGeometry(.26,.3,.06,24),mat(NA),0,.03,0,D);mesh(rbox(.62,.7,.34,.12),mat(AP),0,1.2,0,D);const dt=tex(256,256,(x,w,h)=>{x.fillStyle='#fff';x.font='800 50px P';x.textAlign='center';x.fillText('Nummer',w/2,86);x.fillText('ziehen',w/2,142);x.fillStyle=NA;x.fillRect(48,190,160,16)});mesh(new THREE.PlaneGeometry(.52,.52),new THREE.MeshBasicMaterial({map:dt,transparent:true}),0,1.23,-.18,D,false).rotation.y=Math.PI;
 const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent((await(await fetch('logo.svg')).text()).replace('<svg','<svg width="200" height="200"'));await i.decode();O.logo=i;return 1}
const m4=new THREE.Matrix4(),q4=new THREE.Quaternion(),e3=new THREE.Euler(),v3=V(0,0,0),s3=V(1,1,1);
let last={};const redraw=(k,key,f)=>{if(last[k]!==key){last[k]=key;O[k].redraw(f)}};
function crowd(t,h,sit){const early=t>T.d+1.4;// h: wie voll die Halle ist, 0 bis 1
 for(let i=0;i<N;i++){const n=i+1,[x,z]=early&&n<9?[(n-4.5)*.95+(n>4?1:-1)*.35,4.3]:slot(n),u=cl((h*1.12-n/N)*9+(n<9?9:0)),w=1-u,z2=mix(62+rnd(n)*8,z,u),hop=w>0&&w<1?Math.abs(Math.sin(z2*2.6+n)):0,bob=Math.sin(t*2.1+n*1.9)*.012,s=sit*io(cl(sit*2-rnd(n+7)));
  const y=.62+bob+hop*.16-s*.22,vis=u>0?1:.0001;e3.set(-s*.12,Math.PI+(rnd(n+21)-.5)*.3+Math.sin(t*.8+n)*.09,Math.sin(t*1.4+n*2.3)*.035+(rnd(n+5)-.5)*.05*s*3);q4.setFromEuler(e3);s3.set(vis,vis,vis);v3.set(x,y,z2);m4.compose(v3,q4,s3);O.ib.setMatrixAt(i,m4);
  const f=V(0,0,.075).applyQuaternion(q4).add(v3);m4.compose(f,q4,s3);O.iF.setMatrixAt(i,m4);const qb=q4.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0,Math.PI,0)));m4.compose(V(0,0,-.075).applyQuaternion(q4).add(v3),qb,s3);O.iB.setMatrixAt(i,m4);
  for(const k of[0,1]){const sw=w>0&&w<1?Math.sin(z2*5.2+n+k*Math.PI)*.7:0;m4.compose(V((k?.14:-.14),-.38+s*.12,sw*.1).applyQuaternion(q4).add(v3),new THREE.Quaternion().setFromEuler(new THREE.Euler(sw+s*1.2,0,0)),s3);O.il.setMatrixAt(i*2+k,m4)}}
 for(const k of['ib','iF','iB','il'])O[k].instanceMatrix.needsUpdate=true}
const cam=(a,l,f)=>{C.position.set(...a);C.lookAt(...l);C.fov=f;C.updateProjectionMatrix()};
const path=(K,t)=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],k=io((t-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>mix(v,b[j+1],k))};
function world(t){
 // Zeit in der Halle
 const h=t<T.d?1:1-out(p(t,T.d+.15,1.9))*.985;const sit=io(p(t,11.4,1.2))*(1-p(t,T.d,.3));crowd(t,h,sit);
 const eve=t<T.c?.25:t<T.d?mix(.35,1,p(t,T.c,4.5)):1-io(p(t,T.d+.2,1.7));
 S.background.set('#bcd2ff').lerp(new THREE.Color('#ffb98f'),eve*.8);S.fog.color.copy(S.background);O.sun.color.set('#fff6ea').lerp(new THREE.Color('#ff9d5c'),eve);O.sun.intensity=mix(2.1,1.6,eve);O.hemi.intensity=mix(1.75,1.25,eve);
 const hr=t<T.d?mix(15.5,17.05,p(t,T.c,4)):mix(17.05,7.75,io(p(t,T.d,2)))+(t>T.f?.1:0);O.hh.rotation.z=-hr/12*2*Math.PI;O.mh.rotation.z=-hr*2*Math.PI;
 // Schild
 const lt=t-T.c;let nr=t<T.c?35:35+Math.floor(cl(lt/3.1)*5);const shut=t<T.d?out(p(t,11.0,.9)):1-io(p(t,T.d,.7));
 const dran=t>=19.75?9:8;if(shut>.6)redraw('signT','zu',sign('Für heute','geschlossen','#ffb98f'));else if(t>=T.d)redraw('signT','f'+dran,sign('Jetzt dran',''+dran));else redraw('signT',nr,sign('Jetzt dran',''+nr));
 O.shut.position.y=mix(4.62,1.42,shut);O.shut.visible=shut>.01;O.shut.children.forEach((m,i)=>m.visible=O.shut.position.y+i*.225<4.75);
 // Mensch
 const sm=t>19.7?1:0,cyc=(lt/.62)%1,work=t<10.2;const stamp=work?Math.pow(Math.max(0,Math.sin(cyc*Math.PI)),2):0;O.ar.rotation.set(-1.15-stamp*.55+(sm?.1:0),0,.18);O.al.rotation.set(work?-1.0:-1.0-2.0*io(p(t,10.3,.35))*(1-p(t,11.2,.3)),0,-.18);
 O.head.rotation.set(work?.26+Math.sin(cyc*6.28)*.03:sm?.12:-.18*io(p(t,10.3,.4)),t<T.d?-.45*io(p(t,9.9,.3))*(1-io(p(t,10.5,.3))):0,sm?Math.sin(t*3)*.05:0);const tired=t<T.d?mix(.35,1,p(t,T.c,4)):0;O.lids.forEach(l=>l.position.y=mix(.56,.4,tired));O.yawn.scale.setScalar(.001+io(p(t,10.45,.25))*(1-io(p(t,11.05,.2)))*1.4);O.smile.visible=sm||t>T.d;
 O.pile.visible=t<T.d+.6;O.cur.visible=t<T.d;
 // Du
 let y=V(0,.62,HZ),ry=Math.PI,sq=1,run=0;const again=t>=T.d+1;
 if(t>=T.f){const q=io(p(t,T.f,1.9)),[sx,sz]=[0,5.6];y.set(mix(0,sx,q),.62,mix(HZ,sz,q));run=q<1&&q>0?1:0;ry=Math.PI*1;const j=p(t,19.75,.75);if(j>0){y.z=mix(sz,1.25,io(j));y.x=mix(sx,-1.75,j);y.y=mix(.62,2.0,io(j))+Math.sin(j*Math.PI)*.9}if(j>=1)ry=Math.PI+(-Math.PI)*io(p(t,20.6,.4))}
 const front=t<T.b+1.2||(again&&t<T.f+.02);if(front)ry=Math.PI;if(t<T.b)ry=Math.PI;
 const dz=run?Math.sin(t*26):0;y.y+=Math.abs(dz)*.1+Math.sin(t*2.4)*.01-(sit*.16);O.you.position.copy(y);O.you.rotation.set(run?.22:0,ry,Math.sin(t*2)*.03+dz*.06);O.you.scale.setScalar(t>19.75?mix(1,1.7,io(p(t,19.75,.7))):C.position.y>8?1.5:1);O.yL.forEach((l,k)=>l.rotation.x=run?Math.sin(t*26+k*Math.PI)*.9:0);
 const pull=again?p(t,T.e+.15,.45):p(t,-.4,.5),num=again?9:800;redraw('tT',num,again?number(9,GR,NA):number(800,'#fff',NA));O.tk.visible=again?t>T.e+.1:t<T.d+.4;O.tk.scale.setScalar(.2+.8*back(pull));O.yA.rotation.z=again?.25*Math.sin(t*5)*(t<T.f?1:0)+.1:-.1+Math.sin(t*3)*.04;O.koffer.visible=again;
 const bl=(t*.9+.6)%2.3<.1?.1:1,look=again?{x:t<T.f?.6:0,y:.1}:t<1.5?{x:.9,y:.2}:{x:0,y:-.4};redraw('yT',[bl,look.x,look.y,again,sit>.5].join(),face(look,bl,again?1.3:-1,'#d39300'));
 O.disp.rotation.y=.25;
 // Kamera
 if(t<T.b)cam(...(k=>[[mix(-.34,-.26,k),mix(1.05,1.1,k),HZ-mix(3.35,3.6,k)],[-.29,mix(1.08,1.12,k),HZ],40])(io(p(t,0,3))));
 else if(t<T.c){const k=path([[T.b,-.26,1.1,HZ-3.4,-.27,1.12,HZ],[T.b+.75,3.1,1.7,HZ-.5,0,.8,HZ],[T.b+1.5,1.9,3.6,HZ+4.6,0,.8,HZ-2],[T.b+3,.2,13,HZ+13,0,0,HZ-14],[T.c,0,14,HZ+13.6,0,0,HZ-15]],t);cam(k.slice(0,3),k.slice(3),44)}
 else if(t<T.d){const k=path([[T.c,.5,3.0,14.2,0,4.35,0],[T.c+2.7,.1,3.0,13.2,0,4.3,0],[T.d,0,3.4,14.2,0,4.2,0]],t);cam(k.slice(0,3),k.slice(3),44)}
 else if(t<T.e)cam([0,mix(14,12.6,io(p(t,T.d,2.3))),HZ+13.6],[0,0,HZ-15],44);
 else if(t<T.f)cam([-.2,1.1,HZ-3.75+.15*p(t,T.e,2)],[-.17,1.12,HZ],40);
 else{const q=O.you.position,a=io(p(t,T.f,.6)),b=io(p(t,18.75,.95));const k=[mix(-.2,.9,a)+Math.sin(a*Math.PI)*2.0,mix(1.1,2.7,a),mix(HZ-3.3,q.z+5,a)],l=[mix(-.17,0,a),mix(1.12,1.9,a),mix(HZ,q.z-5,a)];cam([mix(k[0],0,b),mix(k[1],3.0,b),mix(k[2],13.6-.7*p(t,T.g,4.4),b)],[mix(l[0],0,b),mix(l[1],4.05,b),mix(l[2],0,b)],44)}
 const f=C.getWorldDirection(V(0,0,0)),tz=t>=T.c&&t<T.d?5:C.position.y>6?HZ-14:t<T.c||t<T.f?HZ-1:Math.max(4,O.you.position.z-3),r=C.position.y>6?26:t>=T.c&&t<T.d?10:9;O.sun.target.position.set(0,0,tz);const sd=(t<T.b+.75||(t>=T.e&&t<T.f+.3))?-1:1;O.sun.position.set(sd<0?-5:-9,sd<0?9:20,tz+sd*(sd<0?11:9));const sc=O.sun.shadow.camera;sc.left=-r;sc.right=r;sc.top=r;sc.bottom=-r;sc.far=60;sc.updateProjectionMatrix();R.render(S,C)}
function text(t,a,b,ls,y,size,col,hi){if(t<a-.01||t>b+.2)return;const f=1-p(t,b,.2);c.save();c.font=`800 ${size}px P`;c.letterSpacing=(-.045*size)+'px';c.textAlign='left';c.textBaseline='alphabetic';let k=0;ls.forEach((l,i)=>{let x=(W-c.measureText(l).width)/2;for(const w of l.split(' ')){const q=a===0?1:out((t-a-k++*.06)/.36);c.globalAlpha=q*f;c.fillStyle=hi===w?GR:col;c.fillText(w,x,y+i*size*1.04+(1-q)*40);x+=c.measureText(w+' ').width}});c.restore()}
function shade(y0,y1,a,col='11,20,55'){const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(0,Math.min(y0,y1),W,Math.abs(y1-y0))}
function draw(t){world(t);c.globalAlpha=1;c.drawImage(R.domElement,0,0);
 text(t,0,2.95,['Und du ziehst','Nummer 800.'],360,122,NA);
 if(t>T.b+.8&&t<T.c)shade(0,900,.72*io(p(t,T.b+.8,.6)));text(t,3.9,7.3,['800 Bewerbungen.','Eine Stelle.'],360,112,'#fff');
 if(t>4.6&&t<7.5){c.globalAlpha=io(p(t,4.6,.4))*(1-p(t,7.3,.2));c.fillStyle='#fff';c.font='600 32px I';c.textAlign='center';['Zahl als Beispiel. Schweiz: rund 70 % mehr Bewerbungen','pro Inserat als vor einem Jahr (JobCloud, 3. Quartal 2026)'].forEach((l,i)=>c.fillText(l,W/2,552+i*44));c.globalAlpha=1}
 text(t,7.7,10.2,['Hier liest','ein Mensch.'],350,116,'#fff');text(t,10.45,12.9,['Irgendwann','hat er genug.'],350,116,'#fff');
 if(t>=T.d&&t<T.e+.1)shade(0,800,.55*(1-p(t,T.e-.5,.6)));text(t,13.15,15.25,['Nochmal.','Diesmal früher.'],360,116,'#fff');
 text(t,15.5,17.25,['Zahlenspiel?','Ja.'],360,122,NA);
 if(t>=T.f+.3)shade(0,560,.5*io(p(t,T.f+.3,.4))*(1-p(t,18.9,.6)));text(t,17.55,20.75,['Aber es zählt','deine Nummer.'],350,116,'#fff','deine');
 text(t,21.05,99,['Unterlagen bereit,','bevor das Inserat kommt.'],345,82,'#fff');
 const b=back(p(t,22.4,.45));if(t>22.4){c.save();c.translate(W/2,1492);c.scale(b,b);c.fillStyle='#1fb04e';c.beginPath();c.roundRect(-440,-48,880,112,56);c.fill();c.fillStyle=GR;c.beginPath();c.roundRect(-440,-56,880,112,56);c.fill();c.drawImage(O.logo,-404,-36,72,72);c.fillStyle=NA;c.font='700 40px P';c.letterSpacing='-1px';c.textAlign='left';c.textBaseline='middle';c.fillText('Gleiswechsel: Link in der Bio',-308,3);c.restore()}
}
const ready=init();const shot=(t,q=.93)=>{draw(t);return cv.toDataURL('image/jpeg',q).slice(23)};
