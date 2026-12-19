# Generic person cutout for service artworks: crop -> BiRefNet lite -> main component -> edge decontamination
# -> body clipped round below the circle centre -> canvas 2r x 2r/0.837 (circle top at 16.3%).
import sys, os, json
from PIL import Image, ImageDraw
import numpy as np
from scipy.ndimage import gaussian_filter, label, binary_dilation
src, box, circ, name = sys.argv[1], json.loads(sys.argv[2]), json.loads(sys.argv[3]), sys.argv[4]
cut = [json.loads(a) for a in sys.argv[5:]]  # optional polygons (crop coords) to erase from alpha
crop = Image.open(src).convert('RGB').crop(tuple(box))
cache = f'/tmp/cut/{name}-alpha.png'
if not os.path.exists(cache):
    from rembg import remove, new_session
    remove(crop, session=new_session('birefnet-general-lite')).save(cache)
al = np.array(Image.open(cache))[..., 3].astype(np.float32) / 255
rgb = np.array(crop).astype(np.float32)
H, W = al.shape
for poly in cut:
    m = Image.new('L', (W, H), 0); ImageDraw.Draw(m).polygon([tuple(p) for p in poly], fill=255)
    al[np.array(m) > 0] = 0
lab, n = label(al > 0.3)
if n:
    sizes = [(lab == i).sum() for i in range(1, n + 1)]; main = lab == (1 + int(np.argmax(sizes)))
    al[~binary_dilation(main, iterations=4)] = 0
w = (al > 0.95).astype(np.float32)
num = np.stack([gaussian_filter(rgb[..., i] * w, 3) for i in range(3)], -1); den = gaussian_filter(w, 3)[..., None] + 1e-4
t = ((1 - al) * 1.6).clip(0, 1)[..., None] * (al > 0.01)[..., None]
rgb = rgb * (1 - t) + (num / den) * t
cx, cy, r = circ[:3]
hx = circ[3] if len(circ) > 3 else cx
yy, xx = np.mgrid[0:H, 0:W]
d = np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2)
circle = np.clip(r - d + 0.5, 0, 1)
# Outside the circle only the head and neck break out (a soft column over the centre); shoulders stay inside.
col = np.clip((0.62 * r - np.abs(xx - hx)) / 6 + 0.5, 0, 1)
keep = np.where(yy < cy, np.maximum(circle, col), circle)
out = Image.fromarray(np.dstack([rgb, al * keep * 255]).clip(0, 255).astype(np.uint8), 'RGBA')
CH = round(2 * r / 0.837); top = cy + r - CH
canvas = Image.new('RGBA', (2 * r, CH), (0, 0, 0, 0))
canvas.paste(out, (-(cx - r), -top))
bb = out.getbbox(); print(name, 'head top', bb[1], 'canvas top', top, 'clipped' if bb[1] < top else 'ok')
canvas.save(f'/tmp/cut/{name}-master.png')
for wd, q in [(640, 84), (400, 82)]:
    s = canvas.resize((wd, round(CH * wd / (2 * r))), Image.LANCZOS); p = f'/tmp/cut/{name}-{wd}.webp'; s.save(p, 'WEBP', quality=q, method=6); print(wd, s.size, os.path.getsize(p))
s = Image.open(f'/tmp/cut/{name}-640.webp').convert('RGBA'); sc = 640 / (2 * r)
tiles = []
for bgc, fill in [((11, 23, 32), (32, 180, 229)), ((251, 249, 244), (45, 143, 133))]:
    c = Image.new('RGBA', s.size, bgc + (255,)); dr = ImageDraw.Draw(c); rr = r * sc; ccy = (cy - top) * sc
    dr.ellipse((320 - rr, ccy - rr, 320 + rr, ccy + rr), fill=fill + (255,)); c.alpha_composite(s); tiles.append(c.convert('RGB'))
wimg = Image.new('RGB', (s.width * 2, s.height)); [wimg.paste(t, (i * s.width, 0)) for i, t in enumerate(tiles)]; wimg.save(f'/tmp/cut/{name}-check.jpg', quality=85)
