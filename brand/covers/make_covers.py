import json,sys
from PIL import Image,ImageDraw,ImageFont,ImageFilter
FONT='/usr/share/fonts/truetype/google-fonts/ofl/archivoblack/ArchivoBlack-Regular.ttf'
DK=(18,7,40)
T={'dad':["DAD'S BIG","SECRET"],'gmx':["SHE ASKED","THE RADIO"],'friend':["HIS FRIEND'S","GIFT"],'contract':["SHE SIGNED","IT"],'teacher':["NO","HOMEWORK?!"],'preg':["GTA 6 ON","THIS?!"],'gm82':["GRANDMA, 82","GAMER!"],'basket':["WHO SENT","IT?"],'police':["COPS DID","THIS?!"],'birth':["DURING THE","BIRTH?!"],'photo':["ONE PHOTO.","GONE."],'python':["A PYTHON","STOLE IT"],'atm':["HE TOWED","AN ATM"],'patch':["PATCHED?","NOPE."],'xhouse':["BEAT THIS","HOUSE"],'tank':["HIS TANK IS","LEGAL?!"],'snow':["SNOW IN","VICE CITY?"],'law':["HE OBEYED","EVERY LAW"]}
CROP=json.load(open('cover_crops.json'))
def grad(w,h,c1,c2):
    g=Image.new('RGB',(1,h));
    for y in range(h):
        k=y/(h-1);g.putpixel((0,y),tuple(int(c1[i]+(c2[i]-c1[i])*k) for i in range(3)))
    return g.resize((w,h))
def make(k):
    W,H=1080,1920;cv=grad(W,H,(36,16,79),(120,40,150))
    fr=Image.open(f'covers/full/{k}.png').convert('RGB')
    x0,y0,w=CROP.get(k,[40,280,1000]);h=int(w*1210/1000)
    pic=fr.crop((x0,y0,x0+w,y0+h)).resize((1000,1210),Image.LANCZOS)
    m=Image.new('L',(1000,1210),0);ImageDraw.Draw(m).rounded_rectangle((0,0,999,1209),46,fill=255)
    sh=Image.new('RGBA',(W,H),(0,0,0,0));ImageDraw.Draw(sh).rounded_rectangle((40+10,430+14,1040+10,1640+14),50,fill=(10,4,24,200));sh=sh.filter(ImageFilter.GaussianBlur(10))
    cv=cv.convert('RGBA');cv.alpha_composite(sh)
    d=ImageDraw.Draw(cv);d.rounded_rectangle((32,422,1048,1648),54,fill=DK)
    cv.paste(pic,(40,430),m)
    lines=T[k];d=ImageDraw.Draw(cv)
    fs=150
    while True:
        f=ImageFont.truetype(FONT,fs)
        if max(d.textlength(l,font=f) for l in lines)<=960 or fs<60:break
        fs-=4
    lh=int(fs*1.08);tot=lh*len(lines);y=int(225-tot/2+lh/2)
    for i,l in enumerate(lines):
        yy=y+i*lh
        d.text((540+7,yy+10),l,font=f,fill=DK,anchor='mm',stroke_width=16,stroke_fill=DK)
        d.text((540,yy),l,font=f,fill=(255,211,74),anchor='mm',stroke_width=16,stroke_fill=DK)
    cv.convert('RGB').save(f'covers/out/{k}.png')
import os;os.makedirs('covers/out',exist_ok=True)
for k in (sys.argv[1:] or T):make(k)
