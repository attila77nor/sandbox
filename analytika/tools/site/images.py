"""Derives the web images of the site from the front-page photograph of the current analytika.no
(the Hardanger fjord, assets/photo/hardanger-fjord.jpg, 4221 x 2237). Writes AVIF, WebP and JPEG in three widths
and a 1200 x 630 sharing image to ../../site/assets/img/. Needs Pillow (with AVIF and WebP).   Run: python3 images.py"""
from pathlib import Path
from PIL import Image
root = Path(__file__).resolve().parents[2]
src = Image.open(root / 'assets/photo/hardanger-fjord.jpg').convert('RGB')
out = root / 'site/assets/img'; out.mkdir(parents=True, exist_ok=True)
W, H = src.size
for w in (1280, 1920, 2880):
    h = round(H * w / W)
    im = src.resize((w, h), Image.LANCZOS)
    im.save(out / f'hardanger-{w}.jpg', quality=80, optimize=True, progressive=True)
    im.save(out / f'hardanger-{w}.webp', quality=74, method=6)
    im.save(out / f'hardanger-{w}.avif', quality=52, speed=6)
# sharing image: the middle of the photograph at 1200 x 630
cw = round(H * 1200 / 630)
box = ((W - cw) // 2, 0, (W - cw) // 2 + cw, H)
src.crop(box).resize((1200, 630), Image.LANCZOS).save(out / 'og.jpg', quality=82, optimize=True, progressive=True)
for f in sorted(out.iterdir()): print(f.name, f.stat().st_size // 1024, 'kB')
