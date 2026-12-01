"""Converte i testi estratti (riassunto + risposte alle 40 domande) in HTML
strutturato per l'app. Output: src/generated.js

Uso: python3 tools/build_sources.py
"""
import html
import json
import re
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "sources"
OUT = ROOT / "src" / "generated.js"


def norm(s: str) -> str:
    # sistema le legature (ﬀ, ﬁ, ...) senza toccare lettere accentate
    out = []
    for ch in s:
        if 0xFB00 <= ord(ch) <= 0xFB06:
            out.append(unicodedata.normalize("NFKC", ch))
        else:
            out.append(ch)
    return "".join(out)


def is_caps_heading(line: str) -> bool:
    letters = [c for c in line if c.isalpha()]
    return (
        len(letters) >= 5
        and len(line) < 80
        and sum(1 for c in letters if c.isupper()) / len(letters) > 0.85
    )


# ---------------------------------------------------------------- riassunto
def parse_riassunto():
    raw = norm((SRC / "riassunto.txt").read_text(encoding="utf-8"))
    lines = [l.replace("\f", "").rstrip() for l in raw.split("\n")]
    lines = [l for l in lines if not re.match(r"^Pagina \d+ di \d+$", l.strip())]

    chapters = {}
    cur = None
    i = 0
    while i < len(lines):
        m = re.match(r"^(CAPITOLO|Capitolo)\s+(\d+)", lines[i].strip())
        if m:
            cur = int(m.group(2))
            chapters[cur] = []
            i += 1
            nxt = lines[i].strip() if i < len(lines) else ""
            if nxt and len(nxt) < 25 and not nxt[0].isdigit() and not nxt.endswith("."):
                i += 1
            continue
        if cur is not None:
            chapters[cur].append(lines[i])
        i += 1
    return {k: lines_to_html(v) for k, v in chapters.items()}


def lines_to_html(lines):
    blocks = []  # (type, text)
    para = []
    pending_bullets = 0
    list_items = []

    def flush_para():
        nonlocal para
        if para:
            blocks.append(("p", " ".join(para)))
            para = []

    def flush_list():
        nonlocal list_items
        if list_items:
            blocks.append(("ul", list_items))
            list_items = []

    in_item = False
    i = 0
    n = len(lines)
    while i < n:
        line = lines[i].strip()
        if not line:
            if in_item and pending_bullets == 0:
                pass
            flush_para()
            i += 1
            continue
        # bullet marker alone
        if line in ("•", "●", "▪", "-", "–") or line == "•":
            flush_para()
            # count consecutive markers
            k = 0
            while i < n and lines[i].strip() in ("•", "●", "▪", "•", ""):
                if lines[i].strip():
                    k += 1
                i += 1
            if k > 1:
                # markers grouped: next k non-empty lines are the items
                for _ in range(k):
                    while i < n and not lines[i].strip():
                        i += 1
                    if i < n:
                        list_items.append(lines[i].strip())
                        i += 1
                in_item = False
            else:
                list_items.append("")
                in_item = True
            continue
        if line.startswith("• ") or line.startswith("• "):
            flush_para()
            list_items.append(line[2:].strip())
            in_item = True
            i += 1
            continue
        # numbered heading: "3." alone + title on next line(s)
        if re.match(r"^\d+(\.\d+)*\.$", line) and i + 1 < n:
            flush_para()
            flush_list()
            in_item = False
            title = lines[i + 1].strip()
            i += 2
            while (
                i < n
                and lines[i].strip()
                and not title.endswith((".", ":"))
                and len(lines[i].strip()) < 40
                and (lines[i].strip()[0].islower() or lines[i].strip()[0] in "(“\"")
            ):
                title += " " + lines[i].strip()
                i += 1
            blocks.append(("h", f"{line} {title}"))
            continue
        m = re.match(r"^(\d+(\.\d+)*)\.?\s+(\S.*)$", line)
        if m and len(line) < 95 and not line.endswith((".", ";", ",")) and m.group(3)[0].isupper():
            flush_para()
            flush_list()
            in_item = False
            title = line
            i += 1
            # titolo spezzato su due righe
            while (
                i < n
                and lines[i].strip()
                and len(lines[i].strip()) < 45
                and lines[i].strip()[0].islower()
                and not title.endswith((".", ":"))
            ):
                title += " " + lines[i].strip()
                i += 1
            blocks.append(("h", title))
            continue
        if is_caps_heading(line) and not in_item:
            flush_para()
            flush_list()
            blocks.append(("h", line.capitalize() if line.isupper() else line))
            i += 1
            continue
        if in_item:
            if list_items[-1]:
                # una nuova frase con maiuscola dopo un punto chiude l'elemento
                prev = list_items[-1]
                if prev.endswith((".", ";", ":")) and line[0].isupper() and len(prev) < 300 and not lines[i - 1].strip() == "":
                    # potrebbe essere testo normale dopo l'elenco
                    if prev.endswith("."):
                        flush_list()
                        in_item = False
                        para.append(line)
                        i += 1
                        continue
                list_items[-1] = (prev + " " + line).strip()
            else:
                list_items[-1] = line
            i += 1
            continue
        flush_list()
        para.append(line)
        # fine paragrafo euristica: riga corta che termina con punteggiatura
        if len(line) < 70 and line.endswith((".", ":", "?", "!")):
            flush_para()
        i += 1
    flush_para()
    flush_list()

    # unisce paragrafi spezzati dal cambio pagina
    merged = []
    for t, v in blocks:
        if (
            t == "p" and merged and merged[-1][0] == "p"
            and not merged[-1][1].rstrip().endswith((".", ":", "?", "!", ";", "”", ")"))
            and v[:1].islower()
        ):
            merged[-1] = ("p", merged[-1][1] + " " + v)
        else:
            merged.append((t, v))
    blocks = merged
    out = []
    for t, v in blocks:
        if t == "p" and v.startswith("- ") and " - " in v:
            items = [x.strip(" ;") for x in re.split(r"(?:^|\s)-\s", v) if x.strip()]
            out.append("<ul>" + "".join(f"<li>{html.escape(fix_spaces(x))}</li>" for x in items) + "</ul>")
        elif t == "p":
            out.append(f"<p>{html.escape(fix_spaces(v))}</p>")
        elif t == "h":
            out.append(f"<h4>{html.escape(fix_spaces(v))}</h4>")
        else:
            items = "".join(f"<li>{html.escape(fix_spaces(x))}</li>" for x in v if x)
            if items:
                out.append(f"<ul>{items}</ul>")
    return "\n".join(out)


