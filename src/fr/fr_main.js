LOOKS.pal={sh:'#ff8a3a',pn:'#3a3a5a',sk:'#c68a5a',hr:'#2a1a18'};LOOKS.cash={sh:'#2ac0c8',pn:'#2a3050',sk:'#e9b48c',hr:'#5a3a22'};
const BL=(t,off)=>(((t+off)%3.1)<.11?1:0);const XC=835,YC=1150;
function cap(X,Yy,s,col){x.save();x.translate(X,Yy-282*s);x.scale(s,s);x.beginPath();x.moveTo(-76,-30);x.quadraticCurveTo(-80,-108,0,-110);x.quadraticCurveTo(80,-108,76,-30);x.closePath();x.fillStyle=col;x.fill();x.lineWidth=9;x.strokeStyle=N;x.stroke();rr(-10,-48,120,22,10,col,N,8);x.restore()}
function phat(X,Yy,s,k){if(k<=0)return;const p=back(k);x.save();x.translate(X+12*s,Yy-282*s-92*s);x.scale(s*p,s*p);x.rotate(.18);x.beginPath();x.moveTo(-52,0);x.lineTo(52,0);x.lineTo(0,-150);x.closePath();x.fillStyle='#ff6fa0';x.fill();x.save();x.clip();x.fillStyle='#ffd34a';for(let i=0;i<4;i++){x.save();x.translate(0,-30-i*38);x.rotate(-.5);x.fillRect(-80,-8,160,16);x.restore()}x.restore();x.lineWidth=8;x.lineJoin='round';x.strokeStyle=N;x.beginPath();x.moveTo(-52,0);x.lineTo(52,0);x.lineTo(0,-150);x.closePath();x.stroke();x.beginPath();x.arc(0,-152,17,0,7);x.fillStyle='#2ac0c8';x.fill();x.lineWidth=6;x.stroke();x.restore()}
function confetti(t,t0){const u=t-t0;if(u<0)return;const C=['#ff6fa0','#ffd34a','#2ac0c8','#3a8bff','#7a5ad0','#2fc98a'];for(let i=0;i<34;i++){const r=((i*7919)%1000)/1000,r2=((i*104729)%1000)/1000,X=120+r*840,Y=380+u*(380+r2*260)+Math.sin(u*5+i)*18;if(Y>1360)continue;x.save();x.translate(X,Y);x.rotate(u*(4+r*6)+i);x.fillStyle=C[i%6];x.fillRect(-12,-6,24,12);x.restore()}}
function card(X,Y0,s,t,o={}){x.save();x.translate(X,Y0);x.rotate(o.rot||0);x.scale(s,s);rr(-60,-38,120,76,10,'#ffffff',N,6);x.save();x.beginPath();x.roundRect(-52,-30,104,60,6);x.clip();mini(0,0,104,60,t);x.restore();x.lineWidth=4;x.strokeStyle=N;x.beginPath();x.roundRect(-52,-30,104,60,6);x.stroke();x.restore()}
function mini(cx,cy,w,h,t){const g=x.createLinearGradient(0,cy-h/2,0,cy+h/2);g.addColorStop(0,'#4a2a8a');g.addColorStop(.55,'#ff6fa0');g.addColorStop(1,'#ffc06a');x.fillStyle=g;x.fillRect(cx-w/2,cy-h/2,w,h);
 x.fillStyle='#ffe07a';x.beginPath();x.arc(cx+w*.25,cy-h*.15,h*.14,0,7);x.fill();x.fillStyle='#2ac0c8';x.fillRect(cx-w/2,cy+h*.12,w,h*.1);x.fillStyle='#3a3a4a';x.fillRect(cx-w/2,cy+h*.22,w,h*.3);palmS(cx-w*.3,cy+h*.22,h/300)}
