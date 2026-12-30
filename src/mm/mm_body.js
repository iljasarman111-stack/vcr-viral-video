const BL=(t,off)=>(((t+off)%3.1)<.11?1:0);
const SIT=1150;
LOOKS.mm={sh:'#c9a0ff',pn:'#9a7ad0',sk:'#f2c19c',hr:'#6a3a2a'};
function headT(X,Yy,s,o,fn){x.save();x.translate(X,Yy);x.rotate(o.rot||0);x.scale(s*(o.sx||1),s*(o.sy||1));x.translate(o.hx||0,-282+(o.hy||0));x.rotate(o.hr||0);fn();x.restore()}
function bodyT(X,Yy,s,o,fn){x.save();x.translate(X,Yy);x.rotate(o.rot||0);x.scale(s*(o.sx||1),s*(o.sy||1));fn();x.restore()}
function curlers(){for(const[a,b,r]of[[-50,-92,-.5],[0,-108,0],[50,-92,.5]]){x.save();x.translate(a,b);x.rotate(r);rr(-24,-17,48,34,14,'#ff7ab8',N,7);x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=4;x.beginPath();x.moveTo(-12,-17);x.lineTo(-12,17);x.moveTo(0,-17);x.lineTo(0,17);x.moveTo(12,-17);x.lineTo(12,17);x.stroke();x.restore()}}
// juice box with a bendy straw (plain, no label)
function juice(X,Y0,s,rot,sq){x.save();x.translate(X,Y0);x.rotate(rot||0);x.scale(s,s);rr(-30,-44,60,88,8,'#ff9a3a',N,7);x.fillStyle='#fff3c0';x.fillRect(-30,-6,60,22);x.strokeStyle=N;x.lineWidth=7;x.strokeRect(-30,-6,60,22);
 x.lineCap='round';x.strokeStyle=N;x.lineWidth=16;x.beginPath();x.moveTo(12,-44);x.lineTo(12,-76);x.lineTo(-6,-96);x.stroke();x.strokeStyle='#ffffff';x.lineWidth=8;x.stroke();
 if(sq>0){x.fillStyle='rgba(0,0,0,.12)';x.fillRect(-30,-44,60*sq*.5,88)}x.restore()}
// mom, front view
function momF(X,Yy,t,o={}){const s=o.s||S;headT(X,Yy,s,o,()=>{x.fillStyle='#6a3a2a';x.strokeStyle=N;x.lineWidth=9;x.beginPath();x.arc(0,-112,40,0,7);x.fill();x.stroke()});
 guy('mm',X,Yy,s,t,{beard:0,...o});
 bodyT(X,Yy,s,o,()=>{x.fillStyle='#ffffff';x.strokeStyle=N;x.lineWidth=7;x.beginPath();x.moveTo(-48,-178);x.lineTo(0,-90);x.lineTo(48,-178);x.lineTo(30,-182);x.lineTo(0,-120);x.lineTo(-30,-182);x.closePath();x.fill();x.stroke()});
 headT(X,Yy,s,o,()=>{x.fillStyle='#6a3a2a';x.strokeStyle=N;x.lineWidth=9;x.lineJoin='round';x.beginPath();x.moveTo(-78,-6);x.quadraticCurveTo(-88,-104,0,-100);x.quadraticCurveTo(88,-104,78,-6);x.quadraticCurveTo(52,-58,12,-50);x.quadraticCurveTo(-42,-48,-78,-6);x.closePath();x.fill();x.stroke();curlers();
  if(o.red){x.strokeStyle='rgba(230,40,60,.85)';x.lineWidth=3;for(const d of[-1,1]){x.beginPath();x.moveTo(d*28+d*20,-10);x.lineTo(d*28+d*10,-8);x.lineTo(d*28+d*6,-14);x.moveTo(d*28+d*18,2);x.lineTo(d*28+d*9,-2);x.moveTo(d*28-d*19,-3);x.lineTo(d*28-d*11,-4);x.stroke()}
   x.strokeStyle='rgba(120,60,140,.6)';x.lineWidth=6;for(const d of[-1,1]){x.beginPath();x.arc(d*28,-6,28,.6,Math.PI-.6);x.stroke()}}
  if(o.straw)juice(20,130,1,.12,o.sq||0)});if(o.pad)pad(X-80*s*(o.sx||1),Yy-150*s,Math.sin(t*14)*.1)}
