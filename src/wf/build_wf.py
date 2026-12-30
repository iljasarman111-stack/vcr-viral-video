import json
head=open('ht_head.js').read().split('\n');head[2]="const K={L2:2.62,L3:4.43,SIL:5.95,TW:6.86,BEACH:8.15,MAN:8.55,CHEER:9.21,REACT:9.7,CARD:11.68,TAP:12.22,DUR:13.0};"
segs=json.load(open('voice_wf_segs.json'))
open('wf.html','w').write('\n'.join(head)+'\n'+open('fr_lib.js').read()+'\nconst SEGS='+json.dumps(segs)+';\n'+open('talk.js').read()+'\n'+open('wf_body.js').read())
