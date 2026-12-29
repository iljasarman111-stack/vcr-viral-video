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
def jingle(t0,d,g=.1):
    k=0
    while k<d:add(noise(.03,5000,12000,120),t0+k,g);k+=.125
# HOOK: game sounds, button mashing, friend cheering
add(boom(),0,.4);whoosh(0,.28);groove(0,2.68,.85,52,.15);jingle(0,2.6,.05)
for k in range(10):add(noise(.02,1500,5000,200),.3+k*.21,.06)
# radio studio: on-air beep, the wish bubble
whoosh(2.68,.3);add(key(88,.18),2.72,.12);groove(2.7,4.75,.7,50,.15);chime(3.58,[84,88],.12,.08)
# christmas: sleigh jingle, the gift pops
whoosh(4.75,.3);groove(4.77,6.43,.75,55,.15);jingle(4.77,1.6,.08);add(boom(),5.5,.3);chime(5.52,[88,91,96],.15,.06);chime(5.75,[96,100,103],.13,.06)
# silence 6.43-7.37 (only the gift shake)
# it wasn't a playstation: paper ripping, the wish pops
add(noise(.5,800,7000,6),7.45,.32);add(noise(.3,1200,8000,10),7.7,.25);add(noise(.05,300,3000,40),8.15,.2);groove(7.4,8.85,.6,47,.2)
# IT WAS AN XBOX!
add(boom(),8.85,.75);add(choir(.9,[60,64,67,72]),8.87,.22);whoosh(8.86,.25);chime(9.2,[84,88,91],.13,.06);chime(9.35,[86,90,93],.13,.06);chime(9.5,[88,91,96],.13,.06);groove(8.9,9.95,1.0,55,.15)
# at her age, santa still exists: jingle, laughs, game
whoosh(9.95,.25);jingle(9.97,1.8,.09);groove(9.97,11.8,1.0,57,.15);chime(10.02,[79,84,88,91],.12,.07)
# subscribe card (fast)
whoosh(11.78,.4);add(boom(),11.82,.45);sting(11.82,.34);groove(11.84,13.0,.85,55,.15);add(noise(.04,2000,8000,80),12.22,.3);add(key(76,.08),12.22,.2)
chime(12.27,[96,100,96,100],.15,.09);chime(12.66,[96,100],.1,.09);add(choir(.7,[64,67,71,76]),12.24,.14)

from scipy.io import wavfile
_,v=wavfile.read('voice_gm3.wav');v=v.astype(float)/32767;v=np.pad(v,(0,max(0,N-len(v))))[:N]
env2=np.convolve((np.abs(v)>.01).astype(float),np.ones(int(.25*SR))/int(.25*SR),'same');duck=1-0.86*np.clip(env2*3,0,1)
mus=np.stack([L,R],1);mus/=np.abs(mus).max();mus*=.48*duck[:,None]
g=np.ones(N);a,b=int(6.45*SR),int(7.33*SR);f=int(.04*SR);g[a-f:a]=np.linspace(1,0,f);g[a:b]=0;mus*=g[:,None]
sh=np.zeros(N);i0=int(6.78*SR);n=int(.4*SR);rs=np.random.RandomState(3);sh[i0:i0+n]=rs.randn(n)*np.abs(np.sin(np.arange(n)/SR*44*np.pi))*.05
m=mus+v[:,None]*1.0+sh[:,None];m=m[:int(13.0*SR)];m[-int(.05*SR):]*=np.linspace(1,0,int(.05*SR))[:,None];m/=np.abs(m).max()*1.1;wavfile.write('gm3.wav',SR,(m*32767).astype(np.int16))
