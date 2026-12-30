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
# HOOK: the game is on, she is crying
add(boom(),0,.45);chip(0,1.46,.14);add(choir(1.4,[57,60,64,69]),.05,.1);whoosh(.73,.25);add(boom(),.76,.3)
# FLASHBACK: a dream (warm, hopeful)
whoosh(1.46,.35);add(boom(),1.49,.3);groove(1.5,3.38,.5,45,.24)
for k,n in enumerate([60,64,67,72]):add(key(n,.3),1.6+k*.42,.08)
chime(2.45,[84,88,91],.08,.06)
# NOW: busy breakfast spot, pancake flip, coffee pour
whoosh(3.38,.35);add(boom(),3.41,.45);groove(3.42,5.28,.8,50,.18)
for k in range(5):add(noise(.03,1500,7000,60),3.5+k*.17,.05)
add(boom(),4.36,.3);add(sq(84,.08,.4),4.4,.06);add(sq(91,.08,.4),4.55,.06);add(noise(.4,800,3000,8),4.55,.06);chime(4.55,[96,100],.1,.06)
# SILENCE 5.3-6.4
# TWIST: the restaurant inside GTA 6
add(boom(),6.4,.65);add(noise(.12,300,9000,25),6.4,.25);add(choir(1.6,[60,64,67,72]),6.43,.18);groove(6.45,9.08,.85,52,.17);chime(6.5,[84,88,91,96],.13,.06)
whoosh(7.98,.35);add(boom(),8.0,.5);chime(8.05,[88,91,96,100],.12,.05)
# FAMILY: tears of joy
add(boom(),9.1,.35);add(choir(2.1,[57,61,64,69]),9.12,.14)
for k,n in enumerate([69,72,76,81]):add(key(n,.35),9.3+k*.45,.06)
add(boom(),10.15,.3);chime(10.2,[84,88,91],.08,.07)
# subscribe card
whoosh(11.26,.4);add(boom(),11.31,.45);sting(11.31,.34);groove(11.33,13.0,.85,55,.15);add(noise(.04,2000,8000,80),11.85,.3);add(key(76,.08),11.85,.2)
chime(11.9,[96,100,96,100],.15,.09);chime(12.32,[96,100],.1,.09);add(choir(.8,[64,67,71,76]),11.87,.14)

from scipy.io import wavfile
_,v=wavfile.read('voice_rs.wav');v=v.astype(float)/32767;v=np.pad(v,(0,max(0,N-len(v))))[:N]
env2=np.convolve((np.abs(v)>.01).astype(float),np.ones(int(.25*SR))/int(.25*SR),'same');duck=1-0.86*np.clip(env2*3,0,1)
mus=np.stack([L,R],1);mus/=np.abs(mus).max();mus*=.48*duck[:,None]
g=np.ones(N);a,b=int(5.32*SR),int(6.38*SR);f=int(.04*SR);g[a-f:a]=np.linspace(1,0,f);g[a:b]=0;mus*=g[:,None]
m=mus+v[:,None]*1.0;m=m[:int(13.0*SR)];m[-int(.12*SR):]*=np.linspace(1,0,int(.12*SR))[:,None];m/=np.abs(m).max()*1.1;wavfile.write('rs.wav',SR,(m*32767).astype(np.int16))
