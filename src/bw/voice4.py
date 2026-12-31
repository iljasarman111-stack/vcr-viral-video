# voice4: like voice3r, but men get a real-sounding male voice:
# formants down a little (-14%), pitch down a lot (about -32%), speed unchanged (rubberband)
import voice3r as V
from voice3r import *
RB={'f':'rubberband=pitch=1.05:formant=shifted,rubberband=pitch=1.12:formant=preserved',
    'b':'rubberband=pitch=0.86:formant=shifted,rubberband=pitch=0.80:formant=preserved',
    'm':'rubberband=pitch=0.88:formant=shifted,rubberband=pitch=0.82:formant=preserved',
    'd':'rubberband=pitch=0.84:formant=shifted,rubberband=pitch=0.78:formant=preserved'}
_take=V.take
def take(p,ls,lift,role='n'):
    if role not in RB: return _take(p,ls,lift,role)
    a=_take(p,ls,lift,'n')  # natural speed and pitch first
    wavfile.write('rb_in.wav',16000,(a/abs(a).max()*.9*32767).astype(np.int16))
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','rb_in.wav','-af',RB[role],'-ar','16000','rb_out.wav'],check=True)
    _,w=wavfile.read('rb_out.wav');return w/32768
V.take=take
build=V.build
