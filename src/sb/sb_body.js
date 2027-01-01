// ---------- kitchen ----------
function kitchen(t){const g=x.createLinearGradient(0,200,0,1330);g.addColorStop(0,'#7cc8bc');g.addColorStop(1,'#5aa89e');x.fillStyle=g;x.fillRect(-700,-700,2500,2100);
 x.strokeStyle='rgba(255,255,255,.12)';x.lineWidth=3;for(let i=-8;i<22;i++){x.beginPath();x.moveTo(i*80,-700);x.lineTo(i*80,1330);x.stroke()}for(let j=-9;j<17;j++){x.beginPath();x.moveTo(-700,j*80);x.lineTo(1800,j*80);x.stroke()}
 rr(440,430,200,220,10,'#f4ead8',N,9);x.save();x.beginPath();x.rect(452,442,176,196);x.clip();x.fillStyle='#8fd3ff';x.fillRect(452,442,176,196);x.fillStyle='#fff3b0';x.beginPath();x.arc(590,480,22,0,7);x.fill();x.fillStyle='#5a9ad0';for(let i=0;i<5;i++)x.fillRect(452+i*36,560+(i%3)*16,28,90);x.restore();x.fillStyle='#f4ead8';x.fillRect(536,442,8,196);
 for(const cx0 of[120,720]){rr(cx0,400,240,230,10,'#f4ead8',N,9);x.strokeStyle=N;x.lineWidth=6;x.beginPath();x.moveTo(cx0+120,400);x.lineTo(cx0+120,630);x.stroke();x.fillStyle='#c8a060';x.fillRect(cx0+100,500,8,40);x.fillRect(cx0+132,500,8,40)}
 rr(40,1000,1000,330,8,'#c8925a',N,9);for(let i=0;i<5;i++){rr(60+i*196,1040,176,260,8,'rgba(0,0,0,.08)');x.fillStyle='#f4ead8';x.fillRect(60+i*196+78,1060,20,8)}rr(20,975,1040,40,8,'#eee6d8',N,9);
 rr(470,960,140,24,6,'#b8c4cc',N,6);x.strokeStyle=N;x.lineWidth=8;x.beginPath();x.moveTo(540,960);x.lineTo(540,900);x.lineTo(575,900);x.stroke();
 rr(170,905,70,72,14,'#e8333f',N,7);rr(188,893,34,14,5,'#c02030',N,5);
 const f=x.createLinearGradient(0,1330,0,1900);f.addColorStop(0,'#e8e0d0');f.addColorStop(1,'#b8ac98');x.fillStyle=f;x.fillRect(-700,1330,2500,800);x.fillStyle='rgba(0,0,0,.08)';for(let i=-8;i<22;i++)for(let j=0;j<8;j++)if((i+j)%2)x.fillRect(i*80,1330+j*80,80,80);x.lineWidth=10;x.strokeStyle=N;x.beginPath();x.moveTo(-700,1330);x.lineTo(1800,1330);x.stroke()}
