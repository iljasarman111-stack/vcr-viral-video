LOOKS.op={sh:'#6ac0e8',pn:'#3a3a5a',sk:'#e9b48c',hr:'#ddd'};LOOKS.ow={sh:'#ffd34a',pn:'#6a4a9c',sk:'#c68a5a',hr:'#ddd'};
const BL=(t,off)=>(((t+off)%3.1)<.11?1:0);
const GX=540,GY=1180;
function studioPhones(X,Yy,s){x.save();x.translate(X,Yy-282*s);x.scale(s,s);x.lineWidth=20;x.strokeStyle=N;x.beginPath();x.arc(0,-14,98,Math.PI*1.04,Math.PI*1.96);x.stroke();x.lineWidth=11;x.strokeStyle='#3a3e52';x.stroke();for(const d of[-1,1])rr(d*96-20,-36,40,66,16,'#2b2e3d',N,8);x.restore()}
function specs(X,Yy,s){x.save();x.translate(X,Yy-282*s-6*s);x.scale(s,s);x.strokeStyle=N;x.lineWidth=7;x.fillStyle='rgba(200,230,255,.35)';for(const d of[-1,1]){x.beginPath();x.arc(d*28,0,22,0,7);x.fill();x.stroke()}x.beginPath();x.moveTo(-6,0);x.lineTo(6,0);x.stroke();x.restore()}
function bun(X,Yy,s){x.save();x.translate(X,Yy-282*s);x.scale(s,s);x.beginPath();x.arc(0,-112,40,0,7);x.fillStyle='#d9d6e2';x.fill();x.lineWidth=9;x.strokeStyle=N;x.stroke();x.restore()}
function shat(X,Yy,s,k){if(k<=0)return;const p=back(k);x.save();x.translate(X,Yy-282*s-70*s);x.scale(s*p,s*p);x.rotate(-.22);x.beginPath();x.moveTo(-84,0);x.quadraticCurveTo(-30,-170,70,-150);x.quadraticCurveTo(40,-60,84,0);x.closePath();x.fillStyle='#e8333f';x.fill();x.lineWidth=9;x.lineJoin='round';x.strokeStyle=N;x.stroke();rr(-96,-16,192,40,20,'#fff',N,8);x.beginPath();x.arc(78,-150,22,0,7);x.fillStyle='#fff';x.fill();x.lineWidth=7;x.stroke();x.restore()}
// grandma: o.hat (santa hat 0..1)
function nan(X,Yy,t,o={}){bun(X,Yy,S);guy('nan',X,Yy,S,t,{old:1,beard:0,lid:Math.max(o.lid||0,o.nb?0:BL(t,.9)),...o});specs(X,Yy,S);if(o.phones)studioPhones(X,Yy,S);shat(X,Yy,S,o.hat||0)}
function armchair(X,Y0){rr(X-150,Y0-120,300,200,44,'#c94a4a',N,10);rr(X-172,Y0-60,56,180,22,'#a83a3a',N,9);rr(X+116,Y0-60,56,180,22,'#a83a3a',N,9);rr(X-136,Y0+20,272,80,22,'#a83a3a',N,9);rr(X-130,Y0+96,24,50,8,'#5a2a1a',N,6);rr(X+106,Y0+96,24,50,8,'#5a2a1a',N,6)}
function console1(X,Y0,s,col){x.save();x.translate(X,Y0);x.scale(s,s);const g=x.createLinearGradient(0,-190,0,190);g.addColorStop(0,col[0]);g.addColorStop(1,col[1]);x.fillStyle=g;x.beginPath();x.roundRect(-150,-190,300,380,22);x.fill();x.lineWidth=10;x.strokeStyle=N;x.stroke();
 rr(-112,-150,224,250,16,'#ffffff',N,7);rr(-50,-128,100,200,18,col[2],N,6);x.fillStyle=col[3];x.fillRect(-44,-40,88,7);pad(0,150,0);x.fillStyle='rgba(255,255,255,.25)';x.fillRect(-140,-180,26,360);x.restore()}
