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
# HOOK: wedding kiss, the pink blimp glides in behind them
add(boom(),0,.45);chime(.02,[72,76,79,84,88],.09,.07);groove(0,2.6,.55,48,.22)
add(noise(8.3,50,220,.05),0,.10)
for a in(1.65,2.05,2.45):chime(a,[88,93],.06,.05)
# PULL BACK: the guests see it
whoosh(2.62,.35);add(boom(),2.66,.3);groove(2.68,8.3,.6,50,.2)
add(choir(.7,[60,64,67]),3.15,.10);chime(3.2,[79,76,72],.07,.08)
add(boom(),3.95,.5);chime(3.97,[84,91,96],.08,.05)
# phones up, camera clicks
for a in(6.05,6.25):add(noise(.03,2000,9000,80),a,.3);add(key(100,.04),a,.08)
# the couple cheers, never noticing
whoosh(6.43,.35);add(boom(),7.0,.4);chime(7.02,[84,88,91,96,100],.1,.05);add(noise(.4,3000,9000,6),7.0,.12)
# NEXT MORNING: birds, calm
whoosh(8.3,.3)
for k in range(5):add(key(98+(k%2)*3,.04),8.5+k*.17,.06)
add(key(64,.6),8.4,.08);add(key(67,.6),8.4,.06)
# PHONES BLOW UP
add(boom(),9.45,.5)
k=0
while k<.75:add(sq(43,.07,.5),9.45+k,.16);k+=.11
for q,n in enumerate([96,100,93,98,103,96,100,105]):add(key(n,.08),9.48+q*.09,.09)
add(boom(),9.56,.25);whoosh(9.9,.25)
# SILENCE 10.3-11.2: they see it
# LAUGH
add(boom(),11.2,.5);whoosh(11.17,.3);groove(11.22,13.7,.8,53,.18);chime(11.24,[84,88,91,96,100],.1,.06)
# GOOD LUCK
add(boom(),12.62,.35);chime(12.88,[96,100,103,108],.12,.06)
# subscribe card
whoosh(13.71,.4);add(boom(),13.76,.45);sting(13.76,.34);groove(13.78,15.6,.85,55,.15);add(noise(.04,2000,8000,80),14.3,.3);add(key(76,.08),14.3,.2)
chime(14.35,[96,100,96,100],.15,.09);chime(14.77,[96,100],.1,.09);add(choir(.8,[64,67,71,76]),14.32,.14)

from scipy.io import wavfile
_,v=wavfile.read('voice_bw.wav');v=v.astype(float)/32767;v=np.pad(v,(0,max(0,N-len(v))))[:N]
env2=np.convolve((np.abs(v)>.01).astype(float),np.ones(int(.25*SR))/int(.25*SR),'same');duck=1-0.86*np.clip(env2*3,0,1)
mus=np.stack([L,R],1);mus/=np.abs(mus).max();mus*=.48*duck[:,None]
g=np.ones(N);a,b=int(10.3*SR),int(11.18*SR);f=int(.04*SR);g[a-f:a]=np.linspace(1,0,f);g[a:b]=0;mus*=g[:,None]
m=mus+v[:,None]*1.0;m=m[:int(15.6*SR)];m[-int(.12*SR):]*=np.linspace(1,0,int(.12*SR))[:,None];m/=np.abs(m).max()*1.1;wavfile.write('bw.wav',SR,(m*32767).astype(np.int16))
