// Das Glas: Beurteilung eines Goldfischs. 22.4 s
const END=22.4,BY=.98;
function fish(par,col='#ff7a1a',s=1){const g=grp(par);g.scale.setScalar(s);const b=grp(g);const m=mat(col,{roughness:.45}),f=mat('#ffb35c',{roughness:.5,side:2,emissive:'#ff9a3c',emissiveIntensity:.3});const bg=sph(.2,48),pa=bg.attributes.position,ca=new Float32Array(pa.count*3),c1=new THREE.Color(col),c2=new THREE.Color('#ffe3b0');for(let i=0;i<pa.count;i++){const k=io(cl((pa.getY(i)+.05)/-.09+.0));const q=c1.clone().lerp(c2,k);ca.set([q.r,q.g,q.b],i*3)}bg.setAttribute('color',new THREE.BufferAttribute(ca,3));const bd=mesh(bg,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.45,emissive:col,emissiveIntensity:.22}),0,0,0,b);bd.scale.set(1.45,1,.78);
 const fin=(pts)=>{const h=new THREE.Shape();h.moveTo(...pts[0]);h.quadraticCurveTo(...pts[1]);h.quadraticCurveTo(...pts[2]);h.quadraticCurveTo(...pts[3]);return new THREE.ShapeGeometry(h,10)};
 g.tail=grp(g,-.25,0,0);mesh(fin([[0,0],[-.12,.3,-.34,.26],[-.2,.02,-.34,-.26],[-.12,-.3,0,0]]),f,0,0,0,g.tail,false);
 mesh(fin([[.12,.1],[.02,.4,-.18,.3],[-.1,.2,-.16,.1],[0,.1,.12,.1]]),f,0,.04,0,b,false);g.pf=[-1,1].map(k=>{const q=grp(g,.05,-.06,k*.14);mesh(fin([[0,0],[-.1,.06,-.22,-.04],[-.18,-.16,-.06,-.12],[0,-.08,0,0]]),f,0,0,0,q,false);q.rotation.y=k*-.7;q.k=k;return q});
 g.ey=[-1,1].map(k=>{const e=grp(b,.19,.05,k*.115);mesh(sph(.068,20),flat('#fff'),0,0,0,e,false);const u=mesh(sph(.04,16),flat(NA),.034,.004,k*.034,e,false);mesh(sph(.013,10),flat('#fff'),.066,.02,k*.052,e,false);return e});
 mesh(new THREE.TorusGeometry(.03,.013,8,14),mat('#e0560a'),.288,-.03,0,b,false).rotation.y=Math.PI/2;g.b=b;g.wig=(t,k=1)=>{g.tail.rotation.y=Math.sin(t*11*k)*.55;b.rotation.y=Math.sin(t*11*k+1)*.07;g.pf.forEach(q=>q.rotation.x=Math.sin(t*9+q.k)*.35)};return g}
