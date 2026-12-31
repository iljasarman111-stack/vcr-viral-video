import json
head=open('ht_head.js').read().split('\n');head[2]="const K={WIDE:2.65,CRASH:3.95,PUSH:6.45,MORN:8.35,BUZZ:9.45,GRAB:9.9,WIDE2:10.5,TURN:10.8,LAUGH:11.2,LUCK:12.6,CARD:13.75,TAP:14.3,DUR:15.6};"
segs=json.load(open('voice_bw_segs.json'))
open('bw.html','w').write('\n'.join(head)+'\n'+open('fr_lib.js').read()+'\nconst SEGS='+json.dumps(segs)+';\n'+open('talk.js').read()+'\n'+open('bw_body.js').read())
