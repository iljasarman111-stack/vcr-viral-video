const BL=(t,off)=>(((t+off)%3.1)<.11?1:0);
const SIT=1150;
// ---------- the wife: gf look, hair follows the head ----------
function wHair(X,Yy,s,o,back){x.save();x.translate(X,Yy);x.rotate(o.rot||0);x.scale(s*(o.sx||1),s*(o.sy||1));x.translate(o.hx||0,-282+(o.hy||0));x.rotate(o.hr||0);
 x.fillStyle='#2a1a18';x.strokeStyle=N;x.lineWidth=9;x.lineJoin='round';x.lineCap='round';
 if(back){x.beginPath();x.roundRect(-98,-70,196,236,64);x.fill();x.stroke()}
 else{x.beginPath();x.moveTo(-78,-6);x.quadraticCurveTo(-88,-106,0,-102);x.quadraticCurveTo(88,-106,78,-6);x.quadraticCurveTo(52,-60,12,-52);x.quadraticCurveTo(-42,-50,-78,-6);x.closePath();x.fill();x.stroke();
  if(o.messy){for(const[a,b,c,d]of[[-44,-94,-80,-146],[-6,-102,4,-162],[30,-98,72,-150],[62,-74,114,-104]]){x.beginPath();x.moveTo(a,b);x.quadraticCurveTo((a+c)/2+14,(b+d)/2,c,d);x.strokeStyle=N;x.lineWidth=17;x.stroke();x.strokeStyle='#2a1a18';x.lineWidth=8;x.stroke()}}
  if(o.glint){const c=['#35e0ff','#ff5fa0','#ffd34a'][Math.floor(o.glint*6)%3];for(const d of[-1,1]){rr(d*28+2,-16,9,7,2,c)}}
  if(o.tired){x.strokeStyle='rgba(110,60,140,.8)';x.lineWidth=6;for(const d of[-1,1]){x.beginPath();x.arc(d*28,-6,27,.5,Math.PI-.5);x.stroke()}}
  if(!(o.lid>.3)&&!o.blink){const ew=o.wide?21:16,ey=ew*(o.wide?1.12:1);x.strokeStyle=N;x.lineWidth=5;for(const d of[-1,1]){for(const[k,a]of[[0,.55],[1,.85]]){const px=d*28+d*ew*Math.cos(a),py=-6-ey*Math.sin(a);x.beginPath();x.moveTo(px,py);x.lineTo(px+d*11,py-9);x.stroke()}}}}
 x.restore()}
function wife(X,Yy,t,o={}){const s=o.s||S;wHair(X,Yy,s,o,1);guy('gf',X,Yy,s,t,{beard:0,...o});wHair(X,Yy,s,o,0)}
function hub(X,Yy,t,o={}){guy('fan',X,Yy,o.s||S,t,o)}
// game avatar (generic, not a Rockstar design)
function av(X,Yy,s,t,o={}){guy('g2',X,Yy,s,t,{stand:1,beard:0,...o});x.save();x.translate(X,Yy);x.scale(s,s);x.translate(o.hx||0,-282+(o.hy||0));x.rotate(o.hr||0);
 x.fillStyle='#1c1210';x.strokeStyle=N;x.lineWidth=9;x.beginPath();x.moveTo(-76,-14);x.quadraticCurveTo(-80,-100,0,-98);x.quadraticCurveTo(80,-100,76,-14);x.quadraticCurveTo(40,-62,-10,-56);x.quadraticCurveTo(-50,-54,-76,-14);x.closePath();x.fill();x.stroke();x.restore()}
