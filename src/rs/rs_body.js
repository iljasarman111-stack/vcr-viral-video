const BL=(t,off)=>(((t+off)%3.1)<.11?1:0);
const SIT=1150;
LOOKS.dt={sh:'#8a5cff',pn:'#2a2a4a',sk:'#c98a5e',hr:'#2a1a18'};
LOOKS.mo={sh:'#2fb8a0',pn:'#3a3a5a',sk:'#c98a5e',hr:'#2a1a18'};
LOOKS.da={sh:'#f4f2fa',pn:'#3a3a5a',sk:'#b97a50',hr:'#1c1210'};
LOOKS.c1={sh:'#3a8bff',pn:'#2a2a4a',sk:'#f0c8a0',hr:'#c8752a'};
LOOKS.c2={sh:'#ffd34a',pn:'#2a2a4a',sk:'#8a5a3a',hr:'#151010'};
LOOKS.c3={sh:'#ff6f4f',pn:'#3a4a86',sk:'#e9b48c',hr:'#3a2a20'};
// head-local and body-local drawing that follows the guy() transforms
function headT(X,Yy,s,o,fn){x.save();x.translate(X,Yy);x.rotate(o.rot||0);x.scale(s*(o.sx||1),s*(o.sy||1));x.translate(o.hx||0,-282+(o.hy||0));x.rotate(o.hr||0);fn();x.restore()}
function bodyT(X,Yy,s,o,fn){x.save();x.translate(X,Yy);x.rotate(o.rot||0);x.scale(s*(o.sx||1),s*(o.sy||1));fn();x.restore()}
// long hair (daughter) / bun hair (mom)
function fHair(X,Yy,s,o,back,col){headT(X,Yy,s,o,()=>{x.fillStyle=col||'#2a1a18';x.strokeStyle=N;x.lineWidth=9;x.lineJoin='round';x.lineCap='round';
 if(back){if(o.bun){x.beginPath();x.arc(0,-108,42,0,7);x.fill();x.stroke()}else{x.beginPath();x.roundRect(-98,-70,196,236,64);x.fill();x.stroke()}return}
 x.beginPath();x.moveTo(-78,-6);x.quadraticCurveTo(-88,-106,0,-102);x.quadraticCurveTo(88,-106,78,-6);x.quadraticCurveTo(52,-60,12,-52);x.quadraticCurveTo(-42,-50,-78,-6);x.closePath();x.fill();x.stroke();
 if(!(o.lid>.3)&&!o.blink){const ew=o.wide?21:16,ey=ew*(o.wide?1.12:1);x.strokeStyle=N;x.lineWidth=5;for(const d of[-1,1])for(const a of[.55,.85]){const px=d*28+d*ew*Math.cos(a),py=-6-ey*Math.sin(a);x.beginPath();x.moveTo(px,py);x.lineTo(px+d*11,py-9);x.stroke()}}})}
function tears(X,Yy,s,o,t,k){if(k<=0)return;headT(X,Yy,s,o,()=>{x.lineWidth=5;x.strokeStyle=N;for(const d of[-1,1]){const ex=d*30,ey=14,L=95*k;
 x.fillStyle='rgba(110,200,255,.92)';x.beginPath();x.moveTo(ex-8,ey);x.quadraticCurveTo(ex-9+d*6,ey+L*.6,ex-5+d*10,ey+L);x.lineTo(ex+9+d*10,ey+L);x.quadraticCurveTo(ex+10+d*6,ey+L*.6,ex+8,ey);x.closePath();x.fill();
 for(let i=0;i<3;i++){const q=((t*1.9)+i/3+(d>0?.17:0))%1;x.globalAlpha=1-q;x.fillStyle='#7cd0ff';x.beginPath();x.ellipse(ex+d*(10+q*30),ey+L+q*110,10,14,0,0,7);x.fill();x.stroke()}x.globalAlpha=1}})}
