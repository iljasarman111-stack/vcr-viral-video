<!doctype html><meta charset=utf-8><style>body{margin:0;background:#000}</style>
<canvas id=c width=1080 height=1920></canvas><script src="lib.js"></script><script>
const K={L2:2.1,GTA:3.2,L3:3.95,SIL:5.12,L4:6.0,L5:6.9,TOO:7.9,BDAY:8.6,L6:9.35,CASH:10.09,REACT:10.87,CARD:11.45,L8:11.05,TAP:12.0,DUR:13.0};
const S=.9,FLOOR=1330,FY=FLOOR-205*S;
function cam(z,wx,wy,sx=540,sy=900){x.translate(sx,sy);x.scale(z,z);x.translate(-wx,-wy)}
const punch=(t,a,d=.2,k=.1)=>on(t,a,a+d)?1+k*(1-seg(t,a,d)):1;

// ---------- the tiny 160x80 game screen ----------
const lo=document.createElement('canvas');lo.width=160;lo.height=80;const lg=lo.getContext('2d');
function game(tq,chase){const g=lg,gr=g.createLinearGradient(0,0,0,56);gr.addColorStop(0,'#3a1a7a');gr.addColorStop(.6,'#ff5fa0');gr.addColorStop(1,'#ffb04d');g.fillStyle=gr;g.fillRect(0,0,160,80);
 g.fillStyle='#ffe27a';g.beginPath();g.arc(118,46,13,0,7);g.fill();
 g.fillStyle='#2a1450';for(const[bx,bw,bh]of[[4,14,22],[20,10,30],[32,16,18],[50,8,34],[60,14,24],[132,12,26],[146,14,20]])g.fillRect(bx,54-bh,bw,bh);
 g.fillStyle='#ffd88a';for(const[bx,bh]of[[24,26],[54,30],[64,20]])for(let r=0;r<3;r++)g.fillRect(bx,54-bh+4+r*7,3,3);
 g.fillStyle='#2a2440';g.fillRect(0,54,160,26);g.fillStyle='#ffd34a';const off=(tq*80)%20;for(let i=-1;i<10;i++)g.fillRect(i*20-off,67,10,2);
 g.fillStyle='#1a0a30';for(let i=0;i<4;i++){const px=((i*48-tq*55)%192+192)%192-16;g.fillRect(px,30,2,24);g.beginPath();g.ellipse(px+1,30,10,3,-.35,0,7);g.ellipse(px+1,30,10,3,.35,0,7);g.fill()}
 const cx=chase?100+Math.sin(tq*3)*5:66+Math.sin(tq*3)*6;g.fillStyle='#35e0ff';g.fillRect(cx,57,30,9);g.fillRect(cx+6,51,17,7);g.fillStyle='#bff6ff';g.fillRect(cx+9,53,11,4);g.fillStyle='#111';g.fillRect(cx+3,65,6,5);g.fillRect(cx+21,65,6,5);
 if(chase){const fl=Math.floor(tq*8)%2;for(const[px,yy]of[[cx-42+Math.sin(tq*5)*4,58],[cx-80+Math.sin(tq*4)*3,59]]){g.fillStyle='#f2f2f2';g.fillRect(px,yy,30,9);g.fillRect(px+6,yy-6,17,7);g.fillStyle=fl?'#ff2040':'#2a6aff';g.fillRect(px+7,yy-10,7,4);g.fillStyle=fl?'#2a6aff':'#ff2040';g.fillRect(px+15,yy-10,7,4);g.fillStyle='#111';g.fillRect(px+3,yy+8,6,5);g.fillRect(px+21,yy+8,6,5)}
  g.fillStyle=Math.floor(tq*8)%2?'rgba(255,32,64,.25)':'rgba(42,106,255,.25)';g.fillRect(0,0,160,80)}}
function win(wx,wy,ww,wh,t,o={}){if(o.blank){const k=.8+.2*Math.sin(t*23);x.fillStyle=`rgba(200,250,255,${k})`;x.fillRect(wx,wy,ww,wh);return}if(!o.on){x.fillStyle='#14121e';x.fillRect(wx,wy,ww,wh);x.fillStyle='rgba(255,255,255,.08)';x.fillRect(wx+ww*.1,wy,ww*.12,wh);return}
 const fps=o.fps||12,t0=o.t0||0,tq=Math.floor((t-t0)*fps)/fps+t0;game(tq,o.chase);x.save();x.imageSmoothingEnabled=false;x.drawImage(lo,wx,wy,ww,wh);
 if(o.grid){x.fillStyle='rgba(0,0,0,.1)';const p=ww/160;for(let i=1;i<160;i++)x.fillRect(wx+i*p-.5,wy,1,wh);for(let j=1;j<80;j++)x.fillRect(wx,wy+j*p-.5,ww,1)}x.restore()}
// pregnancy test: white stick, purple cap, a 2:1 window
function ptest(X,Y0,s,rot,t,o={}){x.save();x.translate(X,Y0);x.rotate(rot);x.scale(s,s);
 rr(-184,-36,380,90,45,'rgba(0,0,0,.22)');rr(-190,-45,380,90,45,'#f7f5fc',N,8);
 x.beginPath();x.roundRect(-190,-45,104,90,[45,12,12,45]);x.fillStyle='#8f7ae6';x.fill();x.lineWidth=8;x.strokeStyle=N;x.stroke();
 x.strokeStyle='rgba(40,30,80,.22)';x.lineWidth=5;for(let i=0;i<4;i++){x.beginPath();x.moveTo(124+i*14,-24);x.lineTo(124+i*14,24);x.stroke()}
 rr(-61,-41,152,82,12,'#0d0a1a',N,6);
 if(!o.open)win(-55,-35,140,70,t,o);else{x.fillStyle='#2a2440';x.fillRect(-55,-35,140,70)}
 if(o.on){x.fillStyle='rgba(255,255,255,.1)';x.beginPath();x.moveTo(-55,-35);x.lineTo(-10,-35);x.lineTo(-40,35);x.lineTo(-55,35);x.fill()}
 x.restore()}
function glow(X,Y0,r,a){const g=x.createRadialGradient(X,Y0,0,X,Y0,r);g.addColorStop(0,`rgba(120,230,255,${a})`);g.addColorStop(1,'rgba(120,230,255,0)');x.save();x.globalCompositeOperation='lighter';x.fillStyle=g;x.fillRect(X-r,Y0-r,r*2,r*2);x.restore()}
function thumb(X,Y0,s=1){x.beginPath();x.arc(X,Y0,25*s,0,7);x.fillStyle=LOOKS.fan.sk;x.fill();x.lineWidth=8*s;x.strokeStyle=N;x.stroke()}

// ---------- rooms ----------
function bath(){const g=x.createLinearGradient(0,0,0,1330);g.addColorStop(0,'#c4f2e8');g.addColorStop(1,'#7fcfc1');x.fillStyle=g;x.fillRect(-400,-400,1900,1730);
 x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=5;for(let i=-4;i<15;i++){x.beginPath();x.moveTo(i*100+20,-400);x.lineTo(i*100+20,1330);x.stroke()}for(let j=-4;j<14;j++){x.beginPath();x.moveTo(-400,j*100+30);x.lineTo(1500,j*100+30);x.stroke()}
 rr(660,330,290,390,40,'#e8fbff',N,10);x.fillStyle='rgba(255,255,255,.8)';x.beginPath();x.moveTo(700,690);x.lineTo(790,360);x.lineTo(830,360);x.lineTo(740,690);x.fill();
 rr(780,770,24,66,8,'#cfd6e6',N,7);rr(752,756,80,22,10,'#cfd6e6',N,7);rr(640,826,330,56,24,'#fff',N,10);rr(710,880,190,300,20,'#eef2fa',N,9);
 rr(-60,560,120,300,20,'#ff8fb8',N,8);x.fillStyle='#ffb3cf';x.fillRect(-50,600,100,18);
 const f=x.createLinearGradient(0,1330,0,1920);f.addColorStop(0,'#5a6aa8');f.addColorStop(1,'#26285a');x.fillStyle=f;x.fillRect(-400,1330,1900,900)}
function tub(){rr(-200,1130,760,320,50,'#ffffff',N,12);rr(-200,1130,760,46,23,'#eef2fa',N,10)}
function shop(t){const g=x.createLinearGradient(0,0,0,1330);g.addColorStop(0,'#2a2a62');g.addColorStop(1,'#16133a');x.fillStyle=g;x.fillRect(-400,-400,1900,1730);
 x.fillStyle='rgba(255,255,255,.04)';for(let i=0;i<10;i++)x.fillRect(i*120,-400,60,1730);
 rr(60,420,340,220,14,'#3a3570',N,8);x.fillStyle='#ffd34a';for(let i=0;i<5;i++){x.beginPath();x.arc(110+i*60,480,14,0,7);x.fill()}x.fillStyle='#ff5fb4';for(let i=0;i<4;i++)x.fillRect(100+i*70,560,40,50);
 const f=x.createLinearGradient(0,1330,0,1920);f.addColorStop(0,'#2a2048');f.addColorStop(1,'#120a24');x.fillStyle=f;x.fillRect(-400,1330,1900,900)}
function lamp(t){x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(600,1060,20,600,1060,560);g.addColorStop(0,'rgba(255,220,120,.42)');g.addColorStop(1,'rgba(255,220,120,0)');x.fillStyle=g;x.beginPath();x.moveTo(820,520);x.lineTo(240,1100);x.lineTo(1000,1100);x.closePath();x.fill();x.restore();
 x.strokeStyle=N;x.lineWidth=22;x.beginPath();x.moveTo(980,1080);x.lineTo(960,700);x.lineTo(840,540);x.stroke();x.strokeStyle='#ff7d4f';x.lineWidth=12;x.stroke();x.beginPath();x.moveTo(780,520);x.lineTo(900,500);x.lineTo(880,600);x.closePath();x.fillStyle='#ff7d4f';x.fill();x.lineWidth=8;x.strokeStyle=N;x.stroke()}
function bench(){rr(60,1080,960,36,10,'#a8703c',N,10);rr(100,1116,30,214,8,'#7a4a24',N,8);rr(950,1116,30,214,8,'#7a4a24',N,8)}
function box(X,Y0,s=1){x.save();x.translate(X,Y0);x.scale(s,s);rr(-48,-150,96,150,14,'#15121f',N,8);x.fillStyle='#2b2738';x.beginPath();x.ellipse(0,-150,34,8,0,0,7);x.fill();x.fillStyle='#3dffb0';x.beginPath();x.arc(-26,-128,6,0,7);x.fill();x.restore()}
function board(X,Y0,s,t){x.save();x.translate(X,Y0);x.scale(s,s);rr(-60,-26,120,52,6,'#1f8a5a',N,6);x.fillStyle='#ffd34a';for(let i=0;i<8;i++){x.beginPath();x.arc(-50+i*14,20,3.5,0,7);x.fill()}rr(-22,-16,44,28,4,'#15121f',N,4);x.restore()}
function wire(a,b,c,col){x.strokeStyle=N;x.lineWidth=14;x.beginPath();x.moveTo(...a);x.quadraticCurveTo(...c,...b);x.stroke();x.strokeStyle=col;x.lineWidth=7;x.stroke()}
function iron(X,Y0,rot){x.save();x.translate(X,Y0);x.rotate(rot);rr(-14,-20,28,120,12,'#e8333f',N,7);rr(-6,-90,12,74,4,'#cfd6e6',N,5);x.beginPath();x.moveTo(-5,-90);x.lineTo(0,-118);x.lineTo(5,-90);x.fillStyle='#cfd6e6';x.fill();x.lineWidth=5;x.stroke();x.restore()}
function zap(t,X,Y0,sd){const r=rng(sd+Math.floor(t*20));for(let i=0;i<14;i++){const a=r()*6.28,l=20+r()*90;x.strokeStyle=r()<.5?'#ffd34a':'#fff6c0';x.lineWidth=4+r()*4;x.beginPath();x.moveTo(X,Y0);x.lineTo(X+Math.cos(a)*l,Y0+Math.sin(a)*l-20);x.stroke()}glow(X,Y0,140,.5)}
function living(t,tv){const g=x.createLinearGradient(0,0,0,1330);g.addColorStop(0,'#3b2470');g.addColorStop(1,'#6a3a98');x.fillStyle=g;x.fillRect(-400,-400,1900,1730);
 x.fillStyle='rgba(255,255,255,.04)';for(let i=0;i<12;i++)x.fillRect(-100+i*115,-400,56,1730);
 rr(70,300,940,540,26,'#08060f',N,14);x.save();x.beginPath();x.roundRect(92,322,896,496,12);x.clip();
 if(tv>0)hd(t,92,322,896,496);else{x.fillStyle='rgba(255,255,255,.07)';x.beginPath();x.moveTo(160,322);x.lineTo(330,322);x.lineTo(180,818);x.lineTo(92,818);x.fill()}
 if(tv>0&&tv<1){x.fillStyle=`rgba(255,255,255,${1-tv})`;x.fillRect(92,322,896,496)}x.restore();
 rr(470,840,140,26,8,'#1a1428',N,8);
 const f=x.createLinearGradient(0,1330,0,1920);f.addColorStop(0,'#3a2a5a');f.addColorStop(1,'#1a1030');x.fillStyle=f;x.fillRect(-400,1330,1900,900);
 x.fillStyle='#e85a8a';x.beginPath();x.ellipse(560,1420,520,80,0,0,7);x.fill();x.lineWidth=8;x.strokeStyle=N;x.stroke()}
function hd(t,X,Y0,w,h){const g=x.createLinearGradient(0,Y0,0,Y0+h);g.addColorStop(0,'#2a1060');g.addColorStop(.55,'#ff5fa0');g.addColorStop(1,'#ffb04d');x.fillStyle=g;x.fillRect(X,Y0,w,h);
 x.fillStyle='#ffe27a';x.beginPath();x.arc(X+w*.72,Y0+h*.62,90,0,7);x.fill();
 x.fillStyle='#2a1450';for(const[bx,bw,bh]of[[.02,.08,.3],[.12,.06,.42],[.2,.1,.26],[.33,.05,.48],[.4,.08,.34],[.82,.07,.36],[.91,.08,.28]]){x.fillRect(X+bx*w,Y0+h*.7-bh*h,bw*w,bh*h);x.fillStyle='rgba(255,216,138,.85)';for(let r=0;r<5;r++)for(let c=0;c<2;c++)x.fillRect(X+bx*w+8+c*20,Y0+h*.7-bh*h+12+r*30,10,14);x.fillStyle='#2a1450'}
 x.fillStyle='#2a2440';x.fillRect(X,Y0+h*.7,w,h*.3);x.fillStyle=Y;for(let i=-1;i<10;i++)x.fillRect(X+i*110-((t*500)%110),Y0+h*.86,60,8);
 x.save();x.beginPath();x.rect(X,Y0,w,h);x.clip();car(X+w*.55,Y0+h*.86,.55,'#35e0ff',1,0,t);car(X+w*.22,Y0+h*.87,.55,'#f2f2f2',1,1,t);x.restore()}
function beanbag(X,Y0){x.fillStyle='#e8333f';x.beginPath();x.ellipse(X,Y0,230,120,0,0,7);x.fill();x.lineWidth=10;x.strokeStyle=N;x.stroke();x.fillStyle='rgba(255,255,255,.16)';x.beginPath();x.ellipse(X-80,Y0-50,70,26,-.3,0,7);x.fill()}
function table(){rr(590,1180,290,26,10,'#a8703c',N,9);rr(612,1206,20,124,6,'#7a4a24',N,7);rr(838,1206,20,124,6,'#7a4a24',N,7);box(830,1180,.7);
 rr(690,1150,80,30,8,'#3a3a5a',N,6)}
function dog(X,Y0,s,t,o={}){x.save();x.translate(X,Y0);x.scale(s*(o.dir||1),s);const col='#e0a35a',ear='#8a5a2a';x.strokeStyle=N;x.lineWidth=8;
 x.save();x.translate(-62,-50);x.rotate(-.6+Math.sin(t*(o.run?30:4))*.4);rr(-8,-60,16,64,8,col,N,6);x.restore();
 x.fillStyle=col;x.beginPath();x.ellipse(0,-50,64,48,0,0,7);x.fill();x.stroke();
 if(o.run){for(const[lx,ph]of[[-40,0],[26,1.5]])rr(lx+Math.sin(t*40+ph)*16,-14,18,44,7,col,N,6)}else if(!o.sit)for(const lx of[-40,26])rr(lx,-14,18,44,7,col,N,6);
 const hy=o.sleep?40:0;x.fillStyle=col;x.beginPath();x.ellipse(58,-112+hy,46,40,0,0,7);x.fill();x.stroke();x.beginPath();x.ellipse(96,-98+hy,26,20,0,0,7);x.fill();x.stroke();
 x.fillStyle=ear;x.beginPath();x.ellipse(30,-138+hy,14,30,-.5,0,7);x.fill();x.stroke();
 x.fillStyle=N;x.beginPath();x.arc(116,-104+hy,9,0,7);x.fill();
 if(o.sleep){x.lineWidth=6;x.beginPath();x.arc(70,-122+hy,9,.2,Math.PI-.2);x.stroke()}
 else if(o.wide){x.fillStyle='#fff';x.beginPath();x.ellipse(68,-126,22,24,0,0,7);x.fill();x.lineWidth=6;x.stroke();x.fillStyle=N;x.beginPath();x.arc(74,-124,7,0,7);x.fill()}
 else{x.beginPath();x.arc(70,-120,6,0,7);x.fill()}
 if(o.wide){x.fillStyle='#7a1030';x.beginPath();x.ellipse(98,-80,14,10,0,0,7);x.fill();x.lineWidth=6;x.stroke()}
 x.restore()}
function pad(X,Y0,rot=0){x.save();x.translate(X,Y0);x.rotate(rot);rr(-44,-18,88,36,18,"#2a2440",N,6);x.fillStyle="#2fc98a";x.beginPath();x.arc(20,-2,7,0,7);x.fill();x.fillStyle=R;x.beginPath();x.arc(31,7,7,0,7);x.fill();x.restore()}
function driver(X,Y0,rot){x.save();x.translate(X,Y0);x.rotate(rot);rr(-14,-10,28,80,12,Y,N,7);rr(-5,-110,10,104,4,'#cfd6e6',N,5);x.restore()}
function twinkle(X,Y0,k){if(k<=0||k>=1)return;const s=Math.sin(k*Math.PI);x.save();x.translate(X,Y0);x.rotate(k*2);x.fillStyle='#fff';x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?8*s:46*s;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.fill();x.restore()}
function dust(t,a,X,Y0){const u=t-a;if(u<0||u>1.1)return;const r=rng(5);for(let i=0;i<10;i++){const q=cl(u/1.1),px=X-r()*220*q-i*14,py=Y0-r()*70;x.globalAlpha=(1-q)*.85;x.fillStyle='#f4e8ff';x.beginPath();x.arc(px,py,24+q*50*r(),0,7);x.fill()}x.globalAlpha=1}

function finger(X,Y0,rot,s=1){x.save();x.translate(X,Y0);x.rotate(rot);x.scale(s,s);
 rr(-100,-640,200,660,100,LOOKS.fan.sk,N,10);x.fillStyle='#ffd9d0';x.beginPath();x.ellipse(0,-90,58,66,0,0,7);x.fill();x.lineWidth=6;x.strokeStyle='rgba(18,7,40,.5)';x.stroke();
 x.strokeStyle='rgba(18,7,40,.35)';x.lineWidth=6;for(const yy of[-300,-330]){x.beginPath();x.arc(0,yy,60,.4,Math.PI-.4);x.stroke()}x.restore()}
function stream(t,a,b,ax,ay,bx,by){if(t<a||t>b)return;for(let i=0;i<14;i++){const u=((t-a)*1.6+i/14)%1,cx=(ax+bx)/2,cy=Math.min(ay,by)-220,px=(1-u)*(1-u)*ax+2*(1-u)*u*cx+u*u*bx,py=(1-u)*(1-u)*ay+2*(1-u)*u*cy+u*u*by;
 x.fillStyle=['#35e0ff','#ff5fa0','#ffd34a','#3dffb0'][i%4];x.fillRect(px-9,py-9,18,18);x.lineWidth=4;x.strokeStyle=N;x.strokeRect(px-9,py-9,18,18)}}
function skywin(t,k){rr(620,380,330,300,20,'#20184a',N,10);x.save();x.beginPath();x.roundRect(632,392,306,276,12);x.clip();
 const d=.5+.5*Math.sin(k*Math.PI*4-Math.PI/2),g=x.createLinearGradient(0,392,0,668);g.addColorStop(0,`rgb(${lerp(20,255,d)},${lerp(24,170,d)},${lerp(80,90,d)})`);g.addColorStop(1,`rgb(${lerp(40,255,d)},${lerp(30,220,d)},${lerp(100,140,d)})`);x.fillStyle=g;x.fillRect(632,392,306,276);
 const ang=k*Math.PI*4;x.fillStyle=d>.5?'#ffe27a':'#f2f2ff';x.beginPath();x.arc(785+Math.cos(ang)*110,640-Math.abs(Math.sin(ang))*200,26,0,7);x.fill();x.restore();x.fillStyle=N;x.fillRect(780,392,10,276);x.fillRect(632,525,306,10)}
function cups(n){for(let i=0;i<n;i++){const cx=110+i*70+(i%2)*6,cy=1080;rr(cx-24,cy-60,48,60,10,'#f7f5fc',N,7);x.fillStyle='#6a3a1a';x.fillRect(cx-18,cy-54,36,8);x.beginPath();x.arc(cx+28,cy-32,13,-1.3,1.3);x.lineWidth=7;x.strokeStyle=N;x.stroke()}}
function cglow(X,Y0,r,a,c){const g=x.createRadialGradient(X,Y0,0,X,Y0,r);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(1,`rgba(${c},0)`);x.save();x.globalCompositeOperation='lighter';x.fillStyle=g;x.fillRect(X-r,Y0-r,r*2,r*2);x.restore()}
LOOKS.g2={sh:'#ff9a4d',pn:'#3a3a5a',sk:'#c98a5e',hr:'#1c1210'};
function cglow(X,Y0,r,a,c){const g=x.createRadialGradient(X,Y0,0,X,Y0,r);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(1,`rgba(${c},0)`);x.save();x.globalCompositeOperation='lighter';x.fillStyle=g;x.fillRect(X-r,Y0-r,r*2,r*2);x.restore()}
function hairTop(X,Yy,s,col){const hy=Yy-282*s;x.save();x.beginPath();x.rect(X-120*s,hy-130*s,240*s,95*s);x.clip();x.fillStyle=col;x.beginPath();x.ellipse(X,hy-22*s,98*s,86*s,0,0,7);x.fill();x.lineWidth=8;x.strokeStyle=N;x.stroke();x.restore()}
function sofa(){rr(-300,1150,1700,900,70,'#c8324a',N,12);x.lineWidth=8;x.strokeStyle='rgba(40,10,30,.55)';for(const X of[240,540,840]){x.beginPath();x.moveTo(X,1200);x.lineTo(X,2000);x.stroke()}x.fillStyle='rgba(255,255,255,.16)';for(const X of[100,400,700]){x.beginPath();x.ellipse(X,1185,90,14,0,0,7);x.fill()}}
function palmS(X,Y0,s){x.save();x.translate(X,Y0);x.scale(s,s);x.strokeStyle='#2a1040';x.lineWidth=16;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(10,-110,30,-210);x.stroke();x.fillStyle='#2a1040';for(let i=0;i<6;i++){x.save();x.translate(30,-210);x.rotate(-2.6+i*.95);x.beginPath();x.ellipse(55,0,62,14,0,0,7);x.fill();x.restore()}x.restore()}
function codeDots(X,Y0,n,col){for(let i=0;i<n;i++){const g=Math.floor(i/4),b=i%4;rr(X+g*70+b*15,Y0,11,11,3,col)}}
function gcase(X,Y0,s,open,o={}){x.save();x.translate(X,Y0);x.rotate(o.rot||0);x.scale(s,s);
 if(!open){rr(-150,-210,300,420,18,'#1d4fb8',N,9);x.save();x.beginPath();x.rect(-132,-192,264,384);x.clip();const g=x.createLinearGradient(0,-192,0,192);g.addColorStop(0,'#3a1a7a');g.addColorStop(.55,'#ff5fa0');g.addColorStop(1,'#ffb04d');x.fillStyle=g;x.fillRect(-132,-192,264,384);x.fillStyle='#ffe27a';x.beginPath();x.arc(0,60,72,0,7);x.fill();x.fillStyle='rgba(42,16,64,.55)';x.fillRect(-132,120,264,80);palmS(-78,200,1);palmS(84,200,.78);x.restore();x.lineWidth=8;x.strokeStyle=N;x.strokeRect(-132,-192,264,384)}
 else{rr(-300,-210,300,420,18,'#1d4fb8',N,9);rr(0,-210,300,420,18,'#1d4fb8',N,9);rr(-280,-190,260,380,10,'#dfe6f5',N,6);
  rr(-262,-70,224,130,12,'#ffffff',N,6);for(const r of[0,1])codeDots(-246,-40+r*34,12,'#1b1630');
  if(o.glow){const p=.6+.4*Math.sin((o.t||0)*14);x.lineWidth=12;x.strokeStyle=`rgba(255,220,60,${p})`;x.beginPath();x.roundRect(-276,-84,252,158,18);x.stroke()}
  rr(20,-190,260,380,10,'#232036',N,6);x.lineWidth=8;x.strokeStyle='#4a4566';x.beginPath();x.arc(150,0,104,0,7);x.stroke();x.fillStyle='#4a4566';x.beginPath();x.arc(150,0,28,0,7);x.fill();x.lineWidth=5;x.strokeStyle=N;x.stroke()}
 x.restore()}
function phone(X,Y0,s,t,o={}){x.save();x.translate(X,Y0);x.rotate(o.rot||0);x.scale(s,s);rr(-120,-220,240,440,36,'#14121c',N,8);x.save();x.beginPath();x.roundRect(-104,-196,208,392,22);x.clip();
 const g=x.createLinearGradient(0,-196,0,196);g.addColorStop(0,'#3b2470');g.addColorStop(1,'#6a3a98');x.fillStyle=g;x.fillRect(-104,-196,208,392);
 if(o.photo){guy('fan',-10,215,.5,t,{stand:1,mouth:'flat',brow:1,L:[-90,-120],R:[90,-120]});gcase(-10,150,.3,true,{glow:o.glow,t:t})}
 if(o.flash)x.fillStyle=`rgba(255,255,255,${o.flash})`,x.fillRect(-104,-196,208,392);x.restore();x.restore()}
function bgroom(t){const g=x.createLinearGradient(0,0,0,1330);g.addColorStop(0,'#3b2470');g.addColorStop(1,'#6a3a98');x.fillStyle=g;x.fillRect(-400,-400,1900,2400);x.fillStyle='rgba(255,255,255,.04)';for(let X=-400;X<1500;X+=70)x.fillRect(X,-400,30,2400);
 rr(100,330,320,340,16,'#120c30',N,10);x.save();x.beginPath();x.rect(112,342,296,316);x.clip();const s=x.createLinearGradient(0,342,0,658);s.addColorStop(0,'#1a1450');s.addColorStop(1,'#5a2a7a');x.fillStyle=s;x.fillRect(112,342,296,316);
 x.fillStyle='#fff6d0';x.beginPath();x.arc(340,410,30,0,7);x.fill();x.fillStyle='#24124a';for(const[a,w,h]of[[112,60,150],[175,50,210],[228,70,120],[300,46,180],[350,58,140]])x.fillRect(a,658-h,w,h);
 x.fillStyle='#ffd34a';for(let i=0;i<14;i++){const r=rng(i+5);x.globalAlpha=.5+r()*.5;x.fillRect(118+r()*280,520+r()*120,8,10)}x.globalAlpha=1;x.restore();x.fillStyle=N;x.fillRect(256,330,8,340);x.fillRect(100,496,320,8);
 rr(640,350,250,320,12,'#1d1530',N,9);x.save();x.beginPath();x.rect(656,366,218,288);x.clip();const q=x.createLinearGradient(0,366,0,654);q.addColorStop(0,'#3a1a7a');q.addColorStop(.6,'#ff5fa0');q.addColorStop(1,'#ffb04d');x.fillStyle=q;x.fillRect(656,366,218,288);x.fillStyle='#ffe27a';x.beginPath();x.arc(765,560,56,0,7);x.fill();palmS(700,654,.75);palmS(830,654,.6);x.restore()}
function desk(){rr(-300,1170,1700,44,12,'#b07a44',N,9);rr(-300,1210,1700,800,0,'#8a5530',N,9);x.fillStyle='rgba(0,0,0,.12)';for(const X of[180,540,900])x.fillRect(X-4,1240,8,700)}
function kboard(X,Y0){rr(X-160,Y0-24,320,40,10,'#2b2738',N,6);x.fillStyle='#5a5470';for(let r=0;r<2;r++)for(let i=0;i<10;i++)x.fillRect(X-140+i*28,Y0-16+r*15,20,9)}
function monitor(t,X,Y0,w,h,mode,k){const top=Y0-h;rr(X-14,Y0,28,50,6,'#2b2738',N,6);rr(X-80,Y0+44,160,20,10,'#2b2738',N,6);rr(X-w/2-16,top-16,w+32,h+32,18,'#1a1626',N,9);
 const red=mode=='red';x.fillStyle=red?'#e8333f':'#2a4a9a';x.fillRect(X-w/2,top,w,h);const cy=top+h/2;
 if(mode=='field'||mode=='red'||mode=='wait'){rr(X-w*.42,cy-50,w*.84,64,14,red?'#ffd0d4':'#ffffff',N,5);const n=mode=='field'?Math.floor(cl(k,0,1)*12):12;codeDots(X-w*.42+22,cy-32,n,red?'#a01020':'#1b1630');
  if(mode=='wait'){for(let i=0;i<8;i++){const a=i/8*Math.PI*2;x.fillStyle=`rgba(255,255,255,${((i-t*12)%8+8)%8/8})`;x.beginPath();x.arc(X+Math.cos(a)*36,cy+70+Math.sin(a)*36,9,0,7);x.fill()}}}
 if(mode=='bar'){rr(X-w*.4,cy-26,w*.8,52,26,'#1a1626',N,6);if(k>0)rr(X-w*.4+6,cy-20,Math.max(40,(w*.8-12)*cl(k,0,1)),40,20,k>=1?'#7dff9a':'#3dffb0');if(k>=1)cglow(X,cy,w*.7,.35,'120,255,160')}
 if(red)cglow(X,cy,w*.9,.35,'255,40,60')}
LOOKS.gf={sh:'#ff6fb0',pn:'#2a2a4a',sk:'#c98a5e',hr:'#2a1a18'};
function gfHairTop(X,Yy,s){x.save();x.translate(X,Yy-282*s);x.scale(s,s);x.fillStyle='#2a1a18';x.strokeStyle=N;x.lineWidth=9;x.beginPath();x.moveTo(-76,-8);x.quadraticCurveTo(-84,-104,0,-100);x.quadraticCurveTo(84,-104,76,-8);x.quadraticCurveTo(50,-58,10,-50);x.quadraticCurveTo(-40,-48,-76,-8);x.closePath();x.fill();x.stroke();x.restore()}
function gfHairBack(X,Yy,s){x.save();x.translate(X,Yy-282*s);x.scale(s,s);x.fillStyle='#2a1a18';x.strokeStyle=N;x.lineWidth=9;x.beginPath();x.roundRect(-96,-70,192,230,60);x.fill();x.stroke();x.restore()}
function gf(X,Yy,t,o){gfHairBack(X,Yy,S);guy('gf',X,Yy,S,t,{beard:0,...o});gfHairTop(X,Yy,S)}
function heart(X,Y0,s,col='#ff4fa3',ol=1){x.save();x.translate(X,Y0);x.scale(s,s);x.beginPath();x.moveTo(0,30);x.bezierCurveTo(-60,-8,-36,-52,0,-24);x.bezierCurveTo(36,-52,60,-8,0,30);x.closePath();x.fillStyle=col;x.fill();if(ol){x.lineWidth=6;x.strokeStyle=N;x.stroke()}x.restore()}
function marker(X,Y0,s,t,o={}){x.save();x.translate(X,Y0);x.scale(s,s);if(o.beam){const g=x.createLinearGradient(0,0,0,o.beam);g.addColorStop(0,'rgba(255,79,163,.45)');g.addColorStop(1,'rgba(255,79,163,0)');x.fillStyle=g;x.beginPath();x.moveTo(-26,0);x.lineTo(26,0);x.lineTo(60,o.beam);x.lineTo(-60,o.beam);x.closePath();x.fill()}
 x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-30,-30,-62,-62,-62,-104);x.arc(0,-104,62,Math.PI,0);x.bezierCurveTo(62,-62,30,-30,0,0);x.closePath();if(!o.empty){x.lineWidth=28;x.strokeStyle='rgba(255,255,255,.85)';x.stroke()}x.fillStyle=o.empty?'rgba(255,255,255,.08)':'#ff4fa3';x.fill();x.lineWidth=9;x.strokeStyle=o.empty?'rgba(255,255,255,.7)':N;if(o.empty)x.setLineDash([16,12]);x.stroke();x.setLineDash([]);
 if(!o.empty){x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.ellipse(-24,-128,14,22,-.5,0,7);x.fill();heart(0,-104,.62,'#ffffff',0)}x.restore()}
