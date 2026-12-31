const BL=(t,off)=>(((t+off)%3.3)<.11?1:0);
const SIT=1150;
LOOKS.gr={sh:'#ffffff',pn:'#2a2a44',sk:'#e9b48c',hr:'#3a2a20'};
LOOKS.br={sh:'#ffffff',pn:'#ffffff',sk:'#c98a5e',hr:'#2a1a18'};
LOOKS.gp={sh:'#dfe9ff',pn:'#5a6a9a',sk:'#e9b48c',hr:'#3a2a20'};
LOOKS.bp={sh:'#ff9ccf',pn:'#ff9ccf',sk:'#c98a5e',hr:'#2a1a18'};
LOOKS.ga={sh:'#9b5de5',pn:'#9b5de5',sk:'#f2c49a',hr:'#c8873a'};
LOOKS.gb={sh:'#ffffff',pn:'#2f9e96',sk:'#8d5a3c',hr:'#1c1210'};
function headT(X,Yy,s,o,fn){x.save();x.translate(X,Yy);x.rotate(o.rot||0);x.scale(s*(o.sx||1),s*(o.sy||1));x.translate(o.hx||0,-282+(o.hy||0));x.rotate(o.hr||0);fn();x.restore()}
function bodyT(X,Yy,s,o,fn){x.save();x.translate(X,Yy);x.rotate(o.rot||0);x.scale(s*(o.sx||1),s*(o.sy||1));x.lineJoin=x.lineCap='round';fn();x.restore()}
function handW(X,Yy,s,o,h){const r=o.rot||0,c=Math.cos(r),n=Math.sin(r);return[X+(h[0]*c-h[1]*n)*s,Yy+(h[0]*n+h[1]*c)*s]}
function fHair(X,Yy,s,o,back){headT(X,Yy,s,o,()=>{x.fillStyle=o.hc||'#2a1a18';x.strokeStyle=N;x.lineWidth=9;x.lineJoin='round';x.lineCap='round';
 if(back){x.beginPath();x.roundRect(-98,-70,196,236,64);x.fill();x.stroke();return}
 x.beginPath();x.moveTo(-78,-6);x.quadraticCurveTo(-88,-106,0,-102);x.quadraticCurveTo(88,-106,78,-6);x.quadraticCurveTo(52,-60,12,-52);x.quadraticCurveTo(-42,-50,-78,-6);x.closePath();x.fill();x.stroke();
 if(!(o.lid>.3)){const ew=o.wide?21:16,ey=ew*(o.wide?1.12:1);x.strokeStyle=N;x.lineWidth=5;for(const d of[-1,1])for(const a of[.55,.85]){const px=d*28+d*ew*Math.cos(a),py=-6-ey*Math.sin(a);x.beginPath();x.moveTo(px,py);x.lineTo(px+d*11,py-9);x.stroke()}}})}
function veil(X,Yy,s,o){headT(X,Yy,s,o,()=>{x.save();x.globalAlpha=.82;x.fillStyle='#f7f4ff';x.beginPath();x.moveTo(-60,-96);x.quadraticCurveTo(-150,40,-150,330);x.quadraticCurveTo(0,360,150,330);x.quadraticCurveTo(150,40,60,-96);x.quadraticCurveTo(0,-122,-60,-96);x.fill();x.globalAlpha=.45;x.lineWidth=6;x.strokeStyle='#8a86b0';x.stroke();x.restore()})}
function crown(X,Yy,s,o){headT(X,Yy,s,o,()=>{for(let i=-2;i<=2;i++){const a=i*.42,px=Math.sin(a)*86,py=-Math.cos(a)*92-4;x.fillStyle=i%2?'#ffb3d6':'#ffffff';x.strokeStyle=N;x.lineWidth=4;x.beginPath();x.arc(px,py,13,0,7);x.fill();x.stroke();x.fillStyle='#ffd34a';x.beginPath();x.arc(px,py,4,0,7);x.fill()}})}
function skirt(X,Yy,s,o){bodyT(X,Yy,s,o,()=>{x.beginPath();x.moveTo(-60,-14);x.lineTo(60,-14);x.quadraticCurveTo(84,100,156,226);x.quadraticCurveTo(0,250,-156,226);x.quadraticCurveTo(-84,100,-60,-14);x.closePath();x.fillStyle='#ffffff';x.fill();x.lineWidth=9;x.strokeStyle=N;x.stroke();
 x.strokeStyle='rgba(120,110,170,.35)';x.lineWidth=5;for(const d of[-1,0,1]){x.beginPath();x.moveTo(d*22,10);x.quadraticCurveTo(d*40,120,d*70,228);x.stroke()}
 rr(-62,-26,124,22,8,'#ffc2dc',N,6)})}