// outside the store at sunset: storefront on the left, the car on the right
function lot(t){const g=x.createLinearGradient(0,0,0,1330);g.addColorStop(0,'#5a3a9a');g.addColorStop(.6,'#ff6fa0');g.addColorStop(1,'#ffc06a');x.fillStyle=g;x.fillRect(-400,-400,1900,1730);
 x.fillStyle='#ffe07a';x.beginPath();x.arc(980,560,70,0,7);x.fill();
 rr(-200,520,820,820,0,'#e8b27a',N,10);for(let i=0;i<9;i++){x.fillStyle=i%2?'#e8333f':'#ffffff';x.fillRect(-190+i*90,640,90,70)}x.lineWidth=8;x.strokeStyle=N;x.strokeRect(-190,640,810,70);
 rr(-160,760,470,330,10,'#3a6a8a',N,9);x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.moveTo(-120,760);x.lineTo(0,760);x.lineTo(-100,1090);x.lineTo(-160,1090);x.fill();for(const[a,b,c,d]of[[-140,940,90,40],[-30,930,70,50],[60,945,110,35],[190,935,80,45]])rr(a,b,c,d,4,['#ff6fa0','#ffd34a','#2ac0c8','#3a8bff'][(a+400)%4],N,4);rr(-150,985,450,10,3,'#8a5530');
 rr(360,760,200,575,10,'#2a2440',N,9);rr(380,790,160,330,8,'#7ec8ff',N,6);rr(512,1020,14,50,7,'#ffd34a',N,4);
 x.fillStyle='#6a5a7a';x.fillRect(-400,1330,1900,700);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-400,1330);x.lineTo(1500,1330);x.stroke();x.fillStyle='#fff';for(let i=0;i<4;i++)x.fillRect(620+i*170,1420,90,14)}
// the car (side view) with the friend inside; he is drawn first, then the body with a window hole
function carWithPal(t,o){const b=Math.sin(t*2)*1.5;x.beginPath();x.moveTo(700,880);x.lineTo(990,880);x.lineTo(1010,1062);x.lineTo(690,1062);x.closePath();x.fillStyle='#4a3e6a';x.fill();rr(930,900,70,170,16,'#3a2e58');
 guy('pal',XC,YC+b,S,t,{mouth:o.pm||'flat',lx:o.plx??-1,ly:o.ply||0,wide:o.pw||0,brow:o.pb||0,lid:Math.max(o.plid||0,BL(t,2.2)),hr:o.phr||0,L:o.pL||[-60,-140],R:o.pR||[60,-140]});hairTop(XC,YC+b,S,'#2a1a18');
 if(o.pcard)card(o.pcard[0],o.pcard[1],o.pcard[2]||1,t,{rot:o.pcard[3]||0});if(o.pcard2)card(o.pcard2[0],o.pcard2[1],o.pcard2[2]||1,t,{rot:o.pcard2[3]||0});
 x.save();x.beginPath();x.rect(560,800,620,560);x.moveTo(700,880);x.lineTo(990,880);x.lineTo(1010,1062);x.lineTo(690,1062);x.closePath();x.fillStyle='#3a8bff';x.fill('evenodd');x.restore();
 x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(700,880);x.lineTo(990,880);x.lineTo(1010,1062);x.lineTo(690,1062);x.closePath();x.stroke();
 x.beginPath();x.moveTo(560,1062);x.lineTo(1180,1062);x.stroke();x.beginPath();x.moveTo(640,800);x.quadraticCurveTo(840,770,1060,800);x.stroke();
 x.fillStyle='#3a8bff';x.fillRect(560,1062,620,190);x.strokeRect(560,800,620,450);x.fillStyle='rgba(255,255,255,.25)';x.fillRect(580,1080,580,16);rr(600,1110,70,14,7,'#cfd6e6',N,4);
 for(const X of[650,1100]){x.beginPath();x.arc(X,1260,62,0,7);x.fillStyle='#1c1424';x.fill();x.lineWidth=9;x.stroke();x.beginPath();x.arc(X,1260,26,0,7);x.fillStyle='#cfd6e6';x.fill();x.stroke()}}
