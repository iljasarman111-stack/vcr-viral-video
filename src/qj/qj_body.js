LOOKS.rm={sh:'#5aa0e8',pn:'#3a5a9a',sk:'#e9b48c',hr:'#3a2a20'};
LOOKS.ps={sh:'#2f9e96',pn:'#2a2a44',sk:'#8d5a3c',hr:'#1c1210'};
LOOKS.bs={sh:'#ffffff',pn:'#2a2a44',sk:'#f2c49a',hr:'#8a8a8a'};
function messyHair(X,Yy,s,o){headT(X,Yy,s,o,()=>{x.fillStyle='#3a2a20';x.strokeStyle=N;x.lineWidth=9;x.lineJoin='round';x.beginPath();x.moveTo(-84,-10);
 for(let i=0;i<=8;i++){const a=Math.PI+i/8*Math.PI,r=i%2?100:126;x.lineTo(Math.cos(a)*r*.92,-28+Math.sin(a)*r*.82)}x.lineTo(84,-10);x.quadraticCurveTo(50,-60,0,-56);x.quadraticCurveTo(-50,-60,-84,-10);x.closePath();x.fill();x.stroke();
 x.fillStyle='rgba(255,120,140,.25)';for(const d of[-1,1]){x.beginPath();x.ellipse(d*50,26,16,10,0,0,7);x.fill()}})}
function headset(X,Yy,s,o){headT(X,Yy,s,o,()=>{x.strokeStyle=N;x.lineWidth=20;x.beginPath();x.arc(0,-6,104,Math.PI*1.08,Math.PI*1.92);x.stroke();x.strokeStyle='#e8333f';x.lineWidth=10;x.stroke();for(const d of[-1,1])rr(d*100-18,-28,36,58,14,'#e8333f',N,7)})}
function roomie(X,Yy,t,o={}){const s=o.s||S;guy('rm',X,Yy,s,t,{beard:0,...o});messyHair(X,Yy,s,o);if(o.hs!==false)headset(X,Yy,s,o);
 if(o.pup){headT(X,Yy,s,o,()=>{x.fillStyle='rgba(255,255,255,.95)';for(const d of[-1,1]){x.beginPath();x.arc(d*28+7,-15,8,0,7);x.fill();x.beginPath();x.arc(d*28-5,-1,4,0,7);x.fill()}x.fillStyle='rgba(150,210,255,.8)';for(const d of[-1,1]){x.beginPath();x.ellipse(d*28,14,14,5,0,0,7);x.fill()}})}}
function poster(X,Yy,t,o={}){const s=o.s||S;guy('ps',X,Yy,s,t,{beard:0,...o});mHair(X,Yy,s,o,'#1c1210');
 bodyT(X,Yy,s,o,()=>{x.strokeStyle='#e8333f';x.lineWidth=7;x.beginPath();x.moveTo(-34,-196);x.lineTo(0,-110);x.lineTo(34,-196);x.stroke();rr(-22,-112,44,56,6,'#ffffff',N,5);x.fillStyle='#9ad8ff';x.fillRect(-14,-102,28,18)})}
// paper bags from the delivery app: brown, red stripe, no logo
function bag(px,py,s,rot){x.save();x.translate(px,py);x.rotate(rot||0);x.scale(s,s);x.lineJoin='round';rr(-46,-60,92,120,8,'#c8924e',N,7);x.fillStyle='#e8333f';x.fillRect(-42,-8,84,16);x.fillStyle='#a87436';x.beginPath();x.moveTo(-46,-60);x.lineTo(-30,-74);x.lineTo(30,-74);x.lineTo(46,-60);x.closePath();x.fill();x.stroke();x.strokeStyle=N;x.lineWidth=5;x.beginPath();x.arc(0,-74,16,Math.PI,0);x.stroke();x.restore()}
const PILE=[];{const rows=[5,4,3,2,1,1];let k=0;rows.forEach((n,r)=>{for(let i=0;i<n;i++){PILE.push([810+(i-(n-1)/2)*58+((k*13)%5-2)*3,1278-r*66-((k*7)%3)*4,((k*29)%7-3)*.07]);k++}})}
function pile(n){for(let i=0;i<Math.min(n,PILE.length);i++){const p=PILE[i];bag(p[0],p[1],.78,p[2])}}
function collector(X,Y,s,t,open){x.save();x.translate(X,Y);x.scale(s,s);x.lineJoin='round';rr(-80,-60,160,120,10,'#1a1626',N,8);x.save();x.beginPath();x.rect(-66,-48,132,96);x.clip();const g=x.createLinearGradient(0,-48,0,48);g.addColorStop(0,'#ff5fa8');g.addColorStop(1,'#ffb347');x.fillStyle=g;x.fillRect(-66,-48,132,96);x.fillStyle='#ffe38a';x.beginPath();x.arc(10,14,26,0,7);x.fill();x.fillStyle='#1a1626';x.fillRect(-40,-10,6,58);x.beginPath();x.ellipse(-37,-12,30,9,-.4,0,7);x.ellipse(-37,-12,30,9,.5,0,7);x.fill();x.fillRect(-66,34,132,14);x.restore();
 x.strokeStyle='#ffd34a';x.lineWidth=5;x.strokeRect(-72,-54,144,108);x.restore()}
