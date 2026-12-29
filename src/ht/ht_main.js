const BL=(t,off)=>(((t+off)%3.1)<.11?1:0);
function suitcase(X,Y0,s,t){x.save();x.translate(X,Y0);x.scale(s,s);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-40,-240);x.lineTo(-40,-330);x.lineTo(40,-330);x.lineTo(40,-240);x.stroke();x.lineWidth=6;x.strokeStyle='#8a8aa0';x.stroke();
 rr(-120,-250,240,330,30,'#e8333f',N,10);x.strokeStyle='rgba(0,0,0,.22)';x.lineWidth=8;for(const a of[-60,0,60]){x.beginPath();x.moveTo(a,-230);x.lineTo(a,60);x.stroke()}
 rr(-90,-200,70,50,10,'#ffd34a',N,5);x.beginPath();x.arc(60,-150,26,0,7);x.fillStyle='#2ac0c8';x.fill();x.lineWidth=5;x.strokeStyle=N;x.stroke();rr(20,-60,70,44,8,'#7a5ad0',N,5);
 for(const a of[-80,80]){x.beginPath();x.arc(a,96,18,0,7);x.fillStyle='#1c1424';x.fill();x.lineWidth=6;x.stroke()}x.restore()}
function hallway(t){const g=x.createLinearGradient(0,0,0,1330);g.addColorStop(0,'#ffe2c0');g.addColorStop(1,'#ffc79a');x.fillStyle=g;x.fillRect(-400,-400,1900,1730);
 x.fillStyle='rgba(200,90,60,.10)';for(let i=0;i<14;i++)x.fillRect(-120+i*100,-200,10,1530);
 rr(-40,500,330,830,10,'#8a5530',N,12);const s2=x.createLinearGradient(0,520,0,1330);s2.addColorStop(0,'#ff6fa0');s2.addColorStop(1,'#ffc06a');x.fillStyle=s2;x.fillRect(-14,526,278,804);x.fillStyle='#ffe07a';x.beginPath();x.arc(130,900,60,0,7);x.fill();x.fillStyle='#3a2a5a';x.fillRect(-14,1080,278,250);palmS(60,1080,.35);
 rr(820,620,150,110,10,'#8fdcff',N,8);x.fillStyle='#8a6a8a';x.fillRect(-400,1330,1900,700);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-400,1330);x.lineTo(1500,1330);x.stroke();rr(380,1310,330,30,12,'#c94a4a',N,6)}
function outside(t){const g=x.createLinearGradient(0,0,0,1330);g.addColorStop(0,'#5a3a9a');g.addColorStop(.6,'#ff6fa0');g.addColorStop(1,'#ffc06a');x.fillStyle=g;x.fillRect(-400,-400,1900,1730);
 x.fillStyle='#ffe07a';x.beginPath();x.arc(780,900,90,0,7);x.fill();x.fillStyle='#3a2a5a';for(const[a,w,h]of[[-60,180,300],[150,150,420],[330,200,260],[560,160,360],[760,220,300],[1000,180,420]])x.fillRect(a,1330-h,w,h);
 x.fillStyle='rgba(255,216,138,.8)';for(let i=0;i<24;i++)x.fillRect(-30+(i*97)%1100,1050+(i*53)%220,14,18);palmS(250,1330,.7);palmS(900,1330,.6);x.fillStyle='#6a5a7a';x.fillRect(-400,1330,1900,700);x.fillStyle='#fff';for(let i=0;i<6;i++)x.fillRect(-40+i*200-(t*120)%200,1440,100,14)}
