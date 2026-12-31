const BL=(t,off)=>(((t+off)%3.1)<.11?1:0);
const SIT=1150;
LOOKS.ay={sh:'#e8333f',pn:'#2a2a44',sk:'#c98a5e',hr:'#1c1210'};
function headT(X,Yy,s,o,fn){x.save();x.translate(X,Yy);x.rotate(o.rot||0);x.scale(s*(o.sx||1),s*(o.sy||1));x.translate(o.hx||0,-282+(o.hy||0));x.rotate(o.hr||0);fn();x.restore()}
function handW(X,Yy,s,o,h){const r=o.rot||0,c=Math.cos(r),n=Math.sin(r);return[X+(h[0]*c-h[1]*n)*s,Yy+(h[0]*n+h[1]*c)*s]}
function mHair(X,Yy,s,o,col){headT(X,Yy,s,o,()=>{x.fillStyle=col;x.strokeStyle=N;x.lineWidth=9;x.lineJoin='round';x.beginPath();x.moveTo(-82,-14);x.quadraticCurveTo(-92,-112,0,-110);x.quadraticCurveTo(92,-112,82,-14);x.quadraticCurveTo(70,-58,30,-62);x.quadraticCurveTo(-10,-48,-40,-64);x.quadraticCurveTo(-70,-56,-82,-14);x.closePath();x.fill();x.stroke();
 x.fillStyle='rgba(255,120,140,.28)';for(const d of[-1,1]){x.beginPath();x.ellipse(d*50,26,16,10,0,0,7);x.fill()}})}
// the gamer (red hoodie)
function gamer(X,Yy,t,o={}){const s=o.s||S;guy('ay',X,Yy,s,t,{beard:0,...o});mHair(X,Yy,s,o,'#1c1210');
 headT(X,Yy,s,o,()=>{x.fillStyle='#e8333f';x.strokeStyle=N;x.lineWidth=8;x.beginPath();x.moveTo(-96,40);x.quadraticCurveTo(-112,150,-60,176);x.lineTo(-40,150);x.quadraticCurveTo(-80,110,-78,40);x.closePath();x.fill();x.stroke();x.beginPath();x.moveTo(96,40);x.quadraticCurveTo(112,150,60,176);x.lineTo(40,150);x.quadraticCurveTo(80,110,78,40);x.closePath();x.fill();x.stroke()})}
// ---------- light layer: characters get candle light + projector light ----------
const LC=document.createElement('canvas');LC.width=W;LC.height=H;const LX=LC.getContext('2d');
let LIGHTS=[];
function lit(fn,dark=.42){const M=x,T=M.getTransform();LX.setTransform(1,0,0,1,0,0);LX.globalCompositeOperation='source-over';LX.globalAlpha=1;LX.clearRect(0,0,W,H);LX.setTransform(T);x=LX;try{fn()}finally{x=M}
 LX.save();LX.setTransform(1,0,0,1,0,0);LX.globalCompositeOperation='source-atop';LX.fillStyle='rgba(14,6,34,'+dark+')';LX.fillRect(0,0,W,H);
 for(const L of LIGHTS){const p=T.transformPoint(new DOMPoint(L[0],L[1])),r=L[2]*T.a;const g=LX.createRadialGradient(p.x,p.y,0,p.x,p.y,r);g.addColorStop(0,L[3]);g.addColorStop(1,'rgba(0,0,0,0)');LX.fillStyle=g;LX.fillRect(0,0,W,H)}
 LX.restore();M.save();M.setTransform(1,0,0,1,0,0);M.drawImage(LC,0,0);M.restore()}