// mom from behind, on the couch, looking up at the TV
function momB(X,Yy,t,o={}){const s=o.s||S,up=o.up||0,mash=Math.sin(t*30)*3;x.save();x.translate(X,Yy);x.scale(s*(o.sx||1),s);
 x.fillStyle=LOOKS.mm.sh;x.strokeStyle=N;x.lineWidth=9;x.beginPath();x.moveTo(-98,-150);x.quadraticCurveTo(-104,-60,-86,20);x.lineTo(86,20);x.quadraticCurveTo(104,-60,98,-150);x.quadraticCurveTo(60,-196,0,-196);x.quadraticCurveTo(-60,-196,-98,-150);x.closePath();x.fill();x.stroke();
 x.strokeStyle='rgba(0,0,0,.18)';x.lineWidth=6;x.beginPath();x.moveTo(0,-180);x.lineTo(0,10);x.stroke();
 for(const d of[-1,1]){x.fillStyle=LOOKS.mm.sh;x.strokeStyle=N;x.lineWidth=9;x.beginPath();x.ellipse(d*112,-110+mash*d,30,46,d*.5,0,7);x.fill();x.stroke()}
 x.fillStyle=LOOKS.mm.sk;x.beginPath();x.roundRect(-26,-232+up*14,52,46,12);x.fill();x.stroke();
 x.save();x.translate(0,-282+up*26);x.rotate(o.hr||0);x.scale(1,1-up*.08);x.fillStyle='#6a3a2a';x.beginPath();x.ellipse(0,0,80,86,0,0,7);x.fill();x.stroke();
 x.beginPath();x.arc(0,-62-up*10,40,0,7);x.fill();x.stroke();x.save();x.translate(0,22);curlers();x.restore();
 if(o.straw){x.save();x.translate(70,40);x.rotate(.5);x.lineCap='round';x.strokeStyle=N;x.lineWidth=16;x.beginPath();x.moveTo(0,0);x.lineTo(30,-40);x.stroke();x.strokeStyle='#fff';x.lineWidth=8;x.stroke();x.restore()}
 x.restore();x.restore()}
function hub(X,Yy,t,o={}){guy('fan',X,Yy,o.s||S,t,o)}
// ---------- sets ----------
function hallway(t){const g=x.createLinearGradient(0,0,0,1300);g.addColorStop(0,'#160c30');g.addColorStop(1,'#26164a');x.fillStyle=g;x.fillRect(-500,-500,2100,1800);
 x.fillStyle='rgba(255,255,255,.03)';for(let i=0;i<16;i++)x.fillRect(-150+i*115,-500,56,1800);
 rr(90,500,180,240,8,'#3a2a5a',N,8);x.fillStyle='#4a3a7a';x.fillRect(110,520,140,200);
 x.fillStyle='#120a24';x.fillRect(-500,1290,2100,800);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-500,1290);x.lineTo(1600,1290);x.stroke()}
