"""Prepare the bundled Plus Jakarta Sans face and Hugo title metrics."""
import json
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

font = TTFont("static/fonts/PlusJakartaSans.ttf", recalcTimestamp=False)
instantiateVariableFont(font, {"wght": 800}, inplace=True)
font.save("assets/og/jakarta.ttf")
widths = {chr(code): round(font["hmtx"][glyph][0] * 1000 / font["head"].unitsPerEm)
          for code, glyph in font.getBestCmap().items()}
Path("assets/og/widths.json").write_text(json.dumps(widths), encoding="utf8")