const BLUE=['#3a7bff','#1f4fc8','#f2f4fa','#3a7bff'],GREEN=['#3ad06a','#1f8a3c','#1c1c24','#3ad06a'];
function gift(X,Y0,s,t,tear=0){x.save();x.translate(X,Y0);x.scale(s,s);
 if(tear<1){x.save();if(tear>0){x.beginPath();x.rect(-400,-400,800,800);x.moveTo(-160,-140);for(let i=0;i<=8;i++)x.lineTo(-160+i*40,-140+(i%2?24:0)+lerp(0,330,tear));x.lineTo(160,-140);x.closePath();x.clip('evenodd')}
  const g=x.createLinearGradient(-160,-140,160,170);g.addColorStop(0,'#fff2a0');g.addColorStop(.45,'#ffd34a');g.addColorStop(1,'#e09a20');x.fillStyle=g;x.beginPath();x.roundRect(-160,-140,320,310,16);x.fill();x.lineWidth=10;x.strokeStyle=N;x.stroke();
  x.fillStyle='#e8333f';x.fillRect(-26,-140,52,310);x.fillRect(-160,-6,320,46);x.lineWidth=6;x.strokeStyle=N;x.strokeRect(-26,-140,52,310);x.strokeRect(-160,-6,320,46);
  for(const d of[-1,1]){x.save();x.scale(d,1);x.beginPath();x.moveTo(0,-140);x.bezierCurveTo(40,-230,120,-200,80,-150);x.bezierCurveTo(60,-130,20,-136,0,-140);x.fillStyle='#e8333f';x.fill();x.lineWidth=7;x.stroke();x.restore()}
  x.beginPath();x.arc(0,-142,16,0,7);x.fillStyle='#c81f2c';x.fill();x.lineWidth=6;x.stroke();x.fillStyle='rgba(255,255,255,.35)';x.fillRect(-148,-128,22,280);x.restore()}
 x.restore()}
function shreds(t,t0,X,Y0){const u=t-t0;if(u<0||u>1.2)return;for(let i=0;i<12;i++){const sd=i%2?1:-1,a=sd>0?-.5+(i%6)*.16:Math.PI+.5-(i%6)*.16,v=620+((i*37)%5)*70,px=X+sd*120+Math.cos(a)*v*u,py=Y0+60+Math.sin(a)*v*u+1100*u*u;x.save();x.translate(px,py);x.rotate(u*8+i);x.fillStyle=i%3?'#ffd34a':'#e8333f';x.beginPath();x.moveTo(-30,-18);x.lineTo(32,-10);x.lineTo(20,22);x.lineTo(-24,14);x.closePath();x.fill();x.lineWidth=5;x.strokeStyle=N;x.stroke();x.restore()}}
function cloud(X,Y0,k,inner,sc=1,tl=1){if(k<=0)return;const p=back(k)*sc;x.save();x.translate(X,Y0);x.scale(p,p);x.fillStyle='#fff';x.strokeStyle=N;x.lineWidth=10;
 const B=[[0,0,170],[-130,30,110],[130,30,110],[-70,-90,110],[80,-90,110],[0,110,120]];x.beginPath();for(const[a,b,r]of B){x.moveTo(a+r,b);x.arc(a,b,r,0,7)}x.stroke();x.beginPath();for(const[a,b,r]of B){x.moveTo(a+r,b);x.arc(a,b,r,0,7)}x.fill();
 if(tl)for(const[a,b,r]of[[-170,230,30],[-230,300,18]]){x.beginPath();x.arc(a,b,r,0,7);x.fill();x.stroke()}inner();x.restore()}