const fres=(col,a,b,pw)=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{c:{value:new THREE.Color(col)}},vertexShader:'varying vec3 n,v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',fragmentShader:`uniform vec3 c;varying vec3 n,v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),${pw});gl_FragColor=vec4(c,${a}+${b}*f);}`});
const sticky=(l,col)=>tex(300,300,(x,w,h)=>{x.fillStyle=col;x.fillRect(0,0,w,h);x.fillStyle='rgba(0,0,0,.07)';x.fillRect(0,0,w,44);x.fillStyle=NA;x.textAlign='center';x.textBaseline='middle';x.font='800 64px P';l.forEach((q,i)=>x.fillText(q,w/2,h*.57+(i-(l.length-1)/2)*68))});
const ready=(async()=>{await start('#8fd3ff',40);
 const Q=O.room=grp();const wall=mat('#7fd8c4');
 for(const [w,h,x,y] of[[6,14,-5.1,4],[6,14,5.1,4],[4.3,3.6,0,-.3],[4.3,5,0,8.1]])mesh(box(w,h,.4),wall,x,y,-3.2,Q);
 for(const [w,h,x,y] of[[.22,4.3,-2.1,3.55],[.22,4.3,2.1,3.55],[4.6,.26,0,1.55],[4.6,.22,0,5.6]])mesh(rbox(w,h,.62,.06),mat('#fff'),x,y,-3.1,Q);
 mesh(rbox(9,.34,3.4,.12),mat(YE),0,-.17,0,Q);mesh(box(9,4,.3),mat('#f0ae1c'),0,-2.3,-.9,Q);
 // Glas
 const B=O.bowl=grp(Q,0,BY,0);mesh(cyl(.56,.62,.07,40),mat('#dff3ff',{transparent:true,opacity:.75}),0,-.94,0,B);
 O.wat=mesh(new THREE.SphereGeometry(.955,48,32,0,7,.86,2.0),new THREE.MeshStandardMaterial({color:'#37b6f0',transparent:true,opacity:.15,depthWrite:false,roughness:.2}),0,0,0,B,false);O.wat.renderOrder=3;O.top=mesh(new THREE.CircleGeometry(.722,48),new THREE.MeshStandardMaterial({color:'#b8ecff',transparent:true,opacity:.55,depthWrite:false,side:2}),0,.625,0,B,false);O.top.rotation.x=-Math.PI/2;O.top.renderOrder=4;
 const gl=mesh(new THREE.SphereGeometry(1,56,40,0,7,.6,2.35),fres('#ffffff',.05,.85,2.6),0,0,0,B,false);gl.renderOrder=6;const rim=mesh(new THREE.TorusGeometry(.565,.035,12,56),mat('#ffffff',{transparent:true,opacity:.85}),0,.825,0,B,false);rim.rotation.x=Math.PI/2;rim.renderOrder=7;
 const hl=mesh(new THREE.TorusGeometry(.82,.022,8,30,.8),flat('#fff',{transparent:true,opacity:.8}),0,.06,.52,B,false);hl.rotation.z=2.2;hl.renderOrder=8;
 for(let i=0;i<46;i++)mesh(sph(.05+rnd(i)*.04,8),mat(['#ff8fb1','#fff','#8ea2ff','#ffe08a'][i%4]),(rnd(i+5)-.5)*1.05,-.83+rnd(i+8)*.09,(rnd(i+15)-.5)*1.05,B,false);
 const pl=[];for(let i=0;i<3;i++){const s=mesh(new THREE.ConeGeometry(.05,.62+i*.12,7),mat('#2fae74'),-.52+i*.12,-.5+i*.05,-.34,B,false);pl.push(s)}O.pl=pl;
 O.st=[[['im','Kreis'],'#ffe36b',-.31,-.4],[['nicht','vorwärts'],'#ffb3c6',.33,-.44]].map(([l,k,x,y])=>{const d=V(x,y,Math.sqrt(1.03*1.03-x*x-y*y)),q=mesh(new THREE.PlaneGeometry(.46,.46),new THREE.MeshStandardMaterial({map:sticky(l,k),side:2,roughness:.8}),d.x,d.y,d.z,B,false);q.lookAt(B.localToWorld(d.clone().multiplyScalar(3)));q.home=d;q.rot=q.quaternion.clone();q.renderOrder=9;return q});
 // Klemmbrett, Tasse, Pflanze
 const K=grp(Q,1.75,.98,-.55);K.rotation.set(-.24,-.3,0);mesh(rbox(1.35,1.9,.07,.08),mat('#b2743f'),0,0,0,K);mesh(new THREE.PlaneGeometry(1.15,1.6),new THREE.MeshStandardMaterial({map:tex(460,640,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle=NA;x.font='800 58px P';x.fillText('Beurteilung',44,100);['Tempo','Richtung','Haltung'].forEach((q,i)=>{x.font='600 40px I';x.fillStyle=NA;x.fillText(q,44,210+i*120);for(let j=0;j<5;j++){x.fillStyle=j<1?'#ff7a59':'#d9e1f7';x.beginPath();x.arc(60+j*62,250+i*120,20,0,7);x.fill()}})}),roughness:.8}),0,-.06,.045,K,false);mesh(rbox(.5,.16,.12,.04),mat('#8ea2ff'),0,.9,.05,K);
 mesh(cyl(.26,.23,.5),mat('#ff7a59'),-1.75,.25,.35,Q);mesh(new THREE.TorusGeometry(.14,.04,8,20),mat('#ff7a59'),-2.02,.26,.35,Q);
 // See und Berge
 const L=O.lake=grp();mesh(new THREE.PlaneGeometry(160,120),mat('#1f9fe0',{roughness:.3}),0,-1.2,-66,L,false).rotation.x=-Math.PI/2;O.gl=[];for(let i=0;i<40;i++){const q=mesh(new THREE.PlaneGeometry(1+rnd(i)*2.4,.07),flat('#bfeaff',{transparent:true,opacity:.7}),(rnd(i+3)-.5)*34,-1.17,-9-rnd(i+7)*40,L,false);q.rotation.x=-Math.PI/2;O.gl.push(q)}
 for(const [x,z,r,h,k] of[[-16,-62,17,12,'#5c73d6'],[5,-70,22,15.5,'#4a5fc4'],[27,-60,16,10,'#6d86e4']]){mesh(new THREE.ConeGeometry(r,h,6),mat(k,{flatShading:true}),x,h/2-1.6,z,L,false);mesh(new THREE.ConeGeometry(r*.3,h*.3,6),mat('#fff',{flatShading:true}),x,h*.85-1.55,z,L,false)}
 for(let i=0;i<4;i++){const g=grp(L,-9+i*7.5,7.2+rnd(i)*2,-50);for(const [a,b,r] of[[-1.2,0,.9],[0,.4,1.3],[1.3,0,1]])mesh(sph(r*1.3,14),flat('#fff'),a*1.4,b,0,g,false)}
 // Unter Wasser, weit weg
 const U=O.uw=grp(S,200,0,0);mesh(new THREE.PlaneGeometry(80,40),mat('#f1d9a4'),0,-3.4,-6,U,false).rotation.x=-Math.PI/2;O.weed=[];for(let i=0;i<34;i++){const x=-22+i*1.35+rnd(i),z=-1.5-rnd(i+4)*7,h=.9+rnd(i+9)*2;const q=mesh(new THREE.ConeGeometry(.14,h,7),mat(['#24a577','#36c98f','#ff7fa3','#8a6bff'][i%4]),x,-3.4+h/2,z,U,false);O.weed.push(q);if(i%3==0)mesh(sph(.3+rnd(i)*.5,10),mat('#8fa3d8',{flatShading:true}),x+.7,-3.3,z+.4,U,false)}
 O.rays=[];for(let i=0;i<7;i++){const q=mesh(new THREE.PlaneGeometry(.9+rnd(i)*1.4,16),flat('#d7f6ff',{transparent:true,opacity:.16,depthWrite:false,side:2}),-14+i*4.4,2,-4-rnd(i)*3,U,false);q.rotation.z=.36;O.rays.push(q)}
 O.bub=[];for(let i=0;i<60;i++)O.bub.push(mesh(sph(.03+rnd(i)*.05,10),flat('#fff',{transparent:true,opacity:.75}),0,0,0,S,false));
 O.fr=[];for(let i=0;i<13;i++)O.fr.push(fish(U,['#ffc93c','#ff6f91','#8ea2ff','#35d6a6'][i%4],.75+rnd(i)*.35));
 O.drops=[];for(let i=0;i<30;i++)O.drops.push(mesh(sph(.03+rnd(i)*.035,8),flat('#8fdcff'),0,0,0,S,false));
 O.f=fish(S);return 1})();