function bouquet(px,py,s){x.save();x.translate(px,py);x.scale(s,s);x.strokeStyle='#2f9e5a';x.lineWidth=7;for(const d of[-12,0,12]){x.beginPath();x.moveTo(d*.4,10);x.lineTo(d,60);x.stroke()}
 const C=['#ff6fb0','#ffffff','#ffb3d6','#ffd0a0','#ff6fb0','#ffffff','#ffb3d6'];for(let i=0;i<7;i++){const a=i/7*6.28,r=i?26:0;x.fillStyle=C[i];x.strokeStyle=N;x.lineWidth=5;x.beginPath();x.arc(Math.cos(a)*r,-6+Math.sin(a)*r*.7,17,0,7);x.fill();x.stroke()}x.restore()}
function bride(X,Yy,t,o={}){const s=o.s||S;veil(X,Yy,s,o);fHair(X,Yy,s,o,1);guy('br',X,Yy,s,t,{beard:0,...o});if(o.stand)skirt(X,Yy,s,o);fHair(X,Yy,s,o,0);crown(X,Yy,s,o)}
function groom(X,Yy,t,o={}){const s=o.s||S;guy('gr',X,Yy,s,t,{beard:0,coat:'#2a2a44',...o});mHair(X,Yy,s,o,'#3a2a20');
 bodyT(X,Yy,s,o,()=>{x.fillStyle='#1a1626';for(const d of[-1,1]){x.beginPath();x.moveTo(0,-192);x.lineTo(d*28,-208);x.lineTo(d*28,-176);x.closePath();x.fill()}x.beginPath();x.arc(0,-192,8,0,7);x.fill();
  x.fillStyle='#ff6fb0';x.strokeStyle=N;x.lineWidth=4;x.beginPath();x.arc(-58,-146,13,0,7);x.fill();x.stroke();x.fillStyle='#2f9e5a';x.beginPath();x.ellipse(-46,-132,10,5,.6,0,7);x.fill()})}
function mHair(X,Yy,s,o,col){headT(X,Yy,s,o,()=>{x.fillStyle=col;x.strokeStyle=N;x.lineWidth=9;x.lineJoin='round';x.beginPath();x.moveTo(-82,-14);x.quadraticCurveTo(-92,-112,0,-110);x.quadraticCurveTo(92,-112,82,-14);x.quadraticCurveTo(70,-58,30,-62);x.quadraticCurveTo(-10,-48,-40,-64);x.quadraticCurveTo(-70,-56,-82,-14);x.closePath();x.fill();x.stroke()})}
function woman(kind,X,Yy,t,o={}){const s=o.s||S;fHair(X,Yy,s,o,1);guy(kind,X,Yy,s,t,{beard:0,...o});if(o.stand)bodyT(X,Yy,s,o,()=>{x.beginPath();x.moveTo(-60,-14);x.lineTo(60,-14);x.quadraticCurveTo(76,80,100,150);x.lineTo(-100,150);x.quadraticCurveTo(-76,80,-60,-14);x.closePath();x.fillStyle=LOOKS[kind].sh;x.fill();x.lineWidth=9;x.strokeStyle=N;x.stroke()});fHair(X,Yy,s,o,0)}
function handPhone(px,py,s,rot,t,flash){x.save();x.translate(px,py);x.rotate(rot);x.scale(s,s);rr(-22,-40,44,80,10,'#1a1626',N,6);x.fillStyle='#bfe6ff';x.fillRect(-15,-32,30,62);x.restore();if(flash>0&&flash<1)twinkle(px,py-30*s,flash)}
// ---------- the blimp (pink, the game playing on its side screen; no words, no logo) ----------
function blimp(X,Y,L,t){const H=L*.36,bob=Math.sin(t*1.3)*6;x.save();x.translate(X,Y+bob);x.rotate(Math.sin(t*.9)*.015);x.lineJoin='round';
 x.fillStyle='#c2307a';x.strokeStyle=N;x.lineWidth=9;
 for(const d of[-1,1]){x.beginPath();x.moveTo(L*.33,d*H*.1);x.lineTo(L*.55,d*H*.62);x.lineTo(L*.61,d*H*.6);x.lineTo(L*.53,d*H*.06);x.closePath();x.fill();x.stroke()}
 rr(-L*.15,H*.4,L*.24,H*.26,H*.1,'#3a2a5a',N,8);x.fillStyle='#7ee8ff';for(let i=0;i<4;i++)x.fillRect(-L*.13+i*L*.055,H*.46,L*.035,H*.1);
 const g=x.createLinearGradient(0,-H/2,0,H/2);g.addColorStop(0,'#ff9ad8');g.addColorStop(.55,'#ff4fa3');g.addColorStop(1,'#a8287a');
 x.beginPath();x.ellipse(0,0,L/2,H/2,0,0,7);x.fillStyle=g;x.fill();x.save();x.clip();
 x.fillStyle='rgba(255,255,255,.28)';x.beginPath();x.ellipse(-L*.06,-H*.26,L*.36,H*.1,0,0,7);x.fill();
 x.fillStyle='#38e1ff';x.fillRect(-L/2,H*.2,L,H*.07);x.fillStyle='#ffd34a';x.fillRect(-L/2,H*.29,L,H*.04);x.restore();
 x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.ellipse(0,0,L/2,H/2,0,0,7);x.stroke();
 const sw=L*.36,sh=H*.5,sx=-L*.2-sw/2,sy=-H*.32;rr(sx-9,sy-9,sw+18,sh+18,16,'#1a1030',N,8);x.save();x.beginPath();x.roundRect(sx,sy,sw,sh,10);x.clip();hd(t,sx,sy,sw,sh);x.restore();
 x.fillStyle=(t*2%1)<.5?'#ff3a3a':'#7a1a2a';x.beginPath();x.arc(L*.05,H*.5+4,7,0,7);x.fill();
 x.restore()}
