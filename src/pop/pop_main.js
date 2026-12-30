
const SEGS=[{"role": "n", "start": 0.05, "end": 1.975, "env25": [0.091, 0.2, 0.146, 0.202, 0.095, 0.069, 0.222, 0.2, 0.174, 0.128, 0.066, 0.08, 0.081, 0.215, 0.139, 0.018, 0.137, 0.166, 0.178, 0.188, 0.161, 0.144, 0.022, 0.131, 0.183, 0.101, 0.028, 0.068, 0.009, 0.001, 0.0, 0.006, 0.039, 0.185, 0.122, 0.078, 0.173, 0.186, 0.185, 0.137, 0.065, 0.121, 0.122, 0.119, 0.115, 0.102, 0.103, 0.109, 0.075]}, {"role": "m", "start": 2.15, "end": 4.31, "env25": [0.165, 0.205, 0.178, 0.098, 0.151, 0.164, 0.203, 0.144, 0.176, 0.199, 0.132, 0.159, 0.145, 0.164, 0.152, 0.143, 0.112, 0.116, 0.125, 0.11, 0.047, 0.009, 0.011, 0.031, 0.211, 0.184, 0.184, 0.162, 0.167, 0.197, 0.104, 0.161, 0.148, 0.154, 0.069, 0.11, 0.117, 0.195, 0.175, 0.164, 0.149, 0.153, 0.115, 0.132, 0.13, 0.124, 0.15, 0.09, 0.034, 0.006, 0.032, 0.107, 0.099, 0.088]}, {"role": "m", "start": 4.5, "end": 6.112, "env25": [0.05, 0.107, 0.204, 0.195, 0.164, 0.124, 0.157, 0.14, 0.15, 0.208, 0.179, 0.146, 0.134, 0.159, 0.157, 0.206, 0.198, 0.131, 0.144, 0.168, 0.114, 0.047, 0.132, 0.177, 0.156, 0.177, 0.156, 0.146, 0.106, 0.151, 0.137, 0.149, 0.155, 0.089, 0.015, 0.039, 0.127, 0.129, 0.119, 0.096, 0.056]}, {"role": "m", "start": 7.12, "end": 7.878, "env25": [0.109, 0.18, 0.202, 0.188, 0.075, 0.031, 0.139, 0.22, 0.189, 0.195, 0.136, 0.046, 0.012, 0.006, 0.056, 0.087, 0.053, 0.027, 0.015]}, {"role": "n", "start": 8.4, "end": 9.419, "env25": [0.135, 0.169, 0.156, 0.149, 0.075, 0.153, 0.152, 0.154, 0.023, 0.141, 0.181, 0.146, 0.177, 0.195, 0.111, 0.054, 0.094, 0.2, 0.176, 0.173, 0.173, 0.118, 0.081, 0.068, 0.063, 0.026]}, {"role": "n", "start": 10.45, "end": 11.113, "env25": [0.114, 0.175, 0.194, 0.149, 0.105, 0.039, 0.064, 0.197, 0.166, 0.178, 0.187, 0.187, 0.139, 0.09, 0.017, 0.035, 0.07]}, {"role": "n", "start": 11.72, "end": 12.955, "env25": [0.041, 0.082, 0.168, 0.165, 0.164, 0.181, 0.151, 0.059, 0.119, 0.135, 0.178, 0.171, 0.197, 0.185, 0.101, 0.105, 0.17, 0.079, 0.158, 0.166, 0.17, 0.145, 0.165, 0.107, 0.179, 0.172, 0.162, 0.134, 0.118, 0.09, 0.046]}];
// lip-sync: paste the *_segs.json from voice3.build as SEGS. mouthAt(t,role,closed) opens the mouth with the real voice of that role.
function mouthAt(t,role,closed){for(const s of SEGS){if(s.role!==role||t<s.start||t>=s.end)continue;const e=s.env25[Math.min(s.env25.length-1,Math.floor((t-s.start)*25))]||0;return e>.12?'yell':e>.05?'o':closed}return closed}
function talking(t,role){for(const s of SEGS)if(s.role===role&&t>=s.start&&t<s.end)return 1;return 0}

const BL=(t,off)=>(((t+off)%3.1)<.11?1:0);
LOOKS.son={sh:'#e8333f',pn:'#2a3a6a',sk:'#e3a679',hr:'#3a2418'};
const SS=.78,SIT=1150,FYS=1330-205*SS,SX=330,DX=590;
function sonHair(X,Yy,o={}){x.save();x.translate(X,Yy);x.rotate(o.rot||0);x.scale(SS,SS);x.translate(o.hx||0,-282+(o.hy||0));x.rotate(o.hr||0);
 x.fillStyle=LOOKS.son.hr;x.strokeStyle=N;x.lineWidth=9;x.beginPath();x.moveTo(-78,-10);x.quadraticCurveTo(-92,-72,-52,-94);x.lineTo(-44,-122);x.lineTo(-16,-100);x.lineTo(2,-130);x.lineTo(22,-102);x.lineTo(50,-120);x.lineTo(56,-90);x.quadraticCurveTo(92,-70,78,-10);x.quadraticCurveTo(52,-62,10,-58);x.quadraticCurveTo(-42,-56,-78,-10);x.closePath();x.fill();x.stroke();x.restore()}
