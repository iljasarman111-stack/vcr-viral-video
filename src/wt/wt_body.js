LOOKS.bf={sh:'#6f8296',pn:'#2a2a44',sk:'#e0b08a',hr:'#5a3a22'};
LOOKS.gf={sh:'#ff7fb0',pn:'#3a3a6a',sk:'#c98a5e',hr:'#1c1210'};
LOOKS.f1={sh:'#ffd34a',pn:'#3a3a6a',sk:'#f2c49a',hr:'#c8873a'};LOOKS.f2={sh:'#38c9a0',pn:'#3a3a6a',sk:'#8d5a3c',hr:'#1c1210'};LOOKS.f3={sh:'#b07cff',pn:'#3a3a6a',sk:'#e0b08a',hr:'#7a3a1a'};
LOOKS.b1={sh:'#e8333f',pn:'#2a2a44',sk:'#e9b48c',hr:'#3a2a20'};LOOKS.b2={sh:'#3a7ad8',pn:'#2a2a44',sk:'#c98a5e',hr:'#1c1210'};LOOKS.b3={sh:'#2fb06a',pn:'#2a2a44',sk:'#f2c49a',hr:'#c8873a'};
function bfGuy(X,Yy,t,o={}){const s=o.s||S;guy('bf',X,Yy,s,t,{beard:.25,...o});mHair(X,Yy,s,o,'#5a3a22')}
function man(k,X,Yy,t,o={}){const s=o.s||S;guy(k,X,Yy,s,t,{beard:0,...o});mHair(X,Yy,s,o,LOOKS[k].hr)}
// the big console box: glossy, a console and a pad drawn on it, no words, no logo
function cbox(X,Y,s,rot){x.save();x.translate(X,Y);x.rotate(rot||0);x.scale(s,s);x.lineJoin='round';
 const g=x.createLinearGradient(-110,-80,110,80);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#bcd6ff');rr(-110,-80,220,160,14,g,N,9);
 x.fillStyle='#2a6ad0';x.fillRect(-104,48,208,26);
 rr(-70,-56,40,92,10,'#ffffff',N,6);x.fillStyle='#1a1626';x.fillRect(-66,-20,32,6);
 x.fillStyle='#1a1626';x.beginPath();x.ellipse(32,6,44,26,0,0,7);x.fill();x.fillStyle='#ffffff';x.beginPath();x.arc(14,2,6,0,7);x.arc(50,2,6,0,7);x.fill();
 x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.moveTo(-100,-74);x.lineTo(-40,-74);x.lineTo(-90,40);x.lineTo(-104,40);x.closePath();x.fill();x.restore()}
function wallet(X,Y,s){x.save();x.translate(X,Y);x.scale(s,s);rr(-38,-26,76,52,10,'#8a5530',N,7);x.strokeStyle='#5a3418';x.lineWidth=4;x.setLineDash([6,5]);x.strokeRect(-30,-18,60,36);x.setLineDash([]);x.restore()}
function popcorn(X,Y,s,t,munch){x.save();x.translate(X,Y);x.scale(s,s);x.lineJoin='round';
 x.fillStyle='#fff8e0';x.strokeStyle=N;x.lineWidth=5;for(let i=0;i<9;i++){const a=-1.25+i*.31;x.beginPath();x.arc(Math.sin(a)*58,-62-Math.cos(a)*22+(i%2)*8,19,0,7);x.fill();x.stroke()}
 x.beginPath();x.moveTo(-72,-56);x.lineTo(72,-56);x.lineTo(56,70);x.lineTo(-56,70);x.closePath();x.fillStyle='#ffffff';x.fill();x.save();x.clip();x.fillStyle='#e8333f';for(let i=-4;i<5;i+=2)x.fillRect(i*18-9,-60,18,140);x.restore();x.lineWidth=8;x.stroke();
 if(munch){for(let i=0;i<3;i++){const q=((t*3)+i/3)%1;x.fillStyle='#fff8e0';x.beginPath();x.arc(-20+i*20+Math.sin(q*9)*10,-90-q*120,9,0,7);x.fill();x.lineWidth=3;x.stroke()}}x.restore()}
