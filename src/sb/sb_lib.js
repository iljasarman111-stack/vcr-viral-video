LOOKS.pa={sh:'#2fb06a',pn:'#3a3a4a',sk:'#f2c49a',hr:'#2a1a18'};
LOOKS.sb={sh:'#ff6fa8',pn:'#5a6ad0',sk:'#e8b48a',hr:'#f2c14e'};
function pA(X,Yy,t,o={}){woman('pa',X,Yy,t,{hc:'#2a1a18',...o})}
function sB(X,Yy,t,o={}){woman('sb',X,Yy,t,{hc:'#f2c14e',...o})}
function phone(px,py,s,glow,rot){x.save();x.translate(px,py);x.rotate(rot||0);x.scale(s,s);if(glow){const g=x.createRadialGradient(0,0,4,0,0,90);g.addColorStop(0,'rgba(180,230,255,'+(.55*glow)+')');g.addColorStop(1,'rgba(180,230,255,0)');x.fillStyle=g;x.fillRect(-90,-90,180,180)}rr(-22,-40,44,80,9,'#1a1a2a',N,5);rr(-17,-33,34,64,5,glow?'#9fe0ff':'#2a3a5a');x.restore()}
function hero(cx,cy,w,t,o={}){x.save();x.translate(cx,cy);x.lineJoin=x.lineCap='round';const O=4,bw=26*w;
 for(const d of[-1,1])rr(d*bw*.42-9,20,18,62,6,'#3a5aa0',N,O);
 x.fillStyle='#3a5aa0';x.beginPath();x.ellipse(0,18,bw*.95,22,0,0,7);x.fill();x.strokeStyle=N;x.lineWidth=O;x.stroke();
 x.fillStyle='#ffffff';x.beginPath();x.ellipse(0,-14,bw,38+w*4,0,0,7);x.fill();x.stroke();
 const ar=o.eat?Math.max(0,Math.sin(t*12))*.8:0;for(const d of[-1,1]){x.save();x.translate(d*bw*.9,-34);x.rotate(d*(.3-(d>0?ar*1.9:0)));rr(-7,0,14,46,7,'#c98a5e',N,O);x.restore()}
 const hy=-64-w*3;
 if(o.chin){const cp=o.chinP==null?1:o.chinP,jg=1+Math.sin(t*26)*.06*cp;x.fillStyle='#c98a5e';x.beginPath();x.ellipse(0,hy+20+9*cp,(13+w*5)*cp*jg,(15)*cp/jg,0,0,7);x.fill();x.strokeStyle=N;x.lineWidth=O;x.stroke();x.fillStyle='rgba(0,0,0,.12)';x.beginPath();x.ellipse(0,hy+36*cp,(9+w*3)*cp,4*cp,0,0,7);x.fill()}
 x.fillStyle='#c98a5e';x.beginPath();x.ellipse(0,hy,16+w*5,18+w*2,0,0,7);x.fill();x.strokeStyle=N;x.lineWidth=O;x.stroke();
 x.fillStyle='#1c1210';x.beginPath();x.arc(0,hy-10,17+w*4,Math.PI,0);x.fill();x.beginPath();x.arc(0,hy-28-w*2,9,0,7);x.fill();
 x.fillStyle=N;x.beginPath();x.arc(-6-w,hy-2,2.6,0,7);x.arc(6+w,hy-2,2.6,0,7);x.fill();x.strokeStyle=N;x.lineWidth=2.5;x.beginPath();x.arc(0,hy+6,5,.2,Math.PI-.2);x.stroke();
 if(o.eat){const bx=bw*.9-ar*bw*.7,by=-34+46-ar*70;burger(bx,by,.8)}
 x.restore()}
function coin(px,py,s,t){x.save();x.translate(px,py);x.scale(Math.abs(Math.cos(t*9))*s+.15*s,s);x.fillStyle='#ffd34a';x.beginPath();x.arc(0,0,9,0,7);x.fill();x.strokeStyle=N;x.lineWidth=3;x.stroke();x.restore()}
function cash(px,py,s,r){x.save();x.translate(px,py);x.rotate(r);x.scale(s,s);rr(-14,-8,28,16,3,'#5fd37a',N,3);x.restore()}
function deathScene(t,o){const g=x.createLinearGradient(0,0,0,200);g.addColorStop(0,'#7a6cff');g.addColorStop(.6,'#ff8fa8');g.addColorStop(1,'#ffc27a');x.fillStyle=g;x.fillRect(0,0,300,200);
 x.fillStyle='#4a3a6a';for(let i=0;i<6;i++)x.fillRect(i*52,60+(i%3)*18,44,110);x.fillStyle='#ffe9a8';for(let i=0;i<6;i++)for(let j=0;j<3;j++)x.fillRect(i*52+8+j*12,80+(i%3)*18,6,8);
 x.fillStyle='#4a4a5a';x.fillRect(0,160,300,40);x.fillStyle='#ffd34a';for(let i=0;i<6;i++)x.fillRect(10+i*55,178,26,4);
 const f=o.fall||0;x.save();x.translate(150,170);x.rotate(-f*Math.PI/2);hero(0,-82*(1-f)-20*f,1,0,{});x.restore();
 const b=o.burst||0;if(b>0)for(let i=0;i<14;i++){const a=-Math.PI*(.15+.7*(i/13)),v=60+((i*37)%50),px=150+Math.cos(a)*v*b*1.6,py=140+Math.sin(a)*v*b*1.7+b*b*60;x.globalAlpha=Math.max(0,1-b*.7);if(i%3==0)cash(px,py,1,t*5+i);else coin(px,py,1,t+i);x.globalAlpha=1}
 if(o.gray){x.save();x.globalCompositeOperation='saturation';x.fillStyle='rgba(128,128,128,'+o.gray+')';x.fillRect(0,0,300,200);x.restore();x.fillStyle='rgba(0,0,0,'+o.gray*.35+')';x.fillRect(0,0,300,200)}}