// ---------- living room, seen from the TV ----------
function lroom(t,dawn){const g=x.createLinearGradient(0,0,0,1290);if(dawn){g.addColorStop(0,'#ffd2ae');g.addColorStop(1,'#f3a08e')}else{g.addColorStop(0,'#221446');g.addColorStop(1,'#3c226c')}x.fillStyle=g;x.fillRect(-500,-500,2100,1790);
 x.fillStyle=dawn?'rgba(255,255,255,.08)':'rgba(255,255,255,.035)';for(let i=0;i<16;i++)x.fillRect(-150+i*115,-500,56,1790);
 skywin(150,440,280,280,dawn?.18:.5);
 rr(690,520,230,780,10,'#8a5530',N,12);x.fillStyle=dawn?'#ffe6c4':'#120a26';x.fillRect(712,542,186,758);
 rr(40,700,60,70,10,dawn?'#ffe07a':'#ffd34a',N,7);x.fillStyle=dawn?'#c89a4a':'#8a6a2a';x.fillRect(64,770,12,400);
 const f=x.createLinearGradient(0,1290,0,1990);f.addColorStop(0,dawn?'#b0705a':'#2a1a48');f.addColorStop(1,dawn?'#7a4a3a':'#140a28');x.fillStyle=f;x.fillRect(-500,1290,2100,900);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-500,1290);x.lineTo(1600,1290);x.stroke()}
function sofaBack(){rr(130,960,610,240,60,'#3d5ad8',N,12);x.lineWidth=7;x.strokeStyle='rgba(40,10,30,.45)';x.beginPath();x.moveTo(435,980);x.lineTo(435,1170);x.stroke()}
function sofaFront(){rr(110,1130,650,140,50,'#4a6ae8',N,12);rr(90,1050,90,230,40,'#2f48b8',N,12);rr(690,1050,90,230,40,'#2f48b8',N,12)}
function ctable(){rr(150,1222,580,30,10,'#a8703c',N,9);rr(172,1250,536,90,8,'#8a5530',N,9);x.fillStyle='#ffe07a';x.strokeStyle=N;x.lineWidth=7;x.beginPath();x.ellipse(600,1212,62,22,0,0,7);x.fill();x.stroke();x.fillStyle='#ffb04d';for(const[a,b]of[[-30,-10],[0,-18],[28,-8]]){x.beginPath();x.arc(600+a,1206+b,14,0,7);x.fill();x.stroke()}}
function glowTV(t,a){x.save();x.globalCompositeOperation='lighter';const c=['53,224,255','255,95,160','255,211,74'][Math.floor(t*6)%3];const g=x.createRadialGradient(470,1500,60,470,1500,1000);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(-500,-500,2100,2600);x.restore()}
// ---------- bedroom ----------
function broom2(t){const g=x.createLinearGradient(0,0,0,1330);g.addColorStop(0,'#ffe6cc');g.addColorStop(1,'#ffc7ae');x.fillStyle=g;x.fillRect(-500,-500,2100,1830);
 x.fillStyle='rgba(200,90,60,.08)';for(let i=0;i<16;i++)x.fillRect(-150+i*100,-500,10,1830);
 skywin(640,390,260,260,.18);
 rr(150,770,780,360,50,'#8a5530',N,12);rr(185,805,710,120,34,'#a8693c');
 rr(300,935,220,110,50,'#ffffff',N,8)}
function coldPillow(t,k){rr(560,935,220,110,50,lerpC('#ffffff','#c6ecff',k),N,8);if(k<=0)return;
 x.fillStyle='rgba(255,255,255,.9)';x.strokeStyle=N;x.lineWidth=5;for(let i=0;i<6;i++){const ix=585+i*34,h=(22+(i%3)*14)*k;x.beginPath();x.moveTo(ix-11,1040);x.lineTo(ix+11,1040);x.lineTo(ix,1040+h);x.closePath();x.fillStyle='#e6f8ff';x.fill();x.stroke()}
 x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=6;for(const[a,b]of[[610,975],[670,960],[735,985],[700,1010]]){x.beginPath();x.moveTo(a-12,b);x.lineTo(a+12,b);x.moveTo(a,b-12);x.lineTo(a,b+12);x.stroke()}
 x.save();x.globalAlpha=.55*k;x.fillStyle='#fff';for(let i=0;i<4;i++){const q=((t*.7)+i/4)%1;x.beginPath();x.ellipse(620+i*42+Math.sin(t*3+i)*14,920-q*140,26+q*20,12+q*8,0,0,7);x.globalAlpha=.5*k*(1-q);x.fill()}x.restore()}