function sweatD(X,Y,t){const q=(t*1.6)%1;x.save();x.globalAlpha=1-q;x.fillStyle='#9ad8ff';x.strokeStyle=N;x.lineWidth=4;x.beginPath();const y=Y+q*40;x.moveTo(X,y-16);x.quadraticCurveTo(X+11,y,X,y+9);x.quadraticCurveTo(X-11,y,X,y-16);x.fill();x.stroke();x.restore()}
// ---------- his living room, evening ----------
function room(t){const g=x.createLinearGradient(0,200,0,1330);g.addColorStop(0,'#2e3a6a');g.addColorStop(1,'#4a4a86');x.fillStyle=g;x.fillRect(-700,-700,2500,2100);
 x.fillStyle='rgba(255,255,255,.05)';for(let i=-6;i<20;i++)x.fillRect(i*90,-700,45,2030);
 // window with the building across
 rr(752,420,216,330,10,'#f4ead8',N,9);const sk=x.createLinearGradient(0,432,0,738);sk.addColorStop(0,'#10123a');sk.addColorStop(1,'#2a2a6a');x.fillStyle=sk;x.fillRect(764,432,192,306);
 x.fillStyle='#1c1d44';x.fillRect(764,520,192,218);for(let r=0;r<4;r++)for(let c=0;c<3;c++){const on=(r+c)%2==0;x.fillStyle=on?'#ffcf7a':'#2a2a5a';x.fillRect(778+c*62,540+r*48,40,30);if(on){x.fillStyle='rgba(120,200,255,.9)';x.fillRect(780+c*62,556+r*48,10,12)}}
 x.fillStyle='#f4ead8';x.fillRect(856,432,8,306);x.fillRect(764,582,192,8);
 // lamp
 x.strokeStyle=N;x.lineWidth=10;x.beginPath();x.moveTo(110,1330);x.lineTo(110,760);x.stroke();x.strokeStyle='#c8a060';x.lineWidth=5;x.stroke();x.fillStyle='#ffe2a8';x.beginPath();x.moveTo(60,770);x.lineTo(160,770);x.lineTo(140,680);x.lineTo(80,680);x.closePath();x.fill();x.lineWidth=7;x.strokeStyle=N;x.stroke();
 // TV on the left wall, OFF (there is no console)
 sideTV(205,660,175,115,-.12,t,'off',0);
 const f=x.createLinearGradient(0,1330,0,1900);f.addColorStop(0,'#a8703c');f.addColorStop(1,'#7a4a28');x.fillStyle=f;x.fillRect(-700,1330,2500,800);x.strokeStyle='rgba(0,0,0,.2)';x.lineWidth=4;for(let i=0;i<14;i++){x.beginPath();x.moveTo(-200+i*120,1330);x.lineTo(-300+i*160,1900);x.stroke()}
 x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-700,1330);x.lineTo(1800,1330);x.stroke()}