function son(X,Yy,t,o={}){guy('son',X,Yy,SS,t,{beard:0,...o});sonHair(X,Yy,o)}
function dad(X,Yy,t,o={}){guy('fan',X,Yy,S,t,o)}
// game version of dad: same face, Vice City shirt
function gdad(X,Yy,s,t,o={}){guy('fan',X,Yy,s,t,{stand:1,coat:'#ff5fa0',...o})}
function room(t){const g=x.createLinearGradient(0,0,0,1290);g.addColorStop(0,'#3b2470');g.addColorStop(1,'#6a3a98');x.fillStyle=g;x.fillRect(-500,-500,2100,1790);
 x.fillStyle='rgba(255,255,255,.04)';for(let i=0;i<14;i++)x.fillRect(-150+i*115,-500,56,1790);
 rr(860,560,180,740,10,'#8a5530',N,12);x.fillStyle='#ffd9a0';x.fillRect(880,580,140,710);x.fillStyle='rgba(255,170,90,.35)';x.fillRect(880,580,140,710);rr(60,560,70,90,10,'#ffe07a',N,7);x.fillStyle='#ffd34a';x.beginPath();x.moveTo(70,560);x.lineTo(120,560);x.lineTo(110,520);x.lineTo(80,520);x.fill()
 const f=x.createLinearGradient(0,1290,0,1990);f.addColorStop(0,'#3a2a5a');f.addColorStop(1,'#1a1030');x.fillStyle=f;x.fillRect(-500,1290,2100,900);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-500,1290);x.lineTo(1600,1290);x.stroke();
 x.fillStyle='#e85a8a';x.beginPath();x.ellipse(470,1370,440,60,0,0,7);x.fill();x.lineWidth=8;x.stroke()}
function jamb(){rr(744,550,40,750,8,'#6a3a1c',N,10)}
function tvFrame(){rr(160,410,600,380,26,'#08060f',N,14)}
// TV content: 0 = game far away, 1 = close-up of the game character
function tv(t,mode,o={}){tvFrame();x.save();x.beginPath();x.roundRect(180,430,560,340,12);x.clip();hd(t,180,430,560,340);
 if(mode==0){const wx=lerp(380,540,(t*.35)%1);gdad(wx,730,.14,t,{mouth:'flat',L:[-40,-40],R:[40,-40],sy:1+Math.abs(Math.sin(t*9))*.03})}
 else{gdad(460,655,.5,t,o)}
 if(o.flash>0){x.fillStyle=`rgba(255,255,255,${o.flash})`;x.fillRect(180,430,560,340)}
 if(o.dim){x.fillStyle=`rgba(10,5,30,${o.dim})`;x.fillRect(180,430,560,340)}x.restore();
 x.fillStyle='rgba(255,255,255,.07)';x.beginPath();x.moveTo(220,430);x.lineTo(360,430);x.lineTo(230,770);x.lineTo(180,770);x.fill()}
function couchBody(){rr(170,930,600,250,60,'#c8324a',N,12);x.lineWidth=7;x.strokeStyle='rgba(40,10,30,.45)';x.beginPath();x.moveTo(465,950);x.lineTo(465,1150);x.stroke();rr(150,1110,640,150,50,'#d9405a',N,12);rr(130,1030,90,240,40,'#b02a42',N,12)}
function couchArmR(){rr(720,1030,90,240,40,'#b02a42',N,12)}
function couch(){couchBody();couchArmR()}
function hall(t){const g=x.createLinearGradient(0,0,0,1330);g.addColorStop(0,'#ffe2c0');g.addColorStop(1,'#ffc79a');x.fillStyle=g;x.fillRect(-500,-500,2100,1830);
 x.fillStyle='rgba(200,90,60,.10)';for(let i=0;i<16;i++)x.fillRect(-150+i*100,-500,10,1830);
 rr(170,560,300,780,10,'#8a5530',N,12);rr(196,590,248,300,10,'rgba(0,0,0,.12)');rr(196,930,248,360,10,'rgba(0,0,0,.12)');x.beginPath();x.arc(420,960,18,0,7);x.fillStyle='#ffd34a';x.fill();x.lineWidth=6;x.strokeStyle=N;x.stroke();
 const c=['#35e0ff','#ff5fa0','#ffe27a'][Math.floor(t*7)%3];x.save();x.globalAlpha=.9;x.fillStyle=c;x.fillRect(178,1326,284,12);x.globalAlpha=.35;const lg=x.createLinearGradient(0,1338,0,1420);lg.addColorStop(0,c);lg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=lg;x.beginPath();x.moveTo(178,1338);x.lineTo(462,1338);x.lineTo(520,1420);x.lineTo(120,1420);x.fill();x.restore();
 x.fillStyle='#8a6a8a';x.fillRect(-500,1338,2100,700);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-500,1338);x.lineTo(1600,1338);x.stroke();
 rr(760,640,150,120,10,'#8fdcff',N,8);x.fillStyle='#ffe07a';x.beginPath();x.arc(835,700,30,0,7);x.fill()}
