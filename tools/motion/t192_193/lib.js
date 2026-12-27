const UW=2432,UH=1520,NIX=0,N='#0B1A2E',L='#EEF2F6',G='#39E06A',B='#4F6BFF',Y='#FFD257',A='#FF9A5C',BG='#A9BCD0';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),p=(t,a,d)=>cl((t-a)/d),eo=x=>1-(1-x)**3,eio=x=>x<.5?4*x**3:1-(2-2*x)**3/2,back=x=>1+2.4*(x-1)**3+1.4*(x-1)**2,lerp=(a,b,x)=>a+(b-a)*x;
const ipl=(x,X,V)=>{if(x<=X[0])return V[0];for(let i=1;i<X.length;i++)if(x<X[i])return lerp(V[i-1],V[i],(x-X[i-1])/(X[i]-X[i-1]));return V.at(-1)};
let I={},gr;const u=document.getElementById('u'),s=document.getElementById('s'),U=u.getContext('2d'),S=s.getContext('2d');
const F=(c,w,z,ls=-.035)=>{c.font=`${w} ${z}px "Inter Display"`;c.letterSpacing=ls*z+'px'};
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
async function init(){await Promise.all([400,500,600,700,800].map(w=>document.fonts.load(w+' 80px "Inter Display"')));for(const n of OBJ){const i=new Image;i.src='o/'+n+'.png';await i.decode();I[n]=i}
 const n=document.createElement('canvas');n.width=n.height=512;const x=n.getContext('2d'),d=x.createImageData(512,512);let q=7;for(let i=0;i<d.data.length;i+=4){q=(q*16807)%2147483647;const v=q%255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=20}x.putImageData(d,0,0);gr=S.createPattern(n,'repeat');return 1}
const img=(n,x,y,w,r=0,a=1,px=.5,py=.5)=>{const i=I[n],h=w*i.height/i.width;S.save();S.globalAlpha*=a;S.translate(x,y);S.rotate(r);S.drawImage(i,-w*px,-h*py,w,h);S.restore()};
function words(l,y,w,z,col,t,t0,x=84,mx=912){F(S,w,z);while(S.measureText(l).width>mx){z-=2;F(S,w,z)}let X=x;const sp=S.measureText(' ').width;l.split(' ').forEach((k,i)=>{const q=eo(p(t,t0+i*.09,.28));S.save();S.globalAlpha=q;S.fillStyle=col;S.fillText(k,X,y+(1-q)*46);S.restore();X+=S.measureText(k).width+sp});return z}
function head(a,b,col,t,m){F(S,600,46,0);S.fillStyle=col;S.globalAlpha=.75;S.fillText(m,84,190);S.globalAlpha=1;words(a,330,500,118,col,t,.02);words(b,470,800,146,col,t,.16)}
function big(w,col,t,y=1850){F(S,800,300,-.05);const k=1010/S.measureText(w).width;F(S,800,Math.min(300*k,420),-.05);S.fillStyle=col;const q=eo(p(t,.1,.4));S.save();S.beginPath();S.rect(0,0,1080,1920);S.clip();S.fillText(w,40,y+(1-q)*420);S.restore()}
const ring=(x,y,r,a,col,lw=5)=>{S.strokeStyle=col;S.lineWidth=lw;S.globalAlpha=a;S.beginPath();S.arc(x,y,r,0,7);S.stroke();S.globalAlpha=1};
const pill=(a,b,bg='#fff',fg=N)=>{const c=document.createElement('canvas');c.width=1080;c.height=360;const x=c.getContext('2d');F(x,800,66);[a,b].forEach((l,i)=>{const w=x.measureText(l).width;x.fillStyle=bg;rr(x,540-w/2-34,40+i*104,w+68,116,24);x.fill()});[a,b].forEach((l,i)=>{const w=x.measureText(l).width;x.fillStyle=fg;x.fillText(l,540-w/2,122+i*104)});return c.toDataURL().slice(22)};
