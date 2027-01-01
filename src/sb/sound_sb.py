exec(open('/root/.claude/skills/synced/12ee042d-f3cb-47cb-ab39-71dd7217cfb7_b51bc42c-bb44-4355-9218-b445d671ec60/vcr-viral/examples/sound_sketch.py').read().split('# ----------------------------------------------------------------')[0].replace('D=21','D=19').replace('SR=44100','SR=48000'))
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
def boing(t0,f0=220,d=.45,g=.3):
    t=T(d);f=f0*(1+.35*np.sin(2*np.pi*14*t)*np.exp(-t*4))*(1+t*.6);ph=2*np.pi*np.cumsum(f)/SR;add(np.sin(ph)*env(t,d,.005,.2),t0,g)
def chomp(t0,g=.28):crunch(t0,2,.07,g);add(bs(40,.08),t0,g*.5)
# HOOK: she loses everything
add(boom(),0,.6);sting(0,.3)
for k,n in enumerate([76,72,69,64,60]):add(key(n,.12),.05+k*.09,.14)
for k in range(8):add(key(84+(k%4)*3,.06),.12+k*.07,.08)
groove(.02,2.75,.6,45,.15)
# TV close-up: everything flies away, screen goes gray
whoosh(.98,.3);add(boom(),1.0,.4)
for k in range(7):add(key(88+(k%3)*4,.05),1.05+k*.11,.07)
for k,n in enumerate([67,66,65,64]):add(key(n,.22),1.8+k*.2,.12)
# the sister bursts in
thud(2.8,.6);add(boom(),2.8,.45)
for k in range(4):thud(2.95+k*.11,.2)
thud(3.5,.35);chime(3.55,[91,96],.1,.08);groove(3.0,4.5,.8,55,.15)
# she snaps
add(boom(),4.55,.55);sting(4.6,.25)
for k,n in enumerate([67,64,60]):add(key(n,.25),5.0+k*.18,.12)
# she leaves, door slams
for k in range(3):thud(6.4+k*.12,.25)
thud(6.82,.7);add(boom(),6.82,.4)
# texting sorry
for k in range(7):add(noise(.02,2500,8000,120),7.05+k*.08,.12)
whoosh(7.6,.25)
# kitchen: sorry again, then SILENCE 8.5-9.45
whoosh(7.73,.3);add(boom(),7.75,.35);groove(7.8,8.48,.6,48,.13)
# her friends would never...
add(boom(),9.45,.55);sting(9.45,.32)
# flashback
whoosh(11.1,.45);add(choir(.9,[52,55,59]),11.15,.12)
add(boom(),12.35,.7);sting(12.36,.35)
for k,n in enumerate([60,59,58]):add(key(n,.3),13.0+k*.25,.1)
# back to now: two sorries should be plenty
whoosh(14.0,.35);add(boom(),14.05,.5);groove(14.08,15.5,.8,52,.15);chime(14.1,[84,88,91],.1,.06)
# subscribe card
whoosh(15.46,.4);add(boom(),15.5,.45);sting(15.5,.34);groove(15.52,17.6,.85,55,.15);add(noise(.04,2000,8000,80),16.05,.3);add(key(76,.08),16.05,.2)
chime(16.1,[96,100,96,100],.15,.09);chime(16.52,[96,100],.1,.09);add(choir(.8,[64,67,71,76]),16.07,.14)

from scipy.io import wavfile
_,v=wavfile.read('voice_sb.wav');v=v.astype(float)/32767;v=np.pad(v,(0,max(0,N-len(v))))[:N]
env2=np.convolve((np.abs(v)>.01).astype(float),np.ones(int(.25*SR))/int(.25*SR),'same');duck=1-0.86*np.clip(env2*3,0,1)
mus=np.stack([L,R],1);mus/=np.abs(mus).max();mus*=.48*duck[:,None]
g=np.ones(N);a,b=int(8.52*SR),int(9.42*SR);f=int(.04*SR);g[a-f:a]=np.linspace(1,0,f);g[a:b]=0;mus*=g[:,None]
m=mus+v[:,None]*1.0;m=m[:int(17.6*SR)];m[-int(.12*SR):]*=np.linspace(1,0,int(.12*SR))[:,None];m/=np.abs(m).max()*1.1;wavfile.write('sb.wav',SR,(m*32767).astype(np.int16))
