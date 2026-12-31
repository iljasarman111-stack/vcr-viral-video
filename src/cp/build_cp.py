import json
head=open('ht_head.js').read().split('\n');head[2]="const K={FLASH:2.35,HER:5.8,OFF:6.6,SIL:7.15,TW:8.1,ASK:9.55,REACT:10.5,CARD:12.45,TAP:13.0,DUR:14.1};"
segs=json.load(open('voice_cp_segs.json'))
open('cp.html','w').write('\n'.join(head)+'\n'+open('fr_lib.js').read()+'\nconst SEGS='+json.dumps(segs)+';\n'+open('talk.js').read()+'\n'+open('cp_body.js').read())