function couchBack(){rr(320,1040,540,150,40,'#e8a03a',N,10);for(const a of[350,830])rr(a-40,1080,80,250,30,'#d8902a',N,10)}
function couchFront(){rr(330,1150,520,110,24,'#f0aa44',N,10);x.fillStyle='rgba(0,0,0,.15)';x.fillRect(590,1156,4,98);rr(350,1250,30,80,6,'#5a3418',N,6);rr(800,1250,30,80,6,'#5a3418',N,6)}
function roomLights(){LIGHTS=[[110,720,620,'rgba(255,200,120,.5)'],[860,560,520,'rgba(150,180,255,.25)'],[540,900,900,'rgba(255,220,180,.18)']]}
function bloomLamp(t){x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(110,730,0,110,730,220);g.addColorStop(0,'rgba(255,200,120,.35)');g.addColorStop(1,'rgba(255,160,80,0)');x.fillStyle=g;x.fillRect(-120,500,460,460);x.restore()}
// ---------- the building across the street: every friend watches her boyfriend play ----------
function facade(t){const g=x.createLinearGradient(0,200,0,1500);g.addColorStop(0,'#141a40');g.addColorStop(1,'#232a5a');x.fillStyle=g;x.fillRect(-700,-700,3000,2400);
 x.strokeStyle='rgba(255,255,255,.05)';x.lineWidth=3;for(let r=0;r<40;r++){x.beginPath();x.moveTo(-700,200+r*36);x.lineTo(2300,200+r*36);x.stroke()}
 const W=[[90,'f1','b1'],[480,'f2','b2'],[870,'f3','b3']];
 for(const[wx,fk,bk]of W){rr(wx-14,606,368,508,10,'#c8c0d8',N,9);
  x.save();x.beginPath();x.rect(wx,620,340,480);x.clip();const ig=x.createLinearGradient(0,620,0,1100);ig.addColorStop(0,'#ffcf8a');ig.addColorStop(1,'#e8946a');x.fillStyle=ig;x.fillRect(wx,620,340,480);
   // TV glow from the left edge, game on a small angled TV
   sideTV(wx+8,760,90,64,-.2,t,'game',0);
   LIGHTS=[[wx+40,800,330,'rgba(150,210,255,.5)'],[wx+300,700,300,'rgba(255,200,140,.3)']];
   lit(()=>{rr(wx+120,960,210,90,24,'#7a5ab0',N,7);rr(wx+120,1040,210,60,18,'#8a6ac0',N,7);
    woman(fk,wx+255,1030,t,{s:.58,stand:0,mouth:'o',lx:-1,ly:.1,lid:BL(t,wx*.01),L:[-30,-110],R:[30,-110]});popcorn(wx+255,1012,.45,t+wx,1);
    man(bk,wx+140,1080,t,{s:.58,stand:0,mouth:'grin',lx:-1,ly:-.1,brow:.5,lid:BL(t,wx*.013+.5),L:[-30,-96+Math.sin(t*30)*4],R:[30,-96-Math.sin(t*30)*4]});pad(wx+140,1080-56,Math.sin(t*12)*.1)},.08);
  x.restore();rr(wx-24,1100,388,26,6,'#d8d0e8',N,8)}}
