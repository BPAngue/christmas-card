# Bundles everything into one file you can send. Run: python build.py
import base64, re, pathlib, mimetypes
r = lambda p: pathlib.Path(p).read_text(encoding="utf-8")
uri = lambda p: f"data:{mimetypes.guess_type(p)[0]};base64,{base64.b64encode(pathlib.Path(p).read_bytes()).decode()}"
js = r("scripts.js")
m = re.search(r'coverPhoto:\s*"([^"]+)"', js)
if m: js = js.replace(m[0], f'coverPhoto: "{uri(m[1])}"')
html = r("Christmascard.html")
html = html.replace('<link rel="stylesheet" href="style.css">', f"<style>{r('style.css')}</style>")
html = html.replace('<script src="scripts.js"></script>', f"<script>{js}</script>")
html = html.replace("static/calm-music.mp3", uri("static/calm-music.mp3"))
pathlib.Path("../card-for-her.html").write_text(html, encoding="utf-8")
