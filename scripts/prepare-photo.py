"""Convert an approved local image to WebP and print its content fields."""
import argparse
from pathlib import Path

from PIL import Image, ImageOps

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("source", type=Path)
parser.add_argument("destination", type=Path)
parser.add_argument("--edge", type=int, default=1600, help="Maximum long edge")
args = parser.parse_args()

root = Path("public").resolve()
target = args.destination.resolve()
if root not in target.parents or target.suffix != ".webp" or args.edge < 1:
    parser.error("Choose a .webp path inside public/ and a positive edge length")
if target.exists():
    parser.error("Destination already exists. Choose a new filename.")
with Image.open(args.source) as source:
    photo = ImageOps.exif_transpose(source).convert("RGB")
    photo.thumbnail((args.edge, args.edge), Image.Resampling.LANCZOS)
    target.parent.mkdir(parents=True, exist_ok=True)
    with target.open("xb") as output:
        photo.save(output, "WEBP", quality=85, method=6)
    print(f'src: "/{target.relative_to(root).as_posix()}", width: {photo.width}, height: {photo.height},')