// ---------- the beach ----------
function palmT(X,Y0,s,t,flip){x.save();x.translate(X,Y0);x.scale(s*(flip?-1:1),s);x.lineJoin=x.lineCap='round';
 x.strokeStyle=N;x.lineWidth=40;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(30,-260,90,-520);x.stroke();x.strokeStyle='#a8703c';x.lineWidth=26;x.stroke();
 const w=Math.sin(t*1.6)*.06;for(let i=0;i<6;i++){const a=-2.9+i*.55+w;x.save();x.translate(90,-520);x.rotate(a);x.fillStyle=i%2?'#2fb06a':'#22985a';x.strokeStyle=N;x.lineWidth=8;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(120,-60,230,20);x.quadraticCurveTo(120,10,0,0);x.fill();x.stroke();x.restore()}x.restore()}
function beachSet(t){const g=x.createLinearGradient(0,-300,0,940);g.addColorStop(0,'#3d9bff');g.addColorStop(.55,'#8fd3ff');g.addColorStop(1,'#ffe2b8');x.fillStyle=g;x.fillRect(-700,-700,2500,1700);
 x.fillStyle='rgba(255,243,176,.55)';x.beginPath();x.arc(150,800,90,0,7);x.fill();x.fillStyle='#fff3b0';x.beginPath();x.arc(150,800,52,0,7);x.fill();
 x.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<5;i++){const cx=((i*260+t*14)%1500)-250,cy=380+(i%3)*90;x.beginPath();x.ellipse(cx,cy,90,26,0,0,7);x.ellipse(cx+50,cy-18,60,26,0,0,7);x.fill()}
 const sg=x.createLinearGradient(0,880,0,1070);sg.addColorStop(0,'#1fb5d6');sg.addColorStop(1,'#1488bf');x.fillStyle=sg;x.fillRect(-700,880,2500,200);
 x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=6;x.lineCap='round';for(let i=0;i<12;i++){const wx=((i*170+t*30)%1900)-500,wy=910+(i%4)*40;x.beginPath();x.moveTo(wx,wy);x.quadraticCurveTo(wx+30,wy-10,wx+60,wy);x.stroke()}
 const fg=x.createLinearGradient(0,1060,0,1500);fg.addColorStop(0,'#f6dfae');fg.addColorStop(1,'#e8c07e');x.fillStyle=fg;x.fillRect(-700,1060,2500,900);
 x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=10;x.beginPath();x.moveTo(-700,1066);for(let k=-700;k<1800;k+=60)x.quadraticCurveTo(k+30,1076+Math.sin(t*2+k)*5,k+60,1066);x.stroke();
 palmT(-20,1250,1.0,t,0);palmT(1100,1250,1.0,t+1,1)}