function corridor(t,open){const g=x.createLinearGradient(0,0,0,1330);g.addColorStop(0,'#2a5a6a');g.addColorStop(1,'#1f4652');x.fillStyle=g;x.fillRect(-400,-400,1900,1730);
 x.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<14;i++)x.fillRect(-120+i*100,-200,46,1530);for(const X of[160,920]){x.save();x.globalAlpha=.4;const rg=x.createRadialGradient(X,640,10,X,640,200);rg.addColorStop(0,'#ffe07a');rg.addColorStop(1,'rgba(255,224,122,0)');x.fillStyle=rg;x.fillRect(X-200,440,400,400);x.restore();rr(X-30,600,60,80,14,'#ffe07a',N,7)}
 rr(310,480,460,860,12,'#5a3418',N,12);x.fillStyle='#120728';x.fillRect(334,504,412,836);
 if(open>0){x.save();x.globalAlpha=open;const lg=x.createLinearGradient(0,504,0,1340);lg.addColorStop(0,'#5a3a9a');lg.addColorStop(1,'#ff6fa0');x.fillStyle=lg;x.fillRect(334,504,412*open,836);x.restore()}
 x.save();x.translate(334,0);x.scale(1-open*.85,1);rr(0,504,412,836,6,'#8a5530',N,10);rr(40,560,332,300,10,'rgba(0,0,0,.12)');rr(40,920,332,360,10,'rgba(0,0,0,.12)');x.restore();
 const kx=334+(412-50)*(1-open*.85);x.beginPath();x.arc(kx,940,18,0,7);x.fillStyle='#ffd34a';x.fill();x.lineWidth=6;x.strokeStyle=N;x.stroke();

 x.fillStyle='#7a2a3a';x.fillRect(-400,1340,1900,700);x.fillStyle='rgba(255,211,74,.25)';for(let i=0;i<12;i++)x.fillRect(-100+i*120,1400+(i%2)*60,60,20)}
function hroom(t,p){const g=x.createLinearGradient(0,0,0,1330);g.addColorStop(0,'#3a2a6a');g.addColorStop(1,'#5a3a8a');x.fillStyle=g;x.fillRect(-400,-400,1900,1730);
 skywin(110,450,300,320,p);x.fillStyle='#e8333f';x.fillRect(84,430,34,360);x.fillRect(402,430,34,360);
 rr(560,560,380,240,20,'#08060f',N,12);x.save();x.beginPath();x.roundRect(578,578,344,204,8);x.clip();hd(t,578,578,344,204);x.restore();rr(540,800,420,90,10,'#8a5530',N,8);
 x.fillStyle='#4a3a6a';x.fillRect(-400,1330,1900,700)}
function bed(){rr(120,960,840,200,40,'#8a5530',N,12);rr(80,1120,920,180,30,'#f4f0ff',N,10);rr(80,1220,920,120,24,'#7a5ad0',N,10);rr(100,1330,40,50,6,'#5a3418',N,6);rr(940,1330,40,50,6,'#5a3418',N,6)}
function boxes(n){for(let i=0;i<n;i++){const k=Math.min(1,n-i);rr(150+((i*13)%20)-10,1100-i*44*k,150,40,6,'#ffb04d',N,6);x.fillStyle='#e8333f';x.fillRect(190+((i*13)%20)-10,1112-i*44*k,70,10)}}
function snacks(t){
 for(let i=0;i<3;i++){rr(640+i*44,1120+(i%2)*10,36,72,10,['#2ac0c8','#ff6fa0','#2fc98a'][i],N,6)}}
function hphone(X,Y0,s,t,ring,flip){x.save();x.translate(X,Y0);x.rotate(ring?Math.sin(t*60)*.08:0);x.scale(s,s*(flip?-1:1));rr(-60,-110,120,220,20,flip?'#2a2440':'#14121c',N,7);if(!flip){x.fillStyle=ring?'#2fc98a':'#3b2470';x.beginPath();x.roundRect(-48,-96,96,192,12);x.fill()}x.restore();
 if(ring&&!flip){x.strokeStyle='#fff';x.lineWidth=6;const q=(t*3)%1;x.globalAlpha=1-q;for(const d of[-1,1]){x.beginPath();x.arc(X,Y0,70+q*30,d>0?-.6:Math.PI-.4,d>0?.4:Math.PI+.6);x.stroke()}x.globalAlpha=1}}
