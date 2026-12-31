const BL=(t,off)=>(((t+off)%3.1)<.11?1:0);
const SIT=1150;
LOOKS.ex={sh:'#ff7a3a',pn:'#2a2a4a',sk:'#e9b48c',hr:'#3a2a20'};
LOOKS.hr2={sh:'#2fc9b0',pn:'#2a2a4a',sk:'#c98a5e',hr:'#2a1a18'};
function headT(X,Yy,s,o,fn){x.save();x.translate(X,Yy);x.rotate(o.rot||0);x.scale(s*(o.sx||1),s*(o.sy||1));x.translate(o.hx||0,-282+(o.hy||0));x.rotate(o.hr||0);fn();x.restore()}
function bodyT(X,Yy,s,o,fn){x.save();x.translate(X,Yy);x.rotate(o.rot||0);x.scale(s*(o.sx||1),s*(o.sy||1));fn();x.restore()}
function fHair(X,Yy,s,o,back){headT(X,Yy,s,o,()=>{x.fillStyle='#2a1a18';x.strokeStyle=N;x.lineWidth=9;x.lineJoin='round';x.lineCap='round';
 if(back){x.beginPath();x.roundRect(-98,-70,196,236,64);x.fill();x.stroke();return}
 x.beginPath();x.moveTo(-78,-6);x.quadraticCurveTo(-88,-106,0,-102);x.quadraticCurveTo(88,-106,78,-6);x.quadraticCurveTo(52,-60,12,-52);x.quadraticCurveTo(-42,-50,-78,-6);x.closePath();x.fill();x.stroke();
 if(!(o.lid>.3)&&!o.blink){const ew=o.wide?21:16,ey=ew*(o.wide?1.12:1);x.strokeStyle=N;x.lineWidth=5;for(const d of[-1,1])for(const a of[.55,.85]){const px=d*28+d*ew*Math.cos(a),py=-6-ey*Math.sin(a);x.beginPath();x.moveTo(px,py);x.lineTo(px+d*11,py-9);x.stroke()}}})}
function her(X,Yy,t,o={}){const s=o.s||S;fHair(X,Yy,s,o,1);guy('hr2',X,Yy,s,t,{beard:0,...o});fHair(X,Yy,s,o,0)}
function exb(X,Yy,t,o={}){const s=o.s||S;guy('ex',X,Yy,s,t,{beard:0,...o});
 headT(X,Yy,s,o,()=>{x.fillStyle='#e8333f';x.strokeStyle=N;x.lineWidth=9;x.beginPath();x.moveTo(-80,-30);x.quadraticCurveTo(-84,-108,0,-106);x.quadraticCurveTo(84,-108,80,-30);x.closePath();x.fill();x.stroke();
  rr(-30,-118,60,22,10,'#c8202f',N,7);x.beginPath();x.moveTo(-82,-34);x.quadraticCurveTo(-120,-30,-128,-14);x.lineTo(-76,-20);x.closePath();x.fill();x.stroke();
  if(o.angry){x.strokeStyle='#e8333f';x.lineWidth=6;x.beginPath();x.moveTo(52,-74);x.lineTo(64,-62);x.moveTo(64,-74);x.lineTo(52,-62);x.stroke();x.fillStyle='rgba(255,60,60,.22)';x.beginPath();x.ellipse(0,10,74,60,0,0,7);x.fill()}})}
function phoneAt(X,Yy,s,o,side){headT(X,Yy,s,o,()=>{x.save();x.translate(side*86,0);x.rotate(side*.15);rr(-20,-46,40,92,10,'#1a1626',N,7);x.fillStyle='#bfe6ff';x.fillRect(-13,-38,26,72);x.restore()})}
// TV standing at an angle, so we can see the game AND the faces
function avatar(cx,cy,r,t,who){x.save();x.beginPath();x.arc(cx,cy,r,0,7);x.clip();x.fillStyle=who=='her'?'#ffd0e8':'#ffe2c4';x.fillRect(cx-r,cy-r,2*r,2*r);const sc=r/95;if(who=='her')her(cx,cy+262*sc,t,{s:sc,mouth:'smile'});else exb(cx,cy+262*sc,t,{s:sc,mouth:'grin'});x.restore();x.lineWidth=Math.max(4,r*.12);x.strokeStyle='#ffffff';x.beginPath();x.arc(cx,cy,r,0,7);x.stroke()}
function sideTV(X,Y,w,h,sk,t,mode,k,badge){x.save();x.translate(X,Y);x.transform(1,sk,0,1,0,0);rr(-14,-14,w+28,h+28,14,'#0a0814',N,10);
 x.save();x.beginPath();x.roundRect(0,0,w,h,8);x.clip();
 if(mode=='game'){hd(t,0,0,w,h);if(badge){rr(6,6,w*.42,h*.3,10,'rgba(10,8,20,.75)');avatar(6+h*.15,6+h*.15,h*.12,t,'her');x.fillStyle='rgba(255,255,255,.8)';x.fillRect(6+h*.32,6+h*.1,w*.18,7);x.fillRect(6+h*.32,6+h*.18,w*.12,6)}}
 else if(mode=='dying'){hd(t,0,0,w,h);x.fillStyle='#000';const c=eio(k);x.fillRect(0,0,w,h*c*.5);x.fillRect(0,h-h*c*.5,w,h*c*.5);if(c>.85){x.fillRect(0,0,w,h);x.fillStyle='#fff';const lw=w*(1-(c-.85)/.15);x.fillRect(w/2-lw/2,h/2-3,lw,6)}}
 else{x.fillStyle='#05040a';x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.05)';x.beginPath();x.moveTo(20,0);x.lineTo(70,0);x.lineTo(30,h);x.lineTo(-20,h);x.fill()}
 x.restore();rr(w/2-40,h+14,80,60,8,'#2a2a3a',N,8);x.restore()}