function gameTV(X,Y,w,h,sk,t,o){x.save();x.translate(X,Y);x.transform(1,sk,0,1,0,0);rr(-12,-12,w+24,h+24,12,'#0a0814',N,10);x.save();x.beginPath();x.roundRect(0,0,w,h,6);x.clip();x.scale(w/300,h/200);
 if(o.paused){deathScene(0,o);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,0,300,200);x.fillStyle='#ffffff';x.fillRect(132,80,12,40);x.fillRect(156,80,12,40)}else deathScene(t,o);
 x.restore();x.fillStyle='rgba(255,255,255,.08)';x.beginPath();x.moveTo(0,0);x.lineTo(w*.4,0);x.lineTo(0,h*.6);x.closePath();x.fill();x.restore();
 rr(X+20,Y+h+20+sk*w*.5,w-40,14,6,'#2a2a3a',N,6)}
// ---------- the living room ----------
const TVX=960,TVY=760,TVW=190,TVH=130,TVS=.15;
function home(t,o){const g=x.createLinearGradient(0,200,0,1330);g.addColorStop(0,'#5a3a6a');g.addColorStop(1,'#7a4a6a');x.fillStyle=g;x.fillRect(-700,-700,2500,2100);
 x.fillStyle='rgba(255,255,255,.05)';for(let i=-6;i<20;i++)x.fillRect(i*96,-700,48,2030);
 // window over the couch (day and night pass)
 const sky=o.sky||0,d=(Math.cos(sky*Math.PI*2)+1)/2;rr(440,440,200,190,10,'#f4ead8',N,9);x.save();x.beginPath();x.rect(452,452,176,166);x.clip();x.fillStyle=d>.5?'#8fd3ff':'#1d1a4a';x.fillRect(452,452,176,166);const sa=sky*Math.PI*2;x.fillStyle=d>.5?'#fff3b0':'#f4f0ff';x.beginPath();x.arc(540+Math.sin(sa)*70,600-Math.abs(Math.cos(sa))*110,20,0,7);x.fill();x.fillStyle=d>.5?'#5a8ab0':'#141236';for(let i=0;i<5;i++)x.fillRect(452+i*36,560+(i%3)*16,28,70);x.restore();x.fillStyle='#f4ead8';x.fillRect(536,452,8,166);
 // front door: dark opening + leaf that swings (open 0..1)
 rr(100,600,200,730,8,'#1a1226',N,9);if(o.door!=null)doorLeaf(o.door);
 rr(955,900,200,430,10,'#5a3418',N,9);rr(971,930,168,120,8,'rgba(0,0,0,.15)');
 const f=x.createLinearGradient(0,1330,0,1900);f.addColorStop(0,'#c8925a');f.addColorStop(1,'#8a5a30');x.fillStyle=f;x.fillRect(-700,1330,2500,800);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-700,1330);x.lineTo(1800,1330);x.stroke()}
function doorLeaf(op){x.save();x.translate(100,600);x.scale(1-op*.82,1);rr(0,0,200,730,8,'#a8703c',N,9);rr(22,30,156,300,8,'rgba(0,0,0,.12)');rr(22,360,156,340,8,'rgba(0,0,0,.12)');x.fillStyle='#ffd34a';x.beginPath();x.arc(170,380,12,0,7);x.fill();x.restore()}
function sofaB(){rr(330,1050,400,140,40,'#2f9e96',N,10);for(const a of[350,710])rr(a-40,1090,80,240,30,'#258a82',N,10)}
function sofaF(){rr(340,1150,380,105,24,'#38b0a8',N,10);rr(360,1250,26,80,6,'#3a2418',N,6);rr(676,1250,26,80,6,'#3a2418',N,6)}
function homeLights(){LIGHTS=[[TVX-40,840,520,'rgba(255,150,200,.42)'],[540,560,640,'rgba(255,220,170,.3)'],[200,800,520,'rgba(255,190,130,.2)']]}