function canopyTop(t){x.lineJoin='round';rr(286,622,448,56,14,'#fffaf0',N,9);x.fillStyle='#fffaf0';x.strokeStyle=N;x.lineWidth=8;
 x.beginPath();x.moveTo(292,672);for(let i=0;i<8;i++){const a=292+i*54.5;x.quadraticCurveTo(a+27,706+Math.sin(t*2+i)*3,a+54.5,672)}x.lineTo(728,672);x.fill();x.stroke();
 for(const cx of[310,710])for(let i=0;i<6;i++){const a=i*1.05;x.fillStyle=['#ff6fb0','#ffffff','#ffb3d6'][i%3];x.beginPath();x.arc(cx+Math.cos(a)*26,650+Math.sin(a)*20,15,0,7);x.fill();x.lineWidth=4;x.stroke()}}
function poles(){for(const px of[310,710]){rr(px-11,660,22,680,8,'#f4ecdc',N,8);x.fillStyle='#2fb06a';x.strokeStyle=N;x.lineWidth=4;for(let i=0;i<7;i++){const yy=720+i*80;x.beginPath();x.ellipse(px+(i%2?14:-14),yy,14,7,(i%2?.6:-.6),0,7);x.fill();x.stroke()}x.fillStyle='#ff6fb0';for(let i=0;i<4;i++){x.beginPath();x.arc(px,760+i*150,9,0,7);x.fill()}}}
function petals(t,n,y0,y1){for(let i=0;i<n;i++){const px=((i*137+t*(30+i%4*14))%1300)-120,py=y0+((i*211+t*(70+i%3*20))%(y1-y0)),r=t*2+i;x.save();x.translate(px,py);x.rotate(r);x.fillStyle=i%2?'#ffb3d6':'#ff6fb0';x.beginPath();x.ellipse(0,0,10,6,0,0,7);x.fill();x.restore()}}
// the couple at the wedding. k = how far they lean in for the kiss
function weddingCouple(t,k,mode){const br=Math.sin(t*3)*3;
 if(mode=='kiss'){const r=.03*k,lid=Math.max(cl((k-.75)/.2),t<1.2?0:BL(t,1.0)),m=k>.85?'o':'smile';
  bride(445,FY+br*.2,t,{stand:1,rot:r,hr:.14*k,mouth:m,lid:lid,lx:1,ly:.1,brow:.5,L:[-120,-110],R:[96,-70]});
  bouquet(...handW(445,FY,S,{rot:r},[-120,-110]),.9);
  groom(595,FY+br*.2,t,{stand:1,rot:-r,hr:-.14*k,mouth:m,lid:lid,lx:-1,ly:.1,brow:.5,L:[-96,-70],R:[60,-60]})}
 else{const up=eo(seg(t,6.65,.35)),hop=t>7.0?Math.abs(Math.sin((t-7.0)*7))*22*(1-seg(t,7.9,.4)):0;
  const bL=[lerp(-120,-160,up),lerp(-110,-420,up)];bride(445,FY-hop,t,{stand:1,rot:lerp(.03,-.02,up),hr:lerp(.14,0,up),mouth:up>.5?'cheer':'o',lid:up>.5?.62:1,brow:-.6,L:bL,R:[96,-70]});
  bouquet(...handW(445,FY-hop,S,{rot:lerp(.03,-.02,up)},bL),.9);
  groom(595,FY-hop,t,{stand:1,rot:lerp(-.03,.02,up),hr:lerp(-.14,0,up),mouth:up>.5?'cheer':'o',lid:up>.5?.62:1,brow:-.6,L:[-96,-70],R:[lerp(60,160,up),lerp(-60,-420,up)]})}}
// the two guests: they look up, point, then film the sky
function guests(t){const gs=.84,FG=1255-213*gs;
 const a=eio(seg(t,3.15,.35)),b=eio(seg(t,3.35,.35)),pa=t>=3.95,ph1=seg(t,5.7,.3),ph2=seg(t,5.9,.3);
 const oa={s:gs,stand:1,hc:'#c8873a',mouth:a>.5?(pa?'gasp':'o'):'smile',wide:a>.5,lx:a>.5?.3:1,ly:lerp(.2,-1,a),hr:lerp(0,-.08,a),brow:a>.5?1:.3,lid:BL(t,.7),
  L:ph1>0?[-34,lerp(-150,-430,eo(ph1))]:[-40,-150],R:ph1>0?[34,lerp(-150,-430,eo(ph1))]:(pa?[90,-440]:[40,-150])};
 woman('ga',240,FG,t,oa);if(ph1>0)handPhone(240,FG+lerp(-150,-450,eo(ph1))*gs,gs*1.7,0,t,seg(t,6.05,.4));
 const ob={s:gs,stand:1,coat:'#2f9e96',mouth:b>.5?(pa?'gasp':'o'):'smile',wide:b>.5,lx:b>.5?-.3:-1,ly:lerp(.2,-1,b),hr:lerp(0,.08,b),brow:b>.5?1:.3,lid:BL(t,1.6),
  L:ph2>0?[-34,lerp(-150,-430,eo(ph2))]:(pa?[-30,-250]:[-40,-150]),R:ph2>0?[34,lerp(-150,-430,eo(ph2))]:[40,-150]};
 guy('gb',780,FG,gs,t,{beard:0,...ob});mHair(780,FG,gs,ob,'#1c1210');if(ph2>0)handPhone(780,FG+lerp(-150,-450,eo(ph2))*gs,gs*1.7,0,t,seg(t,6.25,.4))}