function daughter(X,Yy,t,o={}){const s=o.s||S;fHair(X,Yy,s,o,1);guy('dt',X,Yy,s,t,{beard:0,...o});fHair(X,Yy,s,o,0);tears(X,Yy,s,o,t,o.tears||0)}
function mom(X,Yy,t,o={}){const s=o.s||S;fHair(X,Yy,s,{...o,bun:1},1);guy('mo',X,Yy,s,t,{beard:0,...o});
 bodyT(X,Yy,s,o,()=>{rr(-62,-150,124,150,22,'#ffffff',N,7);x.strokeStyle=N;x.lineWidth=6;x.beginPath();x.moveTo(-62,-120);x.lineTo(-88,-150);x.moveTo(62,-120);x.lineTo(88,-150);x.stroke()});
 fHair(X,Yy,s,{...o,bun:1},0);tears(X,Yy,s,o,t,o.tears||0)}
function dad(X,Yy,t,o={}){const s=o.s||S;guy('da',X,Yy,s,t,{beard:0,...o});
 headT(X,Yy,s,o,()=>{x.fillStyle='#1c1210';x.strokeStyle=N;x.lineWidth=9;x.beginPath();x.moveTo(-76,-14);x.quadraticCurveTo(-80,-96,0,-94);x.quadraticCurveTo(80,-96,76,-14);x.quadraticCurveTo(40,-58,-10,-52);x.quadraticCurveTo(-50,-50,-76,-14);x.closePath();x.fill();x.stroke();
  x.beginPath();x.moveTo(-40,28);x.quadraticCurveTo(-20,8,0,20);x.quadraticCurveTo(20,8,40,28);x.quadraticCurveTo(20,36,0,30);x.quadraticCurveTo(-20,36,-40,28);x.fill();x.lineWidth=5;x.stroke();
  if(!o.nohat){x.lineWidth=8;x.fillStyle='#ffffff';for(const[a,b,r]of[[-42,-170,44],[0,-190,50],[42,-170,44]]){x.beginPath();x.arc(a,b,r,0,7);x.fill();x.stroke()}rr(-70,-150,140,56,14,'#ffffff',N,8)}});
 bodyT(X,Yy,s,o,()=>{x.fillStyle=N;for(const yy of[-130,-95,-60]){x.beginPath();x.arc(-14,yy,6,0,7);x.arc(14,yy,6,0,7);x.fill()}});tears(X,Yy,s,o,t,o.tears||0)}
function gma(X,Yy,t,o={}){const s=o.s||S;headT(X,Yy,s,o,()=>{x.beginPath();x.arc(0,-112,40,0,7);x.fillStyle='#d9d6e2';x.fill();x.lineWidth=9;x.strokeStyle=N;x.stroke()});
 guy('nan',X,Yy,s,t,{old:1,beard:0,...o});
 headT(X,Yy,s,o,()=>{x.strokeStyle=N;x.lineWidth=7;x.fillStyle='rgba(200,230,255,.35)';for(const d of[-1,1]){x.beginPath();x.arc(d*28,-6,24,0,7);x.fill();x.stroke()}x.beginPath();x.moveTo(-5,-6);x.lineTo(5,-6);x.stroke()});tears(X,Yy,s,o,t,o.tears||0)}
