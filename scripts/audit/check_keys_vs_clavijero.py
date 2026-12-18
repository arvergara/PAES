#!/usr/bin/env python3
"""Compara correct_answer de preguntas oficiales con los clavijeros DEMRE.

Usa metadata.periodo + metadata.numero_pregunta (o la ruta de image_url,
p. ej. l/2024_invierno/q07.png) para ubicar la pregunta en
pruebas/clavijeros/clavijero-{SUBJ}-{periodo}.pdf.

Uso: python3 scripts/audit/check_keys_vs_clavijero.py --dir scripts/output/audit
Salida: key_check.json (en --dir) con match / mismatch / sin_clavijero.
"""
import argparse, json, re
from collections import Counter
from pathlib import Path
import fitz

ROOT = Path(__file__).resolve().parents[2]
CLAV = ROOT / "pruebas" / "clavijeros"


def parse_clavijero(pdf):
    keys = {}
    for page in fitz.open(pdf):
        t = page.get_text()
        if "Clave" not in t and "CLAVE" not in t:
            continue
        for n, star, k in re.findall(r"(?m)^\s*(\d{1,2})(\*?)\s*\n\s*([A-E])\s*$", t):
            keys.setdefault(int(n), (k.lower(), bool(star)))
    return keys


def locate(q):
    md = q.get("metadata") if isinstance(q.get("metadata"), dict) else {}
    if md.get("periodo") and md.get("numero_pregunta"):
        return md["periodo"], int(md["numero_pregunta"])
    m = re.match(r"^[a-z0-9]+/(\d{4})_(1|invierno)/q(\d+)\.png$", q.get("image_url") or "")
    if m:
        return f"{m.group(1)}-{m.group(2)}", int(m.group(3))
    return None


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--dir", default=str(ROOT / "scripts/output/audit"))
    d = Path(ap.parse_args().dir)
    qs = [q for q in json.loads((d / "questions_full.json").read_text())
          if q.get("active") and q.get("subject") in ("L", "H", "M1", "M2")]
    cache, out = {}, []
    for q in qs:
        loc = locate(q)
        if not loc:
            continue
        per, n = loc
        pdf = CLAV / f"clavijero-{q['subject']}-{per}.pdf"
        if pdf not in cache:
            cache[pdf] = parse_clavijero(pdf) if pdf.exists() else None
        keys = cache[pdf]
        rec = {"id": q["id"], "subject": q["subject"], "periodo": per, "numero": n,
               "clave_bd": (q.get("correct_answer") or "").lower()}
        if keys is None or n not in keys:
            rec["estado"] = "sin_clavijero"
        else:
            rec["clave_demre"], rec["piloto"] = keys[n]
            rec["estado"] = "ok" if rec["clave_bd"] == rec["clave_demre"] else "distinta"
        out.append(rec)
    (d / "key_check.json").write_text(json.dumps(out, ensure_ascii=False, indent=1))
    print(Counter((r["subject"], r["estado"]) for r in out))
    print({str(p.name): (len(k) if k else 0) for p, k in cache.items()})


if __name__ == "__main__":
    main()