// ---------- sets ----------
function exRoom(t,warm){const g=x.createLinearGradient(0,0,0,1290);if(warm){g.addColorStop(0,'#5a3a8a');g.addColorStop(1,'#8a4a9a')}else{g.addColorStop(0,'#141030');g.addColorStop(1,'#241a4a')}x.fillStyle=g;x.fillRect(-500,-500,2100,1790);
 x.fillStyle='rgba(255,255,255,.03)';for(let i=0;i<16;i++)x.fillRect(-150+i*115,-500,56,1790);
 x.fillStyle=warm?'rgba(255,95,200,.5)':'rgba(120,80,255,.35)';x.fillRect(-500,460,2100,12);
 rr(640,520,190,240,8,warm?'#ffb04d':'#3a2a5a',N,8);x.fillStyle=warm?'#ffd34a':'#5a4a8a';x.beginPath();x.arc(735,620,50,0,7);x.fill();
 const f=x.createLinearGradient(0,1290,0,1990);f.addColorStop(0,warm?'#4a2a5a':'#1a1236');f.addColorStop(1,'#0e0820');x.fillStyle=f;x.fillRect(-500,1290,2100,900);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-500,1290);x.lineTo(1600,1290);x.stroke()}
function exCouch(){rr(500,1000,460,270,60,'#3a8bff',N,12);rr(470,1130,520,140,50,'#4a9bff',N,12);rr(450,1060,80,220,36,'#2a6ad0',N,12);rr(930,1060,80,220,36,'#2a6ad0',N,12)}
function herRoom(t){const g=x.createLinearGradient(0,0,0,1290);g.addColorStop(0,'#1e5a6a');g.addColorStop(1,'#2a7a7a');x.fillStyle=g;x.fillRect(-500,-500,2100,1790);
 x.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<16;i++)x.fillRect(-150+i*115,-500,56,1790);
 skywin(120,480,240,260,.5);rr(-20,1000,90,110,16,'#c8603a',N,8);x.fillStyle='#2fb06a';x.strokeStyle=N;x.lineWidth=7;for(let i=0;i<6;i++){x.beginPath();x.ellipse(25+Math.cos(i*1.1-2.4)*40,960+Math.sin(i*1.1-2.4)*60,40,18,i*1.1-2.4,0,7);x.fill();x.stroke()}
 const f=x.createLinearGradient(0,1290,0,1990);f.addColorStop(0,'#1a3a44');f.addColorStop(1,'#0e2228');x.fillStyle=f;x.fillRect(-500,1290,2100,900);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-500,1290);x.lineTo(1600,1290);x.stroke()}
function herCouch(){rr(120,1000,460,270,60,'#ff6fb0',N,12);rr(90,1130,520,140,50,'#ff86c0',N,12);rr(70,1060,80,220,36,'#e0509a',N,12);rr(550,1060,80,220,36,'#e0509a',N,12)}
function station(t){const g=x.createLinearGradient(0,0,0,1290);g.addColorStop(0,'#bcd6f0');g.addColorStop(1,'#9ab8dc');x.fillStyle=g;x.fillRect(-500,-500,2100,1790);
 x.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<16;i++)x.fillRect(-150+i*115,-500,56,1790);
 rr(120,470,260,300,8,'#ffffff',N,9);x.strokeStyle='rgba(60,80,120,.5)';x.lineWidth=8;for(let i=0;i<7;i++){x.beginPath();x.moveTo(130,500+i*40);x.lineTo(370,500+i*40);x.stroke()}
 rr(680,480,240,180,8,'#c8a070',N,9);for(const[a,b,c]of[[700,500,'#fff3c0'],[790,520,'#ffffff'],[720,580,'#bfe6ff'],[830,590,'#ffd0e0']]){rr(a,b,70,56,4,c,N,4);x.fillStyle='#e8333f';x.beginPath();x.arc(a+35,b+6,6,0,7);x.fill()}
 const f=x.createLinearGradient(0,1290,0,1990);f.addColorStop(0,'#6a7a9a');f.addColorStop(1,'#4a5a7a');x.fillStyle=f;x.fillRect(-500,1290,2100,900);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-500,1290);x.lineTo(1600,1290);x.stroke()}
