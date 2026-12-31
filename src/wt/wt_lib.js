const BL=(t,off)=>(((t+off)%3.1)<.11?1:0);
const SIT=1150;
function headT(X,Yy,s,o,fn){x.save();x.translate(X,Yy);x.rotate(o.rot||0);x.scale(s*(o.sx||1),s*(o.sy||1));x.translate(o.hx||0,-282+(o.hy||0));x.rotate(o.hr||0);fn();x.restore()}
function bodyT(X,Yy,s,o,fn){x.save();x.translate(X,Yy);x.rotate(o.rot||0);x.scale(s*(o.sx||1),s*(o.sy||1));x.lineJoin=x.lineCap='round';fn();x.restore()}
function handW(X,Yy,s,o,h){const r=o.rot||0,c=Math.cos(r),n=Math.sin(r);return[X+(h[0]*c-h[1]*n)*s,Yy+(h[0]*n+h[1]*c)*s]}
function mHair(X,Yy,s,o,col){headT(X,Yy,s,o,()=>{x.fillStyle=col;x.strokeStyle=N;x.lineWidth=9;x.lineJoin='round';x.beginPath();x.moveTo(-82,-14);x.quadraticCurveTo(-92,-112,0,-110);x.quadraticCurveTo(92,-112,82,-14);x.quadraticCurveTo(70,-58,30,-62);x.quadraticCurveTo(-10,-48,-40,-64);x.quadraticCurveTo(-70,-56,-82,-14);x.closePath();x.fill();x.stroke();
 x.fillStyle='rgba(255,120,140,.28)';for(const d of[-1,1]){x.beginPath();x.ellipse(d*50,26,16,10,0,0,7);x.fill()}})}
// the gamer (red hoodie)
function fHair(X,Yy,s,o,back){headT(X,Yy,s,o,()=>{x.fillStyle=o.hc||'#2a1a18';x.strokeStyle=N;x.lineWidth=9;x.lineJoin='round';x.lineCap='round';
 if(back){x.beginPath();x.roundRect(-98,-70,196,236,64);x.fill();x.stroke();return}
 x.beginPath();x.moveTo(-78,-6);x.quadraticCurveTo(-88,-106,0,-102);x.quadraticCurveTo(88,-106,78,-6);x.quadraticCurveTo(52,-60,12,-52);x.quadraticCurveTo(-42,-50,-78,-6);x.closePath();x.fill();x.stroke();
 if(!(o.lid>.3)){const ew=o.wide?21:16,ey=ew*(o.wide?1.12:1);x.strokeStyle=N;x.lineWidth=5;for(const d of[-1,1])for(const a of[.55,.85]){const px=d*28+d*ew*Math.cos(a),py=-6-ey*Math.sin(a);x.beginPath();x.moveTo(px,py);x.lineTo(px+d*11,py-9);x.stroke()}}})}
function woman(kind,X,Yy,t,o={}){const s=o.s||S;fHair(X,Yy,s,o,1);guy(kind,X,Yy,s,t,{beard:0,...o});if(o.stand)bodyT(X,Yy,s,o,()=>{x.beginPath();x.moveTo(-60,-14);x.lineTo(60,-14);x.quadraticCurveTo(76,80,100,150);x.lineTo(-100,150);x.quadraticCurveTo(-76,80,-60,-14);x.closePath();x.fillStyle=LOOKS[kind].sh;x.fill();x.lineWidth=9;x.strokeStyle=N;x.stroke()});fHair(X,Yy,s,o,0)}
function sideTV(X,Y,w,h,sk,t,mode,k,badge){x.save();x.translate(X,Y);x.transform(1,sk,0,1,0,0);rr(-14,-14,w+28,h+28,14,'#0a0814',N,10);
 x.save();x.beginPath();x.roundRect(0,0,w,h,8);x.clip();
 if(mode=='game'){hd(t,0,0,w,h);if(badge){rr(6,6,w*.42,h*.3,10,'rgba(10,8,20,.75)');avatar(6+h*.15,6+h*.15,h*.12,t,'her');x.fillStyle='rgba(255,255,255,.8)';x.fillRect(6+h*.32,6+h*.1,w*.18,7);x.fillRect(6+h*.32,6+h*.18,w*.12,6)}}
 else if(mode=='dying'){hd(t,0,0,w,h);x.fillStyle='#000';const c=eio(k);x.fillRect(0,0,w,h*c*.5);x.fillRect(0,h-h*c*.5,w,h*c*.5);if(c>.85){x.fillRect(0,0,w,h);x.fillStyle='#fff';const lw=w*(1-(c-.85)/.15);x.fillRect(w/2-lw/2,h/2-3,lw,6)}}
 else{x.fillStyle='#05040a';x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.05)';x.beginPath();x.moveTo(20,0);x.lineTo(70,0);x.lineTo(30,h);x.lineTo(-20,h);x.fill()}
 x.restore();rr(w/2-40,h+14,80,60,8,'#2a2a3a',N,8);x.restore()}
// ---------- sets ----------
const LC=document.createElement('canvas');LC.width=W;LC.height=H;const LX=LC.getContext('2d');
let LIGHTS=[];
function lit(fn,dark=.42){const M=x,T=M.getTransform();LX.setTransform(1,0,0,1,0,0);LX.globalCompositeOperation='source-over';LX.globalAlpha=1;LX.clearRect(0,0,W,H);LX.setTransform(T);x=LX;try{fn()}finally{x=M}
 LX.save();LX.setTransform(1,0,0,1,0,0);LX.globalCompositeOperation='source-atop';LX.fillStyle='rgba(14,6,34,'+dark+')';LX.fillRect(0,0,W,H);
 for(const L of LIGHTS){const p=T.transformPoint(new DOMPoint(L[0],L[1])),r=L[2]*T.a;const g=LX.createRadialGradient(p.x,p.y,0,p.x,p.y,r);g.addColorStop(0,L[3]);g.addColorStop(1,'rgba(0,0,0,0)');LX.fillStyle=g;LX.fillRect(0,0,W,H)}
 LX.restore();M.save();M.setTransform(1,0,0,1,0,0);M.drawImage(LC,0,0);M.restore()}
function grain(t){const n=Math.floor(t*30)%4;x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=.06;x.drawImage(GR,-(n*37)%200,-(n*71)%200);x.globalAlpha=1;const v=x.createRadialGradient(540,900,500,540,900,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.45)');x.fillStyle=v;x.fillRect(0,0,W,H);x.restore()}
const GR=document.createElement('canvas');GR.width=1300;GR.height=2150;{const g=GR.getContext('2d'),id=g.createImageData(1300,2150);let sd=7;for(let i=0;i<id.data.length;i+=4){sd=(sd*16807)%2147483647;const v=sd%255;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255}g.putImageData(id,0,0)}
