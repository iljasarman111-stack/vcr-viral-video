import json
head=open('ht_head.js').read().split('\n');head[1]=head[1].replace('lib.js','lib_cw.js');head[2]="const K={NOPLAY:2.25,WATCH:4.2,SIL:6.3,WHY:7.4,FAC:7.85,BACK:10.4,WALLET:12.1,LOOP:12.9,CARD:13.8,TAP:14.35,DUR:15.6};"
segs=json.load(open('voice_wt_segs.json'))
open('wt.html','w').write('\n'.join(head)+'\n'+open('fr_lib.js').read()+'\nconst SEGS='+json.dumps(segs)+';\n'+open('talk.js').read()+'\n'+open('wt_lib.js').read()+'\n'+open('wt_body.js').read())
