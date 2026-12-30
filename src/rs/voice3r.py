import sys,os;sys.path.insert(0,'/root/.claude/skills/synced/12ee042d-f3cb-47cb-ab39-71dd7217cfb7_b51bc42c-bb44-4355-9218-b445d671ec60/vcr-viral/scripts');os.environ['PIPER_VOICE']='/home/claude/rhasspy/piper/etc/test_voice.onnx'
from tts import *
from scipy.signal import resample_poly,butter,sosfilt
SR=48000
DEEP=.96   # a little warmer than the test voice, not so deep that it gets muffled
# clarity chain: no echo, mud cut, strong presence, crisp consonants
FXM='aresample=48000,highpass=f=70,aexciter=amount=1.5:drive=4:blend=0:freq=2200,equalizer=f=120:t=q:w=1:g=2.5,equalizer=f=300:t=q:w=1.2:g=-3,equalizer=f=2300:t=q:w=1:g=4,equalizer=f=4200:t=q:w=1.2:g=2,acompressor=threshold=0.09:ratio=4:attack=3:release=90:makeup=2.2,alimiter=limit=0.9:level=false'
FX='aresample=48000,highpass=f=95,aexciter=amount=2:drive=5:blend=0:freq=2500,equalizer=f=170:t=q:w=1:g=1.5,equalizer=f=330:t=q:w=1.2:g=-3,equalizer=f=2600:t=q:w=1:g=4,equalizer=f=4800:t=q:w=1.2:g=2.5,equalizer=f=7500:t=q:w=1:g=1.5,acompressor=threshold=0.09:ratio=4:attack=3:release=90:makeup=2.2,alimiter=limit=0.9:level=false'
ROLE={'n':.96,'f':1.04,'m':.8,'b':.76,'y':.88,'d':.71,'g':.97}
def take(p,ls,lift,role='n'):
    D=ROLE[role]
    T=[]
    for k in range(9):
        a=say(p,ls*D,.74,.95)
        try: m,lo,hi=f0(a)
        except Exception: continue
        T.append((hi/lo,a,m,len(a)))
    mm=np.median([t[2] for t in T]);dd=np.median([t[3] for t in T])
    ok=[t for t in T if abs(t[2]/mm-1)<.12 and t[3]<=dd*1.03 and t[3]>=dd*.92] or T
    best=max(ok,key=lambda t:t[0]);a=best[1];r=D*(1.03 if lift else 1.0)
    return resample_poly(a,int(round(1000/r)),1000)
rs=np.random.RandomState(7)
def breath(n):
    b=rs.randn(n);b=sosfilt(butter(2,[700,2600],btype='band',fs=SR,output='sos'),b);e=np.sin(np.linspace(0,np.pi,n))**2;b=b*e;return b/abs(b).max()*.03
import json
def build(L,out):
    T=np.zeros(SR*15);ends=[];segs=[]
    for i,row in enumerate(L):
        st,p,ls,lift=row[:4];role=row[4] if len(row)>4 else 'n'
        a=take(p,ls,lift,role);wavfile.write('r.wav',16000,(a/abs(a).max()*.9*32767).astype(np.int16))
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i','r.wav','-af',FXM if role in ('m','b','y','d') else FX,'-ac','1','p.wav'],check=True)
        _,w=wavfile.read('p.wav');w=w/32768;w*=.16/np.sqrt((w[abs(w)>.02]**2).mean());j=int(st*SR)
        if (not ends and st>.3) or (ends and st-ends[-1]>.36):
            n=int(.2*SR);a0=j-n-int(.05*SR);T[a0:a0+n]+=breath(n)
        T[j:j+len(w)]+=w;ends.append(st+len(w)/SR);env=[round(float(np.sqrt((w[k:k+SR//25]**2).mean())),3) for k in range(0,len(w),SR//25)];segs.append({'role':role,'start':st,'end':round(ends[-1],3),'env25':env});print(i,st,'end',round(ends[-1],2),'next' if i+1<len(L) else '',L[i+1][0] if i+1<len(L) else '')
    wavfile.write(out,SR,(np.clip(T,-1,1)*32767).astype(np.int16));json.dump(segs,open(out.replace('.wav','_segs.json'),'w'))