function snowwin(t,X,Y0,w,h){rr(X-10,Y0-10,w+20,h+20,14,'#f4e8d8',N,9);x.save();x.beginPath();x.rect(X,Y0,w,h);x.clip();const g=x.createLinearGradient(0,Y0,0,Y0+h);g.addColorStop(0,'#7ab8ff');g.addColorStop(1,'#d8ecff');x.fillStyle=g;x.fillRect(X,Y0,w,h);x.fillStyle='#fff';for(let i=0;i<22;i++){const px=X+((i*97)%w),py=Y0+((i*53+t*90*(1+i%3*.3))%h);x.beginPath();x.arc(px,py,6+i%3*2,0,7);x.fill()}x.fillStyle='#fff';x.fillRect(X,Y0+h-30,w,30);x.restore();x.lineWidth=8;x.strokeStyle=N;x.beginPath();x.moveTo(X+w/2,Y0);x.lineTo(X+w/2,Y0+h);x.moveTo(X,Y0+h/2);x.lineTo(X+w,Y0+h/2);x.stroke()}
function xtree(X,Y0,s,t){x.save();x.translate(X,Y0);x.scale(s,s);rr(-22,0,44,70,6,'#6a3a1c',N,8);for(let i=0;i<3;i++){const w=230-i*55,yy=-i*120;x.beginPath();x.moveTo(-w,yy);x.lineTo(0,yy-190);x.lineTo(w,yy);x.closePath();x.fillStyle='#1f8a5a';x.fill();x.lineWidth=9;x.strokeStyle=N;x.stroke()}const r=rng(7);for(let i=0;i<16;i++){const yy=-r()*330,w=(230-(-yy/120)*55)*.8;x.fillStyle=[P,Y,C,M][i%4];x.globalAlpha=.6+.4*Math.sin(t*4+i);x.beginPath();x.arc((r()-.5)*2*w*(1+yy/420),yy-10,11,0,7);x.fill()}x.globalAlpha=1;x.fillStyle=Y;x.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rr2=i%2?14:34;x.lineTo(Math.cos(a)*rr2,-452+Math.sin(a)*rr2)}x.fill();x.lineWidth=6;x.strokeStyle=N;x.stroke();x.restore()}
// residence lounge with the tree, the TV and a snowy window
function lounge(t,o={}){wallroom('#ffe3c4','#f4c49a');x.fillStyle='rgba(200,90,60,.10)';for(let i=0;i<14;i++)x.fillRect(-120+i*100,-200,10,1530);
 const TX=o.tvx??560,TY=o.tvy??450;if(o.win!==0)snowwin(t,110,430,250,300);rr(TX,TY,420,260,20,'#08060f',N,12);x.save();x.beginPath();x.roundRect(TX+18,TY+18,384,224,8);x.clip();hd(t,TX+18,TY+18,384,224);x.restore();rr(TX+180,TY+262,60,22,6,'#1a1428',N,6);
 x.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<9;i++){x.beginPath();x.arc(80+i*120,330+Math.sin(i)*14,10,0,7);x.fill()}x.strokeStyle='#2fae4a';x.lineWidth=8;x.beginPath();x.moveTo(40,320);for(let i=0;i<9;i++)x.quadraticCurveTo(100+i*120,370,140+i*120,325);x.stroke();
 if(o.tree!==0)xtree(o.tx||900,o.ty||1300,o.ts||.62,t)}
// radio studio
function studio(t){const g=x.createLinearGradient(0,0,0,1330);g.addColorStop(0,'#2a1e52');g.addColorStop(1,'#4a2a7a');x.fillStyle=g;x.fillRect(-400,-400,1900,1730);
 for(let r=0;r<8;r++)for(let c=0;c<10;c++){const X=-60+c*120,Y0=320+r*120;x.fillStyle=(r+c)%2?'#3a2a68':'#33245e';x.beginPath();x.roundRect(X,Y0,110,110,14);x.fill()}
 const on=.6+.4*Math.abs(Math.sin(t*3));x.save();x.globalAlpha=on*.5;const rg=x.createRadialGradient(860,520,10,860,520,160);rg.addColorStop(0,'#ff4a4a');rg.addColorStop(1,'rgba(255,74,74,0)');x.fillStyle=rg;x.fillRect(700,360,320,320);x.restore();x.beginPath();x.arc(860,520,52,0,7);x.fillStyle=`rgb(${200+55*on},40,50)`;x.fill();x.lineWidth=10;x.strokeStyle=N;x.stroke();
 x.fillStyle='#6a5a7a';x.fillRect(-400,1330,1900,700)}
