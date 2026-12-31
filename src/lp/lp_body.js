LOOKS.wb={sh:'#3a6ad8',pn:'#3a3a4a',sk:'#c98a5e',hr:'#1c1210'};
LOOKS.wg={sh:'#ffd34a',pn:'#5a4a8a',sk:'#f2c49a',hr:'#7a3a1a'};
function bfw(X,Yy,t,o={}){const s=o.s||S;if(o.pack)bodyT(X,Yy,s,o,()=>{rr(-110,-190,40,150,14,'#2fb06a',N,7)});guy('wb',X,Yy,s,t,{beard:0,...o});mHair(X,Yy,s,o,'#1c1210');if(o.pack)bodyT(X,Yy,s,o,()=>{x.strokeStyle='#1a7a4a';x.lineWidth=10;x.beginPath();x.moveTo(-70,-200);x.quadraticCurveTo(-60,-120,-80,-60);x.stroke()})}
function gfw(X,Yy,t,o={}){woman('wg',X,Yy,t,{hc:'#7a3a1a',...o})}
// the game heroine on the TV (generic: dark hair bun, white top, jeans). w = how round she has become
function hero(cx,cy,w,t,o={}){x.save();x.translate(cx,cy);x.lineJoin=x.lineCap='round';const O=4,bw=26*w;
 for(const d of[-1,1])rr(d*bw*.42-9,20,18,62,6,'#3a5aa0',N,O);
 x.fillStyle='#3a5aa0';x.beginPath();x.ellipse(0,18,bw*.95,22,0,0,7);x.fill();x.strokeStyle=N;x.lineWidth=O;x.stroke();
 x.fillStyle='#ffffff';x.beginPath();x.ellipse(0,-14,bw,38+w*4,0,0,7);x.fill();x.stroke();
 const ar=o.eat?Math.max(0,Math.sin(t*12))*.8:0;for(const d of[-1,1]){x.save();x.translate(d*bw*.9,-34);x.rotate(d*(.3-(d>0?ar*1.9:0)));rr(-7,0,14,46,7,'#c98a5e',N,O);x.restore()}
 const hy=-64-w*3;
 if(o.chin){const cp=o.chinP==null?1:o.chinP,jg=1+Math.sin(t*26)*.06*cp;x.fillStyle='#c98a5e';x.beginPath();x.ellipse(0,hy+20+9*cp,(13+w*5)*cp*jg,(15)*cp/jg,0,0,7);x.fill();x.strokeStyle=N;x.lineWidth=O;x.stroke();x.fillStyle='rgba(0,0,0,.12)';x.beginPath();x.ellipse(0,hy+36*cp,(9+w*3)*cp,4*cp,0,0,7);x.fill()}
 x.fillStyle='#c98a5e';x.beginPath();x.ellipse(0,hy,16+w*5,18+w*2,0,0,7);x.fill();x.strokeStyle=N;x.lineWidth=O;x.stroke();
 x.fillStyle='#1c1210';x.beginPath();x.arc(0,hy-10,17+w*4,Math.PI,0);x.fill();x.beginPath();x.arc(0,hy-28-w*2,9,0,7);x.fill();
 x.fillStyle=N;x.beginPath();x.arc(-6-w,hy-2,2.6,0,7);x.arc(6+w,hy-2,2.6,0,7);x.fill();x.strokeStyle=N;x.lineWidth=2.5;x.beginPath();x.arc(0,hy+6,5,.2,Math.PI-.2);x.stroke();
 if(o.eat){const bx=bw*.9-ar*bw*.7,by=-34+46-ar*70;burger(bx,by,.8)}
 x.restore()}