function deskF(t){rr(80,1060,920,60,10,'#a8703c',N,10);rr(110,1120,860,280,0,'#8a5530',N,10);
 rr(720,990,90,80,14,'#ffffff',N,8);x.beginPath();x.arc(822,1030,20,-1.5,1.5);x.lineWidth=8;x.strokeStyle=N;x.stroke();x.fillStyle='#6a3a1a';x.fillRect(730,1000,70,10);
 x.save();x.globalAlpha=.6;x.strokeStyle='#ffffff';x.lineWidth=6;for(let i=0;i<2;i++){x.beginPath();x.moveTo(750+i*26,980);x.quadraticCurveTo(740+i*26+Math.sin(t*4+i)*10,950,756+i*26,920);x.stroke()}x.restore();
 rr(230,1010,140,56,10,'#2a2a3a',N,8)}
function phoneCall(X,Y0,s,t,k){if(k<=0)return;x.save();x.translate(X,Y0);x.rotate(Math.sin(t*40)*.06*k);x.scale(s,s);rr(-80,-150,160,300,26,'#1a1626',N,9);x.fillStyle='#2a2440';x.fillRect(-66,-130,132,250);
 x.save();x.beginPath();x.arc(0,-40,52,0,7);x.clip();x.fillStyle='#bcd6f0';x.fillRect(-60,-100,120,120);guy('cop',0,52,.32,t,{mouth:'smile'});x.restore();x.lineWidth=6;x.strokeStyle='#ffffff';x.beginPath();x.arc(0,-40,52,0,7);x.stroke();
 rr(-56,60,48,48,24,'#e8333f');rr(8,60,48,48,24,'#2fd07a');
 x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=6;for(let i=0;i<2;i++){const q=((t*2)+i/2)%1;x.globalAlpha=(1-q)*k;x.beginPath();x.arc(0,0,180+q*80,-.6,.6);x.stroke();x.beginPath();x.arc(0,0,180+q*80,Math.PI-.6,Math.PI+.6);x.stroke()}x.restore()}
