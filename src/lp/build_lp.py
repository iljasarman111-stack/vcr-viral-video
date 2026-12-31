import json
head=open('ht_head.js').read().split('\n');head[1]=head[1].replace('lib.js','lib_cw.js');head[2]="const K={DOOR:1.3,SNEAK:2.3,BURG:4.4,CACK:5.85,DAYS:6.55,SIL:7.6,NOTE:8.4,CHIN:9.4,CHIN2:9.95,LAUGH:10.5,LOOP:12.4,CARD:13.0,TAP:13.55,DUR:14.9};"
segs=json.load(open('voice_lp_segs.json'))
open('lp.html','w').write('\n'.join(head)+'\n'+open('fr_lib.js').read()+'\nconst SEGS='+json.dumps(segs)+';\n'+open('talk.js').read()+'\n'+open('wt_lib.js').read()+'\n'+open('lp_body.js').read())