function kitLights(){LIGHTS=[[540,540,620,'rgba(255,240,200,.38)'],[540,300,700,'rgba(255,230,190,.25)']]}
function grayAll(a){x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='saturation';x.fillStyle='rgba(128,128,128,'+a+')';x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over';const v=x.createRadialGradient(540,900,300,540,900,1100);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,'+(.55*a)+')');x.fillStyle=v;x.fillRect(0,0,W,H);x.restore()}
function flash(t,t0){const k=seg(t,t0,.18);if(k>0&&k<1){x.save();x.setTransform(1,0,0,1,0,0);x.fillStyle='rgba(255,255,255,'+(1-k)*.85+')';x.fillRect(0,0,W,H);x.restore()}}
// ---------- film ----------
function main(t){x.save();
 if(t>=K.CARD){card2(t);x.restore();return}
 const fit=(x0,x1,y0,y1,f)=>{const zz=f*Math.min(780/(x1-x0),1040/(y1-y0));return[zz,(x0+x1)/2,(y0+y1)/2+140/zz]};
 const HOOK=fit(470,650,760,1335,.85),TVF=fit(948,1162,748,940,.9),BURST=[1.25,385,1042+140/1.25],TWO=[1.6,470,1047+140/1.6],KIT=fit(300,780,744,1340,.85),KIT2=[1.46,540,1042+140/1.46];
 const mix=(A,B,k)=>[lerp(A[0],B[0],k),lerp(A[1],B[1],k),lerp(A[2],B[2],k)];
 let F,mode;
 if(t<K.TVCU){mode='hook';F=[...HOOK];F[0]*=punch(t,0,.22,.07)*punch(t,.15,.16,.05)}
 else if(t<K.BURST){mode='tv';F=[...TVF];F[0]*=lerp(1,1.05,seg(t,K.TVCU,1.8))*punch(t,K.TVCU,.18,.05)}
 else if(t<K.SNAP){mode='burst';F=mix(BURST,TWO,eio(seg(t,3.25,.4)));F[0]*=punch(t,K.BURST,.2,.08)}
 else if(t<K.LEAVE){mode='snap';F=[...TWO];F[0]*=punch(t,K.SNAP,.2,.08)}
 else if(t<K.TEXT){mode='leave';F=mix(TWO,BURST,eio(seg(t,K.LEAVE,.3)));F[0]*=punch(t,6.85,.2,.06)}
 else if(t<K.KITCH){mode='text';F=mix(BURST,TWO,eio(seg(t,K.TEXT,.3)));F[0]*=lerp(1,1.04,seg(t,K.TEXT,.75))}
 else if(t<K.FRIENDS){mode='kit';F=mix(KIT,KIT2,eio(seg(t,K.SIL,.95)));F[0]*=punch(t,K.KITCH,.18,.05)}
 else if(t<K.FLASH){mode='friends';F=[...KIT2];F[0]*=punch(t,K.FRIENDS,.18,.07)}
 else if(t<K.PLENTY){mode='flash';F=[...KIT2];F[0]*=punch(t,12.35,.2,.08)}
 else{mode='plenty';F=[...KIT2];F[0]*=punch(t,K.PLENTY,.2,.07)}
 cam(F[0],F[1],F[2]);
 if(mode=='hook'||mode=='tv'||mode=='burst'||mode=='snap'||mode=='leave'||mode=='text'){
  const doorOpen=mode=='burst'?.75*eo(seg(t,K.BURST,.15)):mode=='snap'?.75:null;
  home(t,{door:mode=='leave'?null:(doorOpen==null?0:doorOpen)});homeLights();if(mode=='hook')LIGHTS.push([TVX-60,860,760,'rgba(255,70,70,'+(.5*Math.abs(Math.sin(t*9)))+')']);LIGHTS.push([560,SIT-200,260,'rgba(160,220,255,'+(mode=='burst'||mode=='snap'?.25:0)+')']);
  gameTV(TVX,TVY,TVW,TVH,TVS,t,{fall:eo(seg(t,0,.35)),burst:seg(t,.1,2.3),gray:seg(t,1.7,.8)*.9});
  if(mode=='tv'){grain(t);x.restore();return}
  lit(()=>{sofaB();const mash=Math.sin(t*30)*4;
   if(mode=='hook'){const j=eo(seg(t,.12,.18));pA(560,SIT,t,{stand:0,rot:lerp(.08,-.12,j),mouth:j>.3?'gasp':'o',wide:1,brow:-1,lx:1,ly:-.1,L:[-30,-110-j*40],R:[30,-110-j*40]});pad(560+lerp(0,-10,j),SIT-100*S-j*36,0)}
   else{ // P on the right seat
    let po;
    if(mode=='burst')po=t<3.4?{mouth:'gasp',wide:1,brow:-1,lx:1,rot:-.08}:{mouth:'flat',brow:.7,lid:.35,lx:-1,rot:0};
    else if(mode=='snap')po={mouth:mouthAt(t,'f','flat'),brow:1,lid:0,lx:-1,rot:-.1*eo(seg(t,K.SNAP,.2)),L:[-150,-250],R:[30,-96]};
    else if(mode=='leave')po={mouth:'o',brow:-.6,lx:-1,rot:0};
    else po={mouth:'sad',brow:-1,lx:0,ly:.35,rot:.04,L:[-24,-128+Math.sin(t*26)*5],R:[24,-128-Math.sin(t*26)*5]};
    pA(560,SIT,t,{stand:0,L:[-30,-96],R:[30,-96],...po});
    if(mode=='text')phone(560,SIT-130*S,1,1,0);else if(!(mode=='snap'))pad(560,SIT-100*S+mash*.2,0);else pad(587,SIT-96*S,.3);
    // the sister
    if(mode=='burst'){const run=seg(t,2.92,.42),hop=seg(t,3.3,.25),sat=hop>=1;
     if(!sat){const sx0=lerp(200,330,eio(run))+hop*50,yy=lerp(FY,SIT,hop)-Math.sin(hop*Math.PI)*110-Math.abs(Math.sin(t*16))*14*(1-hop);sB(sx0,yy,t,{stand:hop<.6?1:0,mouth:'grin',lid:.2,brow:-.8,lx:1,L:[-70,-160],R:[120,-300]});phone(sx0+120*S,yy-300*S,1,1,.2)}
     else{const lean=eo(seg(t,3.55,.25));sB(380,SIT,t,{stand:0,mouth:'grin',brow:-.8,lx:1,ly:.05,rot:.08*lean,L:[-30,-110],R:[lerp(60,100,lean),-205]});phone(380+lerp(60,100,lean)*S,SIT-225*S,1,1,.3)}}
    else if(mode=='snap'){const drop=eo(seg(t,4.85,.25));sB(380,SIT,t,{stand:0,mouth:drop>.5?'sad':'grin',wide:drop>.5,brow:lerp(-.8,-1,drop),lx:1,rot:lerp(.08,-.1,drop),L:[-30,-110],R:[lerp(100,60,drop),lerp(-205,-140,drop)]});phone(380+lerp(100,60,drop)*S,SIT-lerp(225,160,drop)*S,1,lerp(1,.5,drop),.3)}
    else if(mode=='leave'){const up=eo(seg(t,K.LEAVE,.15)),go=eio(seg(t,6.48,.3)),gone=eio(seg(t,6.72,.15));
     if(gone<1){const sx0=lerp(380,200,go),yy=lerp(SIT,FY,up)-go*40;sB(sx0,yy,t,{stand:up>.5?1:0,s:S*(1-gone*.25),mouth:'sad',brow:1,lid:.5,lx:-1,ly:-.3,L:[50,-200],R:[-50,-200]});x.save();x.beginPath();x.rect(104,604,192,722);x.clip();x.fillStyle='rgba(26,18,38,'+(gone*.9)+')';x.fillRect(0,0,400,1400);x.restore()}
     doorLeaf(.75*(1-eio(seg(t,6.72,.13))))}}
   sofaF()},.08);
 }else{ // kitchen
  kitchen(t);kitLights();
  lit(()=>{
   let po,so;
   if(mode=='kit'){const turn=eio(seg(t,K.SIL+.1,.8));po={mouth:'sad',brow:-1,lx:1,rot:.05*Math.sin(t*9),L:[-14,-178+Math.sin(t*18)*8],R:[14,-178+Math.sin(t*18)*8]};so={mouth:'flat',brow:lerp(-.2,.8,turn),lid:lerp(.55,.45,turn),lx:lerp(1,-1,turn),ly:lerp(-.35,0,turn),L:[55,-200],R:[-55,-200]}}
   else if(mode=='friends'){po={mouth:'o',wide:1,brow:-1,lx:1,rot:.1*eo(seg(t,K.FRIENDS,.2)),L:[-60,-150],R:[60,-150]};so={mouth:mouthAt(t,'g','flat'),brow:1,lx:-1,rot:-.06,L:[-175+Math.abs(Math.sin(t*10))*25,-195],R:[70,-120]}}
   else if(mode=='flash'){const yell=t>=12.3&&t<12.95;po={mouth:'sad',brow:-1,lx:1,ly:.1,L:[-40,-130],R:[40,-130]};so=t<12.3?{mouth:'flat',brow:1,lid:.3,lx:-1,rot:.04*Math.sin(t*12),L:[-60,-140],R:[60,-140]}:yell?{mouth:mouthAt(t,'g','yell'),brow:1,lx:-1,rot:-.08,L:[-90,-310],R:[90,-310]}:{mouth:'flat',brow:.3,lid:1,lx:1,ly:-.4,rot:.05*Math.sin((t-12.95)*10),L:[55,-200],R:[-55,-200]}}
   else{po={mouth:'flat',brow:-.5,lid:.42,lx:0,ly:0,rot:.05*eo(seg(t,K.PLENTY+.2,.3)),L:[-95,-120],R:[95,-120]};so={mouth:'gasp',wide:1,brow:-1,lx:-1,L:[-40,-220],R:[40,-220]}}
   const px0=mode=='kit'?lerp(400,430,eio(seg(t,K.KITCH,.5))):mode=='friends'?lerp(430,405,eo(seg(t,K.FRIENDS,.25))):400,sx0=mode=='friends'?lerp(680,650,eo(seg(t,K.FRIENDS,.25))):680;pA(px0,FY,t,{stand:1,...po});sB(sx0,FY,t,{stand:1,...so})},.06);
  if(mode=='flash')grayAll(1);
  flash(t,K.FLASH);flash(t,K.PLENTY);
 }
 flash(t,K.KITCH-.02);
 grain(t);x.restore()}
window.DUR=K.DUR;window.SC=[[0,1],[1,1.8],[2.8,1.75],[4.55,1.8],[6.36,.64],[7,.75],[7.75,1.7],[9.45,1.7],[11.15,2.9],[14.05,1.45],[15.5,2.1]];
</script>
