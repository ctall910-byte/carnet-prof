"""Fabrique les icônes de l'appli Android à partir de icons/icon-512.png."""
import os,sys
from PIL import Image, ImageDraw
src=Image.open(sys.argv[1]).convert('RGBA');res=sys.argv[2]
for dossier,t in (('mdpi',48),('hdpi',72),('xhdpi',96),('xxhdpi',144),('xxxhdpi',192)):
    d=os.path.join(res,'mipmap-'+dossier);os.makedirs(d,exist_ok=True)
    im=src.resize((t,t),Image.LANCZOS);im.save(os.path.join(d,'ic_launcher.png'))
    masque=Image.new('L',(t,t),0);ImageDraw.Draw(masque).ellipse((0,0,t-1,t-1),fill=255)
    rond=Image.new('RGBA',(t,t),(0,0,0,0));rond.paste(im,(0,0),masque);rond.save(os.path.join(d,'ic_launcher_round.png'))
print('icônes créées')
