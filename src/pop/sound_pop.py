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
# HOOK: game sounds from the TV, button mashing, sneaky groove
add(boom(),0,.42);whoosh(0,.26);groove(0,2.1,.75,45,.2);chip(0,2.1,.18)
for k in range(14):add(noise(.025,1500,6000,120),.15+k*.13,.05)
for k,n in enumerate([57,60,57,62]):add(key(n,.12),.35+k*.42,.09)
# hallway whisper: tiptoe plucks
whoosh(2.1,.24);groove(2.12,4.45,.55,45,.2)
for k,n in enumerate([69,72,69,74,72,69]):add(key(n,.09),2.3+k*.35,.06)
# hop onto the couch: boing + plop
whoosh(4.45,.3);add(boom(),4.46,.3);groove(4.47,6.1,.6,47,.2)
for k in range(6):add(sq(62+k*3,.05,.5),4.55+k*.05,.07)
add(boom(),4.98,.45);add(noise(.12,120,900,25),4.98,.25);chip(5.0,6.1,.12)
# SILENCE 6.12-7.10
# YOUR POPS: TV flash and reveal
add(boom(),7.1,.6);add(noise(.18,3000,12000,20),7.1,.22);chime(7.12,[84,88,91,96],.13,.05);add(choir(1.1,[67,71,74]),7.14,.13);groove(7.16,8.4,.8,52,.15)
# TWIST: double takes (boing on every look) and jaw drop
add(boom(),8.4,.65);whoosh(8.4,.3);add(choir(1.6,[64,68,71,76]),8.42,.14);groove(8.44,10.4,.95,55,.15)
for k,v in enumerate([.0,.32,.62,.9,1.16]):add(key(84 if k%2 else 79,.07),8.4+v,.14)
for k in range(5):add(sq(76-k*4,.06,.5),9.7+k*.05,.08)
# REACTION: cheer
add(boom(),10.4,.4);chime(10.42,[79,84,88,91,96],.13,.06);add(choir(.9,[67,71,74,79]),10.44,.13);groove(10.42,11.4,1.0,57,.15)
# subscribe card
whoosh(11.38,.4);add(boom(),11.43,.45);sting(11.43,.34);groove(11.45,13.0,.85,55,.15);add(noise(.04,2000,8000,80),11.95,.3);add(key(76,.08),11.95,.2)
chime(12.0,[96,100,96,100],.15,.09);chime(12.42,[96,100],.1,.09);add(choir(.8,[64,67,71,76]),11.97,.14)

from scipy.io import wavfile
_,v=wavfile.read('voice_dad.wav');v=v.astype(float)/32767;v=np.pad(v,(0,max(0,N-len(v))))[:N]
env2=np.convolve((np.abs(v)>.01).astype(float),np.ones(int(.25*SR))/int(.25*SR),'same');duck=1-0.86*np.clip(env2*3,0,1)
mus=np.stack([L,R],1);mus/=np.abs(mus).max();mus*=.48*duck[:,None]
g=np.ones(N);a,b=int(6.14*SR),int(7.08*SR);f=int(.04*SR);g[a-f:a]=np.linspace(1,0,f);g[a:b]=0;mus*=g[:,None]
m=mus+v[:,None]*1.0;m=m[:int(13.0*SR)];m[-int(.12*SR):]*=np.linspace(1,0,int(.12*SR))[:,None];m/=np.abs(m).max()*1.1;wavfile.write('pop.wav',SR,(m*32767).astype(np.int16))