// ---------- film ----------
function main(t){x.save();
 if(t<K.FAC||t>=K.BACK){
  // ----- in his living room -----
  let z,cx,cy,mode;
  if(t<K.NOPLAY){mode='shove';z=lerp(1.75,1.8,seg(t,0,2.2));cx=570;cy=950}
  else if(t<K.WATCH){mode='noplay';z=lerp(1.7,1.75,seg(t,K.NOPLAY,1.9));cx=570;cy=955}
  else if(t<K.SIL){mode='watch';const k=eio(seg(t,K.WATCH,.35));z=lerp(1.7,1.9,k)*punch(t,4.95,.18,.06);cx=lerp(570,300,k);cy=lerp(955,935,k)}
  else if(t<K.FAC){mode=t<K.WHY?'sil':'why';z=1.7*(t>=K.WHY?punch(t,K.WHY,.16,.05):1);cx=t>=K.WHY+.2?lerp(570,980,eio(seg(t,K.WHY+.2,.25))):570;cy=945}
  else if(t<K.WALLET){mode='normal';z=lerp(1.78,1.85,seg(t,K.BACK,1.7))*punch(t,K.BACK,.18,.05);cx=555;cy=940}
  else if(t<K.LOOP){mode='wallet';z=1.85*punch(t,K.WALLET,.2,.08);cx=585;cy=950}
  else if(t<K.CARD){mode='shove';z=1.8*punch(t,K.LOOP,.2,.07);cx=570;cy=950}
  else{card2(t);if(t<K.CARD)grain(t);x.restore();return}
  cam(z*punch(t,0,.2,.05),cx,cy);room(t);roomLights();
  lit(()=>{couchBack();
   // her
   const shake=Math.sin(t*16);
   if(mode=='shove'){const p=Math.abs(Math.sin(t*5)),bx=lerp(560,590,p);
    woman('gf',435,SIT,t,{stand:0,mouth:'grin',wide:1,brow:.8,lx:1,ly:-.1,lid:0,rot:.05+p*.04,L:[110,-90],R:[150,-100]});
    bfGuy(700,SIT,t,{mouth:'gasp',wide:1,brow:1,lx:-1,ly:.2,rot:.12,hr:.12,L:[-30,-150],R:[30,-150]});wallet(...handW(700,SIT,S,{rot:.12},[0,-160]),1);
    cbox(bx,1045+p*-6,.78,-.06+p*.04);sweatD(700+70,SIT-300,t)}
   else if(mode=='noplay'){const no=t>=2.8?Math.sin((t-2.8)*14)*.14*(1-seg(t,3.6,.4)):0;
    woman('gf',435,SIT,t,{stand:0,mouth:'smile',lid:t>=2.8?.85:BL(t,.2),brow:.4,hr:no,L:[60,-150],R:[-60,-140]});cbox(560,1210,.6,.1);
    bfGuy(700,SIT,t,{mouth:'o',brow:1,lx:-1,hr:-.06,L:[-150,-150],R:[40,-110+Math.sin(t*28)*5]});wallet(...handW(700,SIT,S,{},[60,-110]),.8)}
   else{
    // she sits with a giant popcorn bucket, staring at the switched-off TV
    const sit=mode=='watch'?eo(seg(t,K.WATCH,.3)):1,munch=mode=='watch'||mode=='sil';
    const yb=SIT,hp=handW(435,yb,S,{},[0,-22]);
    const ob=mode=='normal'?{stand:0,mouth:mouthAt(t,'f','flat'),brow:-1,lx:1,ly:0,hr:.06,L:[-40,-100],R:[40,-100]}:mode=='why'?{stand:0,mouth:'o',brow:.6,lx:1,L:[-40,-100],R:[lerp(40,210,eo(seg(t,K.WHY,.2))),lerp(-100,-460,eo(seg(t,K.WHY,.2)))]}:mode=='wallet'?{stand:0,mouth:'flat',brow:-1,lx:1,L:[-40,-100],R:[40,-100]}:{stand:0,mouth:munch&&Math.sin(t*14)>0?'o':'grin',wide:1,brow:.6,lx:-1,ly:-.1,lid:0,L:[-40,-100],R:[20,lerp(-100,-212,Math.abs(Math.sin(t*7)))]};
    woman('gf',435,yb,t,ob);popcorn(hp[0],hp[1],.8,t,munch);
    const og=mode=='wallet'?{mouth:'gasp',wide:1,brow:1,lx:-.8,hr:Math.sin(t*12)*.05,L:[-30,-130],R:[30,-130]}:mode=='sil'?{mouth:'flat',brow:t<6.85?.2:-.6,lx:-1,ly:t<6.85?-.1:.1,hr:t<6.85?-.08:-.02,L:[-40,-96],R:[40,-96]}:{mouth:mode=='watch'?'o':'flat',brow:1,lx:-1,L:[-40,-96],R:[40,-96]};
    bfGuy(700,SIT,t,og);if(mode=='wallet'){wallet(...handW(700,SIT,S,{},[0,-130]),1.05);sweatD(770,SIT-300,t);sweatD(620,SIT-290,t+.5)}
    else wallet(...handW(700,SIT,S,{},[40,-96]),.75)}
   couchFront()},.08);
  bloomLamp(t)}
 else{ // ----- the building across: every window, the same couple scene -----
  const k=seg(t,K.FAC,K.BACK-K.FAC);cam(1.7*punch(t,K.FAC,.16,.05),lerp(250,1040,k),865);facade(t)}
 if(t>=K.WHY+.2&&t<K.FAC){const q=seg(t,K.WHY+.2,.25);x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=Math.sin(q*Math.PI)*.6;x.fillStyle='#ffffff';for(let i=0;i<14;i++)x.fillRect(0,i*140+((t*900)%140),1080,10);x.restore()}
 grain(t);x.restore()}
window.DUR=K.DUR;window.SC=[[0,2.25],[2.25,1.95],[4.2,2.1],[6.3,1.1],[7.4,.45],[7.85,2.55],[10.4,1.7],[12.1,.8],[12.9,.9],[13.8,1.8]];
</script>