// ---------- the hotel room, the next morning ----------
function bedroom(t){const g=x.createLinearGradient(0,0,0,1300);g.addColorStop(0,'#ffe6c8');g.addColorStop(1,'#ffd2a8');x.fillStyle=g;x.fillRect(-700,-700,2500,2000);
 x.fillStyle='rgba(255,255,255,.18)';for(let i=0;i<18;i++)x.fillRect(-200+i*110,-700,50,2000);
 rr(330,420,380,300,14,'#ffffff',N,10);const s=x.createLinearGradient(0,434,0,706);s.addColorStop(0,'#7ec8ff');s.addColorStop(.6,'#c8ecff');s.addColorStop(.61,'#1fb5d6');s.addColorStop(1,'#1488bf');x.fillStyle=s;x.fillRect(344,434,352,272);
 x.fillStyle='#fff3b0';x.beginPath();x.arc(620,540,30,0,7);x.fill();x.fillStyle='rgba(255,255,255,.8)';x.fillRect(344,610,352,6);
 x.strokeStyle=N;x.lineWidth=4;for(let i=0;i<2;i++){const bx=((i*150+t*60)%420)+330,by=500+i*30,f=Math.sin(t*14+i)*8;x.beginPath();x.moveTo(bx-12,by-f);x.quadraticCurveTo(bx-6,by-4,bx,by);x.quadraticCurveTo(bx+6,by-4,bx+12,by-f);x.stroke()}
 x.fillStyle='#ffffff';x.fillRect(520-4,434,8,272);
 for(const d of[-1,1]){x.fillStyle='#ff8fc8';x.strokeStyle=N;x.lineWidth=8;x.beginPath();const cx=d<0?330:710;x.moveTo(cx,400);x.lineTo(cx+d*70,400);x.quadraticCurveTo(cx+d*40,580,cx+d*80,760);x.lineTo(cx-d*10,760);x.quadraticCurveTo(cx+d*20,560,cx,400);x.fill();x.stroke()}
 x.save();x.globalAlpha=.16;x.fillStyle='#fff6c0';x.beginPath();x.moveTo(344,434);x.lineTo(696,434);x.lineTo(900,1300);x.lineTo(140,1300);x.fill();x.restore();
 const f=x.createLinearGradient(0,1290,0,1900);f.addColorStop(0,'#c8905a');f.addColorStop(1,'#a8703c');x.fillStyle=f;x.fillRect(-700,1290,2500,900);
 rr(290,840,460,330,40,'#8a5530',N,10);x.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<4;i++)for(let j=0;j<2;j++){x.beginPath();x.arc(350+i*110,900+j*90,8,0,7);x.fill()}
 for(const px of[420,620])rr(px-95,915,190,95,40,'#ffffff',N,8);
 for(const nx of[235,805]){rr(nx-55,1030,110,300,10,'#b07a48',N,9);rr(nx-50,1100,100,10,4,'#8a5530');x.fillStyle='#e0b070';x.beginPath();x.arc(nx,1200,9,0,7);x.fill()}}
function blanket(t){x.lineJoin='round';rr(270,1095,500,260,40,'#7ab8ff',N,10);x.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<5;i++)for(let j=0;j<2;j++){x.beginPath();x.arc(320+i*100,1170+j*80,14,0,7);x.fill()}
 x.strokeStyle='rgba(30,40,90,.25)';x.lineWidth=6;x.beginPath();x.moveTo(300,1125);x.quadraticCurveTo(520,1150,740,1125);x.stroke()}
