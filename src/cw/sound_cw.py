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
# HOOK: GTA 6 on a cow
add(boom(),0,.55);groove(0,2.1,.75,45,.17);chip(0,2.1,.35)
whoosh(.83,.35);add(boom(),.86,.35);chime(.88,[84,88,91],.08,.04)
whoosh(1.48,.35);add(boom(),1.5,.6);crunch(1.6,4,.14,.25)
# SETUP: footsteps, he sees her, light ON
whoosh(2.13,.3)
for k in range(6):thud(2.2+k*.17,.22)
chime(3.15,[91,96,100],.1,.05);thud(3.68,.3);add(noise(.05,1500,6000,40),3.69,.2)
add(boom(),3.7,.6);whoosh(3.66,.4);chime(3.72,[84,88,91,96,100],.1,.05);groove(3.72,6.1,.75,47,.17);chip(3.72,5.55,.45,1)
# CHASE + EXPLOSION
whoosh(4.58,.35);add(noise(.5,200,3000,4),4.65,.15)
add(boom(),5.6,.95);add(noise(1.4,60,1800,2.2),5.6,.5);add(noise(.3,1500,9000,8),5.6,.25);chime(5.66,[96,100,103],.1,.05)
# she just keeps chewing (music drops)
whoosh(6.13,.25);add(key(43,.9),6.2,.12);crunch(6.2,7,.14,.22)
# SILENCE 7.15-8.25: calves sneak in
# they eat his seat
add(boom(),8.3,.5);groove(8.32,10.7,.7,50,.17);crunch(8.45,9,.13,.26)
thud(9.6,.6);add(boom(),9.6,.5);whoosh(9.62,.35);chime(9.7,[88,84,79],.08,.06)
# bump: the picture slides off, he catches the projector
add(boom(),10.75,.4);thud(10.9,.5);add(noise(.35,300,4000,6),10.92,.25);whoosh(10.95,.4);groove(10.8,12.8,.75,52,.15)
add(boom(),11.7,.5);chime(11.75,[84,91,96],.1,.05);whoosh(12.15,.25);chime(12.4,[96,100],.08,.05)
# quote
add(boom(),12.9,.35);groove(12.92,15.4,.6,48,.2);crunch(14.7,5,.14,.15)
# subscribe card
whoosh(15.41,.4);add(boom(),15.46,.45);sting(15.46,.34);groove(15.48,17.2,.85,55,.15);add(noise(.04,2000,8000,80),16.0,.3);add(key(76,.08),16.0,.2)
chime(16.05,[96,100,96,100],.15,.09);chime(16.47,[96,100],.1,.09);add(choir(.8,[64,67,71,76]),16.02,.14)

from scipy.io import wavfile
_,v=wavfile.read('voice_cw.wav');v=v.astype(float)/32767;v=np.pad(v,(0,max(0,N-len(v))))[:N]
env2=np.convolve((np.abs(v)>.01).astype(float),np.ones(int(.25*SR))/int(.25*SR),'same');duck=1-0.86*np.clip(env2*3,0,1)
mus=np.stack([L,R],1);mus/=np.abs(mus).max();mus*=.48*duck[:,None]
g=np.ones(N);a,b=int(7.15*SR),int(8.25*SR);f=int(.04*SR);g[a-f:a]=np.linspace(1,0,f);g[a:b]=0;mus*=g[:,None]
m=mus+v[:,None]*1.0;m=m[:int(17.2*SR)];m[-int(.12*SR):]*=np.linspace(1,0,int(.12*SR))[:,None];m/=np.abs(m).max()*1.1;wavfile.write('cw.wav',SR,(m*32767).astype(np.int16))
