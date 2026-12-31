import json
head=open('ht_head.js').read().split('\n');head[1]=head[1].replace('lib.js','lib_cw.js');head[2]="const K={IGNORE:2.85,SPEND:4.95,SIL:8.0,CALL:8.85,TWIST:10.25,PART:12.7,CARD:14.25,TAP:14.8,DUR:16.3};"
segs=json.load(open('voice_qj_segs.json'))
lib=open('wt_lib.js').read()
cp=open('cp_body.js').read();i=cp.index('function phoneAt(');j=cp.index('\nfunction',i+10)
open('qj.html','w').write('\n'.join(head)+'\n'+open('fr_lib.js').read()+'\nconst SEGS='+json.dumps(segs)+';\n'+open('talk.js').read()+'\n'+lib+'\n'+cp[i:j]+'\n'+open('qj_body.js').read())
