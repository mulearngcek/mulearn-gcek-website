"""Run from repo root with Pillow: python3 scripts/prepare-team-portraits.py.
Verified photograph bounds exclude poster labels. Originals remain untouched.
"""
from pathlib import Path
from PIL import Image, ImageDraw
SOURCE = Path('public/images/team/2026-execom')
DEST = Path('public/images/team/2026/portraits')
CROPS = [
('37','sajith-b',(78,528,267,750)),
('37','mohammed-aaqib',(322,519,541,751)),
('37','karthik-s',(579,520,796,750)),
('37','hari-narayanan',(848,517,1062,750)),
('39 (1)','devika-krishnan-kv',(99,483,364,746)),
('39 (1)','jeevan-ps',(417,479,681,745)),
('39 (1)','muhammed-safwan-kp',(728,479,992,745)),
('39','sooryadath-p-k',(62,520,280,751)),
('39','sayana-u-v',(322,520,540,751)),
('39','dyuthi-k',(579,520,796,751)),
('39','malavika-suresh',(848,517,1062,750)),
('38 (1)','anandhu-o-p',(109,478,373,741)),
('38 (1)','fathima-fidha-k-a',(408,478,671,741)),
('38 (1)','abhinav-c',(706,478,970,741)),
('38','aghila-r-nair',(113,482,373,742)),
('38','soorya-dev',(408,483,671,746)),
('38','vishnujith-a',(716,483,976,746)),
]
DEST.mkdir(parents=True, exist_ok=True)
for suffix, slug, bounds in CROPS:
    source = SOURCE / f'WhatsApp Image 2026-08-22 at 14.56.{suffix}.jpeg'
    image = Image.open(source).convert('RGB').crop(bounds)
    image.save(DEST / f'{slug}.webp', quality=88, method=6)
    print(slug, image.size)

# The original artwork is also the chapter's first verified visual-archive entry.
POSTERS = {'37': 'leadership', '39 (1)': 'creative-media', '39': 'design-content',
           '38 (1)': 'interest-groups-one', '38': 'interest-groups-two'}
GALLERY = Path('public/images/gallery/2026/execom')
GALLERY.mkdir(parents=True, exist_ok=True)
for suffix, title in POSTERS.items():
    source = SOURCE / f'WhatsApp Image 2026-08-22 at 14.56.{suffix}.jpeg'
    Image.open(source).convert('RGB').save(
        GALLERY / f'execom-2026-{title}.webp', quality=85, method=6)

# One row per original, in printed order. Never enlarge the extracted images.
sheet = Image.new('RGB', (1120, 5 * 244), 'white')
draw = ImageDraw.Draw(sheet)
for row, suffix in enumerate(POSTERS):
    source = SOURCE / f'WhatsApp Image 2026-08-22 at 14.56.{suffix}.jpeg'
    strip = Image.open(source).crop((0, 462, 1080, 910))
    strip.thumbnail((400, 200))
    sheet.paste(strip, (0, 244*row+10))
    for col, (_, slug, _) in enumerate(c for c in CROPS if c[0] == suffix):
        portrait = Image.open(DEST / f'{slug}.webp')
        portrait.thumbnail((170, 190))
        x, y = 410 + col * 177, row * 244 + 10
        sheet.paste(portrait, (x, y))
        draw.text((x, y+197), slug, fill='black')
review = Path('.redesign-tools/review')
review.mkdir(exist_ok=True, parents=True)
sheet.save(review / 'portraits.png')