function person(kind,X,Yy,t,o={}){const s=o.s||S;guy(kind,X,Yy,s,t,{beard:0,...o});headT(X,Yy,s,o,()=>{x.fillStyle=LOOKS[kind].hr;x.strokeStyle=N;x.lineWidth=9;x.beginPath();x.moveTo(-76,-14);x.quadraticCurveTo(-80,-100,0,-98);x.quadraticCurveTo(80,-100,76,-14);x.quadraticCurveTo(40,-62,-10,-56);x.quadraticCurveTo(-50,-54,-76,-14);x.closePath();x.fill();x.stroke()})}
function suitcase(X,Y0,s,col){x.save();x.translate(X,Y0);x.scale(s,s);rr(-70,-120,140,120,16,col,N,8);rr(-30,-150,60,34,12,'rgba(0,0,0,0)',N,8);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(-70,-70,140,14);x.restore()}
// ---------- backgrounds ----------
function cityDawn(t){const g=x.createLinearGradient(0,0,0,1200);g.addColorStop(0,'#5a4ab0');g.addColorStop(.55,'#ff9a8a');g.addColorStop(1,'#ffd08a');x.fillStyle=g;x.fillRect(-500,-500,2100,1800);
 x.fillStyle='#ffe9a0';x.beginPath();x.arc(820,800,110,0,7);x.fill();
 x.fillStyle='#6a4a8a';for(const[bx,bw,bh]of[[-60,120,420],[70,90,560],[170,130,380],[320,80,620],[410,120,460],[560,90,520],[660,140,400],[810,90,600],[910,130,450],[1050,100,520]]){x.fillRect(bx,960-bh,bw,bh);x.fillStyle='rgba(255,226,150,.6)';for(let r=0;r<Math.floor(bh/60);r++)for(let c=0;c<2;c++)x.fillRect(bx+16+c*38,960-bh+22+r*60,16,22);x.fillStyle='#6a4a8a'}
 x.fillStyle='#c9a890';x.fillRect(-500,960,2100,1000);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-500,960);x.lineTo(1600,960);x.stroke();x.fillStyle='#b8977e';x.fillRect(-500,1330,2100,700)}
function emptyShop(){rr(240,620,600,440,8,'#a8866a',N,12);rr(220,600,640,50,10,'#8a6a52',N,10);
 rr(300,720,300,240,8,'#3a2a3a',N,9);x.strokeStyle='#c8a070';x.lineWidth=22;for(const[a,b,c,d]of[[300,740,600,940],[600,740,300,940]]){x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()}x.strokeStyle=N;x.lineWidth=6;for(const[a,b,c,d]of[[300,740,600,940],[600,740,300,940]]){x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()}
 rr(650,760,140,300,8,'#6a4a3a',N,9)}
function diner(t,game){ // the family restaurant: striped awning, round yellow sign, big window, two potted plants, blue bench
 rr(200,560,680,520,10,game?'#ffd8b8':'#ffe8cc',N,12);rr(180,540,720,60,12,game?'#ff7a5a':'#e8603f',N,10);
 x.save();x.beginPath();x.arc(540,500,74,0,7);x.fillStyle='#ffd34a';x.fill();x.lineWidth=10;x.strokeStyle=N;x.stroke();x.beginPath();x.arc(540,500,46,0,7);x.lineWidth=8;x.strokeStyle='#ff9a3a';x.stroke();x.restore();
 x.save();x.beginPath();x.rect(210,640,660,110);x.clip();for(let i=0;i<12;i++){x.fillStyle=i%2?'#ffffff':'#ff7a3a';x.fillRect(210+i*55,640,55,110)}x.restore();
 x.fillStyle=x.strokeStyle=N;x.lineWidth=8;x.beginPath();x.moveTo(210,640);x.lineTo(870,640);x.stroke();x.beginPath();for(let i=0;i<12;i++){x.moveTo(210+i*55,750);x.arc(237.5+i*55,750,27.5,Math.PI,0,true)}x.fillStyle='#ff7a3a';x.fill();x.stroke();
 rr(240,800,420,230,10,game?'#2a4a7a':'#9ad8ff',N,9);x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.moveTo(270,800);x.lineTo(340,800);x.lineTo(280,1030);x.lineTo(240,1030);x.fill();
 x.fillStyle=game?'rgba(255,211,74,.4)':'rgba(255,255,255,.25)';for(const tx of[300,450,600])x.fillRect(tx-34,950,68,10);
 rr(690,800,150,280,10,'#3d6fe0',N,9);x.fillStyle='#bfe6ff';x.beginPath();x.arc(765,880,34,0,7);x.fill();x.stroke();
 for(const px of[175,905]){rr(px-40,1010,80,70,10,'#c8603a',N,8);x.fillStyle='#2fb06a';for(let i=0;i<5;i++){x.beginPath();x.ellipse(px+Math.cos(i*1.3-2.2)*30,990+Math.sin(i*1.3-2.2)*40,30,16,i*1.3-2.2,0,7);x.fill();x.stroke()}}
 rr(320,1050,240,26,8,'#3a8bff',N,7);rr(332,1076,14,30,4,'#2a2a3a');rr(534,1076,14,30,4,'#2a2a3a');
 if(game){x.save();x.globalCompositeOperation='lighter';x.strokeStyle='rgba(255,95,200,.75)';x.lineWidth=12;x.strokeRect(196,556,688,528);x.strokeStyle='rgba(53,224,255,.6)';x.lineWidth=8;x.beginPath();x.arc(540,500,84,0,7);x.stroke();x.restore()}}