function note2(X,Y0,k){if(k<=0||k>=1)return;x.save();x.globalAlpha=Math.sin(k*Math.PI);x.translate(X+Math.sin(k*9)*14,Y0-k*120);x.fillStyle='#35e0ff';x.strokeStyle=N;x.lineWidth=5;x.beginPath();x.ellipse(0,0,16,12,-.4,0,7);x.fill();x.stroke();x.fillRect(12,-60,7,60);x.strokeRect(12,-60,7,60);x.restore()}
function main(t){x.save();
 const br=Math.sin(t*3.2)*4; // breathing
 if(t<K.L2){ // HOOK: the son plays GTA 6; dad sneaks up beside the couch, rubbing his hands, eyebrows dancing
  const e=eo(seg(t,0,.3)),wg=Math.sin(t*9)>0,rub=Math.sin(t*22)*14;cam(1.2*punch(t,0,.24,.03)*lerp(1,1.03,seg(t,.3,1.8)),580,970);room(t);tv(t,0);couch();
  const mash=Math.sin(t*30)*4;son(SX,SIT+br*.5,t,{mouth:'flat',lx:-.3,ly:-.9,lid:BL(t,.3),L:[-30,-96+mash],R:[30,-96-mash]});pad(SX,SIT-100*SS+mash*.5,Math.sin(t*12)*.08);
  dad(830,FY+br*.4,t,{stand:1,rot:lerp(.06,-.12,e)+Math.sin(t*2.6)*.02,mouth:t<.3?'o':'smile',lx:-1,ly:.25,brow:t>.3?(wg?-1:.7):0,lid:BL(t,.9),L:[-24+rub,-150],R:[24-rub,-150]})}
 else if(t<K.L3){ // MY SON'S IN THERE, PLAYING GTA 6 (whispered to us in the hallway)
  const ta=talking(t,'m');cam(lerp(1.42,1.48,seg(t,K.L2,2.3))*punch(t,K.L2,.2,.04),600,1040);hall(t);
  const look=on(t,K.L2+.25,K.L2+.75)||on(t,K.L2+1.5,K.L2+1.9),pt=eo(seg(t,K.L2+.2,.25));
  dad(640,FY+br*.6,t,{stand:1,mouth:mouthAt(t,'m','smile'),lx:look?-1:0,ly:look?.2:0,brow:ta?(Math.sin(t*7)>0?-1:.4):-.5,lid:BL(t,.2),hr:look?-.06:Math.sin(t*5)*.04,L:[lerp(-60,-210,pt),lerp(-60,-210,pt)+Math.sin(t*6)*8],R:[100,-236]})}
 else if(t<K.SIL){ // GUESS WHO'S IN GTA 6? Dad hops onto the couch next to him; the son is annoyed
  const sit=t>=K.SIT,w=eio(seg(t,K.L3,K.SIT-K.L3)),c=eio(seg(t,K.L3,.55));cam(lerp(1.2,1.32,c),lerp(580,460,c),lerp(970,930,c));room(t);tv(t,0,{dim:sit?.35:0});couch();
  const ann=t>K.L3+.3,m=mouthAt(t,'m','grin');
  son(SX-(sit?eo(seg(t,K.SIT,.2))*12:0),SIT+br*.5,t,{mouth:'flat',lx:ann?1:-.3,ly:ann?0:-.9,brow:ann?1:0,lid:ann?.42:0,hr:ann?.07:0,L:[-30,-96],R:[30,-96]});pad(SX,SIT-100*SS,0);
  if(!sit){const X=lerp(830,DX,w),Yy=lerp(FY,SIT,w)-Math.sin(w*Math.PI)*110;dad(X,Yy,t,{stand:w<.6?1:0,mouth:m,lx:-1,brow:-1,L:[-140,-260],R:[96,-270]})}
  else{const sq=1-.07*(1-seg(t,K.SIT,.16));dad(DX,SIT+br*.6,t,{sy:sq,mouth:m,lx:-1,ly:.1,brow:talking(t,'m')?(Math.sin(t*8)>0?-1:.6):-1,lid:BL(t,.5),L:[-150,-120+Math.sin(t*9)*14],R:[60,-90]})}}
 else if(t<K.L4){ // SILENCE: the son shrugs, no idea; dad takes a big breath
  const sh=eo(seg(t,K.SIL+.1,.3));cam(lerp(1.32,1.34,seg(t,K.SIL,.98)),460,930);room(t);tv(t,0,{dim:.35});couch();
  son(SX,SIT+br*.5,t,{mouth:'sad',lx:.6,ly:-.9,brow:-.6*sh,hr:-.06*sh,L:[lerp(-30,-120,sh),lerp(-96,-170,sh)],R:[lerp(30,120,sh),lerp(-96,-170,sh)]});pad(SX,SIT-60*SS,.2);
  const inh=eio(seg(t,K.SIL+.4,.5));dad(DX,SIT+br*.6-inh*6,t,{sx:1+inh*.04,mouth:inh>.5?'flat':'grin',lx:-1,brow:-1,lid:BL(t,.5),L:[-40,-150],R:[40,-150]})}
 else if(t<K.TW){ // ...YOUR POPS! Close-up on the TV: the game character has DAD'S FACE and DAD'S VOICE
  const u=t-K.L4,p=eo(seg(t,K.L4+.1,.25)),m=mouthAt(t,'m','grin');cam(1.5*punch(t,K.L4,.22,.05)*lerp(1,1.04,seg(t,K.L4,1.3)),465,600,540,800);room(t);
  tv(t,1,{mouth:m,brow:u>.2?-1:0,lx:0,L:[-30,lerp(-60,-150,p)],R:[30,lerp(-60,-150,p)],flash:1-seg(t,K.L4,.14)});
  twinkle(250,480,seg(t,K.L4+.15,.45));twinkle(690,500,seg(t,K.L4+.5,.45))}
 else if(t<K.REACT){ // TWIST: DAD IS IN THE GAME! The son looks TV, dad, TV, dad... jaw drop
  const u=t-K.TW,sw=[.0,.32,.62,.9,1.16].filter(v=>u>=v).length,dir=sw%2?-1:1,jaw=u>1.3,wig=Math.sin(t*8)>0;
  cam(1.24*punch(t,K.TW,.24,.05)*lerp(1,1.03,seg(t,K.TW+1.3,.7)),460,930);room(t);
  tv(t,1,{mouth:mouthAt(t,'m',jaw?'grin':'smile'),brow:wig?-1:.6,L:[-110,-40],R:[110,-40],lid:BL(t,.1)});couch();
  son(SX,SIT+br*.5+(jaw?Math.sin(t*20)*2:0),t,{mouth:jaw?'gasp':'o',wide:1,lx:dir*-1,ly:dir>0?.05:-.9,hr:dir*.11,L:jaw?[-70,-250]:[-120,-170],R:jaw?[70,-250]:[120,-170]});pad(SX,SIT-60*SS,.2);
  dad(DX,SIT+br*.6,t,{mouth:jaw?'grin':'smile',lx:-1,ly:.1,brow:wig?-1:.6,lid:BL(t,.1),L:[-110,-40],R:[110,-40]});
  if(jaw)sweat(SX+80,SIT-330*SS,t)}
 else if(t<K.CARD){ // REACTION: the son jumps up cheering; dad and his game twin both cheer the same way
  const k=eo(seg(t,K.REACT,.3)),j=Math.abs(Math.sin((t-K.REACT)*7))*36;cam(1.24*punch(t,K.REACT,.2,.04),460,930);room(t);
  tv(t,1,{mouth:'cheer',lid:.75,brow:-1,L:[-150,-330],R:[150,-330]});couch();
  dad(DX,SIT+br*.6,t,{mouth:'cheer',lid:.75,brow:-1,L:[-150,-330],R:[150,-330]});
  son(SX,SIT-j*k,t,{mouth:'cheer',lid:.7,brow:-1,L:[lerp(-120,-150,k),lerp(-170,-330,k)],R:[lerp(120,150,k),lerp(-170,-330,k)]});
  twinkle(230,820,seg(t,K.REACT+.15,.45));twinkle(720,860,seg(t,K.REACT+.35,.45))}
 else card2(t);
 x.restore()}
window.DUR=K.DUR;window.SC=[[0,2.1],[2.1,2.35],[4.45,1.67],[6.12,.98],[7.1,1.3],[8.4,2.0],[10.4,1.0],[11.4,1.6]];
</script>
