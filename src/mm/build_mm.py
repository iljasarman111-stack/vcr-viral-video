import json
head=open('ht_head.js').read().split('\n');head[2]="const K={ENT:2.45,SIL:4.7,TURN:5.95,BACK:9.5,CARD:12.35,TAP:12.9,DUR:14.1};"
segs=json.load(open('voice_mm_segs.json'))
open('mm.html','w').write('\n'.join(head)+'\n'+open('fr_lib.js').read()+'\nconst SEGS='+json.dumps(segs)+';\n'+open('talk.js').read()+'\n'+open('mm_body.js').read())