function realStreet(t){const g=x.createLinearGradient(0,0,0,1100);g.addColorStop(0,'#5ab4ff');g.addColorStop(1,'#c8ecff');x.fillStyle=g;x.fillRect(-500,-500,2100,1700);
 x.fillStyle='rgba(255,255,255,.85)';for(const[a,b,r]of[[160,260,46],[220,250,60],[290,262,44],[760,330,50],[830,320,64]]){x.beginPath();x.arc(a,b,r,0,7);x.fill()}
 x.fillStyle='#c9c2cf';x.fillRect(-500,1080,2100,1000);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-500,1080);x.lineTo(1600,1080);x.stroke();x.fillStyle='#5a5466';x.fillRect(-500,1330,2100,700)}
function gameStreet(t){const g=x.createLinearGradient(0,0,0,1100);g.addColorStop(0,'#2a1060');g.addColorStop(.6,'#ff5fa0');g.addColorStop(1,'#ffb04d');x.fillStyle=g;x.fillRect(-500,-500,2100,1700);
 x.fillStyle='#ffe27a';x.beginPath();x.arc(840,420,90,0,7);x.fill();
 x.fillStyle='#2a1450';for(const[bx,bw,bh]of[[-80,140,560],[60,110,440],[920,120,520],[1030,140,600]]){x.fillRect(bx,1080-bh,bw,bh);x.fillStyle='rgba(255,216,138,.85)';for(let r=0;r<Math.floor(bh/56);r++)for(let c=0;c<2;c++)x.fillRect(bx+18+c*40,1080-bh+20+r*56,14,20);x.fillStyle='#2a1450'}
 x.fillStyle='#3a2f55';x.fillRect(-500,1080,2100,1000);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-500,1080);x.lineTo(1600,1080);x.stroke();x.fillStyle='#2a2440';x.fillRect(-500,1330,2100,700);
 x.fillStyle='#ffd34a';for(let i=-2;i<12;i++)x.fillRect(i*130-((t*600)%130),1520,70,12);
 palmT(90,1090,.8,t);palmT(1000,1090,.85,t)}