function mapLocal(t){x.fillStyle='#f1e6d0';x.fillRect(-104,-196,208,392);x.fillStyle='#e0d0b0';for(let i=-3;i<4;i++)for(let j=-5;j<6;j++)rr(-96+(i+3)*30,-190+(j+5)*36,24,30,4,'#e3d4b6');
 x.fillStyle='#bfe3a0';rr(-60,-60,70,80,8,'#bfe3a0');x.fillStyle='#8fd0f0';x.beginPath();x.moveTo(-104,120);x.quadraticCurveTo(-20,90,30,196);x.lineTo(-104,196);x.closePath();x.fill();
 x.strokeStyle='#ffd34a';x.lineWidth=9;x.beginPath();x.moveTo(-104,-150);x.lineTo(104,40);x.stroke();x.fillStyle='#3a8bff';x.beginPath();x.arc(-40,110,10,0,7);x.fill();x.lineWidth=4;x.strokeStyle='#fff';x.stroke()}
function phone2(X,Y0,s,t,fn,rot=0){x.save();x.translate(X,Y0);x.rotate(rot);x.scale(s,s);rr(-120,-220,240,440,36,'#14121c',N,8);x.save();x.beginPath();x.roundRect(-104,-196,208,392,22);x.clip();fn(t);x.restore();x.restore()}
function coffee(X,Y0,s){x.save();x.translate(X,Y0);x.scale(s,s);x.beginPath();x.moveTo(-34,-70);x.lineTo(34,-70);x.lineTo(26,40);x.lineTo(-26,40);x.closePath();x.fillStyle='rgba(220,240,255,.55)';x.fill();x.beginPath();x.moveTo(-31,-30);x.lineTo(31,-30);x.lineTo(26,40);x.lineTo(-26,40);x.closePath();x.fillStyle='#8a5a32';x.fill();
 x.fillStyle='rgba(255,255,255,.75)';rr(-22,-48,18,18,4,'rgba(255,255,255,.8)');rr(4,-40,18,18,4,'rgba(255,255,255,.8)');x.beginPath();x.moveTo(-34,-70);x.lineTo(34,-70);x.lineTo(26,40);x.lineTo(-26,40);x.closePath();x.lineWidth=6;x.strokeStyle=N;x.stroke();rr(-40,-82,80,14,6,'#f0f0f6',N,6);rr(6,-150,10,72,4,'#ff4fa3',N,4);x.restore()}