def fix_spaces(s):
    s = re.sub(r"\s+", " ", s)
    s = re.sub(r"(\w)- (\w)", r"\1\2", s) if False else s
    return s.strip()


# ---------------------------------------------------------------- risposte
def parse_risposte():
    doc = (SRC / "risposte.html").read_text(encoding="utf-8")
    # tabella aggiornamenti (prima parte)
    upd_start = doc.find("<table")
    upd_end = doc.find("</table>") + len("</table>")
    updates_table = doc[upd_start:upd_end]

    parts = re.split(r"<h3[^>]*>", doc)
    answers = {}
    for p in parts[1:]:
        title_html, _, body = p.partition("</h3>")
        title = re.sub(r"<[^>]+>", "", title_html)
        title = html.unescape(re.sub(r"\s+", " ", title)).strip()
        m = re.match(r"^(\d+)\.\s*(.*)$", title)
        if not m:
            continue
        num = int(m.group(1))
        body = re.split(r"<h2[^>]*>", body)[0]
        # elimina eventuale nota finale
        body = body.split("<p>Le risposte si basano")[0]
        body = style_updates(body)
        body = re.sub(r"<colgroup>.*?</colgroup>", "", body, flags=re.S)
        body = body.replace("<table>", '<div class="tw"><table>').replace("</table>", "</table></div>")
        answers[num] = {"title": m.group(2), "html": body.strip()}
    updates_table = re.sub(r"<colgroup>.*?</colgroup>", "", updates_table, flags=re.S)
    return answers, '<div class="tw">' + updates_table + "</div>"


def style_updates(body):
    # <p><strong>Aggiornamento...</strong></p><ul>...</ul> -> box
    def rep(m):
        return f'<div class="upd"><div class="upd-t">{m.group(1)}</div>{m.group(2)}</div>'

    body = re.sub(
        r"<p><strong>(Aggiornamento[^<]*)</strong></p>\s*(<ul>.*?</ul>)", rep, body, flags=re.S
    )
    body = re.sub(
        r"<p><em>(Integrazione[^<]*)</em>",
        r'<p><span class="integr">\1</span>',
        body,
    )
    return body


def main():
    chapters = parse_riassunto()
    answers, updates = parse_risposte()
    data = {
        "riassunto": {str(k): v for k, v in sorted(chapters.items())},
        "answers": {str(k): v for k, v in sorted(answers.items())},
        "updatesTable": updates,
    }
    js = "window.GEN = " + json.dumps(data, ensure_ascii=False).replace("</", "<\\/") + ";\n"
    OUT.write_text(js, encoding="utf-8")
    print("capitoli:", sorted(chapters), "risposte:", len(answers), "bytes:", len(js))


if __name__ == "__main__":
    main()