function alarm(X,Y,t,ring){const sh=ring?Math.sin(t*60)*.12:0,j=ring?Math.abs(Math.sin(t*30))*6:0;x.save();x.translate(X,Y-j);x.rotate(sh);x.lineJoin='round';
 for(const d of[-1,1]){x.fillStyle='#ffd34a';x.beginPath();x.arc(d*30,-46,16,0,7);x.fill();x.strokeStyle=N;x.lineWidth=6;x.stroke()}
 x.fillStyle='#e8333f';x.beginPath();x.arc(0,0,44,0,7);x.fill();x.lineWidth=8;x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(0,0,32,0,7);x.fill();x.strokeStyle=N;x.lineWidth=5;x.beginPath();x.moveTo(0,0);x.lineTo(0,-22);x.moveTo(0,0);x.lineTo(14,6);x.stroke();x.restore();
 if(ring){x.strokeStyle='#ffffff';x.lineWidth=5;for(const d of[-1,1])for(let i=0;i<2;i++){x.beginPath();x.arc(X,Y-j,62+i*16,d<0?Math.PI-.5:-.5,d<0?Math.PI+.5:.5);x.stroke()}}}
// a round call picture with the boss's face (shakes his head for "no")
function callBubble(cx,cy,r,t,no,k){if(k<=0)return;const sc=r/100*k;x.save();x.translate(cx,cy);x.scale(k,k);x.translate(-cx,-cy);
 x.fillStyle='#1a1626';x.beginPath();x.arc(cx,cy,r+12,0,7);x.fill();x.save();x.beginPath();x.arc(cx,cy,r,0,7);x.clip();x.fillStyle='#9ad8ff';x.fillRect(cx-r,cy-r,2*r,2*r);
 guy('bs',cx,cy+282*r/100+40*r/100,r/100,t,{beard:0,coat:'#2a2a44',mouth:no?'flat':'smile',brow:no?-1:0,hr:no?Math.sin(t*16)*.18:0,lid:0});mHair(cx,cy+282*r/100+40*r/100,r/100,{hr:no?Math.sin(t*16)*.18:0},'#8a8a8a');x.restore();
 x.strokeStyle='#ffffff';x.lineWidth=8;x.beginPath();x.arc(cx,cy,r,0,7);x.stroke();
 rr(cx-r*.95,cy+r+18,r*.7,r*.42,r*.21,'#2fd07a',N,5);rr(cx+r*.25,cy+r+18,r*.7,r*.42,r*.21,'#e8333f',N,5);x.restore()}
function walletOpen(X,Y,s,t,k){x.save();x.translate(X,Y);x.scale(s,s);x.lineJoin='round';const a=k*1.2;
 x.save();x.rotate(-a*.5);rr(-80,-30,80,60,10,'#8a5530',N,7);x.restore();x.save();x.rotate(a*.5);rr(0,-30,80,60,10,'#9a6238',N,7);x.fillStyle='#5a3418';x.fillRect(10,-18,60,8);x.restore();x.restore();
 if(k>.5){const q=seg(t,K.SIL+.25,.9);if(q>0&&q<1){const mx=X+120+Math.sin(q*12)*25+q*150,my=Y-30-q*240,f=Math.sin(t*40);x.save();x.translate(mx,my);x.scale(1.7,1.7);x.fillStyle='#b8b0a0';x.strokeStyle=N;x.lineWidth=4;for(const d of[-1,1]){x.beginPath();x.ellipse(d*16,0,18,10*Math.abs(f)+3,d*.4,0,7);x.fill();x.stroke()}x.fillStyle='#5a5048';x.beginPath();x.ellipse(0,0,6,12,0,0,7);x.fill();x.restore()}}}