function blanket2(){rr(110,1085,860,700,56,'#6a7ae8',N,12);x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=12;for(let i=0;i<5;i++){x.beginPath();x.moveTo(170+i*170,1115);x.lineTo(130+i*170,1330);x.stroke()}}
// ---------- the game (on the TV, full screen) ----------
function gsky(t){const g=x.createLinearGradient(0,0,0,800);g.addColorStop(0,'#2a1060');g.addColorStop(.6,'#ff5fa0');g.addColorStop(1,'#ffb04d');x.fillStyle=g;x.fillRect(-300,-300,1700,1200);
 x.fillStyle='#ffe27a';x.beginPath();x.arc(760,640,120,0,7);x.fill();
 x.fillStyle='#2a1450';for(const[bx,bw,bh]of[[0,90,260],[100,70,380],[180,110,230],[320,60,420],[390,90,300],[820,80,330],[910,100,250],[1010,90,360]]){x.fillRect(bx-40,800-bh,bw,bh);x.fillStyle='rgba(255,216,138,.85)';for(let r=0;r<Math.floor(bh/46);r++)for(let c=0;c<2;c++)x.fillRect(bx-40+12+c*26,800-bh+16+r*46,12,16);x.fillStyle='#2a1450'}}
function palmT(X,Y0,s,t){x.save();x.translate(X,Y0);x.scale(s,s);x.strokeStyle='#3a1a40';x.lineWidth=26;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(30,-200,10,-420);x.stroke();x.fillStyle='#3a1a40';for(let i=0;i<6;i++){x.save();x.translate(10,-420);x.rotate(-2.6+i*.95+Math.sin(t*2+i)*.05);x.beginPath();x.ellipse(110,0,120,26,0,0,7);x.fill();x.restore()}x.restore()}
function pedLight(green){rr(784,880,22,330,6,'#2a2a3a',N,6);rr(742,690,106,200,20,'#15102b',N,8);x.lineWidth=6;x.strokeStyle=N;
 x.fillStyle=green?'#4a1a24':R;x.beginPath();x.arc(795,742,36,0,7);x.fill();x.stroke();x.fillStyle=green?M:'#163a2a';x.beginPath();x.arc(795,838,36,0,7);x.fill();x.stroke();
 if(green){x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(795,838,10,795,838,120);g.addColorStop(0,'rgba(61,255,176,.6)');g.addColorStop(1,'rgba(61,255,176,0)');x.fillStyle=g;x.fillRect(660,700,280,280);x.restore()}
 else{x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(795,742,10,795,742,120);g.addColorStop(0,'rgba(255,53,88,.55)');g.addColorStop(1,'rgba(255,53,88,0)');x.fillStyle=g;x.fillRect(660,600,280,280);x.restore()}}
function gstreet(t,green){gsky(t);palmT(80,800,.7,t);palmT(990,800,.8,t);
 rr(-300,780,1700,50,0,'#d8c2b0',N,8);x.fillStyle='#2a2440';x.fillRect(-300,830,1700,380);
 x.fillStyle='#ffd34a';for(let i=-2;i<14;i++)x.fillRect(i*110-20,1016,60,10);
 x.fillStyle='#f4f0ff';for(let i=0;i<6;i++)x.fillRect(400,846+i*60,280,34);
 x.fillStyle='#d8c2b0';x.fillRect(-300,1210,1700,1100);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-300,1210);x.lineTo(1400,1210);x.stroke();
 pedLight(green)}
