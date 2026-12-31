import json
head=open('ht_head.js').read().split('\n');head[1]=head[1].replace('lib.js','lib_cw.js');head[2]="const K={SETUP:2.15,ON:3.7,CHASE:4.6,BOOM:5.6,CHEW:6.15,SIL:7.15,MUNCH:8.3,DROP:9.6,BUMP:10.75,CATCH:11.7,QUOTE:12.9,CARD:15.45,TAP:16.0,DUR:17.2};"
segs=json.load(open('voice_cw_segs.json'))
open('cw.html','w').write('\n'.join(head)+'\n'+open('fr_lib.js').read()+'\nconst SEGS='+json.dumps(segs)+';\n'+open('talk.js').read()+'\n'+open('cw_body.js').read())
