# Inputs: /tmp/a_crop.png = crop (820,120)-(1700,1060) of public/imagenes/banco/con-personas/reunion-tres-personas-oficina.jpg
# (repo Senavia-Corp/intercredit-solution); /tmp/a_bir.png = that crop through rembg with birefnet-general-lite.
# Output: the master PNG next to this file and the two WebP in dist/assets/artwork/.
# Person cutout for the Credit Repair artwork. Source: banco/con-personas/reunion-tres-personas-oficina.jpg (Unsplash).
from PIL import Image, ImageDraw
import numpy as np, os
from scipy.ndimage import gaussian_filter, label
crop=np.array(Image.open('/tmp/a_crop.png').convert('RGB')).astype(np.float32)
al=np.array(Image.open('/tmp/a_bir.png'))[...,3].astype(np.float32)/255
H,W=al.shape
yy,xx=np.mgrid[0:H,0:W]
# 1) shoulder line hidden by the neighbour's hair: drop everything above the line (720,430)->(880,575)
x0,y0,x1,y1=640,392,880,578
liney=y0+(xx-x0)*(y1-y0)/(x1-x0)
above=(xx>=x0)&(yy<liney)
al[above]=0
# soften that synthetic edge (1.2px)
edge=np.abs(yy-liney)<1.5
al[(xx>=x0)&edge]*=0.5
# 2) clone the sleeve over the hair left below the line
tri=(xx>=700)&(yy>=liney)&(yy<590)
src_y=np.clip(yy+120,0,H-1)
crop[tri]=crop[src_y[tri],xx[tri]]
# feather the seam where the clone meets the real sleeve
band=(xx>=700)&(yy>=575)&(yy<605)
sm=np.stack([gaussian_filter(crop[...,i],2.5) for i in range(3)],-1)
crop[band]=sm[band]
# 3) keep the main component
lab,n=label(al>0.3); sizes=[(lab==i).sum() for i in range(1,n+1)]; main=lab==(1+int(np.argmax(sizes)))
from scipy.ndimage import binary_dilation
al[~binary_dilation(main,iterations=4)]=0
# 4) colour decontamination on the soft edge
w=(al>0.95).astype(np.float32)
num=np.stack([gaussian_filter(crop[...,i]*w,3) for i in range(3)],-1); den=gaussian_filter(w,3)[...,None]+1e-4
t=((1-al)*1.6).clip(0,1)[...,None]*(al>0.01)[...,None]
rgb=crop*(1-t)+(num/den)*t
# 5) circle: the body below the circle centre is clipped round; the head breaks out of the top
cx,cy,r=470,560,380
d=np.sqrt((xx-cx)**2+(yy-cy)**2)
keep=np.where(yy<cy,1.0,np.clip(r-d+0.5,0,1))
out=np.dstack([rgb,al*keep*255]).clip(0,255).astype(np.uint8)
o=Image.fromarray(out,'RGBA'); bb=o.getbbox(); print('bbox',bb)
o=o.crop((cx-r,bb[1],cx+r,cy+r)); print('canvas',o.size,'circle cy',cy-bb[1],'r',r)
os.makedirs('/tmp/art',exist_ok=True)
o.save('/tmp/art/person-master.png')
for wd,q in [(640,84),(400,82)]:
    s=o.resize((wd,round(o.height*wd/o.width)),Image.LANCZOS);p=f'/tmp/art/credit-repair-person-{wd}.webp';s.save(p,'WEBP',quality=q,method=6);print(wd,s.size,os.path.getsize(p))
s=Image.open('/tmp/art/credit-repair-person-640.webp').convert('RGBA');sc=640/o.width
tiles=[]
for bgc,fill in [((11,23,32),(32,180,229)),((251,249,244),(45,143,133)),((60,70,75),(158,179,66))]:
    c=Image.new('RGBA',s.size,bgc+(255,));dr=ImageDraw.Draw(c); ccx=r*sc; ccy=(cy-bb[1])*sc; rr=r*sc
    dr.ellipse((ccx-rr,ccy-rr,ccx+rr,ccy+rr),fill=fill+(255,)); c.alpha_composite(s); tiles.append(c.convert('RGB'))
wimg=Image.new('RGB',(s.width*3,s.height));[wimg.paste(t,(i*s.width,0)) for i,t in enumerate(tiles)];wimg.thumbnail((1800,800));wimg.save('/tmp/p_both.jpg',quality=88)
