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
# HOOK: 3 AM hallway, game sounds behind the door
add(boom(),0,.4);chip(0,2.45,.1,siren=1);add(noise(.6,80,400,4),.05,.12);groove(0,2.4,.4,40,.26)
for k in range(4):add(noise(.08,300,2000,30),.3+k*.55,.06)
whoosh(1.18,.22);add(boom(),1.2,.25)
# ENTER: tiptoe steps, the game louder
whoosh(2.43,.3);add(boom(),2.46,.3);chip(2.46,4.6,.15,siren=1)
for k in range(6):add(key(72+(k%2)*3,.05),2.6+k*.3,.06)
# SILENCE 4.62-5.93
# TURN: whoosh, hit, SLURP
whoosh(5.92,.45);add(boom(),5.96,.6);add(choir(.8,[50,53,57,62]),6.0,.14)
for k in range(9):add(noise(.07,900,3600,28),6.15+k*.08,.13)
add(noise(.2,600,2200,10),6.9,.06);groove(6.2,9.45,.8,45,.2);chip(6.2,9.45,.07,siren=1)
add(boom(),7.0,.3)
# BACK to the game: another slurp, then deadpan
whoosh(9.48,.3)
for k in range(6):add(noise(.07,900,3600,28),9.55+k*.07,.1)
groove(9.9,12.3,.6,43,.22);chip(9.9,12.3,.08,siren=1)
# subscribe card
whoosh(12.31,.4);add(boom(),12.36,.45);sting(12.36,.34);groove(12.38,14.1,.85,55,.15);add(noise(.04,2000,8000,80),12.9,.3);add(key(76,.08),12.9,.2)
chime(12.95,[96,100,96,100],.15,.09);chime(13.37,[96,100],.1,.09);add(choir(.8,[64,67,71,76]),12.92,.14)

from scipy.io import wavfile
_,v=wavfile.read('voice_mm.wav');v=v.astype(float)/32767;v=np.pad(v,(0,max(0,N-len(v))))[:N]
env2=np.convolve((np.abs(v)>.01).astype(float),np.ones(int(.25*SR))/int(.25*SR),'same');duck=1-0.86*np.clip(env2*3,0,1)
mus=np.stack([L,R],1);mus/=np.abs(mus).max();mus*=.48*duck[:,None]
g=np.ones(N);a,b=int(4.62*SR),int(5.93*SR);f=int(.04*SR);g[a-f:a]=np.linspace(1,0,f);g[a:b]=0;mus*=g[:,None]
m=mus+v[:,None]*1.0;m=m[:int(14.1*SR)];m[-int(.12*SR):]*=np.linspace(1,0,int(.12*SR))[:,None];m/=np.abs(m).max()*1.1;wavfile.write('mm.wav',SR,(m*32767).astype(np.int16))
