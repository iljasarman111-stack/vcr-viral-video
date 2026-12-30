
const SEGS=[{"role": "n", "start": 0.05, "end": 1.917, "env25": [0.101, 0.206, 0.183, 0.099, 0.155, 0.221, 0.176, 0.128, 0.022, 0.142, 0.204, 0.077, 0.089, 0.159, 0.179, 0.151, 0.156, 0.022, 0.166, 0.162, 0.115, 0.133, 0.13, 0.121, 0.136, 0.066, 0.138, 0.13, 0.161, 0.136, 0.126, 0.092, 0.069, 0.155, 0.174, 0.17, 0.161, 0.022, 0.157, 0.136, 0.023, 0.184, 0.178, 0.149, 0.115, 0.067, 0.035]}, {"role": "b", "start": 2.0, "end": 4.064, "env25": [0.154, 0.164, 0.17, 0.141, 0.137, 0.161, 0.168, 0.189, 0.2, 0.167, 0.211, 0.2, 0.145, 0.044, 0.11, 0.177, 0.174, 0.18, 0.164, 0.143, 0.094, 0.068, 0.102, 0.135, 0.139, 0.15, 0.116, 0.143, 0.131, 0.183, 0.095, 0.01, 0.06, 0.179, 0.173, 0.081, 0.057, 0.126, 0.076, 0.194, 0.19, 0.056, 0.126, 0.157, 0.183, 0.171, 0.139, 0.118, 0.081, 0.021, 0.006, 0.013]}, {"role": "y", "start": 4.15, "end": 5.35, "env25": [0.193, 0.196, 0.18, 0.209, 0.189, 0.147, 0.11, 0.169, 0.177, 0.175, 0.114, 0.2, 0.155, 0.156, 0.046, 0.059, 0.158, 0.169, 0.152, 0.082, 0.054, 0.152, 0.129, 0.129, 0.105, 0.109, 0.088, 0.063, 0.074, 0.05]}, {"role": "b", "start": 5.45, "end": 6.692, "env25": [0.117, 0.213, 0.2, 0.164, 0.149, 0.174, 0.081, 0.054, 0.051, 0.112, 0.205, 0.203, 0.19, 0.118, 0.032, 0.02, 0.144, 0.201, 0.163, 0.169, 0.15, 0.097, 0.171, 0.081, 0.164, 0.158, 0.136, 0.13, 0.104, 0.079, 0.084, 0.028]}, {"role": "d", "start": 7.65, "end": 9.002, "env25": [0.12, 0.147, 0.169, 0.19, 0.126, 0.132, 0.185, 0.164, 0.101, 0.073, 0.165, 0.164, 0.17, 0.137, 0.036, 0.118, 0.138, 0.141, 0.162, 0.159, 0.14, 0.143, 0.112, 0.088, 0.062, 0.042, 0.053, 0.226, 0.21, 0.19, 0.15, 0.174, 0.166, 0.092]}, {"role": "d", "start": 9.2, "end": 11.278, "env25": [0.098, 0.173, 0.173, 0.118, 0.19, 0.156, 0.073, 0.054, 0.151, 0.21, 0.204, 0.111, 0.169, 0.08, 0.006, 0.08, 0.148, 0.204, 0.168, 0.171, 0.183, 0.182, 0.143, 0.17, 0.15, 0.055, 0.087, 0.165, 0.205, 0.163, 0.094, 0.024, 0.163, 0.117, 0.162, 0.184, 0.163, 0.112, 0.122, 0.154, 0.19, 0.152, 0.16, 0.13, 0.054, 0.143, 0.113, 0.141, 0.127, 0.075, 0.096, 0.089]}, {"role": "n", "start": 11.62, "end": 12.914, "env25": [0.131, 0.149, 0.124, 0.173, 0.026, 0.163, 0.185, 0.174, 0.132, 0.049, 0.078, 0.154, 0.083, 0.127, 0.179, 0.179, 0.197, 0.178, 0.145, 0.175, 0.18, 0.15, 0.14, 0.158, 0.161, 0.063, 0.192, 0.178, 0.167, 0.121, 0.092, 0.048, 0.034]}];
// lip-sync: paste the *_segs.json from voice3.build as SEGS. mouthAt(t,role,closed) opens the mouth with the real voice of that role.
function mouthAt(t,role,closed){for(const s of SEGS){if(s.role!==role||t<s.start||t>=s.end)continue;const e=s.env25[Math.min(s.env25.length-1,Math.floor((t-s.start)*25))]||0;return e>.12?'yell':e>.05?'o':closed}return closed}
function talking(t,role){for(const s of SEGS)if(s.role===role&&t>=s.start&&t<s.end)return 1;return 0}