function fanOut(t,o){guy('fan',o.fx||560,FY+(o.fy||0),S,t,{stand:1,mouth:o.fm||'flat',lx:o.flx??1,ly:o.fly||0,wide:o.fw||0,brow:o.fb||0,lid:Math.max(o.flid||0,o.fnb?0:BL(t,.6)),hr:o.fhr||0,hx:o.fhx||0,L:o.fL||[-60,-150],R:o.fR||[60,-150],finger:o.ffinger});
 if(o.fcard)card(o.fcard[0],o.fcard[1],o.fcard[2]||1,t,{rot:o.fcard[3]||0});phat(o.fx||560,FY+(o.fy||0),S,o.hat||0)}
// inside the store: shelves, counter, cashier
function store(t){const g=x.createLinearGradient(0,0,0,1330);g.addColorStop(0,'#ffe2c0');g.addColorStop(1,'#ffc79a');x.fillStyle=g;x.fillRect(-400,-400,1900,1730);
 for(let r=0;r<3;r++){rr(-120,520+r*170,520,16,4,'#8a5530',N,6);for(let i=0;i<6;i++)rr(-110+i*84,450+r*170,60,70,6,['#ff6fa0','#ffd34a','#2ac0c8','#3a8bff','#7a5ad0','#2fc98a'][(i+r)%6],N,5)}
 x.fillStyle='#8a6a8a';x.fillRect(-400,1330,1900,700);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-400,1330);x.lineTo(1500,1330);x.stroke()}
function counter(){rr(520,1100,560,30,8,'#b07a4a',N,8);rr(540,1128,520,210,8,'#8a5530',N,9);rr(880,1010,140,92,10,'#3a3e52',N,7);rr(896,1022,108,50,6,'#2ac0c8',N,5)}
function cashier(t,o){guy('cash',780,FY,S,t,{stand:1,mouth:o.cm||'smile',lx:o.clx??-1,ly:o.cly||0,brow:o.cb||0,lid:Math.max(o.clid||0,BL(t,1.4)),L:o.cL||[-90,-160],R:o.cR||[60,-150]});cap(780,FY,S,'#2ac0c8')}
function wallet(t,k){x.fillStyle='#1f5a6a';x.fillRect(-400,-400,1900,2800);const a=eo(seg(k,.12,.9)),z=lerp(1.3,1.38,seg(t,K.L3,1.17)),c=Math.cos(Math.PI*a);x.save();x.translate(540+(1-a)*150*z*0-(1-a)*150*z,980);x.scale(z,z);x.translate((1-a)*0,0);
 const st=(X0,Y0,w,h)=>{x.save();x.setLineDash([16,12]);x.lineWidth=5;x.strokeStyle='#e8b27a';x.strokeRect(X0,Y0,w,h);x.restore()};
 rr(0,-180,300,360,26,'#8a5530',N,10);rr(24,-150,252,70,10,'#6a3e1e',N,6);rr(24,-60,252,70,10,'#6a3e1e',N,6);st(14,-170,272,340);
 x.save();x.scale(c,1);if(c>0){rr(0,-180,300,360,26,'#6a3a1a',N,10);st(14,-170,272,340);rr(230,-40,90,80,20,'#5a3418',N,6);x.beginPath();x.arc(270,0,14,0,7);x.fillStyle='#e8b27a';x.fill();x.lineWidth=5;x.strokeStyle=N;x.stroke()}else{rr(0,-180,300,360,26,'#7a4a24',N,10);rr(30,20,240,130,14,'#5a3418',N,6);st(14,-170,272,340)}x.restore();
 if(a>.7){x.save();x.globalAlpha=seg(a,.7,.3);for(const[a2,b2]of[[-200,95],[-130,110]]){x.beginPath();x.arc(a2,b2+Math.sin(t*20+a2)*3,30,0,7);x.fillStyle='#ffd34a';x.fill();x.lineWidth=6;x.strokeStyle=N;x.stroke();x.beginPath();x.arc(a2-8,b2-8,8,0,7);x.fillStyle='rgba(255,255,255,.6)';x.fill()}x.restore()}
 x.restore();
 const q=seg(t,K.L3+.45,.72);if(q>0){const mx=540+Math.sin(q*8)*90,my=930-q*560,fl=Math.sin(t*38);x.save();x.translate(mx,my);x.scale(2.2,2.2);x.fillStyle='#d8d0e8';x.strokeStyle=N;for(const d of[-1,1]){x.save();x.scale(d,1);x.rotate(fl*.45);x.beginPath();x.ellipse(28,-6,30,18,-.3,0,7);x.fill();x.lineWidth=4;x.stroke();x.restore()}x.beginPath();x.ellipse(0,0,10,22,0,0,7);x.fillStyle='#8a7a9a';x.fill();x.lineWidth=4;x.stroke();x.restore()}}
