// Normalbetrieb: zwei unter einem Berg Pakete. Zurückspulen: vorher waren es acht.
function createFilm(THREE,W,H,canvas){const DUR=12.6,w=world(THREE,W,H,canvas,HI),{M,C,add,rg,person}=w;
const cH=C(HI),cG=C(G),cW=C(WH),cGr=C(GR);
const load=new THREE.Group();w.s.add(load);const pal=add(rg(6.3,.2,2.1,.06),M(G),0,0,0,load);
// b,h,t,x,y,z,Ziel x,y,z
const B=[[1.85,1.2,1.8,0,.2,0,0,0,0,WH],[1.85,1.2,1.8,-1.9,.2,0,-3.1,0,-3,AP],[1.85,1.2,1.8,1.9,.2,0,3.1,0,-3,G],[1.75,1.0,1.7,-1.75,1.4,0,-3.1,1.2,-3,WH],[1.75,1.0,1.7,.05,1.4,0,3.1,1.2,-3,AP],[1.75,1.0,1.7,1.85,1.4,0,3.1,2.2,-3,WH],[2.0,1.1,1.6,-.95,2.4,0,-1.6,0,-3.4,G],[2.0,1.1,1.6,1.1,2.4,0,1.6,0,-3.4,WH],[1.5,.9,1.5,-.75,3.5,0,-3.1,2.2,-3,AP],[1.5,.9,1.5,.8,3.5,0,1.6,1.1,-3.4,AP],[1.7,.9,1.5,0,4.4,0,-1.6,1.1,-3.4,WH],[2.8,1.4,1.9,.1,5.3,0,0,0,-4.4,SO]];
const box=B.map(b=>{const g=new THREE.Group();w.s.add(g);const m=M(b[9]),tm=M(b[9]==WH?MU:WH);add(rg(b[0],b[1],b[2],.05),m,0,0,0,g);add(rg(.28,b[1]+.02,b[2]+.02,.05),tm,0,-.01,0,g);return{g,m,tm}});
const P=[...Array(8)].map((_,i)=>person(i==0||i==7?SO:WH,WH,i%2?RA:IN,RA));
const X=[-2.55,-1.1,.35,1.8,-1.8,-.35,1.1,2.55],stay=i=>i==0||i==7,LV={3:.3,4:.52,6:.74,1:.96,2:1.18,5:1.4},DI={3:1,4:-1,6:1,1:-1,2:1,5:-1};
const LAND=2.6;const PA=[[0,2.25,['Normalbetrieb.'],G],[2.4,4.95,['Vorher','waren wir acht.'],G],[4.98,7.35,['Die Arbeit blieb.'],G],[7.5,10.05,['«Was hat','heute Vorrang?»'],WH],[10.15,12.7,['Frag das','heute.'],WH]];
const tau=t=>t<2.25?2.34+t*.88:t<2.95?mix(4.32,0,io(t,2.25,2.95)):t<4.55?0:Math.min(4.2,t-4.55);
const v=new THREE.Vector3();
function draw(t){const u=tau(t),nt=io(t,7.32,7.6),dd=u-LAND;w.bg.copy(cH).lerp(cG,nt);w.shM.opacity=.2+.25*nt;pal.material.color.copy(cG).lerp(C(IN),nt);
 let gone=0;for(const k in LV)gone+=io(u,LV[k],LV[k]+.22)/6;const free=t>7.5?back((t-7.75)/.5,2):0;
 let q=(.12*gone+.42*Math.pow(gone,3)+(dd>0?.42*back(dd/.18,2.6):0))*(1-free);const hard=gone*(1-clamp(free));
 const strain=wob(t,34)*.02*hard;const LY=2.5*(1-.42*q)+strain;const tilt=(wob(t,4.4,1)*.035*hard)+(dd>0?boing(dd,5,17)*.05:0)*(1-clamp(free))+Object.keys(LV).reduce((a,k)=>a+DI[k]*-.03*boing(u-LV[k],5,12),0);
 load.position.set(0,LY,0);load.rotation.z=tilt;const pz=1-io(t,7.6,8.0);load.scale.set(Math.max(.01,pz),1,Math.max(.01,pz));load.visible=pz>.02;load.updateMatrixWorld();const m4=new THREE.Matrix4().makeRotationZ(tilt).setPosition(0,LY,0);
 box.forEach((b,i)=>{const p=B[i],last=i==11;b.g.visible=true;const wb=wob(t,3.4,i*.0)*.012*hard*p[4]*p[4]*.35;v.set(p[3]+wb,p[4],p[5]).applyMatrix4(m4);let x=v.x,y=v.y,z=v.z,rz=tilt+(last?.04:0);
  if(last){if(dd<0){y+=Math.min(14,34*dd*dd+7*-dd);rz+=dd*.7;b.g.visible=u>1.9}}else if(dd>0)y-=.0;
  let sc=1;if(i){const a=7.5+(11-i)*.05,e=io(t,a,a+.5);if(e>0){x=mix(x,p[6],e);y=mix(y,p[7],e)+Math.sin(Math.PI*e)*1.6;z=mix(z,p[8],e);rz=rz*(1-e)+(p[6]>0?-1:1)*Math.sin(Math.PI*e)*.6}if(last&&t>7.5){const e2=io(t,7.5,8);y=mix(y,-3,0)+e2*0;sc=1-io(t,7.6,7.95);b.g.visible=sc>.02}}
  else{const g=back((t-8.25)/.35,2)*(t>8.25?1:0),k=clamp((t-8.25)/.12);sc=1+.35*g;b.m.color.copy(cW).lerp(cGr,k);b.m.emissive.copy(cGr);b.m.emissiveIntensity=.25*k;if(t>7.5){y=2.52+.18*Math.sin(Math.PI*clamp((t-8.25)/.4))+Math.abs(Math.sin((t-10.2)*5))*.12*io(t,10.2,10.5);rz=0;x=0}}
  b.g.scale.setScalar(Math.max(.01,sc));b.g.position.set(x,y,z);b.g.rotation.z=rz});
 P.forEach((p,i)=>{const z=i<4?.7:-.6;let x=X[i],zz=z,vis=true,run=0,car=1,mood=1,Q=q;
  if(!stay(i)){const d=u-LV[i];if(d>0){x+=DI[i]*(1.2*d+9*d*d);zz+=(i<4?1.2:-.5)*clamp(d*3);run=1;car=0;Q=0;mood=2;p.g.rotation.y=DI[i]*1.25*clamp(d*8)}else p.g.rotation.y=0;vis=Math.abs(x)<9&&t<7.4}
  else{const sg=i==0?-1:1;x=mix(sg*2.55,sg*1.5,io(gone,.2,1));x=mix(x,sg*.95,clamp(free));zz=mix(z,.2,io(gone,.2,1));mood=free>.5?1:gone>.5?(dd>-.45&&dd<.5?2:0):1;p.g.rotation.y=0;x+=wob(t,37,i)*.018*hard}
  p.g.visible=vis;const hop=free>.5?Math.abs(Math.sin((t-10.2)*5))*.12*io(t,10.2,10.5):0;p.g.position.set(x,(run?Math.abs(Math.sin(t*13+i))*.12:0)+hop,zz);p.g.scale.set(1+.28*Q,1-.42*Q,1+.28*Q);p.mood(mood);p.walk(t,run,i);
  p.arm.forEach((a,k)=>{const s=k?1:-1;a.rotation.set(0,0,car?s*2.75:s*(2.2+.5*Math.sin(t*22+k)));a.scale.y=car?1.25:1})});
 const hit=boing(dd,6,38)*(t<7.4?1:0);w.dust(t<2.25?dd:t<7.4&&t>4.55?dd:-1,2.6);
 const zin=t<2.25?1-.05*io(t,.35,2.2):1;w.look(mix(34.5*zin,31,nt),mix(4.3,3.6,nt),mix(-.16,.14,clamp(t/7.4)),.1,mix(-10,40,nt),[hit*16,hit*34]);w.go();w.rew(t,2.25,2.95,G);w.text(t,PA,10.75)}
return{draw,DUR,fast:t=>(t>2.22&&t<2.98)||(t<.75)||(t>4.8&&t<7.5)}}