// ---------- the barn at night ----------
const CANDLES=[[1000,930],[960,948],[640,1300],[715,1310],[60,640]];
function barn(t){const g=x.createLinearGradient(0,200,0,1330);g.addColorStop(0,'#3a2422');g.addColorStop(1,'#7a4c2c');x.fillStyle=g;x.fillRect(-700,-700,2500,2100);
 x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=6;for(let i=-6;i<20;i++){x.beginPath();x.moveTo(i*80,-700);x.lineTo(i*80,1330);x.stroke()}
 x.fillStyle='rgba(255,200,140,.07)';for(let i=-6;i<20;i+=2)x.fillRect(i*80,-700,80,2030);
 for(const by of[470,760]){rr(-700,by,2500,40,4,'#6a4026',N,8)}
 rr(760,520,170,170,8,'#4a2c1a',N,8);const sk=x.createLinearGradient(0,534,0,676);sk.addColorStop(0,'#1d1640');sk.addColorStop(1,'#3a2a6a');x.fillStyle=sk;x.fillRect(774,534,142,142);x.fillStyle='#fff6c0';x.beginPath();x.arc(870,580,20,0,7);x.fill();x.fillStyle='#ffffff';for(const[a,b]of[[795,560],[820,640],[890,650]]){x.fillRect(a,b,3,3)}x.fillStyle='#4a2c1a';x.fillRect(842,534,6,142);x.fillRect(774,602,142,6);
 // hay stacks at the back
 for(const[hx,hy,w]of[[-60,1090,260],[880,1110,240]]){rr(hx,hy,w,200,20,'#c8963a',N,8);x.strokeStyle='rgba(120,70,20,.5)';x.lineWidth=4;for(let i=0;i<8;i++){x.beginPath();x.moveTo(hx+10+i*w/8,hy+20);x.lineTo(hx+20+i*w/8,hy+180);x.stroke()}}
 rr(900,958,140,372,8,'#5a3420',N,8);x.strokeStyle=N;x.lineWidth=5;x.beginPath();x.moveTo(60,500);x.lineTo(60,600);x.stroke();rr(36,600,48,70,10,'#3a3a4a',N,6);x.fillStyle='rgba(255,220,150,.35)';x.fillRect(42,610,36,52);
 const f=x.createLinearGradient(0,1330,0,1900);f.addColorStop(0,'#6a4a2a');f.addColorStop(1,'#3a2618');x.fillStyle=f;x.fillRect(-700,1330,2500,800);
 x.strokeStyle='rgba(230,180,90,.55)';x.lineWidth=4;for(let i=0;i<60;i++){const a=(i*97)%1500-250,b=1340+(i*53)%200;x.beginPath();x.moveTo(a,b);x.lineTo(a+26*Math.cos(i),b+8*Math.sin(i*2));x.stroke()}
 x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-700,1330);x.lineTo(1800,1330);x.stroke()}