function zoomCars(t,a,b){if(t<a||t>b)return;const u=t-a;const cs=[['#35e0ff',0],['#f2f2f2',1],['#ffd34a',0],['#9a5cff',0]];
 for(let i=0;i<4;i++){const px=-500+((u*2900+i*650)%2400);car(px,990,.72,cs[i][0],1,cs[i][1],t);x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=6;for(let k=0;k<3;k++){x.beginPath();x.moveTo(px-200-k*20,930+k*26);x.lineTo(px-360-k*30,930+k*26);x.stroke()}}
 for(let i=0;i<3;i++){const px=1500-((u*3300+i*800)%2400);car(px,1170,.8,['#ff6f4f','#2fc98a','#f2f2f2'][i],-1,i==2,t);x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=6;for(let k=0;k<3;k++){x.beginPath();x.moveTo(px+200+k*20,1100+k*26);x.lineTo(px+360+k*30,1100+k*26);x.stroke()}}}
function manatee(X,wl,s,t,k){const cy=wl+40*s+(1-k)*300*s;x.save();x.beginPath();x.rect(X-500,wl-700,1000,700);x.clip();x.translate(X,cy);x.scale(s,s);x.lineWidth=9;x.strokeStyle=N;
 x.save();x.translate(170,-40);x.rotate(-.5+Math.sin(t*9)*.35);x.fillStyle='#8496aa';x.beginPath();x.ellipse(40,0,60,26,0,0,7);x.fill();x.stroke();x.restore();
 x.fillStyle='#9aaabb';x.beginPath();x.ellipse(0,40,200,150,0,0,7);x.fill();x.stroke();x.beginPath();x.ellipse(0,-110,122,96,0,0,7);x.fill();x.stroke();
 x.fillStyle='#c6d0da';x.beginPath();x.ellipse(0,-62,86,52,0,0,7);x.fill();x.stroke();x.fillStyle=N;for(const d of[-1,1]){x.beginPath();x.ellipse(d*22,-92,9,6,d*.4,0,7);x.fill()}
 for(const d of[-1,1])for(let i=0;i<3;i++){x.beginPath();x.arc(d*(38+i*14),-54+i*8,3.5,0,7);x.fill()}
 for(const d of[-1,1]){x.fillStyle=N;x.beginPath();x.arc(d*58,-140,12,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(d*58-4,-145,4.5,0,7);x.fill();x.fillStyle='rgba(255,120,150,.55)';x.beginPath();x.ellipse(d*82,-104,18,10,0,0,7);x.fill()}
 x.restore()}
function splash(X,wl,k){if(k<=0||k>=1)return;x.save();x.globalAlpha=1-k;x.fillStyle='#e6f8ff';x.strokeStyle=N;x.lineWidth=4;for(let i=0;i<10;i++){const a=-Math.PI+(i+.5)*Math.PI/10,d=60+k*240;x.beginPath();x.arc(X+Math.cos(a)*d*1.3,wl+Math.sin(a)*d*.9+k*k*160,10+(i%3)*4,0,7);x.fill();x.stroke()}x.restore()}
function gbeach(t,man,man0){gsky(t);
 const g=x.createLinearGradient(0,790,0,1130);g.addColorStop(0,'#2a6ad0');g.addColorStop(1,'#35c8e0');x.fillStyle=g;x.fillRect(-300,790,1700,340);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-300,790);x.lineTo(1400,790);x.stroke();
 x.fillStyle='rgba(255,226,122,.55)';for(let i=0;i<5;i++)x.fillRect(700-i*12+Math.sin(t*3+i)*20,812+i*34,120+i*24,9);
 manatee(430,1070,1.3,t,man);
 x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=7;for(let i=0;i<3;i++){const q=((t*1.2)+i/3)%1;x.globalAlpha=man>0?(1-q):0;x.beginPath();x.ellipse(430,1072,250+q*170,26+q*16,0,0,7);x.stroke()}x.globalAlpha=1;
 splash(430,1070,seg(t,man0,.6));
 x.fillStyle='#f6d89a';x.beginPath();x.moveTo(-300,1120);for(let i=0;i<=17;i++)x.lineTo(-300+i*100,1112+Math.sin(i*1.3+t*2)*8);x.lineTo(1400,2300);x.lineTo(-300,2300);x.closePath();x.fill();x.lineWidth=10;x.strokeStyle=N;x.stroke();
 palmT(960,1200,.75,t);car(175,1300,.52,'#ff5fa0',1,0,t)}
