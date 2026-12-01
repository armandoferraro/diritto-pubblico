"""Assembla l'app in un unico file index.html autosufficiente (funziona offline).
Uso: python3 tools/build.py   (prima eventualmente: python3 tools/build_sources.py)"""
import base64
import hashlib
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"

ICON_SVG = """<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 180 180'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#2f5bea'/><stop offset='1' stop-color='#7a5af8'/></linearGradient></defs><rect width='180' height='180' rx='40' fill='url(#g)'/><text x='90' y='118' font-size='92' text-anchor='middle' font-family='Georgia,serif' font-weight='700' fill='#fff'>§</text><text x='90' y='158' font-size='22' text-anchor='middle' font-family='Helvetica,Arial,sans-serif' font-weight='700' fill='#dfe4ff'>DIRITTO</text></svg>"""


def main():
    html = (SRC / "index.html").read_text(encoding="utf-8")
    css = (SRC / "style.css").read_text(encoding="utf-8")
    data = "\n".join(
        (SRC / f).read_text(encoding="utf-8")
        for f in ["generated.js", "content_ch1_8.js", "content_ch9_15.js", "content_exam.js", "content_plan.js"]
    )
    app = (SRC / "app.js").read_text(encoding="utf-8")
    icon = "data:image/svg+xml;base64," + base64.b64encode(ICON_SVG.encode()).decode()
    for k, v in {"/*CSS*/": css, "/*DATA*/": data.replace("</script", "<\\/script"), "/*APP*/": app, "/*ICON*/": icon}.items():
        html = html.replace(k, v)
    out = ROOT / "index.html"
    out.write_text(html, encoding="utf-8")
    version = hashlib.sha1(html.encode()).hexdigest()[:10]
    sw = (SRC / "sw.template.js").read_text(encoding="utf-8").replace("__VERSION__", version)
    (ROOT / "sw.js").write_text(sw, encoding="utf-8")
    (ROOT / ".nojekyll").write_text("", encoding="utf-8")
    print("scritto", out, len(html) // 1024, "KB, versione", version)


if __name__ == "__main__":
    main()