function main(t){x.save();
 if(t<K.L2){ // HOOK: outside the store he points back: "I forgot something!" his friend waits in the car
  const run=eo(seg(t,1.15,.9));cam(lerp(1.4,1.46,eio(seg(t,0,K.L2)))*punch(t,0,.22,.05),690,1000,540,860);lot(t);
  carWithPal(t,{pm:'flat',plx:-1,pb:-1});fanOut(t,{fx:lerp(600,470,run),fm:'grin',fb:1,flx:run>.2?-1:1,fly:0,fL:[-60,-150],fR:run>.2?[60,-150]:[140,-300],ffinger:run>.2?0:1,fhr:run>.2?-.05:.05})}
 else if(t<K.GTA){ // INSIDE: he secretly buys a GTA 6 gift card
  const h=eo(seg(t,K.L2+.25,.4));cam(1.3*punch(t,K.L2,.2,.04),620,1000,540,880);store(t);cashier(t,{cm:'smile',clx:-1,cR:[lerp(60,-120,h),lerp(-150,-170,h)]});counter();
  fanOut(t,{fx:420,fm:'grin',flx:1,fly:.1,fR:[lerp(60,150,h),-170],fL:[-60,-150]});card(lerp(700,575,h),lerp(1010,995,h),.9,t)}
 else if(t<K.L3){ // INSERT: the gift card with the game
  const a=eo(seg(t,K.GTA,.25));cam(1.0,540,940,540,900);x.fillStyle='#1f5a6a';x.fillRect(-400,-400,1900,2800);card(540,lerp(1000,940,a),5.2,t,{rot:lerp(-.06,0,a)});twinkle(380,800,seg(t,K.GTA+.2,.45));twinkle(720,1080,seg(t,K.GTA+.35,.45))}
 else if(t<K.SIL){ // INSERT: even with money tight. the wallet opens: two coins and a moth
  cam(1.0,540,940,540,900);wallet(t,seg(t,K.L3,.35))}
 else if(t<K.L4){ // SILENCE: he hands the card through the window. his friend is shocked
  const g=eo(seg(t,K.SIL,.35)),sh=seg(t,K.SIL+.35,.25);cam(lerp(1.32,1.4,seg(t,K.SIL,.88)),700,1000,540,880);lot(t);
  carWithPal(t,{pm:sh>.5?'o':'flat',pw:sh>.5?1:0,pb:-1,plx:-1,pcard:g>=1?[760,1000,.9,-.1]:null,pR:[-60,-150]});
  fanOut(t,{fx:575,fm:'smile',flx:1,fnb:1,fR:[lerp(60,190,g),lerp(-150,-170,g)],fcard:g<1?[lerp(640,760,g),lerp(1010,1000,g),.9,-.1]:null})}
 else if(t<K.L5){ // CLOSE: but his friend... smiles and reaches into his pocket
  const r=eo(seg(t,K.L4+.2,.5));cam(1.72,XC-20,1000,540,860);lot(t);
  carWithPal(t,{pm:r>.3?'grin':'o',pw:r>.3?0:1,pb:-1,plx:r>.3?0:-1,pcard:[760,1000,.9,-.1],pR:[lerp(-60,40,r),lerp(-150,-100,r)],pL:[-60,-150]})}
 else if(t<K.TOO){ // TWIST: he had secretly bought HIM one too! the same card
  const up=back(seg(t,K.L5,.3));cam(1.4*punch(t,K.L5,.22,.06),700,1000,540,880);lot(t);
  carWithPal(t,{pm:'grin',pb:-1,plx:-1,pcard:[760,1000,.9,-.1],pcard2:[930,lerp(1140,1030,up),.9,.12],pR:[lerp(40,95,up),lerp(-60,-150,up)]});if(t>K.L5+.25)twinkle(985,990,seg(t,K.L5+.25,.45));
  fanOut(t,{fx:560,fm:'gasp',fw:1,fb:-1,flx:1,fnb:1,fL:[-80,-250],fR:[80,-250]})}
 else if(t<K.BDAY){ // INSERT: two identical cards side by side
  const pl=Math.sin(seg(t,K.TOO+.1,.4)*Math.PI);cam(1.0,540,940,540,900);x.fillStyle='#1f5a6a';x.fillRect(-400,-400,1900,2800);
  card(310,940,2.95*(1+pl*.04),t,{rot:-.05});card(770,940,2.95*(1+pl*.04),t,{rot:.05});if(t>K.TOO+.1){twinkle(310,770,seg(t,K.TOO+.1,.4));twinkle(770,770,seg(t,K.TOO+.18,.4))}}
 else if(t<K.L6){ // ...on his birthday! both grinning, holding the same card
  cam(1.38,700,1000,540,880);lot(t);carWithPal(t,{pm:'grin',pb:-1,plx:-1,plid:.2,pcard:[760,1000,.9,-.1]});
  fanOut(t,{fx:560,fm:'grin',fb:-1,flx:1,flid:.2,fcard:[470,1050,.9,-.1],fR:[-60,-90],hat:seg(t,K.BDAY+.05,.3)});confetti(t,K.BDAY+.1)}
 else if(t<K.CASH){ // FLASHBACK: same store... his friend was sneaking in right behind him
  const h=eo(seg(t,K.L6+.1,.35));cam(1.3*punch(t,K.L6,.2,.04),620,1000,540,880);store(t);cashier(t,{cm:'smile',clx:-1,cR:[lerp(60,-120,h),lerp(-150,-170,h)]});counter();
  guy('pal',420,FY,S,t,{stand:1,mouth:'grin',lx:1,ly:.1,brow:-1,lid:BL(t,.3),L:[-60,-150],R:[lerp(60,150,h),-170]});hairTop(420,FY,S,'#2a1a18');card(lerp(700,575,h),lerp(1010,995,h),.9,t);
  x.fillStyle='rgba(120,70,40,.22)';x.fillRect(-400,-400,1900,2800)}
 else if(t<K.REACT){ // same cashier! she shows both cards to us
  const r=eo(seg(t,K.CASH,.3));cam(1.75*punch(t,K.CASH,.2,.05),760,1000,540,860);store(t);cashier(t,{cm:'grin',clx:0,cly:0,cb:-1,cL:[-110,-260],cR:[110,-260]});counter();
  card(780-150,FY-260*S-20,lerp(.6,1,r),t,{rot:-.1});card(780+150,FY-260*S-20,lerp(.6,1,r),t,{rot:.1})}
 else if(t<K.CARD){ // REACTION: real friends. fist bump through the window, both laughing
  const fb=back(seg(t,K.REACT,.22)),bo=Math.abs(Math.sin((t-K.REACT)*11))*8;cam(1.4,700,1000,540,880);lot(t);
  carWithPal(t,{pm:'cheer',pb:-1,plx:-1,plid:.75,pcard:[760,1000,.9,-.1],pR:[lerp(40,-110,fb),lerp(-60,-175,fb)]});
  fanOut(t,{fx:560,fy:-bo,fm:'cheer',fb:-1,flx:1,flid:.75,fnb:1,fcard:[470,1050-bo,.9,-.1],fR:[lerp(60,165,fb),lerp(-150,-175,fb)],hat:1});confetti(t,K.BDAY+.1);if(t>K.REACT+.15)twinkle(735,980,seg(t,K.REACT+.15,.4))}
 else card2(t)
 x.restore()}
window.DUR=K.DUR;window.SC=[[0,2.1],[2.1,1.1],[3.2,.75],[3.95,1.17],[5.12,.88],[6.0,.9],[6.9,1.0],[7.9,.7],[8.6,.75],[9.35,.74],[10.09,.78],[10.87,.58],[11.45,1.55]];
</script>