function doorGap(t){const c=['53,224,255','255,95,160','255,211,74'][Math.floor(t*7)%3],f=.75+Math.sin(t*23)*.15;
 x.save();x.globalCompositeOperation='lighter';const g=x.createLinearGradient(700,0,300,0);g.addColorStop(0,`rgba(${c},${.3*f})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.beginPath();x.moveTo(700,430);x.lineTo(300,250);x.lineTo(300,1400);x.lineTo(700,1300);x.closePath();x.fill();x.restore();
 x.fillStyle=`rgba(${c},.9)`;x.fillRect(690,430,26,870);
 rr(716,410,330,900,6,'#7a4a2a',N,12);rr(640,410,62,900,6,'#8a5530',N,10);x.fillStyle='#ffd34a';x.beginPath();x.arc(760,880,16,0,7);x.fill();x.stroke()}
function lroomN(t){const g=x.createLinearGradient(0,200,0,1290);g.addColorStop(0,'#221446');g.addColorStop(1,'#3c226c');x.fillStyle=g;x.fillRect(-500,-500,2100,1790);
 x.fillStyle='#160c30';x.fillRect(-500,-500,2100,785);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-500,285);x.lineTo(1600,285);x.stroke();
 x.fillStyle='rgba(255,255,255,.035)';for(let i=0;i<16;i++)x.fillRect(-150+i*115,285,56,1005);
 skywin(-60,560,200,240,.5);
 rr(510,285,60,24,6,'#2a2a3a',N,7);rr(290,305,500,300,18,'#0a0814',N,10);x.save();x.beginPath();x.roundRect(304,319,472,272,10);x.clip();hd(t,304,319,472,272);x.restore();
 const f=x.createLinearGradient(0,1290,0,1990);f.addColorStop(0,'#2a1a48');f.addColorStop(1,'#140a28');x.fillStyle=f;x.fillRect(-500,1290,2100,900);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-500,1290);x.lineTo(1600,1290);x.stroke()}
function tvGlow(t,a){x.save();x.globalCompositeOperation='lighter';const c=['53,224,255','255,95,160','255,211,74'][Math.floor(t*6)%3];const g=x.createRadialGradient(540,460,40,540,460,900);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(-500,-500,2100,2600);x.restore()}
function couchBack(){rr(120,1060,700,220,60,'#3d5ad8',N,12);x.strokeStyle='rgba(0,0,0,.18)';x.lineWidth=8;x.beginPath();x.moveTo(470,1080);x.lineTo(470,1260);x.stroke();rr(90,1100,80,190,36,'#2f48b8',N,12);rr(770,1100,80,190,36,'#2f48b8',N,12)}
function zz(t,X,Y0){}
// ---------- film ----------
function main(t){x.save();const br=Math.sin(t*3.2)*4;
 if(t<K.ENT){ // HOOK: 3 AM, dark hallway. Flashing game light through the door. He peeks in
  const k=eo(seg(t,0,.25)),lean=eio(seg(t,.9,.8));
  if(t<1.2)cam(lerp(1.9,1.96,seg(t,0,1.2))*punch(t,0,.2,.05),lerp(540,575,lean),900);else cam(lerp(2.3,2.38,seg(t,1.2,1.25))*punch(t,1.2,.18,.04),lerp(520,560,seg(t,1.2,1.2)),850);hallway(t);
  hub(lerp(440,505,lean),FY+br*.3,t,{stand:1,mouth:t<.5?'o':'gasp',wide:1,lx:1,ly:0,brow:1,rot:lerp(0,.1,lean),hr:.06,L:[-110,-120],R:[172,-160]});
  doorGap(t);if(t>1.6)sweat(505+80,FY-330*S,t)}
 else if(t<K.SIL){ // He tiptoes in. The TV is up near the ceiling, someone on the couch staring up at it
  const w=eio(seg(t,K.ENT,2.0)),bob=Math.abs(Math.sin(t*12))*14;
  cam(lerp(1.22,1.27,seg(t,K.ENT,2.3))*punch(t,K.ENT,.2,.05),lerp(480,530,w),812);lroomN(t);
  momB(430,SIT+br*.2,t,{up:1,straw:1,hr:Math.sin(t*2)*.03});couchBack();
  hub(lerp(-40,660,w),FY-bob,t,{stand:1,mouth:'flat',wide:1,lx:-.8,ly:-.4,brow:1,rot:-.04,L:[-120,-210],R:[120,-210]});
  tvGlow(t,.14)}
 else if(t<K.TURN){ // SILENCE: he creeps up behind the couch
  const k=eio(seg(t,K.SIL,1.2)),lean=eio(seg(t,K.SIL+.3,.8));
  cam(lerp(1.27,1.6,k),lerp(530,520,k),lerp(812,830,k));lroomN(t);
  momB(430,SIT+br*.2,t,{up:1,straw:1});couchBack();
  hub(lerp(660,640,lean),FY,t,{stand:1,mouth:'flat',wide:1,lx:-1,ly:.3,brow:-.4,rot:lerp(-.04,-.14,lean),L:[-110,-200],R:[120,-210]});tvGlow(t,.14)}
 else if(t<K.BACK){ // REVEAL: she spins around. It's MOM, curlers, red eyes, a kids' juice box
  const sp=seg(t,K.TURN,.3),front=sp>=.5,sx=front?eo((sp-.5)*2):1-eo(sp*2),m=mouthAt(t,'m','gasp'),sip=t>6.2&&t<6.9;
  cam(lerp(1.55,1.85,eo(seg(t,K.TURN,.3)))*punch(t,K.TURN+.15,.2,.06)*lerp(1,1.04,seg(t,6.3,3.2)),515,840);lroomN(t);
  if(!front)momB(430,SIT,t,{up:1,straw:1,sx:Math.max(.02,sx)});
  else momF(430,SIT-60+Math.sin(t*3)*3,t,{sx:Math.max(.02,sx),mouth:'o',wide:1,red:1,brow:-.6,lx:t>7?.7:0,ly:-.1,straw:1,pad:1,sq:sip?(Math.sin(t*20)+1)/2:0,L:[-80,-150],R:[30,-150]});
  couchBack();
  hub(640,FY,t,{stand:1,mouth:m,wide:1,lx:t>6.8?0:-1,ly:0,brow:1,rot:t<6.4?.1:.04,L:[-130,-185],R:[130,-185]});tvGlow(t,.1);
  if(t>7.2)sweat(640+80,FY-330*S,t)}
 else if(t<K.CARD){ // She turns back to the ceiling TV. He looks at us: "3 AM, by the way"
  const sp=seg(t,K.BACK,.3),front=sp<.5,sx=front?1-eo(sp*2):eo((sp-.5)*2),k=eio(seg(t,K.BACK+.3,2.4)),m=mouthAt(t,'m','flat');
  cam(lerp(1.85,1.24,k),lerp(515,520,k),lerp(840,812,k));lroomN(t);
  if(front)momF(430,SIT-60,t,{sx:Math.max(.02,sx),mouth:'o',wide:1,red:1,brow:-.6,straw:1,pad:1,L:[-80,-150],R:[30,-150]});
  else momB(430,SIT,t,{up:1,straw:1,sx:Math.max(.02,sx),hr:Math.sin(t*2)*.03});
  couchBack();
  hub(640,FY,t,{stand:1,mouth:m,lid:.45,lx:0,ly:0,brow:-.5,L:[-90,-120],R:[90,-120]});tvGlow(t,.12)}
 else card2(t);
 x.restore()}
window.DUR=K.DUR;window.SC=[[0,2.45],[2.45,2.25],[4.7,1.25],[5.95,3.55],[9.5,2.85],[12.35,1.75]];
</script>
