// t181 Der Hahn: er wischt, sie dreht den Hahn zu. Zwei Räume nebeneinander.
const Z=[[0,540],[4.5,540],[5.0,215],[8.5,215],[8.95,872],[11.5,872],[11.95,205],[14.5,205],[15.0,540],[30,540]];
const T1=['Mail','Dringend','Sitzung','Noch schnell','Formular','Rückruf'];
function room(t,x0,x1,o){const w=x1-x0,s=cl(.62+w/1420,.8,1.26),fy=mix(1436,1262,ph(t,14.8,.7)),cx=(x0+x1)/2;x.save();x.beginPath();x.rect(x0,0,w,1920);x.clip();x.fillStyle=o.bg;x.fillRect(x0,0,w,1920);x.translate(cx,fy);x.scale(s,s);
 // Fliesen
 for(let i=-9;i<10;i++)for(let j=0;j<12;j++)if((i+j)%2==0){x.fillStyle=o.tile;x.fillRect(i*84,-j*84-84,84,84)}
 x.fillStyle=o.floor;x.fillRect(-900,0,1800,900);for(let i=-9;i<10;i++)line([[i*120,0],[i*190,500]],4,o.fl2);
 // Leitung
 const P=[[-222,-1500],[-222,-560]];line([[-222,0],[-222,-600],[110,-600],[110,-540]],34,o.pipe);line([[-222,0],[-222,-600],[110,-600],[110,-540]],8,o.pl);rr(78,-556,64,34,8,o.pipe);chip('Arbeit',-56,-600,30,N,W);
 // Strahl
 const f=o.flow;if(f>0){x.fillStyle=o.wa;x.beginPath();x.moveTo(110-22*f,-524);for(let i=0;i<=10;i++)x.lineTo(110-22*f+wave(i*1.7,t,-22,3*f),-524+i*42);for(let i=10;i>=0;i--)x.lineTo(110+22*f+wave(i*1.7+1,t,-22,3*f),-524+i*42);x.fill();
  for(let i=0;i<4;i++){const u=(t*1.15+i/4+o.of)%1;if(f>.5)chip(T1[(i+Math.floor(t*1.15+i/4+o.of)*3)%6],110+wave(i,t,3,10),-520+u*400,25,W,N,.9)}}
 // Wanne
 const lv=o.lv;if(f>.3)for(const q of[18,202]){x.fillStyle=o.wa;x.beginPath();x.moveTo(q-14,-112);x.quadraticCurveTo(q+(q<100?-34:34),-70,q+(q<100?-26:26)+wave(q,t,14,4),-lv);x.lineTo(q+(q<100?4:-4),-lv);x.lineTo(q+10,-112);x.fill()}
 rr(6,-112,208,104,[14,14,50,50],W);x.fillStyle=o.wa;x.fillRect(18,-112,184,16);rr(-4,-122,228,22,11,W);
 o.fig(s);
 // Wasser im Raum
 if(lv>2){x.globalAlpha=.78;x.fillStyle=o.wa;x.beginPath();x.moveTo(-700,8);for(let i=-14;i<=14;i++)x.lineTo(i*50,-lv+wave(i*.8,t,3.4,Math.min(9,lv*.2)));x.lineTo(700,8);x.fill();x.globalAlpha=1;
  const n=Math.min(6,Math.floor(lv/20));for(let i=0;i<n;i++){const X=((i*131+t*20+900)%760)-380;x.save();x.translate(X,-lv+wave(i,t,3,7)+2);x.rotate(wave(i*2,t,2,.12));chip(T1[(i*5)%6],0,0,25,i%3?W:YE,N);x.restore()}
  if(lv>90)duck(((t*62)%640)-330,-lv-14+wave(0,t,3.4,8),1.05,wave(1,t,3,.1))}
 if(o.top)o.top(s);
 x.restore();return{X:v=>cx+v*s,Y:v=>fy+v*s,s}}
