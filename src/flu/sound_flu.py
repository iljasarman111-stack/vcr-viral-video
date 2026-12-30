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
# HOOK: the sneeze, a sleepy sick groove, the TV game in the background
add(boom(),0,.35);add(noise(.10,500,3000,20),.05,.18);add(noise(.22,300,5000,8),.2,.42);groove(0,1.98,.6,43,.2);chip(0,1.98,.12)
for k,n in enumerate([55,53,52]):add(key(n,.2),.6+k*.4,.07)
# the angry boss: hard hit, faster groove
whoosh(1.96,.3);add(boom(),1.99,.5);add(choir(.5,[43,50,55]),2.0,.1);groove(2.0,4.1,.95,50,.2)
# I don't even play games: sad little notes
whoosh(4.1,.2)
for k,n in enumerate([64,62,59]):add(key(n,.16),4.2+k*.3,.08)
groove(4.14,5.4,.5,45,.18)
# the empty office reveal: chairs squeak
whoosh(5.4,.35);add(boom(),5.43,.35);groove(5.45,6.7,.8,48,.18)
for k in range(3):add(sq(78+k*2,.05,.4),5.7+k*.22,.06)
# SILENCE 6.72-7.62
# TWIST: phones ringing in an empty clinic
add(boom(),7.62,.6);whoosh(7.6,.3);add(choir(1.2,[60,64,67,72]),7.65,.12);groove(7.66,10.6,.85,52,.15)
for k in range(10):add(key(88 if k%2 else 84,.05),7.7+k*.11,.07)
for k in range(12):add(key(91 if k%2 else 86,.04),8.9+k*.14,.04)
add(boom(),9.18,.45);chime(9.2,[84,88,91],.12,.05)
# REACTION: the ice pack slides off
for k in range(6):add(sq(84-k*3,.06,.4),10.62+k*.06,.07)
add(boom(),10.6,.35)
# subscribe card
whoosh(11.38,.4);add(boom(),11.43,.45);sting(11.43,.34);groove(11.45,13.0,.85,55,.15);add(noise(.04,2000,8000,80),11.95,.3);add(key(76,.08),11.95,.2)
chime(12.0,[96,100,96,100],.15,.09);chime(12.42,[96,100],.1,.09);add(choir(.8,[64,67,71,76]),11.97,.14)

from scipy.io import wavfile
_,v=wavfile.read('voice_flu.wav');v=v.astype(float)/32767;v=np.pad(v,(0,max(0,N-len(v))))[:N]
env2=np.convolve((np.abs(v)>.01).astype(float),np.ones(int(.25*SR))/int(.25*SR),'same');duck=1-0.86*np.clip(env2*3,0,1)
mus=np.stack([L,R],1);mus/=np.abs(mus).max();mus*=.48*duck[:,None]
g=np.ones(N);a,b=int(6.74*SR),int(7.6*SR);f=int(.04*SR);g[a-f:a]=np.linspace(1,0,f);g[a:b]=0;mus*=g[:,None]
m=mus+v[:,None]*1.0;m=m[:int(13.0*SR)];m[-int(.12*SR):]*=np.linspace(1,0,int(.12*SR))[:,None];m/=np.abs(m).max()*1.1;wavfile.write('flu.wav',SR,(m*32767).astype(np.int16))