function specs(X,Yy,s){x.save();x.translate(X,Yy-282*s-6*s);x.scale(s,s);x.strokeStyle=N;x.lineWidth=7;x.fillStyle='rgba(200,230,255,.35)';for(const d of[-1,1]){x.beginPath();x.arc(d*28,0,22,0,7);x.fill();x.stroke()}x.beginPath();x.moveTo(-6,0);x.lineTo(6,0);x.stroke();x.restore()}
const BL=(t,off)=>(((t+off)%3.1)<.11?1:0);
LOOKS.doc={sh:'#7ab8e8',pn:'#3a4a7a',sk:'#f0c29a',hr:'#e4e4ec'};
const FS=1150;
function bedroom(t){const g=x.createLinearGradient(0,0,0,1330);g.addColorStop(0,'#ffe3c9');g.addColorStop(1,'#ffc4ae');x.fillStyle=g;x.fillRect(-500,-500,2100,1830);
 x.fillStyle='rgba(255,255,255,.14)';for(let X=-480;X<1600;X+=96)x.fillRect(X,-500,44,1830);
 rr(40,420,300,330,14,'#8a5530',N,10);const s=x.createLinearGradient(0,432,0,738);s.addColorStop(0,'#8fd0ff');s.addColorStop(1,'#ffd9a0');x.fillStyle=s;x.fillRect(54,434,272,302);x.fillStyle='#ffe07a';x.beginPath();x.arc(190,700,46,0,7);x.fill();
 x.lineWidth=9;x.strokeStyle='#8a5530';x.beginPath();x.moveTo(190,434);x.lineTo(190,736);x.stroke();
 // TV with the game on, nobody playing
 rr(400,520,280,180,16,'#0a0814',N,10);x.save();x.beginPath();x.roundRect(413,533,254,154,8);x.clip();hd(t,413,533,254,154);x.restore();
 x.fillStyle='#9a6a4a';x.fillRect(-500,1330,2100,800);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-500,1330);x.lineTo(1600,1330);x.stroke()}
function bed(){rr(170,800,740,330,44,'#8a5530',N,12);rr(205,835,670,120,30,'#a8693c');rr(320,950,440,120,50,'#ffffff',N,8)}
function blanket(t){rr(120,1100,840,250,56,'#6a7ae8',N,12);x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=12;for(let i=0;i<5;i++){x.beginPath();x.moveTo(170+i*170,1130);x.lineTo(130+i*170,1330);x.stroke()}
 rr(120,1100,840,46,23,'#8a96f0',N,8);
 // nightstand with tissues
 rr(930,1050,150,290,12,'#b07a4a',N,9);rr(950,1000,110,56,10,'#ffffff',N,7);x.fillStyle='#fff';x.beginPath();x.ellipse(1005,992,26,18,0,0,7);x.fill();x.lineWidth=5;x.stroke()}
function icepack(X,Y,rot){x.save();x.translate(X,Y);x.rotate(rot);rr(-74,-26,148,52,24,'#9fe0ff',N,7);x.fillStyle='rgba(255,255,255,.7)';x.fillRect(-52,-14,34,9);x.restore()}
function nose(X,Y){x.fillStyle='#ff4a5a';x.strokeStyle=N;x.lineWidth=5;x.beginPath();x.ellipse(X,Y,15,12,0,0,7);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.arc(X-5,Y-4,4,0,7);x.fill()}
function sick(X,Yy,t,o={}){const sv=Math.sin(t*46)*2.2;guy('fan',X+sv,Yy,S,t,o);const hx=X+sv+(o.hx||0)*S,hy=Yy+(-282+(o.hy||0))*S;
 if(!o.nopack)icepack(hx+4,hy-88*S,-.12);nose(hx,hy+16*S);
 x.fillStyle='rgba(120,220,140,.22)';x.beginPath();x.ellipse(hx,hy-10*S,60*S,30*S,0,0,7);x.fill()}
function earphone(X,Y,rot){x.save();x.translate(X,Y);x.rotate(rot);rr(-16,-44,32,88,10,'#14121c',N,6);x.fillStyle='#6a5af0';x.fillRect(-10,-34,20,62);x.restore()}
function tissue(X,Y,k){if(k<=0||k>=1)return;for(let i=0;i<6;i++){const a=-2.9+i*.56,d=150+k*170;x.save();x.globalAlpha=1-k;x.translate(X+Math.cos(a)*d,Y+Math.sin(a)*d*.8-60-k*60);x.rotate(k*4+i);rr(-16,-12,32,24,8,'#fff',N,4);x.restore()}}
function deskAt(cx){rr(cx-215,1095,430,26,8,'#b07a4a',N,8);rr(cx-195,1118,390,230,8,'#8a5530',N,9)}
function emptyDesk(X,Y0,s,t,sp){x.save();x.translate(X,Y0);x.scale(s,s);rr(-130,-40,260,22,6,'#b07a4a',N,8);rr(-115,-18,230,120,6,'#8a5530',N,8);rr(-60,-150,120,90,8,'#1a1428',N,7);rr(-8,-60,16,22,3,'#555',N,4);
 x.save();x.translate(0,40);x.rotate(Math.sin(t*2+sp)*.25);rr(-60,-120,120,110,24,'#e8333f',N,8);x.restore();x.restore()}
