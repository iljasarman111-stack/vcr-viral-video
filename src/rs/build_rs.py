import json
head=open('ht_head.js').read().split('\n');head[2]="const K={L2:1.48,L3:3.4,SIL:5.3,TW:6.4,CMP:8.0,REACT:9.1,CARD:11.3,TAP:11.85,DUR:13.0};"
segs=json.load(open('voice_rs_segs.json'))
open('rs.html','w').write('\n'.join(head)+'\n'+open('fr_lib.js').read()+'\nconst SEGS='+json.dumps(segs)+';\n'+open('talk.js').read()+'\n'+open('rs_body.js').read())
