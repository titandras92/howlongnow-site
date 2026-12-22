# Makes the site's logo files from art/logo-cut.png: Andrea's original artwork (uploaded 2026-12-16),
# cut along the outer edge of its raised border, transparent outside, with the border shading deepened
# (art/bevel.py) so it shows on dark backgrounds. art/logo-cut-flat.png is the cut without that.
# Change TAG (and site.logo in src/content.js) whenever the artwork changes: browsers cache by name.
import pathlib
from PIL import Image
HERE = pathlib.Path(__file__).resolve().parent
TAG = "2026-12"

logo = Image.open(HERE / "art" / "logo-cut.png").convert("RGBA")
static = HERE / "static"
size = lambda n: logo.resize((n, n), Image.LANCZOS)
size(512).save(static / "img" / f"logo-{TAG}.png", optimize=True)
size(192).save(static / "img" / f"logo-{TAG}-192.png", optimize=True)
size(180).save(static / "apple-touch-icon.png", optimize=True)
size(48).save(static / "favicon.ico", append_images=[size(16), size(32)], sizes=[(16, 16), (32, 32), (48, 48)])
print("ok")
