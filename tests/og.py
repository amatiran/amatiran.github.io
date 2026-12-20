"""Check generated article cards without network access or third-party modules."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse, unquote
import json
import struct


class Metadata(HTMLParser):
    def __init__(self):
        super().__init__()
        self.values = {}

    def handle_starttag(self, tag, attrs):
        if tag == "meta":
            attrs = dict(attrs)
            key = attrs.get("property") or attrs.get("name")
            self.values.setdefault(key, []).append(attrs.get("content"))

    def one(self, key):
        values = self.values.get(key, [])
        assert len(values) == 1 and values[0], (page, key, values)
        return values[0]


root = Path("public")
cards = set()
articles = json.loads((root / "index.json").read_text(encoding="utf8"))
assert articles
for article in articles:
    slug = unquote(article["url"].rstrip("/").split("/")[-1])
    page = root / "artikel" / slug / "index.html"
    meta = Metadata()
    meta.feed(page.read_text(encoding="utf8"))
    url = meta.one("og:image")
    parsed = urlparse(url)
    assert parsed.scheme == "https" and parsed.netloc, url
    assert meta.one("twitter:card") == "summary_large_image", page
    assert meta.one("twitter:image") == url, page
    assert meta.one("og:image:alt") == meta.one("twitter:image:alt"), page
    assert meta.one("og:image:type") == "image/png", page
    assert (meta.one("og:image:width"), meta.one("og:image:height")) == ("1200", "630"), page
    assert "/og/" in parsed.path, url
    card = root / "og" / unquote(parsed.path.split("/og/")[-1])
    with card.open("rb") as image:
        header = image.read(24)
    assert header.startswith(b"\x89PNG\r\n\x1a\n"), card
    assert struct.unpack(">II", header[16:24]) == (1200, 630), card
    cards.add(url)

print(f"{len(articles)} articles checked, {len(cards)} distinct social cards.")