function office2(t){office(t);for(const[a,b,s,sp]of[[175,1150,.68,0],[905,1150,.68,2],[300,1040,.5,1],[780,1040,.5,3]])emptyDesk(a,b,s,t,sp)}
function clinic(t){const g=x.createLinearGradient(0,0,0,1330);g.addColorStop(0,'#c8f3e6');g.addColorStop(1,'#8fd8c6');x.fillStyle=g;x.fillRect(-500,-500,2100,1830);
 x.fillStyle='rgba(255,255,255,.16)';x.fillRect(-500,700,2100,30);
 // empty waiting room chairs
 for(let i=0;i<4;i++){rr(-60+i*110,860,92,120,16,'#3aa0a0',N,7);rr(-60+i*110,970,92,26,8,'#2a8080',N,6)}
 // door and a plant
 rr(860,520,160,430,10,'#ffffff',N,9);x.beginPath();x.arc(890,760,10,0,7);x.fillStyle='#ffd34a';x.fill();x.lineWidth=5;x.strokeStyle=N;x.stroke();
 rr(420,400,240,150,14,'#ffffff',N,8);x.fillStyle='#bff0ff';x.fillRect(434,414,212,122);
 x.fillStyle='#9a7a5a';x.fillRect(-500,1330,2100,800);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-500,1330);x.lineTo(1600,1330);x.stroke()}
function emptyChair(X,Y0,t,cap){x.save();x.translate(X,Y0);x.rotate(Math.sin(t*1.7+X)*.06);rr(-62,-150,124,150,26,'#4a5aa8',N,8);if(cap){rr(-44,-190,88,44,14,'#ffffff',N,6);rr(-54,-154,108,16,8,'#ffffff',N,5)}x.restore()}
function deskPhone(X,Y0,t,ring){const sh=ring?Math.sin(t*60)*4:0;x.save();x.translate(X+sh,Y0);rr(-48,-34,96,50,16,'#2a2a3a',N,7);if(ring){rr(-40,-62,80,26,12,'#2a2a3a',N,6);x.strokeStyle='#ff4a5a';x.lineWidth=7;for(const r of[64,90]){x.globalAlpha=.5+.5*Math.sin(t*20);x.beginPath();x.arc(0,-40,r,-2.6,-2.0);x.stroke();x.beginPath();x.arc(0,-40,r,-1.1,-.5);x.stroke()}x.globalAlpha=1}x.restore()}
function counter(){rr(40,1110,1000,240,18,'#ffffff',N,10);x.fillStyle='#3aa0a0';x.fillRect(46,1180,988,24)}
function cord(x1,y1,x2,y2){x.strokeStyle='#2a2a3a';x.lineWidth=6;x.beginPath();x.moveTo(x1,y1);for(let k=1;k<=12;k++){const u=k/12;x.lineTo(lerp(x1,x2,u)+Math.sin(k*2.4)*12,lerp(y1,y2,u)+Math.cos(k*2.4)*8)}x.stroke()}
function doctor(t,o={}){const X=540,Yy=FY;guy('doc',X,Yy,S,t,{stand:1,old:1,coat:'#f6f8ff',...o});specs(X,Yy,S);
 x.strokeStyle='#6a6a7a';x.lineWidth=7;x.beginPath();x.arc(X,Yy-215*S,44,.25,Math.PI-.25);x.stroke();x.fillStyle='#9a9aaa';x.beginPath();x.arc(X+30,Yy-170*S,12,0,7);x.fill();x.lineWidth=5;x.strokeStyle=N;x.stroke()}