function palmT(X,Y0,s,t){x.save();x.translate(X,Y0);x.scale(s,s);x.strokeStyle='#3a1a40';x.lineWidth=26;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(30,-200,10,-420);x.stroke();x.fillStyle='#3a1a40';for(let i=0;i<6;i++){x.save();x.translate(10,-420);x.rotate(-2.6+i*.95+Math.sin(t*2+i)*.05);x.beginPath();x.ellipse(110,0,120,26,0,0,7);x.fill();x.restore()}x.restore()}
function screenFX(){x.save();x.globalAlpha=.06;x.fillStyle='#000';for(let i=0;i<1920;i+=8)x.fillRect(0,i,1080,3);x.restore();x.fillStyle='rgba(255,255,255,.06)';x.beginPath();x.moveTo(80,0);x.lineTo(330,0);x.lineTo(120,1920);x.lineTo(-130,1920);x.fill();
 const v=x.createRadialGradient(540,960,600,540,960,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.45)');x.fillStyle=v;x.fillRect(0,0,1080,1920)}
function inside(t){const g=x.createLinearGradient(0,0,0,1300);g.addColorStop(0,'#fff2dc');g.addColorStop(1,'#ffd9b0');x.fillStyle=g;x.fillRect(-500,-500,2100,1800);
 x.fillStyle='rgba(255,122,58,.18)';for(let r=0;r<12;r++)for(let c=0;c<14;c++)if((r+c)%2)x.fillRect(-100+c*90,300+r*90,90,90);
 rr(150,420,330,220,12,'#9ad8ff',N,9);x.fillStyle='rgba(255,255,255,.4)';x.beginPath();x.moveTo(180,420);x.lineTo(240,420);x.lineTo(190,640);x.lineTo(150,640);x.fill();
}
function counterF(){rr(-100,1150,1300,60,10,'#e8603f',N,10);rr(-100,1210,1300,500,0,'#c84a32',N,10);x.fillStyle='rgba(255,255,255,.25)';for(let i=0;i<12;i++)x.fillRect(-80+i*110,1240,50,400)}
function trophy(X,Y0,s,t){x.save();x.translate(X,Y0);x.scale(s,s);x.lineWidth=8;x.strokeStyle=N;x.fillStyle='#ffd34a';x.beginPath();x.moveTo(-60,-160);x.lineTo(60,-160);x.quadraticCurveTo(60,-70,0,-60);x.quadraticCurveTo(-60,-70,-60,-160);x.closePath();x.fill();x.stroke();
 for(const d of[-1,1]){x.beginPath();x.arc(d*64,-128,22,d>0?-1.6:1.6-Math.PI,d>0?1.6:Math.PI+1.6,d<0);x.stroke()}rr(-14,-62,28,34,4,'#ffd34a',N,7);rr(-46,-30,92,30,8,'#c8903a',N,8);x.fillStyle='rgba(255,255,255,.6)';x.fillRect(-40,-150,12,60);x.restore()}
function pan(X,Y0,s){x.save();x.translate(X,Y0);x.scale(s,s);x.lineWidth=8;x.strokeStyle=N;x.fillStyle='#2a2a3a';x.beginPath();x.ellipse(0,0,80,22,0,0,7);x.fill();x.stroke();rr(70,-10,110,20,8,'#5a3a2a',N,7);x.restore()}
function pancake(X,Y0,s,rot){x.save();x.translate(X,Y0);x.rotate(rot);x.scale(s,s);x.fillStyle='#f0b060';x.strokeStyle=N;x.lineWidth=7;x.beginPath();x.ellipse(0,0,62,20,0,0,7);x.fill();x.stroke();x.fillStyle='rgba(180,100,30,.5)';x.beginPath();x.ellipse(0,-4,40,10,0,0,7);x.fill();x.restore()}
function coffee(X,Y0,s,pour,t){x.save();x.translate(X,Y0);x.scale(s,s);x.rotate(pour*.9);rr(-40,-70,80,90,18,'#d8e2ea',N,8);rr(-46,-82,92,18,8,'#3a3a4a',N,7);x.beginPath();x.arc(48,-26,26,-1.4,1.4);x.lineWidth=10;x.stroke();x.restore()}
function mug(X,Y0,s,fill){x.save();x.translate(X,Y0);x.scale(s,s);rr(-36,-60,72,60,12,'#ffffff',N,8);x.beginPath();x.arc(40,-30,18,-1.5,1.5);x.lineWidth=8;x.strokeStyle=N;x.stroke();if(fill>0){x.fillStyle='#6a3a1a';x.fillRect(-28,-52+(1-fill)*40,56,8)}x.restore()}
function lroom(t){const g=x.createLinearGradient(0,0,0,1290);g.addColorStop(0,'#ffe2c4');g.addColorStop(1,'#ffc2a4');x.fillStyle=g;x.fillRect(-500,-500,2100,1790);
 x.fillStyle='rgba(255,255,255,.1)';for(let i=0;i<16;i++)x.fillRect(-150+i*115,-500,56,1790);
 skywin(140,420,280,280,.05);rr(700,440,220,280,10,'#8a5530',N,10);x.fillStyle='#ffe8cc';x.fillRect(716,456,188,248);x.fillStyle='#ff7a3a';x.beginPath();x.arc(810,580,60,0,7);x.fill();
 const f=x.createLinearGradient(0,1290,0,1990);f.addColorStop(0,'#b0705a');f.addColorStop(1,'#7a4a3a');x.fillStyle=f;x.fillRect(-500,1290,2100,900);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-500,1290);x.lineTo(1600,1290);x.stroke()}