function paper(px,py,s,rot,food){x.save();x.translate(px,py);x.rotate(rot);x.scale(s,s);rr(-48,-64,96,128,6,'#ffffff',N,6);if(food){x.fillStyle='#ffb347';x.beginPath();x.arc(-14,-26,16,0,7);x.fill();x.fillStyle='#e8333f';x.beginPath();x.arc(18,-26,14,0,7);x.fill();x.fillStyle='#2fb06a';x.beginPath();x.arc(-14,16,14,0,7);x.fill();x.fillStyle='#ffd34a';x.beginPath();x.arc(18,16,14,0,7);x.fill()}else{x.fillStyle='rgba(40,40,60,.55)';for(let i=0;i<6;i++)x.fillRect(-34,-46+i*16,i%3==2?40:68,6);x.fillStyle='#e8333f';x.fillRect(-34,46,68,8)}x.restore()}
// ---------- the apartment ----------
function apt(t,sky){const g=x.createLinearGradient(0,200,0,1330);g.addColorStop(0,'#3a6a7a');g.addColorStop(1,'#4a7a8a');x.fillStyle=g;x.fillRect(-700,-700,2500,2100);
 x.fillStyle='rgba(255,255,255,.05)';for(let i=-6;i<20;i++)x.fillRect(i*100,-700,50,2030);
 // window: the sky runs day-night when days fly by
 rr(470,430,260,260,10,'#f4ead8',N,9);x.save();x.beginPath();x.rect(482,442,236,236);x.clip();const d=(Math.cos(sky*Math.PI*2)+1)/2;
 x.fillStyle=lerpC('#ffb07a','#7ec8ff',1-d*0);x.fillStyle=d>.5?'#7ec8ff':'#1d1a4a';x.fillRect(482,442,236,236);
 const sa=sky*Math.PI*2;x.fillStyle=d>.5?'#fff3b0':'#f4f0ff';x.beginPath();x.arc(600+Math.sin(sa)*90,600-Math.abs(Math.cos(sa))*110,24,0,7);x.fill();
 x.fillStyle=d>.5?'#5a8ab0':'#141236';for(let i=0;i<6;i++)x.fillRect(482+i*40,600+(i%3)*22,32,90);x.restore();x.fillStyle='#f4ead8';x.fillRect(596,442,8,236);
 // front door (left)
 rr(80,560,220,770,10,'#8a5530',N,10);rr(104,590,172,300,8,'rgba(0,0,0,.12)');rr(104,920,172,380,8,'rgba(0,0,0,.12)');x.fillStyle='#ffd34a';x.beginPath();x.arc(262,960,12,0,7);x.fill();
 sideTV(800,640,180,115,.13,t,'game',0);
 const f=x.createLinearGradient(0,1330,0,1900);f.addColorStop(0,'#c8a070');f.addColorStop(1,'#9a7040');x.fillStyle=f;x.fillRect(-700,1330,2500,800);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-700,1330);x.lineTo(1800,1330);x.stroke()}
