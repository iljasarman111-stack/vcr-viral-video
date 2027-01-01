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
def crunch(t0,n,dt=.13,g=.22):
    for k in range(n):add(noise(.06,700,5000,30),t0+k*dt,g*(.7+.3*(k%2)))
def thud(t0,g=.4):add(bs(36,.25),t0,g);add(noise(.08,80,600,25),t0,g*.6)
def crunch(t0,n,dt=.13,g=.22):
    for k in range(n):add(noise(.06,700,5000,30),t0+k*dt,g*(.7+.3*(k%2)))
def boing(t0,f0=220,d=.45,g=.3):
    t=T(d);f=f0*(1+.35*np.sin(2*np.pi*14*t)*np.exp(-t*4))*(1+t*.6);ph=2*np.pi*np.cumsum(f)/SR;add(np.sin(ph)*env(t,d,.005,.2),t0,g)
def chomp(t0,g=.28):crunch(t0,2,.07,g);add(bs(40,.08),t0,g*.5)
from scipy.signal import butter as _bt,sosfilt as _sf
_rs=np.random.RandomState(3)
def bark(t0,f0=560,d=.14,g=.3,tv=False):
    t=np.arange(int(d*SR))/SR;f=f0*(1.35-.65*t/d);ph=2*np.pi*np.cumsum(f)/SR
    y=np.sin(ph)+.55*np.sin(2*ph)+.3*np.sin(3*ph)+.35*_rs.randn(len(t))
    y=_sf(_bt(2,[300,3200] if not tv else [900,3500],btype='band',fs=SR,output='sos'),y)
    e=np.exp(-t*16)*(1-np.exp(-t*500));y=y*e;y/=abs(y).max();add(y,t0,g*(.55 if tv else 1))
def whine(t0,d=.5,g=.12):
    t=np.arange(int(d*SR))/SR;f=900+300*np.sin(t*9);ph=2*np.pi*np.cumsum(f)/SR;y=np.sin(ph)*np.sin(np.pi*t/d);y=_sf(_bt(2,[700,3000],btype='band',fs=SR,output='sos'),y);add(y/abs(y).max(),t0,g)
# HOOK: barking from the TV wakes her up
add(boom(),0,.5)
for k in range(4):bark(.105+k*.419,620,.13,.32,tv=True)
chime(.2,[84,88],.08,.05);groove(.3,4.74,.6,50,.13)
# owner playing (controller clicks), more TV barks and a whine
for k in range(6):add(noise(.02,2500,8000,120),1.5+k*.23,.08)
whine(2.2,.5,.1)
# TV close-up: the twin barks
whoosh(3.22,.3);add(boom(),3.25,.4)
for k in range(4):bark(3.37+k*.419,620,.13,.36,tv=True)
whine(4.4,.35,.1)
# she turns and freezes; SILENCE 4.85-5.9 (tiptoe)
thud(4.78,.2)
# the rush + stand up + reveal
whoosh(5.93,.35);for_=None
for k in range(4):thud(5.98+k*.07,.15)
add(boom(),6.35,.6);sting(6.36,.34);chime(6.4,[96,100,103],.1,.07);groove(6.45,12.95,.85,55,.14)
# she barks at herself, the twin barks back
for tt in(7.95,8.34,8.73):bark(tt,560,.14,.42)
for tt in(7.89,8.28,8.67,9.06):bark(tt+.12,620,.12,.3,tv=True)
# checks behind her for backup
whoosh(9.22,.3);add(key(76,.1),9.25,.12);add(key(83,.1),9.35,.12)
# barking again
for tt in(10.7,11.09,11.48):bark(tt,560,.14,.4)
for tt in(10.82,11.21):bark(tt,620,.12,.28,tv=True)
for tt in(11.78,12.23,12.68):bark(tt,560,.13,.3)
# subscribe card
whoosh(12.91,.4);add(boom(),12.95,.45);sting(12.95,.34);groove(12.97,15.0,.85,55,.15);add(noise(.04,2000,8000,80),13.5,.3);add(key(76,.08),13.5,.2)
chime(13.55,[96,100,96,100],.15,.09);chime(13.97,[96,100],.1,.09);add(choir(.8,[64,67,71,76]),13.52,.14)

from scipy.io import wavfile
_,v=wavfile.read('voice_dg.wav');v=v.astype(float)/32767;v=np.pad(v,(0,max(0,N-len(v))))[:N]
env2=np.convolve((np.abs(v)>.01).astype(float),np.ones(int(.25*SR))/int(.25*SR),'same');duck=1-0.8*np.clip(env2*3,0,1)
mus=np.stack([L,R],1);mus/=np.abs(mus).max();mus*=.5*duck[:,None]
g=np.ones(N);a,b=int(4.88*SR),int(5.9*SR);f=int(.04*SR);g[a-f:a]=np.linspace(1,0,f);g[a:b]=0;mus*=g[:,None]
m=mus+v[:,None]*1.0;m=m[:int(15.0*SR)];m[-int(.12*SR):]*=np.linspace(1,0,int(.12*SR))[:,None];m/=np.abs(m).max()*1.1;wavfile.write('dg.wav',SR,(m*32767).astype(np.int16))
