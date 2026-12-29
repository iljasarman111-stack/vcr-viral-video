import sys,os;sys.path.insert(0,'/root/.claude/skills/synced/12ee042d-f3cb-47cb-ab39-71dd7217cfb7_b51bc42c-bb44-4355-9218-b445d671ec60/vcr-viral/scripts');os.environ['PIPER_VOICE']='/home/claude/rhasspy/piper/etc/test_voice.onnx'
from tts import *
SR=48000
L=[(0.05,'hiː tˈoʊld hɪz bˈɛst fɹˈɛnd hiː fɚɡˈɑːt sˈʌmθɪŋ...',.74),(2.1,'ænd sˈiːkɹɪtli bˈɔːt hɪm dʒˌiːtˌiːˈeɪ sˈɪks!',.74),(3.95,'ˈiːvən wɪð mˈʌni tˈaɪt!',.78),(6.0,'bˌʌt hɪz fɹˈɛnd...',.82),(6.9,'hæd sˈiːkɹɪtli bˈɔːt hˈɪm wˈʌn tˈuː... ɔn hɪz bˈɜːθdeɪ!',.74),(9.35,'sˈeɪm stˈɔːɹ. sˈeɪm kæʃˈɪɹ!',.78),(11.05,'ɹˈiːl fɹˈɛndz. fˈɑːloʊ fɔːɹ mˈoːɹ!',.76)]
FX='aresample=48000,highpass=f=75,aexciter=amount=1.5:drive=5:blend=0:freq=3000,equalizer=f=160:t=q:w=1:g=2,equalizer=f=3200:t=q:w=1.1:g=2.5,acompressor=threshold=0.12:ratio=3:attack=6:release=120:makeup=2,alimiter=limit=0.9:level=false'
T=np.zeros(SR*15);G={4:1.1,5:1.08}
for i,(st,p,ls) in enumerate(L):
    a=say(p,ls,.78,.9);wavfile.write('r.wav',16000,(a*.9*32767).astype(np.int16))
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','r.wav','-af',FX,'-ac','1','p.wav'],check=True)
    _,w=wavfile.read('p.wav');w=w/32768;w*=.16*G.get(i,1)/np.sqrt((w[abs(w)>.02]**2).mean());j=int(st*SR);T[j:j+len(w)]+=w;print(i,st,round(len(w)/SR,2),round(st+len(w)/SR,2))
wavfile.write('voice_fr.wav',SR,(np.clip(T,-1,1)*32767).astype(np.int16))