function sofaBack(){rr(110,960,860,240,60,'#3d5ad8',N,12)}
function sofaFront(){rr(90,1130,900,140,50,'#4a6ae8',N,12);rr(60,1050,90,230,40,'#2f48b8',N,12);rr(930,1050,90,230,40,'#2f48b8',N,12)}
function phoneH(X,Y0,s,t){x.save();x.translate(X,Y0);x.scale(s,s);rr(-34,-60,68,120,14,'#1a1626',N,7);x.fillStyle='#bfe6ff';x.fillRect(-26,-50,52,96);x.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<4;i++)x.fillRect(-20,-42+i*24-((t*40)%24),40,12);x.restore()}
// reaction-video layout: the game on top, her face below
function faceBG(t){const g=x.createLinearGradient(0,0,0,1300);g.addColorStop(0,'#3a2470');g.addColorStop(1,'#6a3aa0');x.fillStyle=g;x.fillRect(-500,-500,2100,1900);x.fillStyle='rgba(255,95,200,.25)';x.fillRect(-500,700,2100,16);x.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<16;i++)x.fillRect(-150+i*115,-500,56,1900)}
function gameDinerIn(t,X,Y0,w,h,z){x.save();x.beginPath();x.roundRect(X,Y0,w,h,16);x.clip();x.translate(X+w/2,Y0+h/2);x.scale(w/1080*z,w/1080*z);x.translate(-540,-860);gameStreet(t);diner(t,1);x.restore()}
function facecam(t,o){x.fillStyle='#120a26';x.fillRect(-500,-500,2100,2900);
 const GX=56,GY=300,GW=896,GH=504;rr(GX-12,GY-12,GW+24,GH+24,24,'#0a0814',N,10);
 if(o.diner)gameDinerIn(t,GX,GY,GW,GH,o.dz||1);else{x.save();x.beginPath();x.roundRect(GX,GY,GW,GH,16);x.clip();hd(t,GX,GY,GW,GH);x.restore()}
 const BX=96,BY=836,BW=824,BH=500,z=o.z||1.75;x.save();x.beginPath();x.roundRect(BX,BY,BW,BH,30);x.clip();x.translate(BX+BW/2,BY+BH*.5);x.scale(z,z);x.translate(-540,-(SIT-255*S));faceBG(t);
 daughter(540,SIT,t,o.d);x.save();x.globalCompositeOperation='lighter';const c=['53,224,255','255,95,160','255,211,74'][Math.floor(t*6)%3];x.fillStyle=`rgba(${c},.07)`;x.fillRect(-500,-500,2100,2900);x.restore();x.restore();
 x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.roundRect(BX,BY,BW,BH,30);x.stroke()}
function pip(t,k){if(k<=0)return;const R=165*back(k),cx=230,cy=1168;x.save();x.beginPath();x.arc(cx,cy,R,0,7);x.clip();x.translate(cx,cy);x.scale(1.55*back(k),1.55*back(k));x.translate(-540,-(SIT-282*S-12));faceBG(t);
 daughter(540,SIT,t,{mouth:mouthAt(t,'f','cheer'),wide:1,brow:1,ly:-.4,tears:1,L:[-60,-60],R:[60,-60]});x.restore();x.lineWidth=12;x.strokeStyle=N;x.beginPath();x.arc(cx,cy,R,0,7);x.stroke();x.lineWidth=6;x.strokeStyle='#ff5fa0';x.beginPath();x.arc(cx,cy,R+10,0,7);x.stroke()}
