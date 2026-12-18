#!/usr/bin/env python3
"""Regenera las capturas de pregunta completa (M1, M2, H, L) desde los PDF
oficiales DEMRE, recortando cada pregunta desde su número hasta el número
siguiente, en vez de ventanas fijas de página.

Reglas del recorte:
- Ancla = línea que empieza con "N." en el margen izquierdo, cuerpo >= 14 pt.
- Fin = ancla N+1 si está en la misma página; si no, fin del contenido de la
  página (sin pie "- 12 -"). Si las alternativas siguen en la página
  siguiente, se agrega el comienzo de esa página hasta el próximo ancla o
  título y se apilan ambas partes.
- Se valida que la región contenga su propio número, la última alternativa
  esperada y ningún otro número de pregunta.

Uso:
  python3 scripts/audit/rebuild_question_captures.py --pdfs pruebas/oficiales \
      --out scripts/output/captures [--only M1-2024-1]
Salida: <out>/<subj>/<periodo>/qNN.png (misma ruta que image_url, p. ej.
  m1/2024_1/q07.png) y <out>/captures_report.json.
"""
from __future__ import annotations

import argparse
import glob
import json
import os
import re

import fitz
from PIL import Image

DPI = 200
ANCHOR = re.compile(r"^(\d{1,2})\s*\.")
FOOTER = re.compile(r"^[-–]?\s*\d{1,3}\s*[-–]?$")
HEADER = re.compile(r"^(FORMA\s+\d+|MODELO DE PRUEBA)", re.I)
OPT = re.compile(r"^\s*([A-E])\s?\)")
LAST_OPT = {"M1": "D", "M2": "D", "H": "D", "L": "D"}  # PAES 2023+: 4 alternativas
LAST_OPT_OLD = {"M1": "E", "M2": "E", "H": "E", "L": "D"}  # pruebas 2021-2022


def lines_of(page):
    out = []
    for b in page.get_text("dict")["blocks"]:
        for l in b.get("lines", []):
            t = "".join(s["text"] for s in l["spans"]).strip()
            if not t:
                continue
            s0 = l["spans"][0]
            out.append({"t": t, "x": l["bbox"][0], "y0": l["bbox"][1], "y1": l["bbox"][3],
                        "size": s0["size"]})
    return sorted(out, key=lambda r: (r["y0"], r["x"]))


def anchors(doc):
    res = []
    for pno, page in enumerate(doc):
        for ln in lines_of(page):
            m = ANCHOR.match(ln["t"])
            if m and ln["size"] >= 14 and ln["x"] < 120:
                res.append({"n": int(m.group(1)), "page": pno, "y": ln["y0"]})
    # deduplicar por número conservando el primero en orden de lectura
    seen, out = set(), []
    for a in res:
        if a["n"] not in seen:
            seen.add(a["n"]); out.append(a)
    return out


def content_bottom(page, y_from, y_to=None):
    """Borde inferior del último contenido (texto, dibujo o imagen) entre y_from e y_to."""
    H = page.rect.height
    lim = min(y_to if y_to is not None else H, H - 30)
    ys = [ln["y1"] for ln in lines_of(page)
          if ln["y0"] >= y_from and not FOOTER.match(ln["t"]) and ln["y1"] <= lim]
    for d in page.get_drawings():
        r = d["rect"]
        if r.y0 >= y_from and r.y1 <= lim and r.width < page.rect.width * 0.95:
            ys.append(r.y1)
    for info in page.get_image_info():
        r = fitz.Rect(info["bbox"])
        if r.y0 >= y_from and r.y1 <= lim:
            ys.append(r.y1)
    return max(ys) if ys else y_from + 20


def content_top(page):
    for ln in lines_of(page):
        if not HEADER.match(ln["t"]) and not FOOTER.match(ln["t"]):
            return ln["y0"]
    return 40


def region_text(page, y0, y1):
    return [ln for ln in lines_of(page) if ln["y0"] >= y0 - 1 and ln["y1"] <= y1 + 1]


def render(page, y0, y1):
    W = page.rect.width
    clip = fitz.Rect(30, max(0, y0 - 10), W - 30, min(page.rect.height, y1 + 8))
    pix = page.get_pixmap(dpi=DPI, clip=clip)
    return Image.frombytes("RGB", (pix.width, pix.height), pix.samples)


def stack(parts):
    w = max(p.width for p in parts)
    h = sum(p.height for p in parts) + 20 * (len(parts) - 1)
    img = Image.new("RGB", (w, h), "white")
    y = 0
    for p in parts:
        img.paste(p, (0, y)); y += p.height + 20
    return img