function burger(px,py,s){x.save();x.translate(px,py);x.scale(s,s);x.strokeStyle=N;x.lineWidth=4;x.fillStyle='#e8a040';x.beginPath();x.ellipse(0,-8,20,12,0,Math.PI,0);x.fill();x.stroke();x.fillStyle='#5a2a12';x.fillRect(-20,-8,40,8);x.fillStyle='#2fb06a';x.fillRect(-22,-1,44,4);x.fillStyle='#e8a040';x.beginPath();x.ellipse(0,5,20,6,0,0,Math.PI);x.fill();x.stroke();x.restore()}
function gameScene(t,o){const g=x.createLinearGradient(0,0,0,200);g.addColorStop(0,'#ff6fa8');g.addColorStop(.6,'#ffb347');g.addColorStop(1,'#ffd88a');x.fillStyle=g;x.fillRect(0,0,300,200);
 x.fillStyle='#fff3b0';x.beginPath();x.arc(230,70,26,0,7);x.fill();
 x.fillStyle='#ff8fc8';x.fillRect(20,70,110,90);x.strokeStyle=N;x.lineWidth=4;x.strokeRect(20,70,110,90);x.fillStyle='#7ee8ff';x.fillRect(32,96,36,30);x.fillRect(82,96,36,30);burger(75,58,1.3);
 x.strokeStyle='#5a3a2a';x.lineWidth=8;x.beginPath();x.moveTo(270,160);x.quadraticCurveTo(262,110,276,70);x.stroke();x.fillStyle='#2fb06a';for(let i=0;i<5;i++){x.save();x.translate(276,70);x.rotate(-2.6+i*.55+Math.sin(t*2)*.05);x.beginPath();x.ellipse(24,0,26,7,0,0,7);x.fill();x.restore()}
 x.fillStyle='#4a4a5a';x.fillRect(0,160,300,40);x.fillStyle='#ffd34a';for(let i=0;i<6;i++)x.fillRect(10+i*55-(t*60)%55,178,26,4);
 if(o.night){x.fillStyle='rgba(20,16,70,'+o.night+')';x.fillRect(0,0,300,200);x.fillStyle='#f4f0ff';x.globalAlpha=o.night*1.6;x.beginPath();x.arc(230,70,20,0,7);x.fill();x.globalAlpha=1}
 hero(o.hx||165,o.hy||130,o.w||1,t,o)}
function gameTV(X,Y,w,h,sk,t,o){x.save();x.translate(X,Y);x.transform(1,sk,0,1,0,0);rr(-12,-12,w+24,h+24,12,'#0a0814',N,10);x.save();x.beginPath();x.roundRect(0,0,w,h,6);x.clip();x.scale(w/300,h/200);
 if(o.paused){gameScene(0,o);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,0,300,200);x.fillStyle='#ffffff';x.fillRect(132,80,12,40);x.fillRect(156,80,12,40)}else gameScene(t,o);
 x.restore();x.fillStyle='rgba(255,255,255,.08)';x.beginPath();x.moveTo(0,0);x.lineTo(w*.4,0);x.lineTo(0,h*.6);x.closePath();x.fill();x.restore();
 rr(X+20,Y+h+20+sk*w*.5,w-40,14,6,'#2a2a3a',N,6)}
// ---------- the living room ----------
const TVX=745,TVY=760,TVW=190,TVH=130,TVS=.15;
function home(t,o){const g=x.createLinearGradient(0,200,0,1330);g.addColorStop(0,'#5a3a6a');g.addColorStop(1,'#7a4a6a');x.fillStyle=g;x.fillRect(-700,-700,2500,2100);
 x.fillStyle='rgba(255,255,255,.05)';for(let i=-6;i<20;i++)x.fillRect(i*96,-700,48,2030);
 // window over the couch (day and night pass)
 const sky=o.sky||0,d=(Math.cos(sky*Math.PI*2)+1)/2;rr(440,440,200,190,10,'#f4ead8',N,9);x.save();x.beginPath();x.rect(452,452,176,166);x.clip();x.fillStyle=d>.5?'#8fd3ff':'#1d1a4a';x.fillRect(452,452,176,166);const sa=sky*Math.PI*2;x.fillStyle=d>.5?'#fff3b0':'#f4f0ff';x.beginPath();x.arc(540+Math.sin(sa)*70,600-Math.abs(Math.cos(sa))*110,20,0,7);x.fill();x.fillStyle=d>.5?'#5a8ab0':'#141236';for(let i=0;i<5;i++)x.fillRect(452+i*36,560+(i%3)*16,28,70);x.restore();x.fillStyle='#f4ead8';x.fillRect(536,452,8,166);
 // front door: dark opening + leaf that swings (open 0..1)
 rr(100,600,200,730,8,'#1a1226',N,9);if(o.door!=null)doorLeaf(o.door);
 rr(740,900,200,430,10,'#5a3418',N,9);rr(756,930,168,120,8,'rgba(0,0,0,.15)');
 const f=x.createLinearGradient(0,1330,0,1900);f.addColorStop(0,'#c8925a');f.addColorStop(1,'#8a5a30');x.fillStyle=f;x.fillRect(-700,1330,2500,800);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-700,1330);x.lineTo(1800,1330);x.stroke()}