function couchB(){rr(300,1050,460,140,40,'#7a5ab0',N,10);for(const a of[320,740])rr(a-40,1090,80,240,30,'#6a4aa0',N,10)}
function couchF(){rr(310,1150,440,105,24,'#8a6ac0',N,10);rr(330,1250,28,80,6,'#3a2418',N,6);rr(700,1250,28,80,6,'#3a2418',N,6)}
function table(){rr(360,1236,280,26,8,'#c8925a',N,8);rr(380,1262,20,68,4,'#8a5530',N,5);rr(600,1262,20,68,4,'#8a5530',N,5)}
function aptLights(){LIGHTS=[[880,700,520,'rgba(150,210,255,.42)'],[600,560,600,'rgba(255,220,170,.3)'],[200,800,500,'rgba(255,190,130,.22)']]}
// ---------- film ----------
function main(t){x.save();
 if(t>=K.CARD){card2(t);x.restore();return}
 let z,cx,cy,mode;
 if(t<1.15){mode='hook';z=lerp(1.25,1.3,seg(t,0,1.1));cx=530;cy=1000}
 else if(t<K.IGNORE){mode='hook';z=2.0*punch(t,1.15,.18,.06);cx=560;cy=980}
 else if(t<K.SPEND){mode='ignore';z=lerp(1.85,1.9,seg(t,K.IGNORE,2.1))*punch(t,3.5,.16,.05);cx=520;cy=1010}
 else if(t<K.SIL){mode='spend';const k=eio(seg(t,K.SPEND,.35));z=lerp(1.9,1.45,k)*(t>=6.45?punch(t,6.45,.16,.05):1);cx=lerp(520,600,k);cy=lerp(1010,1000,k)}
 else if(t<K.CALL){mode='sil';z=2.25;cx=490;cy=1030}
 else if(t<K.TWIST){mode='call';z=1.85*punch(t,K.CALL,.18,.05)*punch(t,9.35,.16,.06);cx=560;cy=960}
 else if(t<K.PART){mode='twist';const k=eio(seg(t,K.TWIST,.4));z=lerp(1.85,1.72,k)*punch(t,11.1,.16,.05);cx=lerp(560,345,k);cy=lerp(960,965,k)}
 else{mode='part';z=1.8*punch(t,K.PART,.18,.05);cx=345;cy=950}
 cam(z*punch(t,0,.2,.05),cx,cy);
 const days=mode=='spend'?seg(t,5.6,1.9)*3:mode=='hook'?0:0;apt(t,mode=='spend'?days:.0);aptLights();
 const nb=mode=='hook'?18:mode=='ignore'?3:mode=='spend'?Math.floor(3+seg(t,5.6,2.1)*15):18;
 lit(()=>{couchB();pile(nb);
  const drops=mode=='hook'?[.05]:mode=='spend'?[5.6,6.25,6.9,7.5]:[];for(const d of drops){const q=seg(t,d,.4);if(q>0&&q<1){bag(lerp(1010,820,q),lerp(380,960,eo(q)),.78,q*3)}}
  const pad0=(X,Y)=>pad(X,Y-100*S+Math.sin(t*30)*2,Math.sin(t*12)*.1),mash=Math.sin(t*30)*4;
  if(mode=='hook'){roomie(470,SIT,t,{mouth:'grin',lid:.55,brow:-.2,lx:1,ly:-.2,hr:.05,L:[-30,-96+mash],R:[30,-96-mash]});couchF();pad0(470,SIT);collector(625,1105,.85,t,1);
   if(t<1.15)poster(200,FY,t,{stand:1,mouth:'gasp',wide:1,brow:1,lx:1,L:[-60,-150],R:[60,-60]})}
  else if(mode=='ignore'){const ring=t<2.95,slap=eo(seg(t,2.75,.2)),ph=t>=3.25&&t<4.2,push=eo(seg(t,3.9,.3));
   roomie(470,SIT,t,{mouth:t>=K.IGNORE+.1?mouthAt(t,'m','grin'):'flat',lid:ring?.9:.5,brow:-.3,lx:ph?.8:1,ly:ph?.6:-.2,hr:.05,L:[-30,-96+mash],R:ring?[lerp(30,-30,slap),lerp(-96,30,slap)]:[30,-96-mash]});couchF();pad0(470,SIT);
   table();alarm(420,1192,t,ring);
   if(t>=3.25){x.save();const px=lerp(640,700,push),py=lerp(1110,1150,push);x.translate(px,py);x.rotate(.2);rr(-24,-44,48,88,10,'#1a1626',N,6);x.fillStyle=push<1?'#bfe6ff':'#1a1626';x.fillRect(-17,-36,34,72);x.restore();if(push<.9)callBubble(690,880,70,t,0,eo(seg(t,3.25,.25))*(1-push))}}
  else if(mode=='spend'){const hug=eo(seg(t,K.SPEND+.1,.3));roomie(470,SIT,t,{mouth:'grin',lid:.6,brow:-.4,lx:1,hr:Math.sin(t*6)*.05,L:[lerp(-30,40,hug),lerp(-96,-120,hug)],R:[lerp(30,-40,hug),lerp(-96,-120,hug)]});couchF();
   collector(...handW(470,SIT,S,{},[0,-112]),.8,t,1);table()}
  else if(mode=='sil'){roomie(470,SIT,t,{mouth:'sad',brow:1,lx:0,ly:.8,L:[-50,-70],R:[50,-70]});couchF();table();walletOpen(470,SIT-70*S+10,1.45,t,eo(seg(t,K.SIL,.25)))}
  else if(mode=='call'){const no=t>=9.35;roomie(470,SIT,t,{mouth:no?'gasp':'grin',wide:no,brow:no?1:.6,lx:.8,ly:-.3,hs:false,L:[-60,-80],R:[80,-260]});phoneAt(470,SIT,S,{},1);couchF();table();callBubble(690,830,84,t,no,eo(seg(t,K.CALL+.05,.25)))}
  else{const up=eo(seg(t,K.TWIST,.35)),yy=lerp(SIT,FY,up);couchF();
   poster(200,FY,t,{stand:1,mouth:mode=='part'?mouthAt(t,'b','flat'):'flat',brow:-1,lx:1,ly:0,L:[40,-150],R:[-40,-150]});
   roomie(480,yy,t,{stand:up>.5?1:0,pup:1,mouth:'sad',wide:1,brow:1,lx:-1,ly:-.2,hr:-.06,L:[-110,-120],R:[-60,-110]});
   const a=handW(480,yy,S,{},[-110,-120]),b2=handW(480,yy,S,{},[-60,-110]);paper(a[0]-10,a[1]-30,.85,-.12,0);paper(b2[0]+14,b2[1]-10,.75,.2,1)}
  },.08);
 grain(t);x.restore()}
window.DUR=K.DUR;window.SC=[[0,1.15],[1.15,1.7],[2.85,2.1],[4.95,3.05],[8.0,.85],[8.85,1.4],[10.25,2.45],[12.7,1.55],[14.25,2.05]];
</script>