// ---------- film ----------
function main(t){x.save();const br=Math.sin(t*3.2)*4;
 if(t<K.FLASH){ // HOOK: his game is dead, and he is calling the POLICE
  const tight=t>=1.2,st=Math.abs(Math.sin(t*9))*10;
  if(!tight)cam(1.72*punch(t,0,.2,.05),560,890);else cam(lerp(2.1,2.17,seg(t,1.2,1.1))*punch(t,1.2,.16,.04),630,870);
  exRoom(t,0);sideTV(300,700,220,140,-.1,t,'off',0);
  exb(700,FY-st,t,{stand:1,angry:1,mouth:'yell',wide:1,brow:-1,lx:-.6,hr:Math.sin(t*16)*.04,L:[-170,-230],R:[96,-300]});phoneAt(700,FY-st,S,{hr:Math.sin(t*16)*.04},1)}
 else if(t<K.HER){ // FLASHBACK: six years on HER Xbox account. Then he buys GTA 6 on it
  const late=t>=4.3,mash=Math.sin(t*30)*4,j=late?Math.abs(Math.sin((t-4.3)*8))*24:0;
  if(!late)cam(lerp(1.55,1.6,seg(t,K.FLASH,1.9))*punch(t,K.FLASH,.2,.05),580,900);else cam(lerp(1.75,1.8,seg(t,4.3,1.5))*punch(t,4.3,.16,.04),600,880);
  exRoom(t,1);sideTV(300,700,220,140,-.1,t,'game',0,1);exCouch();
  if(!late)exb(700,SIT+br*.3,t,{mouth:'grin',lx:-1,ly:.1,brow:.4,L:[-30,-96+mash],R:[30,-96-mash]});
  else exb(700,SIT-j,t,{mouth:'cheer',lid:.6,brow:-.6,L:[-150,-300],R:[150,-300]});
  if(!late)pad(700,SIT-100*S+mash*.4,Math.sin(t*12)*.1);else{pad(700-150*S,SIT-j-300*S,.4);twinkle(560,700,seg(t,4.35,.45));twinkle(840,720,seg(t,4.55,.45))}
  x.fillStyle='rgba(255,200,120,.07)';x.fillRect(-500,-500,2100,2600)}
 else if(t<K.OFF){ // SHE TAKES IT BACK: "It's mine!"
  const tap=seg(t,5.95,.15);cam(1.7*punch(t,K.HER,.2,.06),470,880);herRoom(t);herCouch();
  her(360,SIT+br*.3,t,{mouth:t<5.9?'grin':mouthAt(t,'f','grin'),brow:.6,lx:.7,ly:.5,hr:.05,L:[40,-150],R:[110,-150-tap*18]});
  const PX=470,PY=SIT-150;rr(PX-44,PY-72,88,144,16,'#1a1626',N,8);x.fillStyle='#bfe6ff';x.fillRect(PX-34,PY-60,68,120);
  const fly=eo(seg(t,5.97,.35));x.save();x.globalAlpha=1-fly;avatar(PX+fly*60,PY-20-fly*170,26,t,'ex');x.restore();x.fillStyle='#2a6ad0';x.fillRect(PX-30,PY+30,60,10);if(tap>0&&tap<1)twinkle(PX,PY-20,tap)}
 else if(t<K.SIL){ // HIS TV DIES
  const k=seg(t,K.OFF,.45);cam(lerp(1.75,1.85,seg(t,K.OFF,.65))*punch(t,K.OFF,.16,.05),580,880);exRoom(t,0);sideTV(300,700,220,140,-.1,t,k<1?'dying':'off',k);exCouch();
  exb(700,SIT,t,{mouth:k>.5?'gasp':'grin',wide:k>.5,lx:-1,brow:k>.5?1:.4,L:[-30,-96],R:[30,-96]});pad(700,SIT-100*S,0)}
 else if(t<K.TW){ // SILENCE: she is playing GTA 6 now. Her phone lights up. It's the police
  const k=eo(seg(t,K.SIL+.15,.3));cam(lerp(1.4,1.55,seg(t,K.SIL,.9)),560,880);herRoom(t);sideTV(600,700,220,140,.1,t,'game',0);herCouch();
  her(340,SIT,t,{mouth:k>.5?'o':'grin',wide:k>.5,lx:k>.5?.3:1,ly:k>.5?.6:.1,brow:k>.5?1:.4,L:[-30,-96],R:[30,-96]});pad(340,SIT-100*S,0);
  phoneCall(560,1180,.75*back(k),t,k)}
 else if(t<K.REACT){ // TWIST: the officer. "No crime here. So... how's GTA?"
  const ask=t>=K.ASK,lean=eo(seg(t,9.1,.4)),m=mouthAt(t,'b',ask?'grin':'smile');
  cam(lerp(1.9,2.0,seg(t,K.TW,2.4))*punch(t,K.TW,.22,.06)*(ask?punch(t,K.ASK,.16,.04):1),560,900);station(t);
  guy('cop',540,FY+br*.3-lean*20,S,t,{stand:1,mouth:m,lid:ask?0:.3,brow:ask?1:-.2,ly:ask?0:.2,lx:ask?0:-.4,hr:ask?.08:0,rot:lerp(.06,-.04,lean),L:ask?[-140,-200]:[-165+Math.sin(t*14)*22,-255],R:[96,-300]});phoneAt(540,FY+br*.3-lean*20,S,{rot:lerp(.06,-.04,lean),hr:ask?.08:0},1);
  deskF(t)}
 else if(t<K.CARD){ // She bursts out laughing and keeps playing. He stares at a dead TV
  if(t<11.5){cam(1.6*punch(t,K.REACT,.2,.05),520,880);herRoom(t);sideTV(600,700,220,140,.1,t,'game',0);herCouch();
   const j=Math.abs(Math.sin((t-K.REACT)*10))*12;her(340,SIT-j,t,{mouth:'cheer',lid:.75,brow:-.8,hr:Math.sin(t*12)*.05,L:[-150,-220],R:[60,-110]});pad(340+60*S,SIT-j-110*S,.3);twinkle(220,760,seg(t,K.REACT+.1,.45))}
  else{cam(lerp(1.75,1.82,seg(t,11.5,1)),580,880);exRoom(t,0);sideTV(300,700,220,140,-.1,t,'off',0);exCouch();
   exb(700,SIT,t,{mouth:'sad',lid:.4,brow:1,lx:-1,ly:.2,L:[-60,-120],R:[96,-280]});phoneAt(700,SIT,S,{},1)}}
 else card2(t);
 x.restore()}
window.DUR=K.DUR;window.SC=[[0,1.2],[1.2,1.15],[2.35,1.95],[4.3,1.5],[5.8,.55],[6.35,.65],[7.0,1.1],[8.1,1.45],[9.55,.95],[10.5,1.0],[11.5,.95],[12.45,1.65]];
</script>