function sdesk(){rr(60,1225,960,56,12,'#8a5530',N,10);rr(90,1278,900,420,10,'#6a3e1e',N,10);x.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<6;i++){x.beginPath();x.roundRect(150+i*140,1330,100,300,12);x.fill()}rr(170,1175,150,56,10,'#3a3e52',N,7);for(let i=0;i<4;i++)rr(186+i*34,1187,22,30,5,['#2fc98a','#ffd34a','#ff6fa0','#3a8bff'][i])}
function mic(X,Y0,s){x.save();x.translate(X,Y0);x.scale(s,s);x.lineWidth=14;x.strokeStyle=N;x.beginPath();x.moveTo(260,-260);x.lineTo(110,-40);x.lineTo(40,0);x.stroke();x.lineWidth=7;x.strokeStyle='#8a8aa0';x.beginPath();x.moveTo(260,-260);x.lineTo(110,-40);x.lineTo(40,0);x.stroke();x.save();x.rotate(-.5);rr(-50,-34,110,68,34,'#5a5a70',N,9);x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=4;for(let i=0;i<5;i++){x.beginPath();x.moveTo(-34+i*18,-26);x.lineTo(-34+i*18,26);x.stroke()}x.restore();x.restore()}
function headsetG(X,Y0,s){x.save();x.translate(X,Y0);x.scale(s,s);x.strokeStyle=N;x.lineWidth=22;x.beginPath();x.arc(0,0,80,Math.PI*1.05,Math.PI*1.95);x.stroke();x.strokeStyle='#2fae4a';x.lineWidth=12;x.stroke();for(const d of[-1,1])rr(d*80-24,-14,48,70,18,'#2a2a34',N,8);x.restore()}
function main(t){x.save();
 if(t<K.L2){ // HOOK: an 82-year-old grandma, controller in hand, fully into GTA 6
  cam(lerp(1.45,1.5,eio(seg(t,0,K.L2)))*punch(t,0,.22,.05),560,1000,540,900);lounge(t,{tvx:350,tvy:540,win:0,tx:960,ty:1300,ts:.62});
  guy('op',368,FY,S*.92,t,{stand:1,old:1,mouth:'cheer',wide:1,lx:1,ly:-.3,L:[-100,-270+Math.sin(t*10)*20],R:[100,-270-Math.sin(t*10)*20]});
  armchair(560,GY);const w=Math.sin(t*16)*.18;nan(560,GY,t,{mouth:'grin',brow:1,lx:0,ly:-.5,L:[-40,-150],R:[40,-150]});pad(560,GY-150*S,w)}
 else if(t<K.L3){ // RADIO: she asks for a PlayStation (the wish appears)
  const tk=on(t,K.L2,K.L2+1.9)&&Math.sin(t*22)>0;cam(1.45*punch(t,K.L2,.2,.04),560,1000,540,900);studio(t);
  nan(420,GY,t,{mouth:tk?'o':'smile',brow:-1,lx:.6,ly:-.1,phones:1,L:[-40,-150],R:[40,-150]});sdesk();mic(555,GY-240*S,.9);
  cloud(690,700,seg(t,K.L2+.9,.35),()=>console1(0,0,.6,BLUE),.62)}
 else if(t<K.GIFT){ // CHRISTMAS: the tree... and a golden gift pops under it
  const p=seg(t,K.L3+.75,.3);cam(lerp(1.3,1.38,seg(t,K.L3,.95)),540,1010,540,900);lounge(t,{tx:540,ty:1215,ts:.85});if(p>0)gift(540,1225,.5*back(p),t);if(p>0)twinkle(420,1060,seg(t,K.L3+.85,.4)),twinkle(680,1120,seg(t,K.L3+.95,.4))}
 else if(t<K.SIL){ // INSERT: the golden gift, big and centred
  cam(1.0,540,960,540,960);x.fillStyle='#2a1e52';x.fillRect(-400,-400,1900,2800);x.save();x.globalAlpha=.35;xtree(540,1500,1.4,t);x.restore();gift(540,980+Math.sin(t*3)*6,1.55,t);twinkle(330,700,seg(t,K.GIFT+.05,.45));twinkle(760,1180,seg(t,K.GIFT+.25,.45));twinkle(780,760,seg(t,K.GIFT+.4,.45))}
 else if(t<K.L4){ // SILENCE: gift on her lap. She shakes it, eyes wide
  const sh=on(t,K.SIL+.35,K.SIL+.75)?Math.sin(t*44)*6:0;cam(1.6,GX,1020,540,880);lounge(t,{tx:900,ty:1300,ts:.62});armchair(GX,GY);
  nan(GX,GY,t,{mouth:'o',wide:1,nb:1,lx:0,ly:.5,L:[-150,-120],R:[150,-120]});gift(GX+sh,GY-90,.55,t)}
 else if(t<K.L5){ // IT WASN'T A PLAYSTATION: she tears it. green underneath. the blue wish pops
  const tr=eo(seg(t,K.L4+.1,.7));cam(1.6,GX,1000,540,880);lounge(t,{tx:900,ty:1300,ts:.62});armchair(GX,GY);
  nan(GX,GY,t,{mouth:tr>.6?'flat':'o',brow:0,wide:1,ly:tr>.6?-.4:.5,nb:1,lx:0,L:[-150,-120],R:[150,-120]});console1(GX,GY-90,.42,GREEN);gift(GX,GY-90,.55,t,tr);shreds(t,K.L4+.15,GX,GY-160);
  const cb=seg(t,K.L4+.75,.5);if(cb<1)cloud(702,712,1-cb,()=>console1(0,0,.6,BLUE),.4,0)}
 else if(t<K.L6){ // IT WAS AN XBOX! plus three controllers and a headset
  const u=t-K.L5;cam(1.0*punch(t,K.L5,.22,.07),540,960,540,960);const g=x.createRadialGradient(540,960,60,540,960,900);g.addColorStop(0,'#5ae88a');g.addColorStop(1,'#145a2c');x.fillStyle=g;x.fillRect(-400,-400,1900,2800);
  x.save();x.translate(540,980);x.rotate(t*.3);x.fillStyle='rgba(255,255,255,.1)';for(let i=0;i<12;i++){x.rotate(Math.PI/6);x.beginPath();x.moveTo(0,0);x.lineTo(1100,-140);x.lineTo(1100,140);x.closePath();x.fill()}x.restore();
  console1(540,1030,1.25*back(seg(u,0,.3)),GREEN);for(let i=0;i<3;i++){const k=back(seg(u,.35+i*.15,.3));if(k>0){x.save();x.translate(270+i*270,560);x.scale(2.3*k,2.3*k);x.rotate((i-1)*.18);pad(0,0,0);x.restore()}}
  const hk=back(seg(u,.8,.3));if(hk>0)headsetG(540,1430,1.1*hk);twinkle(240,860,seg(u,.1,.45));twinkle(860,1200,seg(u,.3,.45))}
 else if(t<K.WIDE){ // AT HER AGE... SANTA STILL EXISTS: close-up, the hat pops on, she hugs her console
  cam(1.75*punch(t,K.L6,.2,.04),GX,1000,540,880);lounge(t,{tx:900,ty:1300,ts:.62});armchair(GX,GY);
  const hb=seg(t,K.L6+.6,.3);nan(GX,GY,t,{mouth:hb>0?'cheer':'grin',lid:hb>0?.75:0,nb:1,ly:-.2,hat:hb,L:[-150,-120],R:[150,-120]});console1(GX,GY-90,.42,GREEN);
  if(hb>0){twinkle(GX-150,820,seg(t,K.L6+.7,.45));twinkle(GX+160,800,seg(t,K.L6+.85,.45))}}
 else if(t<K.CARD){ // everyone playing together with the extra controllers
  const pl=Math.sin(t*16)*.2,bo=Math.abs(Math.sin((t-K.WIDE)*9))*6;cam(1.3,540,1010,540,900);lounge(t,{tx:960,ty:1300,ts:.62});
  guy('op',330,FY,S*.92,t,{stand:1,old:1,mouth:'cheer',lx:1,ly:-.2,lid:.5,L:[-50,-150],R:[50,-150]});
  guy('ow',750,FY,S*.92,t,{stand:1,old:1,mouth:'cheer',lx:-1,ly:-.2,lid:.5,L:[-50,-150],R:[50,-150]});bun(750,FY,S*.92);
  armchair(GX,GY);pad(330,FY-140*S*.92,pl);pad(750,FY-140*S*.92,-pl);nan(GX,GY-bo,t,{mouth:'cheer',lid:.75,nb:1,ly:-.3,hat:1,L:[-40,-150],R:[40,-150]});pad(GX,GY-bo-150*S,pl)}
 else card2(t)
 x.restore()}
window.DUR=K.DUR;window.SC=[[0,2.68],[2.68,2.07],[4.75,.95],[5.7,.73],[6.43,.94],[7.37,1.48],[8.85,1.1],[9.95,1.15],[11.1,.7],[11.8,1.2]];
</script>