function doorLeaf(op){x.save();x.translate(100,600);x.scale(1-op*.82,1);rr(0,0,200,730,8,'#a8703c',N,9);rr(22,30,156,300,8,'rgba(0,0,0,.12)');rr(22,360,156,340,8,'rgba(0,0,0,.12)');x.fillStyle='#ffd34a';x.beginPath();x.arc(170,380,12,0,7);x.fill();x.restore()}
function sofaB(){rr(330,1050,400,140,40,'#2f9e96',N,10);for(const a of[350,710])rr(a-40,1090,80,240,30,'#258a82',N,10)}
function sofaF(){rr(340,1150,380,105,24,'#38b0a8',N,10);rr(360,1250,26,80,6,'#3a2418',N,6);rr(676,1250,26,80,6,'#3a2418',N,6)}
function homeLights(){LIGHTS=[[TVX+90,820,480,'rgba(255,150,200,.42)'],[540,560,640,'rgba(255,220,170,.3)'],[200,800,520,'rgba(255,190,130,.2)']]}
// ---------- film ----------
const WMAX=2.5;
function main(t){x.save();
 if(t>=K.CARD){card2(t);x.restore();return}
 const days=seg(t,K.DAYS+.05,K.SIL-K.DAYS-.15),step=Math.min(5,Math.floor(days*5)+1);
 const wv=t<K.BURG+.2?1:t<K.DAYS?lerp(1,1.3,eio(seg(t,K.BURG+.2,1.2))):t<K.SIL?lerp(1.3,WMAX,step/5):WMAX;
 let z,cx,cy,mode,tv=null;
 // every shot fits inside the safe box x 150-930, y 300-1340, centred at (540,820)
 const fit=(x0,x1,y0,y1,f)=>{const zz=f*Math.min(780/(x1-x0),1040/(y1-y0));return[zz,(x0+x1)/2,(y0+y1)/2+140/zz]};
 const WAVE=fit(95,525,744,1340,.85),GIRL=[1.6,430,1042+140/1.6],SOFA=fit(310,950,748,1335,1),TVF=fit(733,947,748,940,.9),HERO=[6.2,850,850.5+140/6.2];
 const mix=(A,B,k)=>[lerp(A[0],B[0],k),lerp(A[1],B[1],k),lerp(A[2],B[2],k)];let F;
 if(t<K.DOOR){mode='wave';F=WAVE}
 else if(t<K.SNEAK){mode='evil';F=mix(WAVE,GIRL,eio(seg(t,1.8,.3)));F[0]*=punch(t,1.8,.18,.06)}
 else if(t<K.BURG){mode='sneak';F=mix(GIRL,SOFA,eio(seg(t,K.SNEAK,.5)))}
 else if(t<K.CACK){mode='tv';tv={w:wv,eat:1};F=[...TVF];F[0]*=lerp(1,1.03,seg(t,K.BURG,1.45))*punch(t,K.BURG,.18,.05)}
 else if(t<K.DAYS){mode='cackle';F=[...SOFA];F[0]*=punch(t,K.CACK,.18,.06)}
 else if(t<K.SIL){mode='tv';const night=(1-Math.cos(days*5*Math.PI*2))/2*.55;tv={w:wv,eat:1,night};F=[...TVF];F[0]*=punch(t,K.DAYS+.05+(step-1)*(K.SIL-K.DAYS-.15)/5,.14,.05)}
 else if(t<K.NOTE){mode='sil';F=[...SOFA]}
 else if(t<K.CHIN){mode='note';F=[...SOFA];F[0]*=punch(t,K.NOTE,.16,.04)}
 else if(t<K.CHIN2){mode='tv';tv={w:WMAX,chin:1,chinP:eo(seg(t,K.CHIN,.25))};F=mix(TVF,HERO,eio(seg(t,K.CHIN,.22)))}
 else if(t<K.LAUGH){mode='chin2';F=[...SOFA];F[0]*=punch(t,K.CHIN2,.16,.05)}
 else if(t<K.LOOP){mode='laugh';F=[...SOFA];F[0]*=punch(t,K.LAUGH,.2,.07)}
 else{mode='wave';F=[...WAVE];F[0]*=punch(t,K.LOOP,.18,.05)}
 [z,cx,cy]=F;
 cam(z*punch(t,0,.2,.05),cx,cy);
 const leaf=mode=='wave'?.75:mode=='evil'?null:0;
 home(t,{door:leaf});homeLights();
 const paused=mode=='wave'||mode=='evil'||(mode=='sneak'&&t<3.0);
 gameTV(TVX,TVY,TVW,TVH,TVS,t,tv||{w:mode=='wave'&&t>=K.LOOP?WMAX:wv,paused,eat:mode=='cackle'||(mode=='sneak'&&t>=3.0),chin:t>=K.CHIN});
 if(mode=='tv'){grain(t);x.restore();return}
 lit(()=>{sofaB();
  const mash=Math.sin(t*30)*4;
  if(mode=='wave'){const wv2=Math.sin(t*12)*40;bfw(200,FY,t,{stand:1,pack:1,mouth:'smile',lx:1,lid:BL(t,.3),L:[-60,-150],R:[110,-330+wv2*.5]});
   gfw(425,FY,t,{stand:1,mouth:'smile',lid:.5,brow:-.3,lx:-1,L:[-140,-330-wv2*.5],R:[40,-150]})}
  else if(mode=='evil'){const go=eio(seg(t,K.DOOR,.35)),shut=eio(seg(t,1.55,.25)),turn=seg(t,1.8,.22),sq=Math.abs(Math.cos(turn*Math.PI));
   if(shut<1){bfw(200,FY-go*60,t,{stand:1,pack:1,s:S*(1-go*.25),mouth:'smile',lx:1,L:[-60,-150],R:[110,-330+Math.sin(t*12)*20]});x.save();x.beginPath();x.rect(104,604,192,722);x.clip();x.fillStyle='rgba(26,18,38,'+(go*.9)+')';x.fillRect(0,0,400,1400);x.restore()}
   doorLeaf(.75*(1-shut));
   const ev=turn>.5,rub=ev?Math.sin(t*22)*14:0,wv2=Math.sin(t*12)*40;gfw(425,FY,t,{stand:1,sx:Math.max(.15,sq),mouth:ev?'grin':'smile',lid:ev?.4:.5,brow:ev?1:-.3,lx:ev?.5:-1,ly:ev?.15:0,L:ev?[-30+rub,-170]:[-140,-330-wv2*.5*(1-shut)],R:ev?[30-rub,-170]:[40,-150]})}
  else if(mode=='sneak'){const k=eio(seg(t,K.SNEAK,.55)),sit=eo(seg(t,2.85,.25)),gx=lerp(425,455,k),tip=Math.abs(Math.sin(t*9))*16*(1-sit)*(1-k*.0);
   if(sit<1)gfw(gx,lerp(FY,SIT,sit)-tip,t,{stand:1,rot:.08*(1-sit),mouth:'grin',lid:.4,brow:1,lx:1,L:[-80,-220],R:[120,-260]});
   else{gfw(455,SIT,t,{stand:0,mouth:'grin',lid:.4,brow:1,lx:1,ly:-.1,L:[-30,-96+mash],R:[30,-96-mash]});pad(455,SIT-100*S+mash*.3,0)}}
  else if(mode=='cackle'){const sh=Math.abs(Math.sin(t*14))*8;gfw(455,SIT-sh,t,{stand:0,mouth:'cheer',lid:.45,brow:1,lx:.4,rot:Math.sin(t*14)*.04,L:[-30,-96+mash],R:[30,-96-mash]});pad(455,SIT-sh-100*S+mash*.3,0)}
  else{ // he is home: sitting next to her, controller in his hands
   const pt=eo(seg(t,8.95,.25));
   const og=mode=='sil'?{mouth:'flat',lx:1,ly:0,brow:0,lid:BL(t,.4),L:[-30,-96+mash],R:[30,-96-mash]}:
    mode=='note'?{mouth:pt>0?'o':'flat',lx:1,ly:-.1,brow:-.4-pt*.6,wide:pt>.5,lid:0,rot:.1*eo(seg(t,K.NOTE,.3)),L:[-30,-96],R:[lerp(30,200,pt),lerp(-96,-250,pt)]}:
    mode=='chin2'?{mouth:'o',lx:1,ly:0,brow:-1,wide:1,rot:.06,L:[-40,-226],R:[200,-250]}:
    t<11.3?{mouth:'flat',lx:-1,brow:-.6,lid:0,L:[-150,-240],R:[150,-240]}:{mouth:'flat',lx:1,brow:0,lid:BL(t,.6),L:[-30,-96+mash],R:[30,-96-mash]};
   bfw(615,SIT,t,{stand:0,...og});if(mode=='sil'||(mode=='laugh'&&t>=11.3))pad(615,SIT-100*S+mash*.3,0);else if(mode=='note'&&pt<.3)pad(615,SIT-100*S,0);
   if(mode=='laugh'){const f=eo(seg(t,K.LAUGH,.3)),sh=Math.abs(Math.sin(t*14))*10;gfw(lerp(455,465,f),SIT-sh+f*12,t,{stand:0,rot:lerp(0,-.24,f),mouth:'cheer',lid:.75,brow:-.6,L:[-60,-180],R:[80,-200]})}
   else if(mode=='chin2')gfw(455,SIT,t,{stand:0,mouth:'gasp',wide:1,brow:-1,lx:1,ly:0,L:[-20,-236],R:[20,-236]});
   else gfw(455,SIT,t,{stand:0,mouth:'flat',brow:-.4,lid:.55,lx:1,ly:0,L:[-20,-236],R:[20,-236]})}
  sofaF()},.08);
 grain(t);x.restore()}
window.DUR=K.DUR;window.SC=[[0,1.3],[1.3,1.0],[2.3,2.1],[4.4,1.45],[5.85,.7],[6.55,1.05],[7.6,.8],[8.4,1.0],[9.4,.55],[9.95,.55],[10.5,1.9],[12.4,.6],[13.0,1.9]];
</script>