const J=12.6,SP=14.0;// Absprung, Wasser
function world(t){const under=t>=SP+.12&&t<17.9;O.room.visible=!under;O.lake.visible=!under;O.uw.visible=under;S.background.set(under?'#1489cf':'#8fd3ff');S.fog=under?new THREE.Fog('#1489cf',6,24):null;O.hemi.intensity=under?1.9:1.75;const F=O.f;F.visible=true;F.scale.setScalar(1.25);let v=1;
 O.pl.forEach((q,i)=>q.rotation.z=Math.sin(t*1.6+i)*.12);O.gl.forEach((q,i)=>q.position.x+=0);
 // Zettel
 O.st.forEach((q,i)=>{const a=[1.5,4.75][i],k=p(t,a,.16);q.visible=t>a;q.position.copy(q.home).multiplyScalar(1+(1-k)*.9);q.quaternion.copy(q.rot);const d=p(t,J+.05+i*.12,.8);if(d>0){q.position.y-=d*d*1.6;q.position.z+=d*.35;q.rotateX(d*2.4);if(q.position.y<-.95+.03)q.position.y=-.93}});
 if(!under){const inB=t<J;let x,y,z,ry,rz=0;
  const cir=u=>{const a=u*2.5;return [Math.cos(a)*.47,.0+Math.sin(u*1.7)*.12,Math.sin(a)*.47,-a-Math.PI/2]};
  if(t<3.75){[x,y,z,ry]=cir(t)}
  else if(t<6.6){// gegen das Glas
   const b=[4.4,5.55];const s=t<5.0?0:1,u=t-(s?5.0:3.75),hit=s?.55:.65,go=cl(u/hit),bk=io(p(u,hit,.45));const k=go<1?Math.pow(go,1.7):1-bk*.8;x=mix(-.35,.52,k);y=.05;z=.42;ry=0;const sq=u>hit&&u<hit+.16?1-Math.sin((u-hit)/.16*Math.PI)*.35:1;F.scale.set(1.25*sq,1.25*(2-sq),1.25);v=1.4}
  else if(t<11.7){[x,y,z,ry]=cir(t);const s=io(p(t,6.6,.4));x=mix(-.35,x,s);z=mix(.42,z,s)}
  else{const c0=cir(11.7),k=io(p(t,11.7,.35));x=mix(c0[0],0,k);z=mix(c0[2],.1,k);y=mix(c0[1],-.45,io(p(t,11.95,.45)));ry=mix(c0[3]%(2*Math.PI),Math.PI/2-2*Math.PI*Math.round((Math.PI/2-c0[3]%(2*Math.PI))/(2*Math.PI))*-1,0);ry=Math.PI/2;rz=.5*io(p(t,11.95,.4));v=2.2}
  let px=x,py=BY+y,pz=z;
  if(t>=J&&t<SP+.2){const k=p(t,J,SP-J),e=k<.5?mix(0,.46,out(k*2)):mix(.46,1,Math.pow((k-.5)*2,1.6));px=0;pz=mix(.1,-13,e);py=mix(BY-.45,-1.2,k)+Math.sin(Math.PI*Math.pow(k,.82))*4.3;ry=Math.PI/2;rz=mix(1.1,-1.0,k);v=2.4;F.scale.setScalar(mix(1.25,3.2,k))}
  if(t>=17.9){const u=(t-18.5)%2.1,k=cl(u/1.05);F.visible=t>18.5&&u<1.05;px=mix(-1.7,1.5,k);pz=-17;py=-1.3+Math.sin(k*Math.PI)*5.6;ry=0;rz=mix(1,-1,k);F.scale.setScalar(3.4);v=2}
  F.position.set(px,py,pz);F.rotation.set(0,ry,rz,'YZX');O.top.position.y=.625+(t>J?-.05+Math.sin((t-J)*14)*.05*Math.exp(-(t-J)*2):Math.sin(t*3)*.006)}
 else{const u=t-SP;const x=200-7+u*u*.35+u*3.4,dive=Math.exp(-u*2.2);F.scale.setScalar(1.7);F.position.set(x,dive*2.2+Math.sin(t*2.2)*.12,0);F.rotation.set(0,0,-dive*.9+Math.sin(t*2.2+1)*.06);v=1.9;
  O.fr.forEach((q,i)=>{const s=1.9+rnd(i)*1.2;q.position.set(-11+i*1.15+u*s+rnd(i+2),-1.7+rnd(i+6)*4.3,-1.8-rnd(i+11)*4);q.wig(t+i,1);q.rotation.z=Math.sin(t*1.5+i)*.08});O.weed.forEach((q,i)=>q.rotation.z=Math.sin(t*1.3+i)*.16);O.rays.forEach((q,i)=>q.material.opacity=.1+.09*Math.sin(t*1.2+i*2)**2)}
 F.wig(t,v);
 O.bub.forEach((b,i)=>{b.visible=false;if(under){const s=SP+i*.055,q=t-s;if(q>0&&q<2.2){const u=s-SP,x=200-7+u*u*.35+u*3.4;b.visible=true;b.position.set(x-.5+(rnd(i)-.5)*.4,Math.exp(-u*2.2)*2.2+q*(.9+rnd(i+3)*.8)+(rnd(i+5)-.5)*.3,(rnd(i+9)-.5)*.5)}}else if(t<J&&i<9){const q=((t*.55+i/9)%1);b.visible=true;b.position.set(.38+Math.sin(q*9+i)*.05,BY-.75+q*1.3,-.3+(i%3)*.08);b.scale.setScalar(.6)}});if(under)O.bub.forEach(b=>b.scale.setScalar(1));
 O.drops.forEach((d,i)=>{d.visible=false;const q=t-J;if(q>0&&q<.9){const a=rnd(i)*6.28,s=.4+rnd(i+4)*1;d.visible=true;d.scale.setScalar(1);d.position.set(Math.cos(a)*s*q*1.2,BY+.65+(2.2+rnd(i+8)*2)*q-5.5*q*q,Math.sin(a)*s*q*1.2);if(d.position.y<.03)d.visible=false}for(const s of[SP,19.55,21.65]){const w=t-s;if(w>0&&w<.7&&!under){const a=rnd(i)*6.28;d.visible=true;d.scale.setScalar(5);d.position.set((s==SP?0:1.5)+Math.cos(a)*w*2.2,-1.2+(4+rnd(i)*3)*w-10*w*w,(s==SP?-13:-17)+Math.sin(a)*w*2)}}});
 const pn=.36*io(p(t,3.55,.6))*(1-io(p(t,5.9,.5)));if(t<6.4)cam([Math.sin(t*.5)*.05+pn,1.1,3.25-.15*p(t,0,6.4)],[pn,1.1,0],38);
 else if(t<J+.1)fly([[6.4,Math.sin(3.2)*.05,1.1,3.1,0,1.1,0,38],[8.4,.25,2.15,8.6,.12,2.0,0,40],[J+.1,.1,2.2,7.9,.05,2.15,0,40]],t);
 else if(!under&&t<17.9)fly([[J+.1,.1,2.2,7.9,.05,2.15,0,40],[SP,0,3.2,2.6,0,2.3,-8,46],[SP+.3,0,3.2,2.4,0,2.0,-8,46]],t);
 else if(under){const x=O.f.position.x;cam([x+.35,.35,8.6],[x+.35,.55,0],42)}
 else cam([.15,2.2,7.9-.25*p(t,17.9,4.5)],[.05,2.15,0],40);
 if(under)sun(O.f.position.x-3,12,6,O.f.position.x,0,0,9);else sun(-4,9,7,0,1,-1,6);R.render(S,C)}
function draw(t){world(t);c.globalAlpha=1;c.drawImage(R.domElement,0,0);const L=t<6.4;
 if(L)shade(0,640,.55);text(t,0,3.5,['Beurteilung 2026:','«Schwimmt nur','im Kreis.»'],300,104,'#fff');text(t,3.75,6.3,['«Kommt nicht','vorwärts.»'],340,112,'#fff');
 const u2=t>=6.4&&t<14.1;if(u2)shade(0,560,.0);text(t,7.0,9.0,['Ach so.'],330,130,NA);text(t,9.2,12.0,['Das Glas','ist rund.'],310,124,NA);
 text(t,14.5,17.75,['Selber Fisch.','Anderes Wasser.'],340,112,'#fff');text(t,18.1,99,['Liegt es an dir?','Oder am Glas?'],310,112,NA);button(t,19.6)}