function main(t){x.save();const br=Math.sin(t*3.2)*4;
 if(t<K.L2){ // HOOK: sick in bed with an ice pack, phone to his ear, a huge sneeze; the TV is on GTA 6
  const sn=seg(t,.05,.3),hit=t>.18&&t<.5;cam(1.7*punch(t,.12,.25,.05)*lerp(1,1.03,seg(t,.4,1.5)),540,880);bedroom(t);bed();
  sick(540,FS+br*.4,t,{mouth:t<.18?'o':(hit?'yell':'sad'),lx:hit?0:-.2,ly:hit?0:.4,brow:-.5,lid:hit?1:.35,hy:hit?10:0,L:[-60,-150],R:[82,-272]});earphone(540+86*S,FS-262*S,.25);
  tissue(540,FS-266*S,seg(t,.2,.8));blanket(t)}
 else if(t<K.L3){ // ANYONE WHO CALLS IN SICK GETS WRITTEN UP! The boss in an office full of empty desks
  cam(lerp(1.62,1.7,seg(t,K.L2,2))*punch(t,K.L2,.2,.04),540,960);office2(t);const m=mouthAt(t,'b','flat'),wag=Math.sin(t*14)*16;
  guy('boss',540,FY+br*.4,S,t,{stand:1,mouth:m,lx:0,ly:0,brow:1,lid:BL(t,.7),L:[-82,-272],R:[150,-250+wag]});earphone(540-86*S,FY-262*S,-.25);deskAt(540)}
 else if(t<K.L4){ // I DON'T EVEN PLAY GAMES! weak and shivering
  cam(lerp(1.8,1.86,seg(t,K.L3,1.2))*punch(t,K.L3,.18,.03),540,900);bedroom(t);bed();
  sick(540,FS+br*.4,t,{mouth:mouthAt(t,'y','sad'),lx:0,ly:.2,brow:-1,lid:.4,L:[-100,-130],R:[82,-272]});earphone(540+86*S,FS-262*S,.25);blanket(t)}
 else if(t<K.SIL){ // YOU'RE THE FOURTH ONE TODAY: the boss shows the empty office, chairs still spinning
  const sw=eo(seg(t,K.L4,.4));cam(lerp(1.7,1.15,sw),540,lerp(960,1010,sw));office2(t);
  guy('boss',540,FY+br*.4,S,t,{stand:1,mouth:mouthAt(t,'b','flat'),lx:lerp(0,1,sw),ly:.1,brow:1,hr:.06*sw,lid:BL(t,.2),L:[-82,-272],R:[lerp(150,210,sw),lerp(-250,-170,sw)]});earphone(540-86*S,FY-262*S,-.25);deskAt(540)}
 else if(t<K.TW){ // SILENCE: he calls the doctor and waits
  const up=eo(seg(t,K.SIL+.55,.25));cam(lerp(1.72,1.78,seg(t,K.SIL,.9)),540,900);bedroom(t);bed();
  sick(540,FS+br*.4,t,{mouth:'flat',lx:up>.5?.6:0,ly:up>.5?-.2:1,brow:-.6,lid:.35,L:[-40,-140],R:[lerp(40,82,up),lerp(-140,-272,up)]});
  if(up<.5)rr(540-26,FS-150*S-40,52,90,10,'#14121c',N,6);else earphone(540+86*S,FS-262*S,.25);blanket(t)}
 else if(t<K.REACT){ // TWIST: the doctor answers HIMSELF, two phones at once, a third ringing; his staff's chairs are empty
  const p=t>=K.PUN,lean=p?eo(seg(t,K.PUN,.25)):0;cam(lerp(1.2,1.55,eio(seg(t,K.TW+.5,1.2)))*punch(t,K.TW,.24,.05)*(p?punch(t,K.PUN,.2,.03):1),540,980);clinic(t);
  emptyChair(300,1100,t,0);emptyChair(760,1100,t,1);
  const m=mouthAt(t,'d',p?'o':'flat');doctor(t,{mouth:m,lx:p?0:(Math.sin(t*2)>0?-1:1),ly:0,brow:p?-1:.4,lid:p?0:.45,sy:1+lean*.03,L:[-84,-272],R:[84,-272]});
  earphone(540-86*S,FY-262*S,-.25);earphone(540+86*S,FY-262*S,.25);counter();
  cord(540-86*S,FY-222*S,260,1090);cord(540+86*S,FY-222*S,820,1090);deskPhone(260,1090,t,0);deskPhone(820,1090,t,0);deskPhone(872,1090,t,1);
  if(lean)sweat(540+70,FY-330*S,t)}
 else if(t<K.CARD){ // REACTION: he finally believes it; the ice pack slides off his head
  const d=eo(seg(t,K.REACT,.5));cam(1.75*punch(t,K.REACT,.2,.04),540,900);bedroom(t);bed();
  sick(540,FS+br*.4,t,{nopack:1,mouth:'o',wide:1,lx:0,ly:0,brow:-1,L:[-60,-150],R:[lerp(82,70,d),lerp(-272,-160,d)]});
  icepack(lerp(544,730,Math.min(1,d*1.8)),lerp(FS-370*S,FS-60,d*d),lerp(-.12,1.2,d));blanket(t)}
 else card2(t);
 x.restore()}
window.DUR=K.DUR;window.SC=[[0,1.98],[1.98,2.14],[4.12,1.3],[5.42,1.3],[6.72,.9],[7.62,2.98],[10.6,.8],[11.4,1.6]];
</script>
