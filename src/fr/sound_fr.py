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
def ching(t0,g=.18):add(noise(.05,2500,9000,60),t0,g*.8);chime(t0+.03,[96,100,103],g,.05)
# HOOK: outside the store, footsteps back to the door
add(boom(),0,.4);whoosh(0,.28);groove(0,2.1,.8,52,.15)
for k in range(4):add(noise(.03,800,4000,90),1.2+k*.22,.12)
# inside: door chime, the card, cha-ching
whoosh(2.1,.3);chime(2.13,[88,84],.15,.14);groove(2.12,3.2,.75,52,.15);ching(2.55,.16)
# insert: the card sparkles
add(boom(),3.2,.35);chime(3.25,[91,96,100],.15,.06);groove(3.22,3.95,.8,55,.15)
# wallet: flap, moth, sad trombone
whoosh(3.95,.25);add(noise(.08,300,2000,30),4.07,.18);groove(3.97,5.1,.55,47,.2)
add(sq(62,.18,.5),4.42,.12);add(sq(61,.18,.5),4.62,.12);add(sq(60,.42,.5),4.82,.13)
# silence 5.12-6.0
# but his friend...
add(boom(),6.0,.5);add(bs(35,.8),6.02,.3);groove(6.05,6.9,.6,47,.2)
# TWIST: he bought him one too
add(boom(),6.9,.75);add(sq(50,.22,.5),6.92,.22);add(sq(49,.5,.5),7.16,.24);add(choir(.8,[60,63,67]),6.93,.2);whoosh(6.95,.2);groove(7.0,7.9,.95,55,.15)
# two identical cards
whoosh(7.9,.3);chime(7.95,[96,100,96,100],.14,.08);groove(7.92,8.6,.95,55,.15)
# on his birthday! party pop and confetti
add(boom(),8.6,.5);add(noise(.12,1500,9000,25),8.62,.3);chime(8.66,[72,76,79,84],.14,.06);add(choir(.7,[67,71,74]),8.65,.14);groove(8.62,9.35,1.0,57,.15)
# flashback: same store
whoosh(9.35,.35);chime(9.4,[88,84],.14,.14);groove(9.38,10.09,.7,52,.15)
# same cashier!
add(boom(),10.09,.55);ching(10.13,.17);groove(10.1,10.87,1.0,57,.15)
# reaction: fist bump, laughing
add(noise(.05,200,2500,40),10.98,.3);add(boom(),10.98,.3);chime(11.02,[84,88,91],.12,.05);groove(10.88,11.45,1.0,57,.15)
# subscribe card
whoosh(11.43,.4);add(boom(),11.48,.45);sting(11.48,.34);groove(11.5,13.0,.85,55,.15);add(noise(.04,2000,8000,80),12.0,.3);add(key(76,.08),12.0,.2)
chime(12.05,[96,100,96,100],.15,.09);chime(12.47,[96,100],.1,.09);add(choir(.9,[64,67,71,76]),12.02,.14)

from scipy.io import wavfile
_,v=wavfile.read('voice_fr.wav');v=v.astype(float)/32767;v=np.pad(v,(0,max(0,N-len(v))))[:N]
env2=np.convolve((np.abs(v)>.01).astype(float),np.ones(int(.25*SR))/int(.25*SR),'same');duck=1-0.75*np.clip(env2*3,0,1)
mus=np.stack([L,R],1);mus/=np.abs(mus).max();mus*=.55*duck[:,None]
g=np.ones(N);a,b=int(5.14*SR),int(5.98*SR);f=int(.04*SR);g[a-f:a]=np.linspace(1,0,f);g[a:b]=0;mus*=g[:,None]
m=mus+v[:,None]*1.0;m=m[:int(13.0*SR)];m[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR))[:,None];m/=np.abs(m).max()*1.1;wavfile.write('fr.wav',SR,(m*32767).astype(np.int16))
