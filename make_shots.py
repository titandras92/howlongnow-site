# Copies the translated Play screenshots into static/img/play/<lang>/ as 720x1280 JPEGs (same as the English ones).
import pathlib
from PIL import Image
SRC = pathlib.Path(r"H:\HowLongNow\Play Store Images\l10n 2026-12-11")
OUT = pathlib.Path(r"H:\HowLongNowSite\static\img\play")
for lang in ["de", "es", "fr", "it", "pt-BR", "nl", "pl"]:
    d = OUT / lang.lower(); d.mkdir(parents=True, exist_ok=True)
    for n in range(1, 9):
        Image.open(SRC / lang / f"screenshot_0{n}.png").convert("RGB").resize((720, 1280), Image.LANCZOS).save(d / f"shot-0{n}.jpg", quality=82, optimize=True)
    print("ok", lang)
