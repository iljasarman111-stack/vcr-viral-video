exec(open('/root/.claude/skills/synced/12ee042d-f3cb-47cb-ab39-71dd7217cfb7_b51bc42c-bb44-4355-9218-b445d671ec60/vcr-viral/examples/sound_sketch.py').read().split('# ----------------------------------------------------------------')[0].replace('D=21','D=15').replace('SR=44100','SR=48000'))
def sq(m,d,duty=.5):t=T(d);f=mf(m);return flt(((t*f)%1<duty)*2.-1,5200)*env(t,d,.004,.03)*.5
def chip(a,b,g=.5,siren=0):
    MEL=[72,76,79,84,79,76,74,77,81,77,74,71,72,76,79,83];BAS=[48,48,55,55,53,53,55,55]
    t=a;i=0
    while t<b-.01:
        add(sq(MEL[i%16],.11,.25),t,.22*g);
        if i%2==0:add(sq(BAS[(i//2)%8]-12,.22,.5),t,.2*g)
        if i%4==0:add(noise(.05,2000,9000,40),t,.12*g)
        t+=.125;i+=1
    if siren:
        t=a
        while t<b-.01:add(sq(88,.24,.5),t,.08*g);add(sq(83,.24,.5),t+.25,.08*g);t+=.5
def groove(a,b,g=.5,base=48,sp=.2):
    t=a;i=0;BL=[0,0,7,0,5,0,3,5]
    while t<b-.01:
        add(bs(base+BL[i%8],.18),t,.28*g)
        if i%2==0:add(shk(),t,.08*g)
        if i%4==2:add(noise(.08,1500,8000,30),t,.14*g)
        if i%8==0:add(key(base+24,.3),t,.1*g)
        t+=sp;i+=1
whoosh=lambda t,g=.4:add(noise(.25,400,6000,8),t,g)
exec(open('/home/claude/work/sting.py').read())

def chime(t0,ns,g=.15,dt=.05):
    for i,n in enumerate(ns):add(key(n,.25),t0+i*dt,g)
def ring(t0,d,g=.12):
    k=0
    while k<d:add(key(96,.05),t0+k,g);add(key(91,.05),t0+k+.06,g);k+=.16
# HOOK: night, he plays, she is hypnotised by the screen
add(boom(),0,.4);chip(0,2.6,.18);groove(0,2.6,.55,45,.2);add(choir(1.2,[57,61,64,69]),.05,.08)
whoosh(1.28,.3);add(boom(),1.3,.3);add(choir(1.2,[58,62,65,70]),1.35,.08)
# NEXT MORNING: soft morning, then the frozen pillow
whoosh(2.6,.35);add(boom(),2.63,.35);chime(2.75,[72,76,79],.06,.08);groove(2.65,4.4,.45,48,.24)
add(boom(),3.42,.35);chime(3.45,[96,100,103,108],.09,.04);add(noise(.5,5000,12000,6),3.42,.08)
for k in range(5):add(sq(91+(k%2)*3,.04,.4),3.7+k*.05,.03)
# DAWN: she is still playing, buttons clicking like crazy
whoosh(4.41,.35);add(boom(),4.44,.5);groove(4.45,5.94,.8,50,.18)
for k in range(12):add(noise(.02,2000,8000,90),4.5+k*.12,.08)
add(boom(),5.2,.35);add(choir(.6,[50,53,57]),5.22,.08)
# SILENCE 5.95-6.86
# TWIST: the game. Cars fly past, she waits; the light turns green; manatee!
add(boom(),6.86,.6);add(noise(.12,300,9000,25),6.86,.25);groove(6.88,9.2,.85,52,.17)
for k in range(5):add(noise(.3,300,4000,10),6.95+k*.13,.2)
chime(7.55,[84,88],.12,.06)
for k in range(4):add(key(72+(k%2)*5,.06),7.65+k*.12,.06)
whoosh(8.13,.35);add(boom(),8.16,.4);add(noise(.8,200,1200,3),8.17,.12)
add(noise(.35,300,6000,10),8.55,.3);add(boom(),8.56,.5);add(choir(.9,[64,68,71,76]),8.58,.16);chime(8.6,[84,88,91,96],.12,.06)
# SHE CHEERS on the couch
add(boom(),9.21,.45);chime(9.23,[88,91,96],.1,.05);add(choir(.5,[64,68,71]),9.22,.12)
# REACTION: tension, he is scared of her
add(boom(),9.7,.4);groove(9.72,11.66,.6,40,.22)
for k,n in enumerate([64,63,62,61]):add(key(n,.2),9.8+k*.45,.07)
add(boom(),10.7,.35)
# subscribe card
whoosh(11.66,.4);add(boom(),11.71,.45);sting(11.71,.34);groove(11.73,13.0,.85,55,.15);add(noise(.04,2000,8000,80),12.22,.3);add(key(76,.08),12.22,.2)
chime(12.27,[96,100,96,100],.15,.09);chime(12.69,[96,100],.1,.09);add(choir(.8,[64,67,71,76]),12.24,.14)

from scipy.io import wavfile
_,v=wavfile.read('voice_wf.wav');v=v.astype(float)/32767;v=np.pad(v,(0,max(0,N-len(v))))[:N]
env2=np.convolve((np.abs(v)>.01).astype(float),np.ones(int(.25*SR))/int(.25*SR),'same');duck=1-0.86*np.clip(env2*3,0,1)
mus=np.stack([L,R],1);mus/=np.abs(mus).max();mus*=.48*duck[:,None]
g=np.ones(N);a,b=int(5.97*SR),int(6.84*SR);f=int(.04*SR);g[a-f:a]=np.linspace(1,0,f);g[a:b]=0;mus*=g[:,None]
m=mus+v[:,None]*1.0;m=m[:int(13.0*SR)];m[-int(.12*SR):]*=np.linspace(1,0,int(.12*SR))[:,None];m/=np.abs(m).max()*1.1;wavfile.write('wf.wav',SR,(m*32767).astype(np.int16))
