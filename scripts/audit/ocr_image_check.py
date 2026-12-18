#!/usr/bin/env python3
"""Revisa con OCR si cada captura de pregunta (m1/, m2/, h/, l/) muestra la
pregunta correcta y completa. Requiere tesseract (spa) y las imágenes
descargadas en <dir>/images/ más <dir>/images_index.json.

Detecta: imagen de otra pregunta (número distinto), fragmento sin pregunta,
alternativas cortadas al final, resto de la pregunta anterior al inicio, y
parte de la pregunta siguiente incluida.

Uso: OMP_THREAD_LIMIT=1 python3 scripts/audit/ocr_image_check.py --dir scripts/output/audit
Salida: <dir>/ocr_flags.json (lo usa audit_questions.py).
"""
import argparse, collections, csv, json, re, subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image

HDR = re.compile(r"FORMA|MODELO|^-?\s*\d+\s*-?$|PRUEBA", re.I)


def ocr(img: Path, out: Path):
    if not out.with_suffix(".tsv").exists():
        subprocess.run(["tesseract", str(img), str(out), "-l", "spa", "--psm", "4", "tsv"],
                       capture_output=True, check=False)
    return out.with_suffix(".tsv")


def lines(tsv: Path):
    L = collections.OrderedDict()
    for r in csv.DictReader(open(tsv), delimiter="\t", quoting=csv.QUOTE_NONE):
        if r["level"] != "5" or not r["text"].strip():
            continue
        L.setdefault((r["block_num"], r["par_num"], r["line_num"]), []).append(
            (int(r["left"]), int(r["top"]), r["text"]))
    return sorted((min(w[1] for w in ws), min(w[0] for w in ws), " ".join(w[2] for w in sorted(ws)))
                  for ws in L.values())


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--dir", default="scripts/output/audit")
    d = Path(ap.parse_args().dir)
    qs = {q["id"]: q for q in json.loads((d / "questions_full.json").read_text())}
    idx = [i for i in json.loads((d / "images_index.json").read_text())
           if not i["ref"].startswith("rebuild/") and i.get("file")]
    (d / "ocr").mkdir(exist_ok=True)
    with ThreadPoolExecutor(4) as ex:
        tsvs = list(ex.map(lambda i: ocr(d / i["file"], d / "ocr" / Path(i["file"]).stem), idx))

    res = []
    for it, tsv in zip(idx, tsvs):
        q = qs[it["question_id"]]
        m = re.search(r"q(\d+)", it["ref"]); n = int(m.group(1))
        a = np.asarray(Image.open(d / it["file"]).convert("L")); ink = (a < 128).sum(1)
        cut_bottom = ink[-12:].max() > 3
        ls = lines(tsv)
        nums = [(y, int(mm.group(1))) for y, x, t in ls
                for mm in [re.match(r"^(\d{1,2})\s*[.,]\s", t + " ")] if mm and x < 400]
        own = [y for y, k in nums if k == n]
        others = [(y, k) for y, k in nums if k != n and abs(k - n) <= 3]
        letters = [(y, t[0]) for y, x, t in ls if re.match(r"^[A-E]\s?\)", t)]
        opts = q.get("options") if isinstance(q.get("options"), dict) else {}
        nopts = len([v for v in opts.values() if v and str(v).strip()])
        last = {5: "E", 4: "D"}.get(nopts)
        y0 = own[0] if own else -1
        nxt = min([y for y, k in others if y > y0] or [10**6])
        mine = sorted({l for y, l in letters if y0 <= y < nxt})
        body = [t for y, x, t in ls if not HDR.search(t) and len(t) > 3]
        flags = []
        if any(y > y0 for y, k in others):
            flags.append("incluye_otra_pregunta_abajo")
        if own and last and last not in mine and cut_bottom:
            flags.append("alternativas_cortadas")
        if not own:
            flags.append("sin_numero_propio")
            if nums and all(k != n for y, k in nums):
                flags.append("imagen_de_otra_pregunta")
            if len(body) <= 3:
                flags.append("imagen_fragmento")
            if body and re.match(r"^[A-E]\s?\)", body[0]):
                flags.append("empieza_con_alternativa_ajena")
        res.append({"question_id": it["question_id"], "subject": it["subject"], "ref": it["ref"],
                    "flags": flags, "numeros_vistos": [k for _, k in nums], "opts_vistas": "".join(mine)})
    (d / "ocr_flags.json").write_text(json.dumps(res, ensure_ascii=False, indent=0))
    print(collections.Counter((r["subject"], f) for r in res for f in r["flags"]))


if __name__ == "__main__":
    main()