function main(t){x.save();
 if(t<K.L2){ // HOOK: he leaves with a giant suitcase, waving. His wife: arms crossed, one eyebrow up
  cam(lerp(1.42,1.5,eio(seg(t,0,K.L2)))*punch(t,0,.22,.05),560,1010,540,900);hallway(t);
  gf(370,FY,t,{stand:1,mouth:'flat',lx:1,brow:1,lid:.25,L:[60,-120],R:[-60,-120]});sweat(460,FY-330*S,t);
  const wv=Math.sin(t*10)*25;guy('fan',712,FY,S,t,{stand:1,mouth:'grin',lx:-1,brow:-1,lid:BL(t,.6),L:[-150,-40],R:[100,-300+wv]});suitcase(548,FY+150,.8,t)}
 else if(t<K.L3){ // ALONE. He rolls away down the street, by himself
  const w=t-K.L2;cam(1.3,540,1000,540,900);outside(t);const X=lerp(720,560,seg(t,K.L2,.55));
  guy('fan',X,FY+Math.abs(Math.sin(w*12))*-6,S,t,{stand:1,mouth:'grin',lx:-1,brow:-1,L:[-140,-40],R:[60,-150]});suitcase(X-170,FY+150,.85,t)}
 else if(t<K.SIL){ // SHE THOUGHT HE WAS CRAZY... OR CHEATING
  const ch=t>K.CH;cam(1.75*punch(t,K.CH,.2,.05),540,1000,540,880);hallway(t);
  const cx=Math.cos(t*14)*24,cy=Math.sin(t*14)*24;
  gf(540,FY,t,{stand:1,mouth:ch?'flat':'o',brow:ch?1:0,lid:ch?.45:0,lx:ch?-.6:.4,ly:ch?0:-.4,wide:ch?0:1,L:ch?[60,-120]:[-60,-150],R:ch?[-60,-120]:[92+cx*.7,-292+cy*.7],finger:!ch});if(ch)sweat(640,FY-330*S,t)}
 else if(t<K.L4){ // SILENCE: the hotel corridor, the door with the hanger
  cam(lerp(1.0,1.08,seg(t,K.SIL,.86)),540,920,540,900);corridor(t,0)}
 else if(t<K.L5){ // THE REAL REASON? The door swings open
  cam(lerp(1.08,1.3,eio(seg(t,K.L4,1.12))),540,920,540,900);corridor(t,eo(seg(t,K.L4+.1,.7)))}
 else if(t<K.L6){ // SEVEN DAYS OF GTA 6. ZERO INTERRUPTIONS
  const u=t-K.L5,d7=seg(t,K.L5+.15,1.6)*7,pl=Math.sin(t*16)*.2;cam(1.15*punch(t,K.L5,.22,.05),540,1000,540,900);hroom(t,(d7*3/7)%1);bed();snacks(t);boxes(Math.min(7,d7+.6));
  const ring=on(t,K.ZERO,K.ZERO+.38),sw=eo(seg(t,K.ZERO+.3,.14)),fly=seg(t,K.ZERO+.4,.4);
  guy('fan',540,1160,S,t,{mouth:ring?'flat':'grin',lx:ring?1:-.8,ly:-.4,brow:ring?1:-1,lid:BL(t,.6),R:sw>0&&fly<.6?[lerp(40,250,sw),lerp(-150,-60,sw)]:[40,-150],L:[-40,-150]});pad(540,1160-150*S,pl);
  if(fly<1){x.save();x.translate(lerp(860,1340,fly),1100-Math.sin(fly*Math.PI)*260);x.rotate(-fly*9);hphone(0,0,.6,t,ring,0);x.restore()}if(fly>0&&fly<1)twinkle(lerp(860,1340,fly)-60,1060-Math.sin(fly*Math.PI)*260,fly)}
 else if(t<K.CARD){ // GENIUS... OR CRAZY? He stretches, perfectly happy
  const k=eo(seg(t,K.L6,.4));cam(1.55,540,1010,540,880);hroom(t,.1);bed();snacks(t);boxes(7);
  guy('fan',540,1160,S,t,{mouth:'cheer',lid:.75,ly:-.3,brow:-1,L:[lerp(-40,-170,k),lerp(-150,-320,k)],R:[lerp(40,170,k),lerp(-150,-320,k)]});if(k>.5)twinkle(330,760,seg(t,K.L6+.3,.45)),twinkle(760,740,seg(t,K.L6+.5,.45))}
 else card2(t)
 x.restore()}
window.DUR=K.DUR;window.SC=[[0,2.75],[2.75,.55],[3.3,1.84],[5.14,.86],[6.0,1.12],[7.12,2.88],[10.0,1.4],[11.4,1.6]];
</script>
