exec(open('/root/.claude/skills/synced/12ee042d-f3cb-47cb-ab39-71dd7217cfb7_b51bc42c-bb44-4355-9218-b445d671ec60/vcr-viral/examples/sound_sketch.py').read().split('# ----------------------------------------------------------------')[0].replace('D=21','D=16').replace('SR=44100','SR=48000'))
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
# HOOK: goodbye at the door
add(boom(),0,.55);groove(0,1.3,.7,48,.17);chime(.03,[84,88,91],.08,.05)
whoosh(1.28,.25);thud(1.8,.5)
# evil grin + rubbing hands
add(boom(),1.8,.4)
for k,n in enumerate([60,59,58,57]):add(key(n,.18),1.85+k*.11,.12)
# tiptoe to the couch
for k,n in enumerate([67,70,67,70,72,70]):add(key(n,.07),2.32+k*.11,.1)
add(noise(.05,1500,7000,40),2.98,.25);chime(3.0,[84,91],.08,.05);chip(3.05,4.4,.55)
# TV: the character eats burgers
whoosh(4.38,.3);add(boom(),4.4,.45);chip(4.42,5.85,.7)
for a in(4.843,5.367):chomp(a)
# evil laugh
add(boom(),5.85,.5);chime(5.86,[96,93,91,88,84,81],.09,.07)
# five days: she keeps growing
whoosh(6.53,.3);add(boom(),6.55,.4)
for i in range(5):boing(6.6+i*.18,180+i*25,.2,.22)
for a in(6.937,7.46):chomp(a,.2)
# SILENCE 7.5-8.4: he is home and plays, she holds her laugh
add(boom(),8.4,.35);whoosh(8.93,.25)
# double chin zoom
whoosh(9.36,.35);add(boom(),9.4,.55);boing(9.45,150,.5,.4)
add(boom(),9.95,.4);chime(9.97,[84,79],.08,.06)
# she bursts out laughing
add(boom(),10.5,.5);groove(10.52,12.4,.8,52,.16);chime(10.55,[84,88,91,96],.1,.05)
# loop: he leaves again
whoosh(12.38,.3);add(boom(),12.4,.4)
# subscribe card
whoosh(12.96,.4);add(boom(),13.0,.45);sting(13.0,.34);groove(13.02,14.9,.85,55,.15);add(noise(.04,2000,8000,80),13.55,.3);add(key(76,.08),13.55,.2)
chime(13.6,[96,100,96,100],.15,.09);chime(14.02,[96,100],.1,.09);add(choir(.8,[64,67,71,76]),13.57,.14)

from scipy.io import wavfile
_,v=wavfile.read('voice_lp.wav');v=v.astype(float)/32767;v=np.pad(v,(0,max(0,N-len(v))))[:N]
env2=np.convolve((np.abs(v)>.01).astype(float),np.ones(int(.25*SR))/int(.25*SR),'same');duck=1-0.86*np.clip(env2*3,0,1)
mus=np.stack([L,R],1);mus/=np.abs(mus).max();mus*=.48*duck[:,None]
g=np.ones(N);a,b=int(7.5*SR),int(8.38*SR);f=int(.04*SR);g[a-f:a]=np.linspace(1,0,f);g[a:b]=0;mus*=g[:,None]
m=mus+v[:,None]*1.0;m=m[:int(14.9*SR)];m[-int(.12*SR):]*=np.linspace(1,0,int(.12*SR))[:,None];m/=np.abs(m).max()*1.1;wavfile.write('lp.wav',SR,(m*32767).astype(np.int16))
