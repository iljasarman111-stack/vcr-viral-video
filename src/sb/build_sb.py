import json
head=open('ht_head.js').read().split('\n');head[1]=head[1].replace('lib.js','lib_cw.js');head[2]="const K={TVCU:1.0,BURST:2.8,SNAP:4.55,LEAVE:6.36,TEXT:7.0,KITCH:7.75,SIL:8.5,FRIENDS:9.45,FLASH:11.15,PLENTY:14.05,CARD:15.5,TAP:16.05,DUR:17.6};"
segs=json.load(open('voice_sb_segs.json'))
open('sb.html','w').write('\n'.join(head)+'\n'+open('fr_lib.js').read()+'\nconst SEGS='+json.dumps(segs)+';\n'+open('talk.js').read()+'\n'+open('wt_lib.js').read()+'\n'+open('sb_lib.js').read()+'\n'+open('sb_body.js').read())
