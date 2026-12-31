"""Prépare les visuels du site. Usage : python3 images.py <dossier des sources>"""
import sys,os
from PIL import Image,ImageOps
Image.MAX_IMAGE_PIXELS=None
S=sys.argv[1]; O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','site','img')
def out(name,src,box=None,w=1800,q=80,px=None):
    im=Image.open(os.path.join(S,src))
    if im.mode=='CMYK': im=im.convert('RGB')
    im=im.convert('RGBA') if im.mode in('RGBA','LA','P') else im.convert('RGB')
    if px: im=im.crop(px)
    if box: W,H=im.size; im=im.crop((int(box[0]*W),int(box[1]*H),int(box[2]*W),int(box[3]*H)))
    if im.width>w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    im.save(os.path.join(O,name+'.webp'),quality=q,method=6)
k=2480/986
def oc(name,f,x0,y0,x1,y1): out(name,f'pi/oc-{f:03d}.jpg',px=tuple(int(v*k)+d for v,d in((x0,4),(y0,4),(x1,-4),(y1,-4))),w=1000)
J=[
('hero','pi/oc-012.jpg',(0,0,1,.9),2400),('oceanid','pi/oc-014.jpg',(0,0,1,.9),2200),('oceanid-piscine','pi/oc-010.jpg',(0,0,1,.9),2000),
('oceanid-plan','pi/ocplan-000.jpg',(.1,.2,.92,.94),1800),('oceanid-carte','pi/ocsit-03.jpg',(0,0,1,.725),1800),
('lilia-flores','m/lilia_flores_images_exterieurs_3.png',None,1600),('lilia-flores-rue','m/lilia_flores_images_exterieurs_1.png',None,1600),('lilia-flores-jardin','m/lilia_flores_images_exterieurs_2.png',None,1600),('lilia-flores-carte','m/Carte-aerienne-dacces-a-Lilia-Flores.png',None,1600),
('lilia-beach','v3/lb_76.jpg',None,2200),('lilia-beach-lots','v3/lb_72.5.jpg',None,2000),('lilia-beach-villas','v3/lb_61.jpg',(0,.02,1,.93),2000),('lilia-beach-plan','m/plan-de-masse-lilia-beach.png',None,1500),('lilia-beach-marais','v3/lb_81.jpg',None,1800),
('abraj','m/abraj_al_mouhit_hero_slider2.png',None,1600),('abraj-facade','m/abraj_al_mouhit_hero_slider1.png',None,1600),('abraj-plan','pi/abplan-05.jpg',(.03,.12,.97,.93),1500),('abraj-carte','pi/absit-03.jpg',(.062,.1,.935,.88),1200),('abraj-t3','pi/ab-000.jpg',None,1200),('abraj-t4','pi/ab-001.jpg',None,1200),
('chantier-fondations','v3/ab_86.jpg',(0,.17,1,1),1800),('chantier-pompe','v3/ab_22.jpg',(0,.17,1,1),1800),
('chantier-reseaux','v3/cz_141.jpg',(0,.14,1,1),1800),('chantier-equipe','v3/cz_41.jpg',(0,.14,1,1),1800),('chantier-pelle','v3/cz_47.jpg',(0,.15,1,1),1800),('chantier-voirie','v3/cz_121.jpg',(0,.14,.88,1),1700),('chantier-plans','v2/cz_170.jpg',(0,.15,1,1),1800),
('showroom','v3/cz_154.jpg',(0,.13,1,1),1800),
('city-zen','m/city_zen_slider_wallpaper_4.png',None,1600),('city-zen-villa','m/city_zen_cover_project_wallpaper.webp',None,1200),('city-zen-vue','m/Quartier-moderne-cityzen.png',None,1600),('city-zen-tranches','m/CITYZEN-VUE-PLAN-scaled.jpg',None,1800),('city-zen-plan-1','pi/czplan-5.jpg',(.055,0,.98,1),2000),('city-zen-plan-2','pi/czplan-6.jpg',(.055,0,.96,1),2000),
('akenza','m/golf.jpeg',None,1600),('akenza-atlas','m/516796575_122208589418041298_7994875259181554071_n.jpg',None,960),('akenza-villa','m/aken.png',None,1600),('akenza-plan','m/Plan-de-masse-akenza.png',None,1600),
('atlas-signature','m/atlassi.png',None,1600),('atlas-signature-villa','m/Asset-12.png',None,684),('atlas-signature-piscine','m/Asset-11.png',None,937),
('atlas-luxury','m/slides.png',None,1600),('atlas-luxury-jardin','m/atlas-luxury.png',None,1536),('atlas-luxury-piscine','m/piscine-alv.png',None,1400),('atlas-luxury-vue','m/atlas.png',None,1400),
('ismailia','m/ismailia.png',None,1600),('ismailia-plan','m/Plan-masse-ismailia.png',None,1536),
]+[(f'akenza-plan-{i}',f'm/partie-{i}.png',None,1480) for i in(1,2,3,4)]+[
('t-rivage','m/Studio-2.png',None,900),('t-marin','m/1-chambre.png',None,900),('t-lagune','m/2-chambres-2.png',None,900),('t-mistral','m/2-chambres-kitchenette-2.png',None,900),('t-cote','m/3-chambres.png',None,900),
('t-iris','m/Appartement-1.png',None,900),('t-jasmine','m/appart-2.png',None,900),('t-lys','m/appart-3.png',None,900)]
for n,s,b,w in J: out(n,s,b,w,q=76 if w>1500 else 80)
oc('oc-salon',4,32,281,339,466);oc('oc-chambre',4,119,28,495,274);oc('oc-cuisine',4,695,281,956,466)
oc('oc-sejour',6,32,281,397,466);oc('oc-bain',4,742,28,961,273);oc('oc-enfants',8,298,281,536,466)
# logos
for n,s in(('logo-blanc','m/lys-immo-logo-blanc-transparent.png'),('logo-marine','m/lys_immo_favcon.png')):
    im=Image.open(os.path.join(S,s)).convert('RGBA'); im=im.crop(im.getchannel('A').getbbox()); im.thumbnail((400,400)); im.save(os.path.join(O,n+'.webp'),quality=92)
im=Image.open(os.path.join(S,'m/lys_immo_favcon_whitebg.png')).convert('RGB');im.thumbnail((192,192));im.save(os.path.join(O,'favicon.png'))
im=Image.open(os.path.join(S,'pi/oc-012.jpg')).convert('RGB');ImageOps.fit(im,(1200,630)).save(os.path.join(O,'partage.jpg'),quality=82)
# Images d'ambiance générées (dossier src/ambiance) : jamais utilisées pour montrer un projet réel
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'ambiance')
def ambiance():
    for n,w,q in(('hero',2400,84),('ciel',2000,86),('entree',1100,82),('dossier',1500,80),('cote',1500,80),('salon',1500,80),('lot',1500,80),('facade',1500,80)):
        im=Image.open(os.path.join(A,n+'.png')).convert('RGB')
        im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS); im.save(os.path.join(O,'a-'+n+'.webp'),quality=q,method=6)
ambiance()
