exec(open('/root/.claude/skills/synced/12ee042d-f3cb-47cb-ab39-71dd7217cfb7_b51bc42c-bb44-4355-9218-b445d671ec60/vcr-viral/examples/sound_sketch.py').read().split('# ----------------------------------------------------------------')[0].replace('D=21','D=18').replace('SR=44100','SR=48000'))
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
def thud(t0,g=.4):add(bs(36,.25),t0,g);add(noise(.08,80,600,25),t0,g*.6)
def buzz(t0,d,g=.14):
    k=0
    while k<d:add(sq(43,.07,.5),t0+k,g);k+=.11
# HOOK: he quit his job... bag lands on the pile
add(boom(),0,.55);groove(0,2.8,.75,46,.17);chip(0,2.8,.3);thud(.42,.35);add(noise(.1,300,3000,20),.43,.2)
whoosh(1.12,.3);add(boom(),1.15,.4);chime(1.18,[84,88,91],.08,.05)
# alarm off, boss calling: ignored
for k in range(9):add(key(96+(k%2)*4,.05),2.85+k*.06,.07)
thud(2.95,.3);add(noise(.05,1500,6000,40),2.96,.2)
buzz(3.25,.65);whoosh(3.9,.25);thud(4.15,.22);groove(2.9,4.9,.6,43,.18)
# savings gone: collector's edition + delivery every day
whoosh(4.93,.3);add(boom(),4.96,.4);chime(5.0,[84,88,91,96],.1,.05);groove(5.0,7.95,.75,50,.17)
for d in(5.6,6.25,6.9,7.5):whoosh(d,.2);thud(d+.38,.3);add(noise(.1,300,3000,20),d+.39,.18)
add(boom(),6.45,.35)
# SILENCE 8.0-8.8: empty wallet, a moth flies out
# the call: his old job says NO
add(boom(),8.85,.4);chime(8.9,[79,84],.08,.05);add(boom(),9.35,.55);for_=0
for k,n in enumerate([72,68,65,60]):add(key(n,.16),9.4+k*.13,.08)
# twist: now he wants his roommate to pay
whoosh(10.22,.35);add(boom(),10.26,.45);groove(10.3,12.65,.7,48,.18);chime(10.3,[96,100,96],.08,.05);add(boom(),11.1,.35)
# "We each do our part."
add(boom(),12.7,.35);add(key(45,1.2),12.75,.1)
# subscribe card
whoosh(14.21,.4);add(boom(),14.26,.45);sting(14.26,.34);groove(14.28,16.3,.85,55,.15);add(noise(.04,2000,8000,80),14.8,.3);add(key(76,.08),14.8,.2)
chime(14.85,[96,100,96,100],.15,.09);chime(15.27,[96,100],.1,.09);add(choir(.8,[64,67,71,76]),14.82,.14)

from scipy.io import wavfile
_,v=wavfile.read('voice_qj.wav');v=v.astype(float)/32767;v=np.pad(v,(0,max(0,N-len(v))))[:N]
env2=np.convolve((np.abs(v)>.01).astype(float),np.ones(int(.25*SR))/int(.25*SR),'same');duck=1-0.86*np.clip(env2*3,0,1)
mus=np.stack([L,R],1);mus/=np.abs(mus).max();mus*=.48*duck[:,None]
g=np.ones(N);a,b=int(8.0*SR),int(8.8*SR);f=int(.04*SR);g[a-f:a]=np.linspace(1,0,f);g[a:b]=0;mus*=g[:,None]
m=mus+v[:,None]*1.0;m=m[:int(16.3*SR)];m[-int(.12*SR):]*=np.linspace(1,0,int(.12*SR))[:,None];m/=np.abs(m).max()*1.1;wavfile.write('qj.wav',SR,(m*32767).astype(np.int16))