// ---------- film ----------
function main(t){x.save();const br=Math.sin(t*3.2)*4;
 if(t<K.L2){ // HOOK: reaction view. GTA 6 on screen, she is crying her eyes out
  const tight=t>=.75,pk=punch(t,0,.2,.06);
  if(tight){cam(1.36*punch(t,.75,.18,.04),540,1095)}else cam(1.2*pk,540,1070);
  facecam(t,{z:tight?2.45:2.3,d:{mouth:t<.4?'o':mouthAt(t,'f','sad'),wide:1,brow:1,ly:-.6,lx:Math.sin(t*9)*.1,tears:lerp(.6,1,eo(seg(t,0,.3))),sy:lerp(1,1.04,seg(t,0,.5)),hr:Math.sin(t*14)*.03,L:[-60,-60],R:[60,-60]}})}
 else if(t<K.L3){ // FLASHBACK: her parents arrive with a dream
  const late=t>=2.4;
  if(!late)cam(lerp(1.3,1.36,seg(t,K.L2,.9))*punch(t,K.L2,.2,.05),540,960);else cam(lerp(1.75,1.82,seg(t,2.4,1))*punch(t,2.4,.16,.04),540,900);
  cityDawn(t);emptyShop();
  const hop=Math.abs(Math.sin(t*5))*6;
  mom(400,FY-hop*.3+br*.3,t,{stand:1,mouth:'smile',wide:late,ly:-.6,lx:late?.6:0,brow:.6,L:[-120,-60],R:[90,-150]});
  dad(680,FY+br*.3,t,{stand:1,mouth:late?'grin':'smile',ly:-.6,lx:late?-.6:0,brow:.6,L:[-90,-150],R:[120,-60]});
  suitcase(270,FY+120,.95,'#e8603f');suitcase(800,FY+120,.95,'#3a8bff');
  if(late){twinkle(310,820,seg(t,2.5,.45));twinkle(760,800,seg(t,2.7,.45));twinkle(540,700,seg(t,2.95,.4))}}
 else if(t<K.SIL){ // NOW: the city's number one breakfast spot
  const late=t>=4.35;
  if(!late){cam(lerp(1.02,1.07,seg(t,K.L3,.95))*punch(t,K.L3,.22,.06),520,900);realStreet(t);diner(t,0);
   const fl=Math.sin((t-K.L3)*7);rr(270,830,360,200,6,'rgba(255,255,255,0)');
   x.save();x.beginPath();x.rect(240,800,420,230);x.clip();dad(450,1150,t,{stand:1,s:.62,mouth:'grin',lid:.3,L:[-60,-120],R:[130,-150+fl*20]});x.restore();
   for(const[k,kx,ky]of[['c3',300,1150],['c2',200,1160],['c1',110,1170]])person(k,kx+Math.sin(t*3+kx)*4,ky,t,{stand:1,s:.82,mouth:'smile',lx:1,ly:-.3,brow:.5,L:[-40,-110],R:[40,-110]});
   mom(860,1160,t,{stand:1,s:.82,mouth:'smile',lx:-1,L:[-120,-60],R:[110,-170]});coffee(860+110*.82,1160-170*.82,.7,0,t)}
  else{const u=t-4.35,fly=Math.sin(Math.min(1,u/.7)*Math.PI),pour=eo(seg(t,4.5,.3));
   cam(lerp(1.55,1.62,seg(t,4.35,.95))*punch(t,4.35,.16,.04),540,940);inside(t);
   dad(340,FY+br*.3,t,{stand:1,mouth:'grin',wide:1,ly:-.8,lx:.2,brow:.8,L:[-120,-140],R:[150,-130]});pan(340+150*S,FY-130*S,.9);pancake(340+150*S,FY-130*S-fly*260-10,1,u*9);
   mom(745,FY+br*.3,t,{stand:1,mouth:'smile',lid:.25,brow:.6,lx:-.6,L:[-150,-130],R:[110,-60]});coffee(745-150*S,FY-150*S,.8,pour,t);counterF();trophy(540,1150,1.05,t);mug(665,1150,.9,pour);twinkle(580,960,seg(t,4.5,.5));twinkle(480,1010,seg(t,4.85,.4))}}
 else if(t<K.TW){ // SILENCE: she stops crying, the game camera turns to one building
  const k=eio(seg(t,K.SIL,1.0)),late=t>=5.85;
  cam(lerp(1.0,1.12,k),540,lerp(900,700,k));
  facecam(t,{diner:1,dz:lerp(.55,1.15,eio(seg(t,K.SIL+.15,.9))),z:2.3,d:{mouth:'gasp',wide:1,brow:1,ly:-.7,tears:.6,sy:1.04,hy:late?-6:0,L:[-60,-60],R:[60,-60]}})}
 else if(t<K.REACT){ // TWIST: the same restaurant, inside GTA 6. Then real and game, side by side
  if(t<K.CMP){cam(lerp(1.0,1.08,seg(t,K.TW,1.6))*punch(t,K.TW,.24,.07),540,860);gameStreet(t);diner(t,1);
   const cx=-300+((t-K.TW)*900)%1800;car(cx,1440,.9,'#35e0ff',1,0,t);
   twinkle(300,560,seg(t,K.TW+.25,.45));twinkle(800,620,seg(t,K.TW+.5,.45));twinkle(540,430,seg(t,K.TW+.8,.45));
   x.restore();x.save();screenFX();pip(t,eo(seg(t,K.TW+.15,.25)));if(t<K.TW+.12){x.fillStyle=`rgba(255,255,255,${1-seg(t,K.TW,.12)})`;x.fillRect(0,0,1080,1920)}}
  else{const pulse=punch(t,K.CMP,.2,.05);x.restore();x.save();x.fillStyle='#120a26';x.fillRect(0,0,1080,1920);
   for(const[game,Y0]of[[0,300],[1,826]]){x.save();x.beginPath();x.roundRect(56,Y0,896,500,22);x.clip();x.translate(504,Y0+250);x.scale(.8*pulse,.8*pulse);x.translate(-540,-790);if(game)gameStreet(t);else realStreet(t);diner(t,game);x.restore();
    x.lineWidth=10;x.strokeStyle=game?'#ff5fa0':N;x.beginPath();x.roundRect(56,Y0,896,500,22);x.stroke()}
   twinkle(900,800,seg(t,K.CMP+.1,.45));twinkle(120,820,seg(t,K.CMP+.35,.45));twinkle(504,812,seg(t,K.CMP+.6,.4))}}
 else if(t<K.CARD){ // THE FAMILY reads the messages together. Grandma: "Thank you, and may God always bless you"
  const close=t>=10.15,m=mouthAt(t,'g','smile');
  if(!close){cam(1.25*punch(t,K.REACT,.2,.05),470,920);lroom(t);dad(560,FY-170+br*.3,t,{stand:1,mouth:'smile',lid:.7,brow:-.4,tears:.7,L:[-60,-150],R:[60,-150]});sofaBack();sofaFront();
   daughter(230,SIT+br*.3,t,{mouth:'smile',ly:.7,lx:.4,tears:.5,L:[30,-110],R:[60,-110]});phoneH(230+50*S,SIT-110*S,1,t);
   gma(450,SIT+br*.3,t,{mouth:m,lid:talking(t,'g')?0:.6,brow:-.4,tears:.8,L:[-24,-150],R:[24,-150]});
   mom(690,SIT+br*.3,t,{mouth:'smile',lid:.7,brow:-.4,tears:.8,L:[-40,-120],R:[-150,-150]})}
  else{cam(lerp(2.05,2.12,seg(t,10.15,1.1))*punch(t,10.15,.16,.03),540,880);lroom(t);sofaBack();
   gma(540,SIT+br*.3,t,{mouth:m,lid:talking(t,'g')?0:.6,brow:-.4,tears:.9,L:[-150,-330],R:[150,-330]});twinkle(330,700,seg(t,10.3,.5));twinkle(760,720,seg(t,10.6,.5))}}
 else card2(t);
 x.restore()}
window.DUR=K.DUR;window.SC=[[0,.75],[.75,.73],[1.48,.92],[2.4,1.0],[3.4,.95],[4.35,.95],[5.3,1.1],[6.4,1.6],[8.0,1.1],[9.1,1.05],[10.15,1.15],[11.3,1.7]];
</script>
