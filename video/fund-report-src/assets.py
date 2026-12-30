# python3 assets.py <photo of Saudi notes and coins, 960x720> : makes public/fz/n*.jpg, c1.jpg, c2.jpg (do not commit them)
import sys
import numpy as np
from PIL import Image,ImageFilter,ImageEnhance,ImageDraw
im=Image.open(sys.argv[1]).convert('RGB').resize((960,720),Image.LANCZOS)
def tone(c,s,g):return ImageEnhance.Color(c).enhance(s).point([int(255*(i/255)**g) for i in range(256)]*3)
N={'500f':(645,42,934,169),'100f':(654,179,934,300),'50f':(666,309,934,426),'500b':(323,42,611,169),'100b':(333,178,611,300),'50b':(344,309,611,426)}
for n,b in N.items():tone(im.crop(b).resize((1024,466),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2,50,2)),1.75,1.75).save(f'public/fz/n{n}.jpg',quality=94)
for n,(cx,cy,r),ring,mid in(('c1',(66,195,40.5),(214,160,62),(196,202,210)),('c2',(67,95,45.5),(196,202,210),(222,170,72))):
    c=im.crop([int(v) for v in(cx-r,cy-r,cx+r,cy+r)]).resize((512,512),Image.LANCZOS).filter(ImageFilter.UnsharpMask(3,60,2)).convert('L')
    m=Image.new('L',(512,512),0);ImageDraw.Draw(m).ellipse((98,98,414,414),fill=255);m=m.filter(ImageFilter.GaussianBlur(2))
    base=np.asarray(Image.composite(Image.new('RGB',(512,512),mid),Image.new('RGB',(512,512),ring),m)).astype(float);l=np.asarray(c).astype(float)/235
    Image.fromarray(np.clip(base*(l[...,None]**1.25),0,255).astype('uint8')).save(f'public/fz/{n}.jpg',quality=94)
