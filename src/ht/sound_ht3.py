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
# HOOK: suitcase wheels, door, his cheerful exit
add(boom(),0,.4);whoosh(0,.28);groove(0,2.75,.8,52,.15)
for k in range(8):add(noise(.03,600,3000,90),.4+k*.18,.07)
# alone: whoosh, street
whoosh(2.75,.3);groove(2.77,3.3,.75,52,.15)
# she thought: suspicious sting
add(boom(),3.3,.4);groove(3.32,5.12,.6,47,.2);add(key(70,.12),3.7,.1);add(key(66,.12),3.86,.1);add(sq(50,.3,.5),4.6,.18);add(sq(49,.4,.5),4.85,.18)
# silence 5.14-6.0 (corridor)
# the real reason? door creak
add(noise(.9,200,1500,3),6.05,.18);groove(6.4,7.1,.55,47,.2)
# seven days of GTA 6: game sounds, boxes stacking, phone rings and gets thrown
add(boom(),7.12,.6);whoosh(7.13,.25);groove(7.15,10.0,1.0,55,.15)
for i in range(7):add(noise(.04,300,2500,60),7.35+i*.23,.16);add(key(72+i*2,.08),7.35+i*.23,.07)
ring(8.83,.36,.1);whoosh(9.13,.35);add(noise(.06,400,4000,40),9.55,.2);chime(9.5,[84,88,91],.12,.06)
# genius or crazy: happy stretch
add(boom(),10.0,.35);chime(10.02,[79,84,88,91],.12,.07);add(choir(.9,[67,71,74]),10.05,.12);groove(10.02,11.4,1.0,57,.15)
# subscribe card
whoosh(11.38,.4);add(boom(),11.43,.45);sting(11.43,.34);groove(11.45,13.0,.85,55,.15);add(noise(.04,2000,8000,80),11.95,.3);add(key(76,.08),11.95,.2)
chime(12.0,[96,100,96,100],.15,.09);chime(12.42,[96,100],.1,.09);add(choir(.8,[64,67,71,76]),11.97,.14)

from scipy.io import wavfile
_,v=wavfile.read('voice_ht3.wav');v=v.astype(float)/32767;v=np.pad(v,(0,max(0,N-len(v))))[:N]
env2=np.convolve((np.abs(v)>.01).astype(float),np.ones(int(.25*SR))/int(.25*SR),'same');duck=1-0.86*np.clip(env2*3,0,1)
mus=np.stack([L,R],1);mus/=np.abs(mus).max();mus*=.48*duck[:,None]
g=np.ones(N);a,b=int(5.16*SR),int(5.98*SR);f=int(.04*SR);g[a-f:a]=np.linspace(1,0,f);g[a:b]=0;mus*=g[:,None]
m=mus+v[:,None]*1.0;m=m[:int(13.0*SR)];m[-int(.12*SR):]*=np.linspace(1,0,int(.12*SR))[:,None];m/=np.abs(m).max()*1.1;wavfile.write('ht3.wav',SR,(m*32767).astype(np.int16))