// a phone lying on a nightstand: buzzing, glowing, messages flying out
function standPhone(nx,t,k){const j=k>0?Math.abs(Math.sin(t*46))*7:0,rot=k>0?Math.sin(t*38)*.08:0;x.save();x.translate(nx,1020-j);x.rotate(rot);rr(-46,-12,92,22,8,'#1a1626',N,6);if(k>0){x.fillStyle='#ff8ad0';x.fillRect(-38,-12,76,6)}x.restore();
 if(k>0){x.save();x.globalAlpha=.5+.3*Math.sin(t*20);x.strokeStyle='#ffffff';x.lineWidth=6;for(const d of[-1,1]){x.beginPath();x.arc(nx,1012,62,d<0?Math.PI-.5:-.5,d<0?Math.PI+.5:.5);x.stroke()}x.restore();
  const n=Math.min(5,Math.floor(k*9));for(let i=0;i<n;i++){const q=cl(k*9-i),yy=985-i*62*eo(q),xx=nx+(i%2?22:-22)*eo(q);x.save();x.globalAlpha=Math.min(1,q*3);x.translate(xx,yy);x.scale(1.3,1.3);x.translate(-xx,-yy);rr(xx-36,yy-20,72,40,20,i%2?'#ffffff':'#ff8ad0',N,5);x.fillStyle=N;for(let d=-1;d<=1;d++){x.beginPath();x.arc(xx+d*14,yy,4.5,0,7);x.fill()}x.restore()}}}