function candles(t){for(const[cx,cy]of CANDLES){if(cx==60&&cy==640){const f=1+Math.sin(t*23)*.1;x.fillStyle='#ffd34a';x.beginPath();x.ellipse(60,636,7*f,14*f,0,0,7);x.fill();continue}rr(cx-9,cy,18,36,4,'#fff3d6',N,4);const f=1+Math.sin(t*23+cx)*.12;x.fillStyle='#ffd34a';x.beginPath();x.ellipse(cx,cy-12,6*f,13*f,0,0,7);x.fill();x.fillStyle='#fff8e0';x.beginPath();x.ellipse(cx,cy-9,3,6,0,0,7);x.fill()}}
function bloom(t,k=1){x.save();x.globalCompositeOperation='lighter';for(const[cx,cy]of CANDLES){const f=1+Math.sin(t*19+cx*.3)*.08,g=x.createRadialGradient(cx,cy-12,0,cx,cy-12,150*f);g.addColorStop(0,'rgba(255,190,90,'+.34*k+')');g.addColorStop(1,'rgba(255,120,40,0)');x.fillStyle=g;x.fillRect(cx-160,cy-170,320,320)}x.restore()}
// ---------- Bella the cow (dark brown, faces left) ----------
function cowBody(){x.beginPath();x.roundRect(-262,-128,524,256,112)}
function cow(X,Y,t,o={}){const s=o.s||1;x.save();x.translate(X,Y);x.scale(s,s);x.lineJoin=x.lineCap='round';const ch=o.chew===false?0:Math.sin(t*7),O=9;
 const tw=Math.sin(t*2.4)*.35;x.strokeStyle=N;x.lineWidth=16;x.beginPath();x.moveTo(250,-80);x.quadraticCurveTo(300+tw*40,10,280+tw*70,120);x.stroke();x.strokeStyle='#3a2620';x.lineWidth=8;x.stroke();x.fillStyle='#1c1210';x.beginPath();x.ellipse(280+tw*70,130,16,24,tw,0,7);x.fill();
 for(const lx of[-180,-118,150,206]){rr(lx-24,60,48,236,16,lx<0?'#5e3e2c':'#523626',N,O);rr(lx-28,262,56,30,10,'#1c1210',N,7)}
 cowBody();x.fillStyle='#6e4a34';x.fill();x.save();x.clip();x.fillStyle='#8a6248';x.beginPath();x.ellipse(-20,-150,300,90,0,0,7);x.fill();x.fillStyle='#55382a';x.beginPath();x.ellipse(0,140,280,70,0,0,7);x.fill();x.fillStyle='#f4ead8';for(const[a,b,rx,ry,r]of[[190,-40,70,90,.3],[-210,60,60,50,-.2],[60,110,90,40,0],[230,90,40,60,.5]]){x.beginPath();x.ellipse(a,b,rx,ry,r,0,7);x.fill()}x.restore();x.lineWidth=10;x.strokeStyle=N;cowBody();x.stroke();
 x.fillStyle='#ffb3c8';x.beginPath();x.ellipse(120,128,40,18,0,0,7);x.fill();x.lineWidth=6;x.stroke();
 // head
 x.save();x.translate(-300,-70);x.rotate(o.hr||0);
 for(const d of[-1,1]){x.fillStyle='#5e3e2c';x.beginPath();x.ellipse(d*58+6,-78,38,16,d*.5,0,7);x.fill();x.lineWidth=7;x.stroke();x.fillStyle='#f4e6c8';x.beginPath();x.moveTo(d*30,-92);x.quadraticCurveTo(d*44,-128,d*30,-140);x.quadraticCurveTo(d*24,-116,d*14,-96);x.closePath();x.fill();x.lineWidth=6;x.stroke()}
 x.fillStyle='#7a5238';x.beginPath();x.roundRect(-78,-104,156,180,70);x.fill();x.lineWidth=10;x.stroke();
 x.fillStyle='#f4e6c8';x.beginPath();x.moveTo(-14,-100);x.quadraticCurveTo(0,-110,14,-100);x.lineTo(8,-20);x.lineTo(-8,-20);x.closePath();x.fill();
 x.save();x.translate(ch*3,abs0(ch)*4);x.fillStyle='#f0b8a8';x.beginPath();x.ellipse(0,52,72,48,0,0,7);x.fill();x.lineWidth=9;x.stroke();x.fillStyle='#5a2a2a';for(const d of[-1,1]){x.beginPath();x.ellipse(d*26,46,10,14,d*.2,0,7);x.fill()}x.strokeStyle=N;x.lineWidth=6;x.beginPath();x.moveTo(-26,78+ch*3);x.quadraticCurveTo(0,88+ch*5,26,78+ch*3);x.stroke();x.restore();
 const lid=o.lid||0,lx=o.lx||0,ly=o.ly||0;
 for(const d of[-1,1]){x.fillStyle='#ffffff';x.beginPath();x.ellipse(d*40,-30,24,28,0,0,7);x.fill();x.strokeStyle=N;x.lineWidth=6;x.stroke();x.fillStyle=N;x.beginPath();x.arc(d*40+lx*8,-26+ly*8,12,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(d*40+lx*8+4,-31+ly*8,4,0,7);x.fill();
  if(lid>0){x.fillStyle='#7a5238';x.beginPath();x.rect(d*40-27,-60,54,60*lid);x.fill();x.strokeStyle=N;x.lineWidth=6;x.beginPath();x.moveTo(d*40-24,-60+60*lid);x.lineTo(d*40+24,-60+60*lid);x.stroke()}
  x.strokeStyle=N;x.lineWidth=4;for(const a of[-.6,0,.6]){x.beginPath();x.moveTo(d*40+Math.sin(a)*24,-58+60*lid*.9);x.lineTo(d*40+Math.sin(a)*32,-68+60*lid*.9);x.stroke()}}
 x.restore();x.restore()}
function abs0(v){return Math.abs(v)}
// the picture the projector throws on her side (world coords). k = how far it has slid off her
function projection(X,Y,t,o={}){const off=o.off||0,boom=o.boom||0,cs=o.s||1;const px=X-110*cs+off*-330,py=Y-92*cs+off*-330,w=330*cs,h=190*cs;
 x.save();if(off<.15){x.save();x.translate(X,Y);x.scale(cs,cs);cowBody();x.restore();x.clip()}
 x.translate(px,py);x.transform(1,-.04+off*.2,0,1,0,0);x.beginPath();x.rect(0,0,w,h);x.clip();x.globalAlpha=.94;hd(t,0,0,w,h);
 if(boom>0&&boom<1){const r=40+boom*150,g=x.createRadialGradient(w*.55,h*.6,0,w*.55,h*.6,r);g.addColorStop(0,'rgba(255,255,220,'+(1-boom)+')');g.addColorStop(.4,'rgba(255,190,60,'+(1-boom)+')');g.addColorStop(1,'rgba(255,60,20,0)');x.fillStyle=g;x.fillRect(0,0,w,h);
  x.fillStyle='rgba(60,40,40,'+(1-boom)*.8+')';for(let i=0;i<8;i++){const a=i*.8,rr2=r*.8;x.beginPath();x.arc(w*.55+Math.cos(a)*rr2,h*.6+Math.sin(a)*rr2*.6,10,0,7);x.fill()}}
 x.globalAlpha=1;x.restore();return[px,py,w,h]}
function beam(lens,q,t,k=1){x.save();x.globalCompositeOperation='lighter';const g=x.createLinearGradient(lens[0],lens[1],q[0]+q[2]/2,q[1]+q[3]/2);g.addColorStop(0,'rgba(220,240,255,'+.42*k+')');g.addColorStop(1,'rgba(160,210,255,'+.07*k+')');x.fillStyle=g;
 x.beginPath();x.moveTo(lens[0],lens[1]-6);x.lineTo(q[0],q[1]);x.lineTo(q[0]+q[2],q[1]-q[2]*.04);x.lineTo(q[0]+q[2],q[1]+q[3]);x.lineTo(q[0],q[1]+q[3]);x.lineTo(lens[0],lens[1]+6);x.closePath();x.fill();
 x.fillStyle='rgba(255,255,255,'+.5*k+')';for(let i=0;i<14;i++){const u=((i*.137+t*.05)%1),v=((i*.61+Math.sin(t+i)*.05)%1),px=lerp(lens[0],q[0]+q[2]*v,u),py=lerp(lens[1],q[1]+q[3]*v,u);x.beginPath();x.arc(px,py,2.5,0,7);x.fill()}
 const gl=x.createRadialGradient(lens[0],lens[1],0,lens[0],lens[1],60);gl.addColorStop(0,'rgba(220,240,255,'+.8*k+')');gl.addColorStop(1,'rgba(160,210,255,0)');x.fillStyle=gl;x.fillRect(lens[0]-60,lens[1]-60,120,120);x.restore()}
function crate(){rr(250,1220,130,110,6,'#7a4a28',N,8);x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=5;x.beginPath();x.moveTo(256,1260);x.lineTo(374,1260);x.moveTo(256,1295);x.lineTo(374,1295);x.stroke()}
function projector(X,Y,rot){x.save();x.translate(X,Y);x.rotate(rot);rr(-42,-26,84,44,10,'#3a3a4a',N,7);x.fillStyle='#9ad8ff';x.beginPath();x.arc(36,-4,13,0,7);x.fill();x.lineWidth=6;x.strokeStyle=N;x.stroke();x.fillStyle='#2fd07a';x.beginPath();x.arc(-26,-14,4,0,7);x.fill();x.restore()}
function lensAt(X,Y,rot){return[X+Math.cos(rot)*40+Math.sin(rot)*4,Y+Math.sin(rot)*40-Math.cos(rot)*4]}
function bale(X,Y,w){rr(X-w/2,Y,w,1330-Y,16,'#d8a440',N,8);x.strokeStyle='rgba(120,70,20,.5)';x.lineWidth=4;for(let i=0;i<Math.floor(w/22);i++){x.beginPath();x.moveTo(X-w/2+12+i*22,Y+14);x.lineTo(X-w/2+18+i*22,1316);x.stroke()}x.strokeStyle='#8a5a20';x.lineWidth=6;x.beginPath();x.moveTo(X-w/2+8,Y+(1330-Y)*.33);x.lineTo(X+w/2-8,Y+(1330-Y)*.33);x.stroke()}
// calves: light brown with white patches, big eyes. dir 1 = facing right
function calf(X,Y,t,o={}){const s=o.s||1,d=o.dir||1;x.save();x.translate(X,Y);x.scale(s*d,s);x.lineJoin=x.lineCap='round';const O=8,lie=o.lie||0,hop=o.hop||0;x.translate(0,-hop);
 x.strokeStyle=N;x.lineWidth=10;x.beginPath();x.moveTo(-112,-20);x.quadraticCurveTo(-150,20+Math.sin(t*6)*14,-140,70);x.stroke();x.strokeStyle='#b07a4a';x.lineWidth=5;x.stroke();
 if(!lie)for(const lx of[-70,-36,40,72])rr(lx-13,30,26,110,10,'#b07a4a',N,O);
 x.fillStyle='#c88a5a';x.beginPath();x.ellipse(0,lie?70:0,120,lie?55:66,0,0,7);x.fill();x.save();x.clip();x.fillStyle='#f6ecd8';x.beginPath();x.ellipse(-30,-20+(lie?70:0),40,30,.4,0,7);x.fill();x.beginPath();x.ellipse(60,30+(lie?70:0),30,24,-.3,0,7);x.fill();x.restore();x.lineWidth=O;x.strokeStyle=N;x.beginPath();x.ellipse(0,lie?70:0,120,lie?55:66,0,0,7);x.stroke();
 const hy=(lie?30:-40)+(o.dip||0),ch=o.chew?Math.sin(t*14)*5:0;x.save();x.translate(110,hy);x.rotate(o.hr||0);
 for(const e of[-1,1]){x.fillStyle='#b07a4a';x.beginPath();x.ellipse(e*64,-40,34,14,e*.35,0,7);x.fill();x.lineWidth=6;x.stroke();x.fillStyle='#ffb3c8';x.beginPath();x.ellipse(e*64,-40,18,6,e*.35,0,7);x.fill()}
 x.fillStyle='#c88a5a';x.beginPath();x.roundRect(-50,-62,100,128,46);x.fill();x.lineWidth=O;x.stroke();x.fillStyle='#f6ecd8';x.beginPath();x.moveTo(-12,-62);x.lineTo(12,-62);x.lineTo(8,10);x.lineTo(-8,10);x.closePath();x.fill();
 x.fillStyle='#f6dcc4';x.beginPath();x.ellipse(0,40+ch*.4,46,28,0,0,7);x.fill();x.lineWidth=6;x.stroke();x.fillStyle='#6a3a2a';x.beginPath();x.ellipse(-16,36,6,8,0,0,7);x.ellipse(16,36,6,8,0,0,7);x.fill();
 if(o.hay){x.strokeStyle='#e8b84a';x.lineWidth=5;for(let i=0;i<4;i++){x.beginPath();x.moveTo(30,44+ch);x.lineTo(70+i*8,30+i*10+ch*1.5);x.stroke()}}
 if(lie>.5&&o.sleep){x.strokeStyle=N;x.lineWidth=5;for(const e of[-1,1]){x.beginPath();x.arc(e*22,-8,10,.2,Math.PI-.2);x.stroke()}}
 else for(const e of[-1,1]){x.fillStyle='#fff';x.beginPath();x.ellipse(e*22,-10,15,17,0,0,7);x.fill();x.strokeStyle=N;x.lineWidth=5;x.stroke();x.fillStyle=N;x.beginPath();x.arc(e*22+(o.lx||0)*5,-8+(o.ly||0)*5,8,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(e*22+(o.lx||0)*5+3,-12+(o.ly||0)*5,3,0,7);x.fill()}
 x.restore();x.restore()}
function grain(t){const n=Math.floor(t*30)%4;x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=.06;x.drawImage(GR,-(n*37)%200,-(n*71)%200);x.globalAlpha=1;const v=x.createRadialGradient(540,900,500,540,900,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.45)');x.fillStyle=v;x.fillRect(0,0,W,H);x.restore()}
const GR=document.createElement('canvas');GR.width=1300;GR.height=2150;{const g=GR.getContext('2d'),id=g.createImageData(1300,2150);let sd=7;for(let i=0;i<id.data.length;i+=4){sd=(sd*16807)%2147483647;const v=sd%255;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255}g.putImageData(id,0,0)}
// ---------- one full barn picture ----------
const BX=690,BY=1082,CS=.85,PJ=[335,1196];
function scene(t,st){barn(t);candles(t);
 LIGHTS=[[60,640,700,'rgba(255,175,90,.55)'],[150,1150,500,'rgba(255,175,90,.3)'],[980,930,600,'rgba(255,165,80,.55)'],[st.on?BX:-999,1060,430,'rgba(180,225,255,.38)'],[680,1300,320,'rgba(255,175,90,.5)'],[540,700,900,'rgba(255,190,120,.18)']];
 if(st.flash)LIGHTS.push([BX,1050,1400,'rgba(255,170,60,'+st.flash+')']);
 lit(()=>cow(BX,BY,t,{s:CS,...(st.cow||{})}),.12);
 let q=null;const pr=st.prot||0;
 if(st.on){q=projection(BX,BY,t,{s:CS,off:st.off||0,boom:st.boom||0});beam(lensAt(PJ[0],PJ[1],pr-.42),q,t,st.on)}
 lit(()=>{if(st.bale!==undefined)bale(175,st.baleY||1185,st.bale);
  for(const c of(st.calves||[]))if(c.back)calf(c.x,c.y,t,c);
  crate();if(st.proj!==false)projector(PJ[0],PJ[1],pr-.42);
  if(st.guy&&!st.noGuy)st.guy();
  for(const c of(st.calves||[]))if(!c.back)calf(c.x,c.y,t,c)},.1);
 bloom(t,1)}
const seated=(t,o)=>gamer(175,1175,t,o);
function playing(t,j=0){const mash=Math.sin(t*30)*4;gamer(175,1175-j,t,{mouth:'grin',lid:BL(t,.5),lx:1,ly:-.2,brow:.5,L:[-30,-96+mash],R:[30,-96-mash]});pad(175,1175-j-100*S+mash*.4,Math.sin(t*12)*.1)}
// ---------- film ----------
function main(t){x.save();
 if(t<K.SETUP){ // HOOK: GTA 6 playing on a cow
  let z,cx,cy,ng=0;if(t<.85){z=lerp(1.22,1.28,seg(t,0,.85));cx=495;cy=1040}else if(t<1.5){z=1.95*punch(t,.85,.16,.05);cx=215;cy=1000}else{z=2.15*punch(t,1.5,.2,.07);cx=462;cy=995;ng=1}
  cam(z*punch(t,0,.2,.05),cx,cy);const j=t>.85&&t<1.5?Math.abs(Math.sin((t-.85)*9))*10:0;
  scene(t,{on:1,bale:180,noGuy:ng,cow:{lid:t>1.5?.45:0,lx:t>1.5?-.6:-.3,ly:.1},guy:()=>{if(t>.85&&t<1.5){gamer(175,1175-j,t,{mouth:'cheer',lid:.5,brow:-.5,lx:1,L:[-150,-300],R:[150,-300]});pad(175-150*S,1175-j-300*S,.4)}else playing(t)}})}
 else if(t<K.CHASE){ // how it started: he walks in with the projector, sees Bella, light ON
  const on=t>=K.ON,k=eio(seg(t,K.SETUP,1.0)),gx=lerp(-170,235,k),walk=t<K.SETUP+1.0,bob=walk?Math.abs(Math.sin(t*11))*12:0,spot=t>=3.15&&!on,pt=eo(seg(t,3.15,.25)),place=eo(seg(t,3.45,.25));
  let z,cx,cy;if(!on){z=lerp(1.3,1.36,seg(t,K.SETUP,1.6));cx=530;cy=1050}else{const q=eio(seg(t,K.ON,.6));z=lerp(1.36,1.5,q)*punch(t,K.ON,.2,.07);cx=lerp(530,600,q);cy=lerp(1050,1045,q)}
  cam(z*punch(t,K.SETUP,.2,.05),cx,cy);
  scene(t,{on:on?cl((t-K.ON)*6):0,flash:on?Math.max(0,.4-(t-K.ON)*1.2):0,proj:place>.98,bale:180,cow:{lid:on?.4:0,lx:on?-.8:-.2},guy:()=>{
   const o={stand:1,s:.95,mouth:spot?'grin':(on?'cheer':'smile'),wide:spot,brow:spot?1:.3,lx:walk?.8:1,ly:0,lid:BL(t,.2),rot:walk?Math.sin(t*11)*.03:0,L:[-60,-150],R:place<1?[lerp(60,110,pt),lerp(-150,-300,pt)]:[110,-320]};
   gamer(gx,1130-bob,t,o);if(place<.98){const h=handW(gx,1130-bob,.95,o,[0,-150]);projector(lerp(h[0],PJ[0],place),lerp(h[1],PJ[1],place),lerp(0,-.42,place))}
   if(spot)twinkle(gx+70,1130-330,seg(t,3.15,.45))}})}
 else if(t<K.SIL){ // car chases, EXPLOSIONS, and she just keeps chewing
  const boom=seg(t,K.BOOM,.55),cheer=t>=K.BOOM+.05&&t<K.CHEW;let z,cx,cy,ng=0;
  if(t<K.BOOM+.05){z=lerp(2.0,2.1,seg(t,K.CHASE,1))*punch(t,K.CHASE,.2,.06);cx=736;cy=1085}else if(cheer){z=1.95*punch(t,K.BOOM+.05,.2,.07);cx=215;cy=1000}else{z=lerp(2.3,2.4,seg(t,K.CHEW,1));cx=458;cy=1000;ng=1}
  cam(z,cx+(boom>0&&boom<.5?Math.sin(t*90)*6:0),cy);const j=cheer?Math.abs(Math.sin((t-K.BOOM)*9))*22:0;
  scene(t,{on:1,boom:boom,flash:boom>0&&boom<1?(1-boom)*.45:0,bale:180,noGuy:ng,cow:{lid:t>=K.CHEW?lerp(.35,.55,seg(t,K.CHEW,.6))+(BL(t,0)?.4:0):.35,lx:t>=K.CHEW?-.8:-.6,ly:.1},guy:()=>{
   if(cheer){gamer(175,1175-j,t,{mouth:'cheer',lid:.6,brow:-.6,L:[-150,-300],R:[150,-300]});pad(175-150*S,1175-j-300*S,.4)}else playing(t)}})}
 else if(t<K.MUNCH){ // SILENCE: two calves sneak in
  const a=eo(seg(t,K.SIL+.05,.6)),b=eo(seg(t,K.SIL+.25,.6)),look=t>=7.85;cam(lerp(1.45,1.5,seg(t,K.SIL,1.1)),275,1080);
  scene(t,{on:1,bale:180,calves:[{x:lerp(-220,30,a),y:1238,s:.78,dir:1,hop:a<1?Math.abs(Math.sin(t*10))*9:0,lx:look?.6:1,ly:look?.7:0},{x:lerp(860,500,b),y:1221,s:.78,dir:-1,hop:b<1?Math.abs(Math.sin(t*10+1))*9:0,lx:look?1:.6,ly:look?-.5:0}],guy:()=>playing(t)})}
 else if(t<K.BUMP){ // they eat his seat
  const eat=seg(t,8.45,1.15),w=lerp(180,110,eat),drop=eo(seg(t,K.DROP,.25)),wob=t<K.DROP?Math.sin(t*16)*.06*eat:0,fly=seg(t,K.DROP,.6),g=t<K.DROP;
  cam(1.5*punch(t,K.MUNCH,.18,.05)*punch(t,K.DROP,.2,.08),275,1080);
  scene(t,{on:1,bale:g?w:lerp(110,80,drop),baleY:g?lerp(1185,1240,eat):1262,calves:[{x:30,y:1238,s:.78,dir:1,chew:1,hay:1,hr:Math.sin(t*14)*.04},{x:500,y:1221,s:.78,dir:-1,lx:1,ly:-.6,hr:.05}],
   guy:()=>{const yy=g?lerp(1175,1232,eat):1240-(drop<1?Math.sin(drop*Math.PI)*20:0);gamer(175,yy,t,{rot:wob,mouth:eat>.3?'gasp':'grin',wide:eat>.3,brow:eat>.3?1:.4,lx:eat>.3?-.5:1,ly:eat>.3?.8:0,L:g?[-30,-96]:[-140,-200],R:g?[30,-96]:[140,-200]});
    if(g)pad(175,yy-100*S,0);else pad(175+lerp(60,200,fly),yy-160*S-Math.sin(fly*Math.PI)*200,fly*8)}})}
 else if(t<K.QUOTE){ // a calf bumps the crate: the picture slides off Bella. He catches the projector
  const bump=seg(t,K.BUMP+.15,.25),tilt=t<K.CATCH?eo(bump):1-eio(seg(t,K.CATCH+.35,.45)),reach=eio(seg(t,11.2,.45)),got=t>=K.CATCH;
  cam(lerp(1.32,1.38,seg(t,K.BUMP,2))*punch(t,K.BUMP+.15,.2,.07)*punch(t,K.CATCH,.16,.05),400,1050);
  scene(t,{on:1,off:tilt,prot:tilt*-.55,bale:80,baleY:1262,cow:{lid:.45,lx:-.8},calves:[{x:lerp(500,440,eo(seg(t,K.BUMP,.2))),y:1221,s:.78,dir:-1,hop:Math.abs(Math.sin(t*9))*14,lx:1},{x:30,y:1238,s:.78,dir:1,chew:1,hay:1}],
   guy:()=>{gamer(lerp(175,235,reach),1240,t,{rot:lerp(0,.16,reach),mouth:got?(t>=K.CATCH+.5?'grin':'yell'):'gasp',wide:!got||t<K.CATCH+.5,brow:1,lx:1,ly:got?-.2:-.6,L:[lerp(-60,40,reach),lerp(-150,-70,reach)],R:[lerp(60,105,reach),lerp(-150,-60,reach)]})}})}
 else if(t<K.CARD){ // "Better composure than most online players!"
  const k=eio(seg(t,14.7,.7));cam(lerp(1.45,1.15,k)*punch(t,K.QUOTE,.18,.05),lerp(330,520,k),lerp(1035,1010,k));
  scene(t,{on:1,bale:80,baleY:1262,cow:{lid:.5+(BL(t,.4)?.4:0),lx:-.9},calves:[{x:95,y:1241,s:.85,dir:1,lie:1,sleep:1},{x:500,y:1224,s:.85,dir:-1,lie:1,sleep:1}],
   guy:()=>{gamer(205,1240,t,{mouth:mouthAt(t,'b','grin'),brow:-.3,lid:BL(t,.6),lx:1,ly:-.3,hr:.06,L:[-60,-120],R:[170,-160]})}})}
 else card2(t);
 if(t<K.CARD)grain(t);
 x.restore()}
window.DUR=K.DUR;window.SC=[[0,.85],[.85,.65],[1.5,.65],[2.15,1.55],[3.7,.9],[4.6,1.0],[5.6,.55],[6.15,1.0],[7.15,1.15],[8.3,2.45],[10.75,2.15],[12.9,2.55],[15.45,1.75]];
</script>
