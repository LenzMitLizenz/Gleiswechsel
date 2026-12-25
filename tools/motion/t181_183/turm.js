// t183 Der Zeh im Wasser: er überlegt auf dem Turm, sie testet das Wasser. Eine hohe Welt, die Kamera fährt.
const CAM=[[0,540,-608,.72],[2.5,540,-608,.72],[3.0,330,-1050,1.42],[6.7,330,-1050,1.42],[7.2,770,-250,1.5],[10.0,770,-250,1.5],[10.5,330,-1080,1.3],[12.6,330,-1080,1.3],[13.1,640,-190,1.35],[15.0,560,-190,1.35],[15.5,540,-535,.72],[30,540,-535,.72]];
const TH=[['Was, wenn es kalt ist?',3.1,470,676],['Zuerst noch ein Kurs.',4.0,640,596],['Und wenn mich jemand sieht?',4.9,500,516],['Vielleicht nächstes Jahr.',5.7,600,436]];
function frame(t){x.globalAlpha=1;const g=x.createLinearGradient(0,0,0,1500);g.addColorStop(0,'#FF8A3D');g.addColorStop(1,'#FFD84D');x.fillStyle=g;x.fillRect(0,0,1080,1920);
 const[,cx,cy,s]=kf(CAM,t),X=v=>540+(v-cx)*s,Y=v=>900+(v-cy)*s;x.save();x.translate(540,900);x.scale(s,s);x.translate(-cx,-cy);
 // Sonnenstrahlen
 x.save();x.translate(850,-1050);x.rotate(t*.05);for(let i=0;i<14;i++){x.rotate(Math.PI/7);x.fillStyle='rgba(255,255,255,.13)';x.beginPath();x.moveTo(0,0);x.lineTo(-120,1900);x.lineTo(120,1900);x.fill()}x.restore();disc(850,-1050,104,CR);
 // Palmen, Schirme
 for(const[a,h,c1]of[[640,380,'#0E9385'],[985,300,'#0E9385'],[30,330,'#0E9385']]){line([[a,20],[a+16,-h]],20,'#B4541A');for(let i=0;i<6;i++){const q=-.35-i*.5+wave(i,t,1.6,.05);x.lineWidth=26;x.strokeStyle=i%2?c1:TU;x.lineCap='round';x.beginPath();x.moveTo(a+16,-h);x.quadraticCurveTo(a+16+Math.cos(q)*90,-h+Math.sin(q)*90-20,a+16+Math.cos(q)*140,-h+Math.sin(q)*60+46);x.stroke()}}
 // Beckenrand
 x.fillStyle=PK;x.fillRect(-900,-26,1500-600,200);
 // Turm
 const top=-900;for(const q of[110,300])line([[q,10],[q,top+20]],26,VI);for(let i=0;i<15;i++)line([[110,-40-i*58],[300,-40-i*58]],10,'#8E6BFF');for(let i=0;i<3;i++)line([[110,-80-i*280],[300,-330-i*250]],8,'#5328D6');
 const sag=t>10.4?ph(t,10.6,1.2)*16*(1-ph(t,15.6,.4)):0;x.fillStyle=W;x.beginPath();x.moveTo(60,top);x.lineTo(340,top);x.quadraticCurveTo(440,top,500,top+sag+wave(0,t,9,1.5));x.lineTo(500,top+22+sag);x.quadraticCurveTo(440,top+22,340,top+26);x.lineTo(60,top+26);x.fill();line([[70,top],[70,top-130],[190,top-130]],10,VI);chip('Neuer Beruf?',205,top+88,34,N,W);
 // Er
 const cd=ph(t,15.8,.3),cl2=cl((t-16)/3),hy=cd>0?mix(top,-330,cl2):top,sh=t>3&&t<15?wave(0,t,34,1.6):0;
 const he=()=>{x.save();x.translate(0,hy);if(cd>.5){const st=Math.sin(t*7)*22;man({x:205,lean:0,f:[[186,-22+st],[224,-22-st]],hands:[[232,-222-st],[178,-222+st]],b2:-1,mouth:6,hc:BL,body:TU,arm:'#5BDCCE',arm2:'#0E9385',legs:N,shoe:A,skin:A},t)}else man({x:300+sh,lean:-4,hands:t>3?[[330+sh,-186],[268+sh,-120]]:[[346,-106],[262,-104]],mouth:t>3?-8:5,brow:t>3?-6:0,look:0,sweat:t>3&&t<10,hc:BL,body:TU,arm:'#5BDCCE',arm2:'#0E9385',legs:N,shoe:A,skin:A},t);x.restore()};he();
 // Gedankenwolke wird Gewitter
 const big=ph(t,10.4,1.3)*(1-ph(t,15.5,.5));if(big>0){const dk=ph(t,11.1,.5);x.save();x.translate(310,-1330);x.scale(big,big);for(const q of[[-150,20,80],[-60,-30,105],[50,-40,110],[150,10,88],[0,50,95]])disc(q[0],q[1]+wave(q[0],t,2,5),q[2],col(W,S,dk));x.restore();if(dk>.5&&big>.8)for(let i=0;i<26;i++){const u=(t*2.1+rnd(i))%1,a=130+rnd(i+7)*350;line([[a,-1270+u*330],[a-4,-1240+u*330]],6,BL)}}
 // Beckenwand rechts
 // Sie: sitzt am Rand, Zeh, schwimmt
 const seat=ph(t,2.2,.5),dip=ph(t,7.5,.35)*(1-ph(t,8.0,.2))+ph(t,8.3,.3),sw=ph(t,12.75,.5),px=mix(860,mix(690,470,cl((t-13)/2)),sw),legW=wave(0,t,5,8);
 const her=()=>{if(sw<.5){man({x:842,lean:-4,dy:mix(0,62,seat),hx:0,f:seat>.5?[[772,mix(-22,34,dip)+legW*dip],[764,mix(-34,24,ph(t,8.35,.3))-legW*dip]]:[[812,-33],[872,-33]].map(q=>[q[0],q[1]]),hands:t>8.9&&t<10?[[800,-150],[894,-40]]:[[mix(810,800,seat),mix(-120,-52,seat)],[mix(884,896,seat),mix(-118,-36,seat)]],b1:-1,b2:1,mouth:t>7.55&&t<8.05?-9:t>8.3?13:6,look:-32,talk:t>8.9&&t<9.9,hair:1,hc:PK,body:BL,arm:B,arm2:'#9C5E3D',legs:B,shoe:B,skin:B},t)}
  else{const by=wave(0,t,3,8)+70;x.save();x.translate(px*2,0);x.scale(-1,1);man({x:px,lean:10,dy:by,hands:[[px+88+wave(0,t,6,22),-96+by+wave(1.5,t,6,30)],[px-60-wave(0,t,6,20),-90+by]],mouth:14,hair:1,hc:PK,body:BL,arm:B,arm2:'#9C5E3D',legs:B,shoe:B,skin:B},t);x.restore()}};
 // Wasser hinten
 x.fillStyle='#00B4E6';x.fillRect(360,-4,1700,1200);
 if(sw<.5){x.fillStyle=PK;x.fillRect(800,-26,1300,1300);x.fillStyle='#FF86BA';x.fillRect(800,-26,1300,18);for(let i=0;i<9;i++)for(let j=0;j<8;j++)if((i+j)%2){x.fillStyle='#FF74AF';x.fillRect(800+i*70,40+j*70,70,70)}}
 else{x.fillStyle=PK;x.fillRect(800,-26,1300,1300);x.fillStyle='#FF86BA';x.fillRect(800,-26,1300,18);for(let i=0;i<9;i++)for(let j=0;j<8;j++)if((i+j)%2){x.fillStyle='#FF74AF';x.fillRect(800+i*70,40+j*70,70,70)}}
 x.fillStyle=PK;x.fillRect(-900,-26,1300,1300);x.fillStyle='#FF86BA';x.fillRect(-900,-26,1300,18);for(let i=0;i<9;i++)for(let j=0;j<8;j++)if((i+j)%2){x.fillStyle='#FF74AF';x.fillRect(330-i*70,40+j*70,70,70)}
 for(const q of[110,300])line([[q,-22],[q,-60]],26,VI);
 her();
 if(sw>.4){x.lineWidth=30;x.strokeStyle=G;x.beginPath();x.ellipse(px,-26+wave(0,t,3,8),84,24,0,0,7);x.stroke()}
 // Wasser vorne
 x.save();x.beginPath();x.rect(400,-60,400,1400);x.clip();x.globalAlpha=.72;x.fillStyle='#00B4E6';x.beginPath();x.moveTo(400,1300);for(let i=0;i<=16;i++)x.lineTo(400+i*25,wave(i*.9,t,3.2,6));x.lineTo(800,1300);x.fill();x.globalAlpha=.5;for(let i=0;i<7;i++)line([[430+i*50+wave(i,t,1.4,14),70+i*77%330],[486+i*50+wave(i,t,1.4,14),70+i*77%330]],7,W);
 const rp=t>7.6?((t-7.6)%1.1)/1.1:0;if(rp>0&&t<12.7)for(const o of[0,.35]){const u=(rp+o)%1;x.globalAlpha=(1-u)*.9;x.lineWidth=7;x.strokeStyle=t>8.4?G:W;x.beginPath();x.ellipse(766,4,24+u*150,5+u*18,0,0,7);x.stroke()}x.restore();x.globalAlpha=1;
 duck(mix(520,600,(Math.sin(t*.4)+1)/2)+(sw>.4?120:0),-14+wave(2,t,3.2,6),.8,wave(1,t,2,.08));
 x.restore();
 // Gedanken
 TH.forEach(([w,a,bx,by],i)=>{const k=env(t,a,6.65);if(k<=0)return;const Q=[bx,by];x.save();x.globalAlpha=cl(k);chip(w,cl(Q[0],330,750),Q[1],44,W,N,back(k));x.restore();disc(X(322),Y(-1190),9,W)});
 const ga=t<2.6?0:t<10?Math.round(mix(1,312,cl((t-2.6)/7))):Math.round(mix(312,4812,cl((t-10.2)/1.9))),fm=String(ga).replace(/(\d)(\d{3})$/,'$1’$2');
 const showA=(t>2.9&&t<6.75)||(t>10.3&&t<12.75),showB=(t>7.2&&t<10.1)||(t>13.1&&t<15.1);
 if(showA)counter(540,285,fm,ga==1?'Gedanke':'Gedanken','0','Schritte',1.3,N,N,0,1);if(showB)counter(540,400,'3','Gedanken',t>13?'2':t>8.3?'1':'0',t>13||t<8.3?'Schritte':'Schritt',1.3,N,N,0,1);
 bubble('Brr!',560,Y(-330),X(842),Y(-230),env(t,7.6,8.1),W,N,60);bubble('«Darf ich einen halben\nTag zuschauen?»',540,Y(-345),X(836),Y(-222),env(t,8.7,10.0),W,N,54);
 if(t<2.65)two(['Wer ist zuerst','im Wasser?'],345,112,t+1,0,2.45,N);
 if(t>15.6&&t<17.5)two(['Er denkt noch nach.','Sie ist schon drin.'],330,92,t,15.6,17.3,N);
 if(t>17.5)two(['Frag heute: «Darf ich einen','halben Tag zuschauen?»'],330,74,t,17.5,99,N);button(t,18.0)}
window.frame=frame;start();
