import os,glob
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__));S=D+'/../site/img/'
for f in glob.glob(S+'*.webp'):
    o=D+'/apercu-img/'+os.path.basename(f)
    if os.path.exists(o) and os.path.getmtime(o)>os.path.getmtime(f):continue
    i=Image.open(f);w=1700 if os.path.basename(f) in('a-hero.webp','a-ciel.webp') else 1100;i.thumbnail((w,w));i.save(o,quality=74,method=5)