function plank(X,Y0,w,h,rot){x.save();x.translate(X,Y0);x.rotate(rot);rr(-w/2,-h/2,w,h,6,'#e0a060',N,7);x.restore()}
function street(t,sp){const g=x.createLinearGradient(0,0,0,1330);g.addColorStop(0,'#ff9a6a');g.addColorStop(1,'#ffcf8a');x.fillStyle=g;x.fillRect(-400,-400,1900,1730);
 for(let L of[[0,.35,'#c0607a',420],[1,.7,'#8a3a6a',560]]){x.fillStyle=L[2];for(let i=0;i<9;i++){const w=150+(i%3)*40,X=((i*230-t*sp*L[1])%2070+2070)%2070-500;x.fillRect(X,1330-L[3]-(i%4)*70,w,L[3]+(i%4)*70)}}
 x.fillStyle='#5a4a6a';x.fillRect(-400,1330,1900,700);x.fillStyle='#ffe27a';for(let i=0;i<8;i++){const X=((i*260-t*sp)%2080+2080)%2080-500;x.fillRect(X,1420,130,16)}}
function world(t,k){x.fillStyle='#1a3a8a';x.fillRect(-400,-400,1900,2400);const C=[[260,620,170,120],[330,860,90,170],[560,560,110,90],[600,800,120,170],[800,600,190,130],[860,900,90,70],[700,1080,40,30]];x.fillStyle='#3dbb7a';for(const[a,b,w,h]of C){x.beginPath();x.ellipse(a,b,w,h,0,0,7);x.fill();x.lineWidth=7;x.strokeStyle=N;x.stroke()}
 for(let i=0;i<70;i++){const r=rng(i+40),c=C[i%6],px=c[0]+(r()-.5)*c[2]*1.5,py=c[1]+(r()-.5)*c[3]*1.4,t0=i/70*.9,p=seg(k,t0,.08);if(p>0)marker(px,py,.32*(eo(p)+Math.sin(p*Math.PI)*.4),t)}}