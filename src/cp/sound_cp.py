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
# HOOK: he is yelling at the phone, the TV is dead
add(boom(),0,.5);groove(0,2.3,.75,40,.2);add(choir(1.0,[50,53,57]),.05,.08)
for k in range(3):add(key(88,.05),.25+k*.12,.06)
whoosh(1.18,.25);add(boom(),1.2,.3)
# FLASHBACK: rewind, then happy gaming on HER account
add(noise(.35,300,6000,6),2.2,.12);whoosh(2.33,.35);groove(2.4,5.75,.6,47,.2);chip(2.4,4.25,.14)
add(boom(),4.3,.4);chime(4.33,[84,88,91,96],.08,.07)
# SHE TAKES IT BACK
whoosh(5.78,.35);add(boom(),5.81,.35);add(noise(.03,2000,8000,80),5.95,.25);chime(5.97,[91,96],.07,.06)
# HIS TV DIES
add(boom(),6.6,.45)
for k in range(8):add(sq(84-k*5,.05,.4),6.62+k*.05,.05)
add(noise(.15,200,1500,12),6.62,.12)
# SILENCE 7.17-8.08
# TWIST: the officer
add(boom(),8.1,.55);whoosh(8.08,.3);groove(8.12,10.45,.55,45,.2)
add(boom(),9.55,.35);chime(9.58,[88,84],.12,.06)
# SHE LAUGHS / HE IS SAD
whoosh(10.48,.3);add(boom(),10.5,.35);groove(10.52,11.45,.8,52,.18);chime(10.55,[84,88,91,96,100],.06,.06)
whoosh(11.48,.25)
for k,n in enumerate([62,60,57,53]):add(key(n,.22),11.55+k*.2,.08)
# subscribe card
whoosh(12.41,.4);add(boom(),12.46,.45);sting(12.46,.34);groove(12.48,14.1,.85,55,.15);add(noise(.04,2000,8000,80),13.0,.3);add(key(76,.08),13.0,.2)
chime(13.05,[96,100,96,100],.15,.09);chime(13.47,[96,100],.1,.09);add(choir(.8,[64,67,71,76]),13.02,.14)

from scipy.io import wavfile
_,v=wavfile.read('voice_cp.wav');v=v.astype(float)/32767;v=np.pad(v,(0,max(0,N-len(v))))[:N]
env2=np.convolve((np.abs(v)>.01).astype(float),np.ones(int(.25*SR))/int(.25*SR),'same');duck=1-0.86*np.clip(env2*3,0,1)
mus=np.stack([L,R],1);mus/=np.abs(mus).max();mus*=.48*duck[:,None]
g=np.ones(N);a,b=int(7.17*SR),int(8.08*SR);f=int(.04*SR);g[a-f:a]=np.linspace(1,0,f);g[a:b]=0;mus*=g[:,None]
m=mus+v[:,None]*1.0;m=m[:int(14.1*SR)];m[-int(.12*SR):]*=np.linspace(1,0,int(.12*SR))[:,None];m/=np.abs(m).max()*1.1;wavfile.write('cp.wav',SR,(m*32767).astype(np.int16))
