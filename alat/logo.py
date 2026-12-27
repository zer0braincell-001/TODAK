# Membuat ulang logo, ikon, dan pratinjau tautan. Jalankan alat/gambar.sh dulu. Butuh: pip install pillow fonttools brotli
# ikon-512 dan ikon-penuh-512 (maskable) dibuat di bagian akhir.
from PIL import Image, ImageDraw, ImageFont
import subprocess, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
e=Image.open('.pxl-out/sprites/logo.png').convert('RGBA'); j=Image.open('sprites/judul.png').convert('RGBA'); print(e.getbbox(),j.size)
X=lambda im,k:im.resize((im.width*k,im.height*k),0)
X(e,14).save('logo/logo-lambang.png')
L=Image.new('RGBA',(72+8+172,72),(0,0,0,0)); L.alpha_composite(e,(0,0)); L.alpha_composite(j,(80,8)); X(L,6).save('logo/logo-panjang.png')
# ikon web
e.resize((48,48),Image.LANCZOS).save('favicon.png')
i=Image.new('RGBA',(192,192),(0,0,0,0)); i.alpha_composite(X(e,2).resize((144,144),0).resize((192,192),0) if 0 else e.resize((576,576),0).resize((192,192),Image.LANCZOS)); i.save('ikon-192.png')
a=Image.new('RGBA',(180,180),'#0c2c4a'); a.alpha_composite(X(e,2),(18,18)); a.convert('RGB').save('apple-touch-icon.png')
# pratinjau 1200x630 = 300x158 piksel besar, x4
bg=Image.open('sprites/arena_senja.png').convert('RGBA'); B=Image.new('RGBA',(300,158)); B.alpha_composite(bg.crop((140,150,440,308)))
v=Image.new('RGBA',(300,158)); d=ImageDraw.Draw(v)
for y in range(158): d.line((0,y,300,y),fill=(5,16,40,int(90+110*y/158)))
B.alpha_composite(v); B.alpha_composite(L,((300-L.width)//2,28))
O=X(B,4).crop((0,0,1200,630)); 
from fontTools.ttLib import TTFont
f=TTFont('pixelify-700.woff2'); f.flavor=None; f.save('/tmp/p7.ttf')
F=ImageFont.truetype('/tmp/p7.ttf',46); d=ImageDraw.Draw(O); t='Selami laut, rebut lagi cahayanya'; w=d.textlength(t,font=F)
for dx,dy in ((-4,0),(4,0),(0,-4),(0,4),(0,8)): d.text((600-w/2+dx,456+dy),t,font=F,fill='#10203f')
d.text((600-w/2,456),t,font=F,fill='#ffd23f'); O.convert('RGB').save('pratinjau.png',optimize=False)
S=Image.new('RGB',(1240,1010),'#ffffff'); S.paste(O.convert('RGB').resize((820,430)),(10,10)); 
for k,(c,x) in enumerate((('#ffffff',10),('#14141a',625))):
    p=Image.new('RGBA',(605,220),c); z=X(L,2); p.alpha_composite(z,((605-z.width)//2,38)); S.paste(p.convert('RGB'),(x,450))
q=Image.open('logo/logo-lambang.png').resize((380,380)); S.paste(q,(845,30),q)
x=20
for n in ('apple-touch-icon','ikon-192','favicon'):
    z=Image.open(f'{n}.png').convert('RGBA'); S.paste(z,(x,690),z); x+=z.width+30
z=Image.open('favicon.png').resize((16,16),Image.LANCZOS); S.paste(z,(x,690),z); z=z.resize((160,160),0); S.paste(z,(x+40,690),z); S.save('.pxl-out/logo-contoh.png')
o=Image.new('RGBA',(512,512),(0,0,0,0)); o.alpha_composite(X(e,7),(4,4)); o.save('ikon-512.png')
m=Image.new('RGBA',(512,512),'#0c2c4a'); m.alpha_composite(X(e,5),(76,76)); m.convert('RGB').save('ikon-penuh-512.png')