const wheel=(a,ro,cc)=>{x.save();x.translate(-222,-232);x.rotate(ro);disc(0,0,46,cc);disc(0,0,28,N);for(let i=0;i<3;i++){x.rotate(Math.PI/3);line([[-38,0],[38,0]],11,cc)}disc(0,0,12,W);x.restore()};
const mop=(h,fx,cc)=>{const tp=[mix(fx,h[0],1.5),mix(-10,h[1],1.5)];line([[fx,-14],tp],11,'#8A5A2B');for(let i=-3;i<4;i++)line([[fx+i*8,-24],[fx+i*13,-2]],13,cc)};
function frame(t){const z=kf(Z,t)[1];x.globalAlpha=1;
 const lvA=t<5?mix(12,44,t/5):t<11.3?mix(44,206,cl((t-5)/6)):t<17.4?206:mix(206,150,(t-17.4)/2),turn=ph(t,7.1,1.35),lvB=t<8.3?mix(12,42,t/8.3):mix(42,0,E((t-8.3)/3));
 const hurry=t<4?1.4:t<11.3?3.2:0,mA=Math.sin((t<4?t*1.4:4*1.4+(t-4)*3.2)*3),fix=ph(t,16.9,.5),tuA=ph(t,17.3,1.6);
 const ra=room(t,0,z,{bg:PK,tile:'#FF76B0',floor:'#C92C74',fl2:'#B3205F',pipe:'#7A1247',pl:'#A93470',wa:'#2AA8FF',flow:1-tuA,lv:lvA,of:.1,fig:()=>{wheel(0,tuA*7,tuA>.6?G:YE);
   const X=mix(-96,-120,fix),sw=t<11.3?mA:0,fx=X+92+sw*58;x.save();if(fix>.5){x.translate(X*2,0);x.scale(-1,1)}
   man({x:X,lean:14+sw*8,hands:fix>.5?[[X+100,-226],[X+90,-206]]:[[X+58+sw*26,-128],[X+44+sw*18,-96]],tired:t>11.2&&t<17?.35:0,brow:t>5&&fix<.5?4:0,mouth:fix>.5?8:t>5?-7:5,talk:(t>2.7&&t<4)||(t>10&&t<11.2),sweat:t>7&&t<16,hc:N,body:BL,arm:'#5674FF',arm2:'#1E37C4',legs:N,shoe:W,skin:A,back:0,front:fix>.5?0:h=>mop(h,fx,YE)},t);x.restore()}});
 const go=ph(t,3.0,.5),out=ph(t,12.3,1.6),bye=t>11.9;
 const rb=room(t,z,1080,{bg:TU,tile:'#2BD0BF',floor:'#0B8074',fl2:'#0A6F65',pipe:'#075C54',pl:'#1B8F83',wa:'#2AA8FF',flow:1-turn,lv:lvB,of:.55,fig:()=>{wheel(0,turn*9,turn>.97?G:YE);
   if(t<2.75){const m=Math.sin(t*4.2+1),fx=-96+92+m*58;man({x:-96,lean:14+m*8,hands:[[-38+m*26,-128],[-52+m*18,-96]],mouth:5,hair:2,hc:'#3B1E12',body:YE,arm:'#FFD976',arm2:'#E0A714',legs:VI,shoe:W,skin:B,front:h=>mop(h,fx,PK)},t)}
   else{line([[238,0],[196,-250]],11,'#8A5A2B');for(let i=-3;i<4;i++)line([[196+i*8,-250],[190+i*13,-276]],13,PK);const X=mix(-96,-104,go),f=bye?1:-1,XX=bye?mix(-104,420,out):X,st=bye?Math.sin(t*13)*26*(out<1?1:0):0,w=turn>0&&turn<1?Math.sin(t*16)*20:0;
    x.save();x.translate(XX,0);x.scale(f,1);man({x:0,lean:bye?6:4,f:[[-30+st,-7],[30-st,-7]],hands:bye?[[30+Math.sin(t*12)*14,-268],[-50,-100]]:t>4.9&&t<6.9?[[62,-196],[-20,-96]]:t>6.9?[[92+w*.4,-228+w],[86-w*.4,-206-w]]:[[40,-110],[-20,-96]],b1:bye?-1:1,mouth:turn>.9?14:5,talk:t>5&&t<6.8,hair:2,hc:'#3B1E12',body:YE,arm:'#FFD976',arm2:'#E0A714',legs:VI,shoe:W,skin:B},t);x.restore()}},
   top:()=>{if(turn>=1&&t<16){const u=(t*.8)%1;x.fillStyle='#2AA8FF';x.beginPath();x.ellipse(110,-520+u*u*400,6,10,0,0,7);x.fill()}}});
 if(t>2.6&&t<15)x.fillStyle=N,x.fillRect(z-6,0,12,1920);else x.fillStyle=N,x.fillRect(z-6,470,12,1450);
 const h1=Math.round(t<2.6?t*1.2:t<11.3?mix(3,47,Math.pow((t-2.6)/8.7,1.35)):47),h2=Math.min(4,Math.round(t*.7));const ca=(v)=>cl((v-330)/120);
 const cy=t<2.7?560:t>14.8?530:400,fA=z/540,fB=(1080-z)/540;
 counter(z/2,cy,String(h1),'Überstunden',lvA>95?'Nasse':'Feuchte','Füsse',mix(.66,1.15,cl(fA-1)),N,N,0,ca(z)*(t>14.7&&t<15.1?0:1));
 counter((z+1080)/2,cy,String(h2),'Überstunden',t>8.4?'Trockene':'Feuchte','Füsse',mix(.66,1.15,cl(fB-1)),N,N,0,ca(1080-z));
 bubble('Hilfst du\nnicht?',240,930,ra.X(-50),ra.Y(-280),env(t,2.7,4.3),N,W,42);
 bubble('«Was davon muss\nheute fertig sein?»',650,720,rb.X(-130),rb.Y(-285),env(t,5.0,6.95),W,N,52);
 bubble('Gleich fertig!',430,800,ra.X(-40),ra.Y(-290),env(t,9.9,11.3),W,N,52);
 bubble('Schönen Feierabend!',650,790,rb.X(mix(-104,420,out)),rb.Y(-290),env(t,12.2,13.6),N,W,48);
 if(t<2.65)two(['Wer hat zuerst','Feierabend?'],345,108,t+1,0,2.45,N);
 if(t>15&&t<17)two(['Er wischt schneller.','Sie dreht den Hahn zu.'],330,84,t,15,16.8,N);
 if(t>17)two(['Frag heute: «Was davon','muss heute fertig sein?»'],330,80,t,17,99,N);button(t,17.5)}
window.frame=frame;start();
