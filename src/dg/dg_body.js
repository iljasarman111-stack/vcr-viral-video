LOOKS.ow={sh:'#ffd34a',pn:'#4a5a8a',sk:'#e8b48a',hr:'#7a3a1a'};
function owner(X,Yy,t,o={}){woman('ow',X,Yy,t,{hc:'#7a3a1a',...o})}
const TX=800,TY=990,TW=340,TH=230;
// ---------- the Morkie (profile, facing right; flip faces left) ----------
const FUR='#d9a868',FURL='#f0cf98',GRY='#8e8a9c',DK='#5a4636';
function tuft(cx,cy,r,col,n){x.fillStyle=col;x.beginPath();for(let i=0;i<n;i++){const a=i/n*Math.PI*2;x.moveTo(cx+Math.cos(a)*r*1.18,cy+Math.sin(a)*r*1.18);x.arc(cx+Math.cos(a)*r*.82,cy+Math.sin(a)*r*.82,r*.36,0,7)}x.fill();x.beginPath();x.arc(cx,cy,r,0,7);x.fill()}
function dogHead(o){const ear=o.ear||0,bk=o.bark||0;x.lineJoin=x.lineCap='round';
 // floppy ears (perk up with ear)
 for(const d of[0,1]){x.save();x.translate(-14+d*16,-30);x.rotate(.35-ear*1.2+d*.1);x.fillStyle=d?GRY:'#7a768a';x.strokeStyle=N;x.lineWidth=5;x.beginPath();x.moveTo(-10,0);x.quadraticCurveTo(-30,30,-18,62);x.quadraticCurveTo(0,70,10,40);x.quadraticCurveTo(14,14,8,0);x.closePath();x.fill();x.stroke();x.restore()}
 x.strokeStyle=N;x.lineWidth=6;x.fillStyle=FUR;x.beginPath();x.arc(0,0,50,0,7);x.fill();x.stroke();tuft(0,0,46,FUR,12);tuft(-14,-34,14,GRY,7);
 // muzzle + open mouth
 x.fillStyle=FURL;x.beginPath();x.ellipse(32,14,28,20,0,0,7);x.fill();x.strokeStyle=N;x.lineWidth=4;x.stroke();
 if(bk>0){x.fillStyle='#5a1a22';x.beginPath();x.ellipse(36,32,16,6+bk*14,0,0,7);x.fill();x.stroke();x.fillStyle='#ff8fa8';x.beginPath();x.ellipse(38,38+bk*6,9,4+bk*5,0,0,7);x.fill()}
 else{x.beginPath();x.moveTo(28,28);x.quadraticCurveTo(38,34,48,26);x.stroke()}
 x.fillStyle='#1a1418';x.beginPath();x.ellipse(57,6,10,8,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.arc(54,3,3,0,7);x.fill();
 // eyes (3/4 view): big and shiny
 const ew=o.wide?1.25:1;x.fillStyle=FURL;x.beginPath();x.ellipse(14,-10,24,15,0,0,7);x.fill();for(const[ex,ey,r]of[[0,-9,8.5*ew],[30,-11,7*ew]]){x.fillStyle='#140e12';x.beginPath();x.arc(ex,ey,r,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(ex+r*.35,ey-r*.35,r*.38,0,7);x.fill()}
 if(o.brow){x.strokeStyle=DK;x.lineWidth=4;x.beginPath();x.moveTo(-4,-26+o.brow*4);x.lineTo(14,-24-o.brow*2);x.moveTo(24,-25-o.brow*2);x.lineTo(38,-27+o.brow*3);x.stroke()}}
function morkie(X,Y,s,t,o={}){x.save();x.translate(X,Y);x.scale(s*(o.flip?-1:1),s);x.lineJoin=x.lineCap='round';const p=o.pose||'stand',wk=o.walk?Math.sin(t*o.walk):0,bob=o.walk?Math.abs(Math.sin(t*o.walk))*6:0,hop=o.hop||0;x.translate(0,-bob-hop);
 const leg=(lx,ly,len,a)=>{x.save();x.translate(lx,ly);x.rotate(a);rr(-9,0,18,len,8,DK,N,5);x.restore()};
 let hx,hy;
 if(p=='stand'){leg(-52,-44,44,wk*.5);leg(44,-44,44,-wk*.5);
  x.save();x.translate(-88,-92);x.rotate(-.5+Math.sin(t*14)*.25*(o.wag||0));tuft(0,-10,20,GRY,8);x.restore();
  x.fillStyle=FUR;x.strokeStyle=N;x.lineWidth=6;x.beginPath();x.ellipse(0,-72,84,44,0,0,7);x.fill();x.stroke();tuft(0,-72,40,FUR,10);x.fillStyle=GRY;x.beginPath();x.ellipse(-12,-98,58,18,0,0,7);x.fill();
  leg(-30,-44,46,-wk*.5);leg(62,-44,46,wk*.5);hx=78;hy=-122}
 else if(p=='sit'){x.save();x.translate(-70,-40);x.rotate(.2+Math.sin(t*14)*.25*(o.wag||0));tuft(0,-6,18,GRY,8);x.restore();
  x.fillStyle=FUR;x.strokeStyle=N;x.lineWidth=6;x.beginPath();x.ellipse(-10,-78,58,70,-.25,0,7);x.fill();x.stroke();tuft(-10,-80,38,FUR,10);x.fillStyle=GRY;x.beginPath();x.ellipse(-30,-100,22,40,-.25,0,7);x.fill();
  x.fillStyle=DK;x.beginPath();x.ellipse(-30,-14,34,16,0,0,7);x.fill();x.stroke();leg(18,-58,58,0);leg(36,-58,58,0);hx=30;hy=-156}
 else if(p=='up'){x.save();x.translate(-40,-34);x.rotate(.6+Math.sin(t*14)*.25*(o.wag||0));tuft(0,-6,18,GRY,8);x.restore();
  leg(-14,-46,46,.1);leg(10,-46,46,-.1);
  x.fillStyle=FUR;x.strokeStyle=N;x.lineWidth=6;x.beginPath();x.ellipse(4,-118,46,80,-.22,0,7);x.fill();x.stroke();tuft(4,-120,34,FUR,10);x.fillStyle=GRY;x.beginPath();x.ellipse(-20,-130,16,52,-.22,0,7);x.fill();
  const pw=o.paw||0;x.fillStyle=DK;for(const d of[0,1]){x.beginPath();x.ellipse(52+d*10,-164+d*14-pw*Math.abs(Math.sin(t*16+d))*10,18,11,-.4,0,7);x.fill();x.stroke()}hx=34;hy=-206}
 else{ // lie
  x.save();x.translate(-84,-30);x.rotate(-.1);tuft(0,0,18,GRY,8);x.restore();x.fillStyle=FUR;x.strokeStyle=N;x.lineWidth=6;x.beginPath();x.ellipse(0,-36,86,36,0,0,7);x.fill();x.stroke();tuft(0,-38,34,FUR,10);x.fillStyle=GRY;x.beginPath();x.ellipse(-14,-58,56,14,0,0,7);x.fill();
  x.fillStyle=DK;x.beginPath();x.ellipse(74,-10,26,11,0,0,7);x.ellipse(96,-6,22,10,0,0,7);x.fill();x.stroke();hx=80;hy=-62}
 x.save();x.translate(hx,hy);if(o.back)x.scale(-1,1);x.rotate(o.tilt||0);x.scale(1.08,1.08);dogHead(o);x.restore();
 x.restore()}
// ---------- room ----------
function room(t){const g=x.createLinearGradient(0,200,0,1330);g.addColorStop(0,'#3c4a7a');g.addColorStop(1,'#5a5a8e');x.fillStyle=g;x.fillRect(-700,-700,2500,2100);
 x.fillStyle='rgba(255,255,255,.05)';for(let i=-6;i<20;i++)x.fillRect(i*110,-700,55,2030);
 rr(90,420,260,300,10,'#f4ead8',N,9);x.save();x.beginPath();x.rect(102,432,236,276);x.clip();x.fillStyle='#1d1a4a';x.fillRect(102,432,236,276);x.fillStyle='#f4f0ff';x.beginPath();x.arc(290,490,20,0,7);x.fill();x.fillStyle='#141236';for(let i=0;i<6;i++)x.fillRect(102+i*40,600+(i%3)*20,32,120);x.fillStyle='#ffe9a8';for(let i=0;i<6;i++)x.fillRect(110+i*40,620+(i%3)*20,8,10);x.restore();x.fillStyle='#f4ead8';x.fillRect(216,432,8,276);
 // low media shelf under the wall TV
 rr(780,1234,380,96,10,'#5a3418',N,9);rr(796,1248,160,66,8,'rgba(0,0,0,.15)');rr(984,1248,160,66,8,'rgba(0,0,0,.15)');
 x.save();x.translate(1200,1330);rr(-30,-90,60,90,10,'#c86a3a',N,7);x.fillStyle='#2fb06a';for(let i=0;i<6;i++){x.save();x.translate(0,-90);x.rotate(-1.3+i*.52);x.beginPath();x.ellipse(0,-60,16,60,0,0,7);x.fill();x.strokeStyle=N;x.lineWidth=4;x.stroke();x.restore()}x.restore();
 const f=x.createLinearGradient(0,1330,0,1900);f.addColorStop(0,'#b07a4a');f.addColorStop(1,'#7a4a2a');x.fillStyle=f;x.fillRect(-700,1330,2500,800);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-700,1330);x.lineTo(1800,1330);x.stroke();
 x.fillStyle='rgba(255,111,168,.35)';x.beginPath();x.ellipse(600,1370,320,34,0,0,7);x.fill()}
function sofa2B(){rr(60,1050,400,140,40,'#e8603c',N,10);for(const a of[80,440])rr(a-40,1090,80,240,30,'#c84a2a',N,10)}
function sofa2F(){rr(70,1150,380,105,24,'#ff7a52',N,10);rr(90,1250,26,80,6,'#3a2418',N,6);rr(404,1250,26,80,6,'#3a2418',N,6)}
// game on the wall TV: a street and the twin Morkie facing left. o.pose, o.bark
function gameDog(t,o){const g=x.createLinearGradient(0,0,0,200);g.addColorStop(0,'#ff7ab0');g.addColorStop(.55,'#ffb46a');g.addColorStop(1,'#ffd88a');x.fillStyle=g;x.fillRect(0,0,300,200);
 x.fillStyle='#fff3b0';x.beginPath();x.arc(240,60,24,0,7);x.fill();
 for(const px of[200,270]){x.strokeStyle='#5a3a2a';x.lineWidth=7;x.beginPath();x.moveTo(px,168);x.quadraticCurveTo(px-8,120,px+4,76);x.stroke();x.fillStyle='#2fb06a';for(let i=0;i<5;i++){x.save();x.translate(px+4,76);x.rotate(-2.6+i*.55+Math.sin(t*2+px)*.05);x.beginPath();x.ellipse(22,0,24,6,0,0,7);x.fill();x.restore()}}
 x.fillStyle='#8a8aa0';x.fillRect(0,168,300,32);x.fillStyle='#c8c8d8';x.fillRect(0,166,300,5);
 morkie(o.dx||96,168,.55,t,{flip:1,pose:o.pose||'stand',bark:o.bark||0,ear:o.ear||0,wag:1,paw:o.paw||0})}
function wallTV(t,o){x.save();x.translate(TX,TY);rr(-12,-12,TW+24,TH+24,12,'#0a0814',N,10);x.save();x.beginPath();x.roundRect(0,0,TW,TH,6);x.clip();x.scale(TW/300,TH/200);gameDog(t,o);x.restore();x.fillStyle='rgba(255,255,255,.08)';x.beginPath();x.moveTo(0,0);x.lineTo(TW*.35,0);x.lineTo(0,TH*.5);x.closePath();x.fill();x.restore()}
function roomLights(a){LIGHTS=[[TX+TW/2,TY+TH/2,560,'rgba(255,170,200,'+(.45+a)+')'],[230,560,520,'rgba(200,200,255,.2)'],[300,900,600,'rgba(255,210,160,.25)']]}
// ---------- film ----------
function main(t){x.save();
 if(t>=K.CARD){card2(t);x.restore();return}
 const fit=(x0,x1,y0,y1,f)=>{const zz=f*Math.min(780/(x1-x0),1040/(y1-y0));return[zz,(x0+x1)/2,(y0+y1)/2+140/zz]};
 const DOG=[2.35,560,1215+140/2.35],OWN=[1.23,345,1050+140/1.23],TVF=fit(788,1152,978,1232,.9),DTV=fit(500,1152,960,1345,1),TWIN=fit(610,1152,960,1345,1);
 const mix=(A,B,k)=>[lerp(A[0],B[0],k),lerp(A[1],B[1],k),lerp(A[2],B[2],k)];let F,mode;
 if(t<K.OWN){mode='hook';F=[...DOG];F[0]*=punch(t,0,.2,.07)*punch(t,.35,.16,.05)}
 else if(t<K.TVCU){mode='own';F=[...OWN];F[0]*=punch(t,K.OWN,.18,.05)}
 else if(t<K.TURN){mode='tv';F=[...TVF];F[0]*=lerp(1,1.04,seg(t,K.TVCU,1.5))*punch(t,K.TVCU,.18,.05)}
 else if(t<K.RUSH){mode='turn';F=mix(DTV,TWIN,eio(seg(t,K.SIL,1)))}
 else{mode=t<K.BARK?'rush':t<K.BACK?'bark':t<K.AGAIN?'back':t<K.LIKES?'again':'likes';const FACES=[2.33,830,1075+140/2.33];const close=(t>=6.35&&t<K.BARK)||(t>=K.BACK&&t<K.AGAIN)||t>=K.LIKES;F=close?[...FACES]:[...TWIN];F[0]*=punch(t,6.35,.2,.08)*punch(t,K.BARK,.16,.05)*punch(t,K.BACK,.16,.06)*punch(t,K.AGAIN,.16,.05)*punch(t,K.LIKES,.16,.05);if(close&&t<K.BARK)F[0]*=lerp(1,1.06,seg(t,6.35,1.4))}
 cam(F[0],F[1],F[2]);
 room(t);
 // what the twin on TV does
 const tvb=Math.max(0,Math.sin(t*15))*(t<K.SIL?1:0);
 let tvo;if(t<K.RUSH)tvo={pose:'stand',bark:tvb,dx:150};else{const k=eo(seg(t,K.RUSH,.35));tvo={pose:'up',dx:lerp(150,112,k),bark:(mode=='bark'||mode=='again')?Math.max(0,Math.sin(t*16+1)):0,paw:mode=='rush'?1:0}}
 roomLights(mode=='tv'?.1:0);wallTV(t,tvo);
 if(mode=='tv'){grain(t);x.restore();return}
 lit(()=>{
  // owner on the sofa, playing
  if(mode=='hook'||mode=='own'){sofa2B();const mash=Math.sin(t*30)*4;owner(190,SIT,t,{stand:0,mouth:'smile',lx:1,ly:0,brow:-.2,lid:BL(t,.2),L:[-30,-96+mash],R:[30,-96-mash]});pad(190,SIT-100*S+mash*.3,0);sofa2F()}
  // the dog
  let d;
  if(mode=='hook'){const up=eo(seg(t,.12,.25));d={x:560,pose:up>.5?'sit':'lie',ear:up,wide:up>.5,tilt:up>.5?Math.sin(seg(t,.5,.9)*Math.PI*2)*.35:0}}
  else if(mode=='own'){d={x:560,pose:'sit',ear:.6,tilt:Math.sin((t-K.OWN)*5)*.4,brow:1}}
  else if(mode=='turn'){const tip=seg(t,K.SIL,.95);d={x:lerp(560,640,tip),pose:t<K.SIL?'sit':'stand',walk:t<K.SIL?0:10,ear:1,wide:1,tilt:t<K.SIL?-.2:0}}
  else if(mode=='rush'){const k=eo(seg(t,K.RUSH,.3)),stand=eo(seg(t,6.2,.15));d={x:lerp(640,712,k),pose:stand>.5?'up':'stand',walk:stand>.5?0:30,ear:1,wide:1,paw:1,hop:stand<.5?Math.sin(k*Math.PI)*20:0}}
  else if(mode=='bark'||mode=='again'){d={x:712,pose:'up',ear:1,bark:Math.max(0,Math.sin(t*16)),hop:Math.abs(Math.sin(t*16))*10,paw:1}}
  else if(mode=='back'){const spin=seg(t,K.BACK+.1,.2);d={x:712,pose:'up',ear:1,wide:1,back:spin>.5&&t<K.AGAIN-.15,tilt:spin>.5?-.15:0,paw:0}}
  else{d={x:712,pose:'up',ear:1,bark:Math.max(0,Math.sin(t*14))*.8,hop:Math.abs(Math.sin(t*14))*8,paw:1}}
  morkie(d.x,1330,1.2,t,{wag:1,...d})},.08);
 grain(t);x.restore()}
window.DUR=K.DUR;window.SC=[[0,1.4],[1.4,1.85],[3.25,1.5],[4.75,1.2],[5.95,.4],[6.35,1.4],[7.75,1.35],[9.1,1.3],[10.4,1.15],[11.55,1.4],[12.95,2.05]];
</script>
