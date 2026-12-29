function lerpC(a,b,k){const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=p(a),B=p(b);return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')+')'}
function skywin(X,Y0,w,h,p){const day=Math.max(0,Math.cos(p*Math.PI*2)),c1=day>.4?lerpC('#ff8fa8','#7ec8ff',cl((day-.4)/.6)):lerpC('#1d1640','#ff8fa8',cl(day/.4)),c2=day>.4?lerpC('#ffc06a','#c8ecff',cl((day-.4)/.6)):lerpC('#3a2a6a','#ffc06a',cl(day/.4));
 rr(X,Y0,w,h,14,'#8a5530',N,10);const g=x.createLinearGradient(0,Y0,0,Y0+h);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.fillRect(X+14,Y0+14,w-28,h-28);
 x.save();x.beginPath();x.rect(X+14,Y0+14,w-28,h-28);x.clip();const a=p*Math.PI*2,cx=X+w/2+Math.sin(a)*w*.32,cy=Y0+h*.75-Math.cos(a)*h*.45;
 if(day>.05){x.fillStyle='#ffe07a';x.beginPath();x.arc(cx,cy,26,0,7);x.fill()}else{const b=a+Math.PI,mx=X+w/2+Math.sin(b)*w*.32,my=Y0+h*.75-Math.cos(b)*h*.45;x.fillStyle='#f2f0ff';x.beginPath();x.arc(mx,my,22,0,7);x.fill();x.fillStyle='#fff';for(let i=0;i<6;i++)x.fillRect(X+30+(i*53)%(w-60),Y0+30+(i*37)%(h*.4),4,4)}
 x.fillStyle='#3a2a5a';for(const[a2,b2,c2]of[[0,.18,.62],[.2,.16,.5],[.38,.2,.66],[.6,.14,.55],[.76,.2,.6]])x.fillRect(X+14+a2*(w-28),Y0+14+c2*(h-28),b2*(w-28),(h-28)*(1-c2));x.restore();
 x.lineWidth=10;x.strokeStyle='#8a5530';x.beginPath();x.moveTo(X+w/2,Y0+14);x.lineTo(X+w/2,Y0+h-14);x.stroke()}
function bellI(s){x.save();x.scale(s,s);x.beginPath();x.moveTo(-46,34);x.quadraticCurveTo(-42,-48,0,-54);x.quadraticCurveTo(42,-48,46,34);x.lineTo(58,48);x.lineTo(-58,48);x.closePath();x.fillStyle='#fff';x.fill();x.lineWidth=9;x.strokeStyle=N;x.stroke();x.beginPath();x.arc(0,60,13,0,7);x.fill();x.stroke();x.beginPath();x.arc(0,-60,9,0,7);x.fill();x.stroke();x.restore()}
function glove(X,Y0,s){x.save();x.translate(X,Y0);x.rotate(-.45);x.scale(s,s);rr(-14,0,28,86,14,'#fff',N,8);rr(-40,60,80,92,30,'#fff',N,8);x.strokeStyle=N;x.lineWidth=6;for(const a of[-18,2,22]){x.beginPath();x.moveTo(a,66);x.lineTo(a,92);x.stroke()}rr(-34,140,68,40,10,'#3a8bff',N,8);x.restore()}
function card2(t){const u=t-K.CARD,tp=K.TAP-K.CARD,pressed=u>tp,pr=Math.sin(seg(u,tp,.16)*Math.PI),iris=eo(seg(u,0,.3));
 const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#4a2a8a');g.addColorStop(.55,'#ff6fa0');g.addColorStop(1,'#ffc06a');x.fillStyle=g;x.fillRect(0,0,1080,1920);
 x.save();x.translate(540,820);x.rotate(t*.35);x.fillStyle='rgba(255,255,255,.09)';for(let i=0;i<12;i++){x.rotate(Math.PI/6);x.beginPath();x.moveTo(0,0);x.lineTo(1100,-150);x.lineTo(1100,150);x.closePath();x.fill()}x.restore();
 const pop=back(seg(u,.05,.35));x.save();x.translate(540,820);x.scale(pop,pop);x.rotate(pressed?Math.sin((u-tp)*14)*Math.exp(-(u-tp)*4)*.06:0);
 x.beginPath();x.arc(0,0,238,0,7);const rg=x.createLinearGradient(0,-238,0,238);rg.addColorStop(0,'#ffd34a');rg.addColorStop(1,'#ff5f7a');x.fillStyle=rg;x.fill();x.lineWidth=12;x.strokeStyle=N;x.stroke();
 x.beginPath();x.arc(0,0,198,0,7);x.fillStyle='#ffe2c0';x.fill();x.save();x.clip();guy('fan',0,335,1.15,t,{stand:1,mouth:pressed?'grin':'smile',brow:-1,lid:(u>1.9&&u<2.05)?1:0,L:[-60,-150],R:[60,-150]});x.restore();
 x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.arc(0,0,198,0,7);x.stroke();x.restore();
 const bp=back(seg(u,.2,.35)),sc=bp*(1-pr*.1);x.save();x.translate(470,1185);x.scale(sc,sc);rr(-200,-60,400,120,60,pressed?'#3a3a4a':'#e8333f',N,10);x.fillStyle='rgba(255,255,255,.22)';x.beginPath();x.ellipse(-80,-30,90,14,0,0,7);x.fill();
 if(pressed){const k=eo(seg(u,tp+.02,.2));x.strokeStyle='#fff';x.lineWidth=18;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(-44,2);x.lineTo(-44+30*Math.min(1,k*2),2+30*Math.min(1,k*2));if(k>.5)x.lineTo(-14+66*(k-.5)*2,32-66*(k-.5)*2);x.stroke()}x.restore();
 const rb=pressed?Math.sin((u-tp)*32)*Math.exp(-(u-tp)*2.6)*.55:0;x.save();x.translate(790,1185);x.scale(bp,bp);x.rotate(rb);bellI(.95);x.restore();
 if(pressed&&u-tp<1.2){x.strokeStyle='#fff';x.lineWidth=8;x.lineCap='round';const q=(u-tp)%.4/.4;x.globalAlpha=1-q;for(const d of[-1,1]){x.beginPath();x.arc(790,1180,80+q*40,d>0?-.6:Math.PI-.4,d>0?.4:Math.PI+.6);x.stroke()}x.globalAlpha=1}
 if(pressed){for(let i=0;i<4;i++)twinkle(330+i*120,1060+(i%2)*260,seg(u,tp+i*.08,.45))}
 const hk=eo(seg(u,tp-.3,.27)),hx=lerp(1000,492,hk),hy=lerp(1600,1196,hk)+pr*16,out=eo(seg(u,tp+.3,.45));if(u>tp-.32&&out<1)glove(hx+out*480,hy+out*460,1.05);
 if(iris<1){const r=1300*iris;x.fillStyle='#120728';x.beginPath();x.rect(0,0,1080,1920);x.moveTo(540+r,860);x.arc(540,860,r,0,Math.PI*2);x.fill('evenodd')}}
function sweat(X,Y0,t){const k=(t*1.6)%1;x.save();x.globalAlpha=1-k;x.translate(X,Y0+k*40);x.beginPath();x.moveTo(0,-16);x.quadraticCurveTo(12,4,0,10);x.quadraticCurveTo(-12,4,0,-16);x.fillStyle='#8fdcff';x.fill();x.lineWidth=3;x.strokeStyle=N;x.stroke();x.restore()}
