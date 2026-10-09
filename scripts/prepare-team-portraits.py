"""Run from repo root with Pillow: python3 scripts/prepare-team-portraits.py.
Verified photograph bounds exclude poster labels. Originals remain untouched.
"""
from pathlib import Path
from PIL import Image
SOURCE = Path('public/images/team/2026-execom')
DEST = Path('public/images/team/portraits')
CROPS = [
('37','sajith-b',(78,528,267,750)),
('37','mohammed-aaqib',(322,519,541,751)),
('37','karthik-s',(579,520,796,750)),
('37','hari-narayanan',(848,517,1062,750)),
('39','devika-krishnan-kv',(99,483,364,746)),
('39','jeevan-ps',(417,479,681,745)),
('39','muhammed-safwan-kp',(728,479,992,745)),
('39 (1)','sooryadath-p-k',(62,520,280,751)),
('39 (1)','sayana-u-v',(322,520,540,751)),
('39 (1)','dyuthi-k',(579,520,796,751)),
('39 (1)','malavika-suresh',(848,517,1062,750)),
('38 (1)','anandhu-o-p',(109,478,373,741)),
('38 (1)','fathima-fidha-k-a',(408,478,671,741)),
('38 (1)','abhinav-c',(706,478,970,741)),
('38','aghila-r-nair',(113,482,373,742)),
('38','soorya-dev',(408,483,671,746)),
('38','vishnujith-a',(716,483,976,746)),
]
DEST.mkdir(exist_ok=True)
for suffix, slug, bounds in CROPS:
    source = SOURCE / f'WhatsApp Image 2026-08-22 at 14.56.{suffix}.jpeg'
    image = Image.open(source).convert('RGB').crop(bounds)
    image.save(DEST / f'{slug}.webp', quality=88, method=6)
    print(slug, image.size)

# The original artwork is also the chapter's first verified visual-archive entry.
POSTERS = {'37': 'leadership', '39': 'creative-media', '39 (1)': 'design-content',
           '38 (1)': 'interest-groups-one', '38': 'interest-groups-two'}
GALLERY = Path('public/images/gallery/posters')
GALLERY.mkdir(parents=True, exist_ok=True)
for suffix, title in POSTERS.items():
    source = SOURCE / f'WhatsApp Image 2026-08-22 at 14.56.{suffix}.jpeg'
    Image.open(source).convert('RGB').save(
        GALLERY / f'execom-2026-{title}.webp', quality=85, method=6)