// a phone held up: their wedding on the screen, the pink blimp right behind them
function heldPhone(px,py,s,rot,t){x.save();x.translate(px,py);x.rotate(rot);x.scale(s,s);rr(-46,-80,92,160,16,'#1a1626',N,7);
 x.save();x.beginPath();x.roundRect(-38,-70,76,140,8);x.clip();const g=x.createLinearGradient(0,-70,0,70);g.addColorStop(0,'#5ab0ff');g.addColorStop(1,'#bfe6ff');x.fillStyle=g;x.fillRect(-38,-70,76,140);
 x.fillStyle='#1fb5d6';x.fillRect(-38,22,76,20);x.fillStyle='#f6dfae';x.fillRect(-38,42,76,30);
 x.fillStyle='#ff4fa3';x.strokeStyle=N;x.lineWidth=3;x.beginPath();x.ellipse(2,-30,30,12,0,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(26,-32);x.lineTo(36,-44);x.lineTo(38,-30);x.closePath();x.fill();x.stroke();
 x.fillStyle='#38e1ff';x.fillRect(-22,-26,40,3);
 x.fillStyle='#ffffff';x.beginPath();x.arc(-10,22,7,0,7);x.fill();x.beginPath();x.moveTo(-18,50);x.lineTo(-2,50);x.lineTo(-6,28);x.lineTo(-14,28);x.fill();
 x.fillStyle='#2a2a44';x.beginPath();x.arc(10,22,7,0,7);x.fill();x.fillRect(4,28,12,22);x.fillStyle='#e9b48c';x.beginPath();x.arc(-10,14,6,0,7);x.arc(10,14,6,0,7);x.fill();
 x.restore();x.restore()}
function tears(cx,cy,t,s){x.fillStyle='#7ee8ff';x.strokeStyle=N;x.lineWidth=3;for(const d of[-1,1])for(let i=0;i<3;i++){const q=((t*2.2)+i/3)%1,px=cx+d*(46+q*90)*s,py=cy-4*s-Math.sin(q*Math.PI)*30*s+q*q*90*s;x.globalAlpha=1-q;x.beginPath();x.moveTo(px,py-12*s);x.quadraticCurveTo(px+9*s,py,px,py+7*s);x.quadraticCurveTo(px-9*s,py,px,py-12*s);x.fill();x.stroke();x.globalAlpha=1}}
// ---------- film ----------
function main(t){x.save();
 if(t<K.MORN){
  // one continuous shot on the beach: close-up of the kiss, pull back, guests, back to the couple
  let z,cx,cy;
  if(t<K.WIDE){z=lerp(1.9,1.96,seg(t,0,2.6));cx=515;cy=745}
  else if(t<K.PUSH){const k=eio(seg(t,K.WIDE,.95));z=lerp(1.96,lerp(1.24,1.28,seg(t,3.6,2.85)),k)*punch(t,K.CRASH,.18,.05);cx=lerp(515,540,k);cy=lerp(745,960,k)}
  else{const k=eio(seg(t,K.PUSH,.35));z=lerp(1.28,1.85,k)*punch(t,7.0,.16,.04);cx=lerp(540,520,k);cy=lerp(960,805,k)}
  cam(z*punch(t,0,.2,.05),cx,cy);beachSet(t);
  const bx=t<K.WIDE?lerp(820,520,eo(seg(t,0,2.6))):t<K.PUSH?lerp(520,470,seg(t,K.WIDE,3)):lerp(470,300,eio(seg(t,K.PUSH,1.9)));
  blimp(bx,525,560,t);canopyTop(t);
  if(t>=K.WIDE-.1&&t<K.PUSH+.15)guests(t);
  const kiss=eio(seg(t,.15,1.45));weddingCouple(t,kiss,t<6.6?'kiss':'cheer');poles();
  if(t<6.6)for(const[a,d]of[[1.65,0],[2.05,1],[2.45,2],[3.0,0],[3.6,1],[4.3,2],[5.0,0],[5.7,1]]){const q=seg(t,a,1.1);if(q>0&&q<1){x.save();x.globalAlpha=1-q*q;heart(520+(d-1)*26+Math.sin(q*9)*10,790-q*190,.55+.25*q);x.restore()}}
  if(t>=7.0){const q=seg(t,7.0,1.2);for(let i=0;i<14;i++){const a=i/14*6.28,r=eo(q)*260;x.save();x.globalAlpha=1-q;x.fillStyle=['#ff6fb0','#ffffff','#ffd34a','#38e1ff'][i%4];x.translate(520+Math.cos(a)*r,760+Math.sin(a)*r*.6+q*q*120);x.rotate(a+t*6);x.fillRect(-9,-5,18,10);x.restore()}}
  petals(t,16,380,1300)}
 else if(t<K.CARD){
  // the next morning in the hotel room
  const woke=t>=K.BUZZ+.1,grab=eio(seg(t,K.GRAB,.3)),look=t>=K.GRAB+.3,wide=t>=K.WIDE2,turn=eio(seg(t,K.TURN,.3)),laugh=t>=K.LAUGH,luck=t>=K.LUCK;
  let z,cx,cy;
  if(t<K.BUZZ){z=lerp(1.8,1.86,seg(t,K.MORN,1.1))*punch(t,K.MORN,.2,.04);cx=520;cy=925}
  else if(t<K.GRAB+.1){const k=eio(seg(t,K.BUZZ,.28));z=lerp(1.86,1.34,k)*punch(t,K.BUZZ+.28,.18,.05);cx=lerp(520,545,k);cy=lerp(925,950,k)}
  else if(!laugh){const k=eio(seg(t,K.GRAB+.1,.75));z=lerp(1.34,1.72,k);cx=lerp(545,520,k);cy=lerp(950,920,k)}
  else if(!luck){z=lerp(1.6,1.56,seg(t,K.LAUGH,1.3))*punch(t,K.LAUGH,.2,.06);cx=520;cy=915}
  else{const k=eio(seg(t,K.LUCK,.4));z=lerp(1.56,1.7,k)*punch(t,K.LUCK+.15,.16,.04);cx=lerp(520,560,k);cy=lerp(915,880,k)}
  cam(z,cx,cy);bedroom(t);
  const buzz=t>=K.BUZZ?seg(t,K.BUZZ,.9):0,jolt=woke?Math.max(0,1-(t-K.BUZZ-.1)*4)*26:0;
  if(grab<.5){standPhone(235,t,buzz);standPhone(805,t,buzz)}
  const shake=laugh?Math.abs(Math.sin((t-K.LAUGH)*13))*14:0,breathe=Math.sin(t*2.2)*.012;
  let ob,og;
  if(!woke){ob={rot:.1,hr:.22,lid:1,mouth:'flat',sy:1+breathe,L:[-40,-96],R:[40,-96]};og={rot:-.04,hr:-.16,lid:1,mouth:'o',sy:1-breathe,L:[-40,-96],R:[40,-96]}}
  else if(!look){const r=grab;ob={rot:lerp(.1,-.05,cl((t-K.BUZZ-.1)*5)),mouth:'gasp',wide:1,brow:1,lx:-1,L:[lerp(-40,-215,Math.sin(r*Math.PI)),lerp(-96,-70,Math.sin(r*Math.PI))],R:[40,-120]};
   og={rot:lerp(-.04,.05,cl((t-K.BUZZ-.1)*5)),mouth:'gasp',wide:1,brow:1,lx:1,L:[-40,-120],R:[lerp(40,215,Math.sin(r*Math.PI)),lerp(-96,-70,Math.sin(r*Math.PI))]}}
  else if(!laugh){const w=t>=K.WIDE2;ob={mouth:w?'o':'flat',wide:w,brow:w?1:.2,lx:lerp(0,1,turn),ly:lerp(.8,.1,turn),hr:lerp(0,.1,turn),lid:BL(t,.3)*(w?0:1),L:[-34,-112],R:[34,-112]};
   og={mouth:w?'o':'flat',wide:w,brow:w?1:.2,lx:lerp(0,-1,turn),ly:lerp(.8,.1,turn),hr:lerp(0,-.1,turn),lid:BL(t,1.1)*(w?0:1),L:[-34,-112],R:[34,-112]}}
  else if(!luck){const sw=Math.sin((t-K.LAUGH)*9);ob={mouth:mouthAt(t,'f','cheer'),lid:.7,brow:-.8,rot:-.05+sw*.06,hr:Math.sin(t*13)*.06,L:[-34,-112],R:[34,-112]};og={mouth:'cheer',lid:.7,brow:-.8,rot:.05-Math.sin((t-K.LAUGH)*9+1)*.06,hr:-Math.sin(t*13)*.06,L:[-34,-112],R:[34,-112]}}
  else{const up=eo(seg(t,K.LUCK,.3));ob={mouth:'cheer',lid:.7,brow:-.8,rot:lerp(-.08,.13,up),hr:.12,lx:1,L:[-30,-190],R:[lerp(30,170,up),lerp(-190,-150,up)]};og={mouth:mouthAt(t,'b','grin'),lid:0,brow:-.4,rot:lerp(.08,-.02,up),hr:-.04,lx:-.6,ly:-.4,L:[-60,-120],R:[lerp(30,96,up),lerp(-190,-430,up)]}}
  if(!woke||!look){ob.lid=ob.lid||0}
  const yb=SIT-jolt-shake;
  woman('bp',425,yb,t,{stand:0,...ob});guy('gp',615,SIT-jolt-shake*.8,S,t,{beard:0,...og});mHair(615,SIT-jolt-shake*.8,S,og,'#3a2a20');
  if(!woke){for(let i=0;i<3;i++){const q=((t-K.MORN)*.8+i/3)%1;x.save();x.globalAlpha=(1-q)*.9;x.fillStyle='#ffffff';x.strokeStyle=N;x.lineWidth=4;x.beginPath();x.arc(690+q*40+Math.sin(q*8)*8,800-q*150,8+q*12,0,7);x.fill();x.stroke();x.restore()}}
  blanket(t);
  // phones in their hands
  if(grab>0){const bp=handW(425,yb,S,ob,ob.R||[30,-170]),gp=handW(615,SIT-jolt-shake*.8,S,og,og.L||[-30,-170]);
   if(look){const pb=handW(425,yb,S,ob,[0,-112]),pg=handW(615,SIT-jolt-shake*.8,S,og,[0,-112]);
    const shakeP=t>=K.WIDE2&&!laugh?Math.sin(t*40)*1.5:0;
    if(!luck){heldPhone(pb[0],pb[1]+shakeP,.8,(ob.rot||0)-.05,t);heldPhone(pg[0],pg[1]-shakeP,.8,(og.rot||0)+.05,t)}
    else{const hp=handW(615,SIT-jolt-shake*.8,S,og,og.R);heldPhone(hp[0],hp[1]-40,.95,-.1,t);twinkle(hp[0]-70,hp[1]-120,seg(t,K.LUCK+.25,.45));twinkle(hp[0]+70,hp[1]-60,seg(t,K.LUCK+.45,.45))}}
   else if(grab>=.5){const L=handW(425,yb,S,ob,ob.L),Rg=handW(615,SIT-jolt,S,og,og.R);x.save();x.translate(L[0],L[1]);rr(-40,-10,80,20,8,'#1a1626',N,6);x.restore();x.save();x.translate(Rg[0],Rg[1]);rr(-40,-10,80,20,8,'#1a1626',N,6);x.restore()}}
  if(laugh&&!luck){tears(425+(ob.rot||0)*254,yb-254,t,.9);tears(615+(og.rot||0)*254,SIT-shake*.8-254,t+.3,.9)}}
 else card2(t);
 x.restore()}
window.DUR=K.DUR;window.SC=[[0,2.65],[2.65,3.8],[6.45,1.9],[8.35,1.1],[9.45,.75],[10.2,1.0],[11.2,1.4],[12.6,1.15],[13.75,1.85]];
</script>
