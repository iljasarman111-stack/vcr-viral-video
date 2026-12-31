exec(open('/root/.claude/skills/synced/12ee042d-f3cb-47cb-ab39-71dd7217cfb7_b51bc42c-bb44-4355-9218-b445d671ec60/vcr-viral/examples/sound_sketch.py').read().split('# ----------------------------------------------------------------')[0].replace('D=21','D=17').replace('SR=44100','SR=48000'))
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
def crunch(t0,n,dt=.13,g=.22):
    for k in range(n):add(noise(.06,700,5000,30),t0+k*dt,g*(.7+.3*(k%2)))
def thud(t0,g=.4):add(bs(36,.25),t0,g);add(noise(.08,80,600,25),t0,g*.6)
def crunch(t0,n,dt=.13,g=.22):
    for k in range(n):add(noise(.06,700,5000,30),t0+k*dt,g*(.7+.3*(k%2)))
# HOOK: she shoves the console box at him
add(boom(),0,.55);groove(0,2.2,.75,48,.17);chime(.03,[84,88,91],.08,.05)
for a in(.3,.93,1.56):whoosh(a,.18)
# she doesn't want to play
whoosh(2.23,.3);add(boom(),2.26,.35)
for k,n in enumerate([79,76,79,76]):add(key(n,.1),2.85+k*.16,.07)
groove(2.3,4.15,.6,45,.18)
# she just wants to WATCH
whoosh(4.18,.3);add(boom(),4.2,.45);groove(4.22,6.25,.7,50,.17);crunch(4.45,9,.2,.2);add(boom(),4.95,.45);chime(4.98,[91,96],.08,.05)
# SILENCE 6.3-7.35: he looks at the TV that is off
# Why? All her friends...
add(boom(),7.4,.5);whoosh(7.6,.45);add(boom(),7.86,.45);chime(7.88,[84,88,91,96],.1,.05);groove(7.9,10.35,.75,52,.16);crunch(8.0,12,.2,.14)
# Why can't you be a normal boyfriend?
whoosh(10.37,.3);add(boom(),10.4,.4);add(key(45,1.4),10.45,.1)
# his wallet, sweating
add(boom(),12.1,.35)
for q,n in enumerate([72,69,65]):add(key(n,.12),12.15+q*.12,.07)
whoosh(12.88,.3);add(boom(),12.9,.4)
for a in(13.15,13.45):whoosh(a,.15)
# subscribe card
whoosh(13.76,.4);add(boom(),13.81,.45);sting(13.81,.34);groove(13.83,15.6,.85,55,.15);add(noise(.04,2000,8000,80),14.35,.3);add(key(76,.08),14.35,.2)
chime(14.4,[96,100,96,100],.15,.09);chime(14.82,[96,100],.1,.09);add(choir(.8,[64,67,71,76]),14.37,.14)

from scipy.io import wavfile
_,v=wavfile.read('voice_wt.wav');v=v.astype(float)/32767;v=np.pad(v,(0,max(0,N-len(v))))[:N]
env2=np.convolve((np.abs(v)>.01).astype(float),np.ones(int(.25*SR))/int(.25*SR),'same');duck=1-0.86*np.clip(env2*3,0,1)
mus=np.stack([L,R],1);mus/=np.abs(mus).max();mus*=.48*duck[:,None]
g=np.ones(N);a,b=int(6.3*SR),int(7.35*SR);f=int(.04*SR);g[a-f:a]=np.linspace(1,0,f);g[a:b]=0;mus*=g[:,None]
m=mus+v[:,None]*1.0;m=m[:int(15.6*SR)];m[-int(.12*SR):]*=np.linspace(1,0,int(.12*SR))[:,None];m/=np.abs(m).max()*1.1;wavfile.write('wt.wav',SR,(m*32767).astype(np.int16))