function screenFX(t){x.save();x.globalAlpha=.06;x.fillStyle='#000';for(let i=0;i<1920;i+=8)x.fillRect(0,i,1080,3);x.restore();x.fillStyle='rgba(255,255,255,.06)';x.beginPath();x.moveTo(80,0);x.lineTo(330,0);x.lineTo(120,1920);x.lineTo(-130,1920);x.fill();
 const v=x.createRadialGradient(540,960,600,540,960,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.45)');x.fillStyle=v;x.fillRect(0,0,1080,1920)}
// ---------- film ----------
function main(t){x.save();const br=Math.sin(t*3.2)*4;
 if(t<K.L2){ // HOOK: night. He plays; behind the couch his wife leans in, eyes huge, hypnotised by the screen
  const tight=t>=1.3,lean=eo(seg(t,0,.35)),m=mouthAt(t,'m','flat'),mash=Math.sin(t*30)*4;
  if(!tight)cam(1.7*punch(t,0,.22,.04)*lerp(1,1.03,seg(t,.2,1.1)),480,920);else cam(lerp(2.02,2.1,seg(t,1.3,1.3))*punch(t,1.3,.18,.04),480,890);
  lroom(t,0);sofaBack();
  wife(600,FY+br*.3,t,{stand:1,glint:t,rot:lerp(-.04,-.12,lean)+Math.sin(t*1.7)*.015,sx:lerp(1.04,1.13,lean),sy:lerp(1.04,1.13,lean),wide:1,mouth:t<.9?'o':'gasp',lx:0,ly:.35,brow:-.4,L:[-70,-120],R:[70,-120]});
  sofaFront();
  const look=on(t,.15,.9)||on(t,1.55,2.3);
  hub(360,SIT+br*.5,t,{mouth:m,lx:look?1:0,ly:look?-.3:.2,brow:talking(t,'m')?.8:0,lid:BL(t,.4),hr:look?.07:0,L:[-30,-96+mash],R:[30,-96-mash]});pad(360,SIT-100*S+mash*.5,Math.sin(t*12)*.08);
  if(t>1.55)sweat(360+92,SIT-330*S,t);
  ctable();glowTV(t,.16)}
 else if(t<K.L3){ // NEXT MORNING: he wakes up, her side of the bed is empty and frozen
  const late=t>=3.4,str=eio(seg(t,K.L2,.6)),k=eo(seg(t,3.25,.45)),reach=eo(seg(t,3.45,.3)),sh=late?Math.sin(t*48)*2.5:0;
  if(!late)cam(lerp(1.82,1.88,seg(t,K.L2,.8))*punch(t,K.L2,.2,.04),545,960);else cam(lerp(1.9,1.95,seg(t,3.4,1))*punch(t,3.4,.16,.03),556,965);
  broom2(t);coldPillow(t,k);
  if(!late)hub(430,SIT+br*.4,t,{mouth:'o',lid:.85,brow:.6,hr:-.06,rot:-.03,L:[lerp(-60,-150,str),lerp(-90,-300,str)],R:[lerp(60,150,str),lerp(-90,-300,str)]});
  else hub(430+sh,SIT+br*.4,t,{mouth:t>3.75?'gasp':'o',wide:t>3.75,lx:1,ly:.6,brow:1,hr:.1,L:[-70,-120],R:[lerp(60,190,reach),lerp(-110,-170,reach)]});
  blanket2();if(late&&t>3.7)sweat(430+80,SIT-330*S,t)}
 else if(t<K.SIL){ // DAWN: she is on the couch, wild hair, glued to the game. He stares from the doorway
  const close=t>=5.2,mash=Math.sin(t*34)*5,m=mouthAt(t,'m','gasp');
  if(!close)cam(lerp(1.38,1.44,seg(t,K.L3,.8))*punch(t,K.L3,.22,.05),570,930);else cam(lerp(1.9,1.96,seg(t,5.2,.75))*punch(t,5.2,.16,.03),805,890);
  lroom(t,1);
  hub(795,FY+br*.4,t,{stand:1,mouth:m,wide:1,lx:-1,ly:.5,brow:1,hr:-.05+Math.sin(t*9)*.03,L:[-100,-372],R:[100,-372]});
  sofaBack();sofaFront();
  wife(420,SIT+br*.3,t,{messy:1,tired:1,glint:t,wide:1,mouth:'o',ly:.45,brow:-1,sy:.97,hy:8,L:[-30,-96+mash],R:[30,-96-mash]});pad(420,SIT-100*S+mash*.4,Math.sin(t*14)*.1);
  ctable();glowTV(t,.1)}
 else if(t<K.TW){ // SILENCE: he tiptoes behind the couch and leans over her shoulder to see the screen
  const w=eio(seg(t,K.SIL,.55)),bob=Math.abs(Math.sin(t*14))*16*(1-seg(t,K.SIL+.5,.1)),mash=Math.sin(t*34)*5,lean=eo(seg(t,6.45,.3));
  cam(lerp(1.4,1.72,eio(seg(t,K.SIL,.9))),lerp(570,500,eio(seg(t,K.SIL,.9))),lerp(930,905,eio(seg(t,K.SIL,.9))));lroom(t,1);
  hub(lerp(795,615,w),FY-bob-lean*34+br*.3,t,{stand:1,mouth:'flat',lid:lean>.5?.45:0,lx:-.6,ly:.4,brow:-.6,rot:lerp(0,-.06,lean),L:[-110,-210],R:[110,-210]});
  sofaBack();sofaFront();
  wife(420,SIT+br*.3,t,{messy:1,tired:1,glint:t,wide:1,mouth:'o',ly:.45,brow:-1,sy:.97,hy:8,L:[-30,-96+mash],R:[30,-96-mash]});pad(420,SIT-100*S+mash*.4,Math.sin(t*14)*.1);
  ctable();glowTV(t,.1)}
 else if(t<K.CHEER){ // TWIST: the game on the TV. She waits at the crosswalk while cars fly past... then hunts manatees
  if(t<K.BEACH){const green=t>=7.55,cr=eio(seg(t,7.62,.5)),u=t-K.TW;
   cam(lerp(1.2,1.26,seg(t,K.TW,1.3))*punch(t,K.TW,.22,.06)*(green?punch(t,7.55,.15,.03):1),540,1000);gstreet(t,green);
   if(!green)zoomCars(t,K.TW,7.55);else{car(250,1170,.8,'#ff6f4f',-1,0,t);car(880,990,.72,'#35e0ff',1,0,t)}
   if(!green){const tap=Math.sin(t*16)>0;av(540,1130+(tap?-4:0),.8,t,{mouth:'smile',lid:.25,brow:.6,lx:Math.sin(t*5)*.6,hr:Math.sin(t*5)*.03,L:[-30,-120],R:[30,-120]})}
   else{const s=lerp(.8,.62,cr),yy=lerp(1130,960,cr)-Math.abs(Math.sin(t*12))*8,lk=Math.sin((t-7.55)*13)>0?1:-1;av(540,yy,s,t,{mouth:'smile',lx:lk,hr:lk*.1,brow:.5,L:[-70,-110],R:[70,-110]})}
   twinkle(800,780,seg(t,7.55,.4))}
  else{const k=eo(seg(t,K.MAN,.35)),cheer=t>K.MAN+.2,j=cheer?Math.abs(Math.sin((t-K.MAN)*9))*70:0;
   cam(lerp(1.22,1.3,seg(t,K.BEACH,1.06))*punch(t,K.BEACH,.2,.05)*punch(t,K.MAN,.2,.06),560,1000);gbeach(t,k,K.MAN);
   if(!cheer)av(780,1180,.8,t,{mouth:'flat',lx:-1,ly:.3,hr:Math.sin(t*6)*.06,brow:-.5,L:[-90,-130],R:[50,-356]});
   else av(780,1180-j,.8,t,{mouth:'cheer',lid:.7,brow:-1,L:[-150,-330],R:[150,-330]});
   if(cheer){twinkle(250,860,seg(t,K.MAN+.2,.45));twinkle(640,840,seg(t,K.MAN+.4,.45));twinkle(470,760,seg(t,K.MAN+.6,.4))}}
  x.restore();x.save();screenFX(t);if(t<K.TW+.12){x.fillStyle=`rgba(255,255,255,${1-seg(t,K.TW,.12)})`;x.fillRect(0,0,1080,1920)}}
 else if(t<K.REACT){ // SHE CHEERS on the couch, controller in the air. He is frozen behind her
  const j=Math.abs(Math.sin((t-K.CHEER)*9))*40;cam(1.5*punch(t,K.CHEER,.2,.05),532,930);lroom(t,1);
  hub(700,FY+br*.3,t,{stand:1,mouth:'gasp',wide:1,lx:-.7,ly:.6,brow:1,L:[-150,-260],R:[150,-260]});
  sofaBack();sofaFront();
  wife(420,SIT-j,t,{messy:1,mouth:'cheer',lid:.7,brow:-1,L:[-150,-330],R:[150,-330]});pad(420+150*S,SIT-j-330*S,.4);
  twinkle(250,820,seg(t,K.CHEER+.05,.4));twinkle(560,760,seg(t,K.CHEER+.2,.35));ctable();glowTV(t,.12)}
 else if(t<K.CARD){ // REACTION: he turns to us, pale and shaking: "I think she might be a dangerous person"
  const close=t>=10.7,sh=Math.sin(t*40)*2,mash=Math.sin(t*34)*5,m=mouthAt(t,'m','sad'),sk=LOOKS.fan.sk;
  if(!close)cam(1.45*punch(t,K.REACT,.2,.04)*lerp(1,1.03,seg(t,K.REACT,1)),550,920);else cam(lerp(2.0,2.08,seg(t,10.7,1))*punch(t,10.7,.16,.03),760,900);
  lroom(t,1);LOOKS.fan.sk='#f7dccb';
  hub(700+sh,FY+br*.3,t,{stand:1,mouth:m,wide:1,lx:0,ly:0,brow:1,hr:Math.sin(t*3)*.03,L:[-110,-170],R:[110,-170]});LOOKS.fan.sk=sk;
  sweat(700+80,FY-330*S,t);if(close)sweat(700-86,FY-310*S,t+.5);
  sofaBack();sofaFront();
  if(!close){wife(400,SIT+br*.3,t,{messy:1,tired:1,glint:t,mouth:'grin',wide:1,ly:.45,brow:-1,L:[-30,-96+mash],R:[30,-96-mash]});pad(400,SIT-100*S+mash*.4,Math.sin(t*14)*.1)}
  ctable();glowTV(t,.1)}
 else card2(t);
 x.restore()}
window.DUR=K.DUR;window.SC=[[0,1.3],[1.3,1.32],[2.62,.78],[3.4,1.03],[4.43,.77],[5.2,.75],[5.95,.91],[6.86,.69],[7.55,.6],[8.15,.4],[8.55,.66],[9.21,.49],[9.7,1.0],[10.7,.98],[11.68,1.32]];
</script>
