import json
head=open('ht_head.js').read().split('\n');head[1]=head[1].replace('lib.js','lib_cw.js');head[2]="const K={OWN:1.4,TVCU:3.25,TURN:4.75,SIL:5.0,RUSH:5.95,BARK:7.75,BACK:9.1,AGAIN:10.4,LIKES:11.55,CARD:12.95,TAP:13.5,DUR:15.0};"
segs=json.load(open('voice_dg_segs.json'))
open('dg.html','w').write('\n'.join(head)+'\n'+open('fr_lib.js').read()+'\nconst SEGS='+json.dumps(segs)+';\n'+open('talk.js').read()+'\n'+open('wt_lib.js').read()+'\n'+open('dg_body.js').read())
