# Copies the Play screenshots (English into static/img/play/, others into static/img/play/<lang>/) as 720x1280 JPEGs.
import pathlib
from PIL import Image
SRC = pathlib.Path(r"H:\HowLongNow\Play Store Images\draft 3 2026-12-21")  # new clay look, 2026-12-21
OUT = pathlib.Path(r"H:\HowLongNowSite\static\img\play")
for lang in ["en", "de", "es", "fr", "it", "pt-BR", "nl", "pl"]:
    d = OUT if lang == "en" else OUT / lang.lower(); d.mkdir(parents=True, exist_ok=True)
    for n in range(1, 9):
        Image.open(SRC / lang / f"screenshot_0{n}.png").convert("RGB").resize((720, 1280), Image.LANCZOS).save(d / f"shot-0{n}.jpg", quality=82, optimize=True)
    print("ok", lang)