def process(pdf, out_dir, report):
    base = os.path.basename(pdf)[:-4]               # M1-2024-invierno
    subj, per = base.split("-", 1)                    # M1, 2024-invierno
    year = int(per[:4])
    doc = fitz.open(pdf)
    anc = anchors(doc)
    # número de alternativas de la prueba: la letra final más común entre preguntas
    finals = []
    for pno in sorted({a["page"] for a in anc}):
        ls = [m.group(1) for ln in lines_of(doc[pno]) for m in [OPT.match(ln["t"])] if m]
        finals += ["E" if "E" in ls else "D"] if ls else []
    last_opt = max(set(finals), key=finals.count) if finals else (LAST_OPT_OLD if year <= 2022 else LAST_OPT)[subj]
    by_n = {a["n"]: a for a in anc}
    rel_dir = f"{subj.lower()}/{per.replace('-', '_')}"
    os.makedirs(os.path.join(out_dir, rel_dir), exist_ok=True)
    for i, a in enumerate(anc):
        nxt = anc[i + 1] if i + 1 < len(anc) else None
        page = doc[a["page"]]
        if nxt and nxt["page"] == a["page"]:
            y1 = content_bottom(page, a["y"], nxt["y"] - 2)
        else:
            y1 = content_bottom(page, a["y"])
        lines = region_text(page, a["y"], y1)
        parts = [render(page, a["y"], y1)]
        letters = {m.group(1) for ln in lines for m in [OPT.match(ln["t"])] if m}
        continued = False
        # alternativas que siguen en la página siguiente
        if last_opt not in letters and a["page"] + 1 < len(doc) and (not nxt or nxt["page"] > a["page"]):
            p2 = doc[a["page"] + 1]
            top = content_top(p2)
            stop = content_bottom(p2, top, nxt["y"] - 2 if nxt and nxt["page"] == a["page"] + 1 else None)
            l2 = region_text(p2, top, stop)
            if any(OPT.match(ln["t"]) for ln in l2[:8]):
                parts.append(render(p2, top, stop)); lines += l2; continued = True
                letters |= {m.group(1) for ln in l2 for m in [OPT.match(ln["t"])] if m}
        img = stack(parts) if len(parts) > 1 else parts[0]
        rel = f"{rel_dir}/q{a['n']:02d}.png"
        img.save(os.path.join(out_dir, rel))
        other = sorted({int(m.group(1)) for ln in lines for m in [ANCHOR.match(ln["t"])]
                        if m and ln["size"] >= 14 and ln["x"] < 120 and int(m.group(1)) != a["n"]})
        report.append({
            "subject": subj, "periodo": per, "numero": a["n"], "image_ref": rel,
            "w": img.width, "h": img.height, "continua_pagina": continued,
            "alternativas": "".join(sorted(letters)),
            # 4 o 5 alternativas contiguas desde A (algunas pruebas mezclan ambas)
            "ok": "".join(sorted(letters)) in ("ABCD", "ABCDE") and not other,
            "otros_numeros": other,
            "texto": " ".join(ln["t"] for ln in lines)[:600],
        })
    missing = [n for n in range(1, max(by_n) + 1) if n not in by_n] if by_n else []
    if missing:
        report.append({"subject": subj, "periodo": per, "faltan_en_pdf": missing})


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--pdfs", default="pruebas/oficiales")
    ap.add_argument("--out", default="scripts/output/captures")
    ap.add_argument("--only")
    a = ap.parse_args()
    report = []
    for pdf in sorted(glob.glob(os.path.join(a.pdfs, "*.pdf"))):
        name = os.path.basename(pdf)
        if not re.match(r"^(M1|M2|H|L)-\d{4}-(1|invierno)\.pdf$", name):
            continue
        if a.only and not name.startswith(a.only):
            continue
        process(pdf, a.out, report)
    os.makedirs(a.out, exist_ok=True)
    with open(os.path.join(a.out, "captures_report.json"), "w") as fh:
        json.dump(report, fh, ensure_ascii=False, indent=1)
    qs = [r for r in report if "numero" in r]
    print(f"capturas: {len(qs)}  ok: {sum(r['ok'] for r in qs)}  "
          f"continúan en otra página: {sum(r['continua_pagina'] for r in qs)}")
    for r in qs:
        if not r["ok"]:
            print(f"  revisar {r['image_ref']}: alternativas={r['alternativas']} otros={r['otros_numeros']}")


if __name__ == "__main__":
    main()
