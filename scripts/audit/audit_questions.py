#!/usr/bin/env python3
"""Auditoría automatizada del banco de preguntas (sin LLM).

Lee un export completo de Supabase y produce un listado priorizado de
problemas por pregunta. No escribe en la base.

Entradas (en --dir, por defecto scripts/output/audit/):
  questions_full.json      export de public.questions (select=*)
  question_reports.json    export de public.question_reports (opcional)
  images_index.json        resultado de descargar cada image_url (opcional)
  images/                  imágenes descargadas (opcional, para medir tamaño)

Salidas (en el mismo directorio):
  audit_findings.csv       una fila por (pregunta, problema)
  audit_by_question.csv    una fila por pregunta activa con puntaje de prioridad
  audit_summary.json       conteos por materia, origen y tipo de problema

Uso:
  python3 scripts/audit/audit_questions.py [--dir scripts/output/audit]
"""
from __future__ import annotations

import argparse
import csv
import json
import re
import unicodedata
from collections import Counter, defaultdict
from fractions import Fraction
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

# Peso de cada problema en el puntaje de prioridad (más alto = más grave
# para el alumno). "bloqueante" = la pregunta no se puede responder bien.
CHECKS = {
    # --- se ve mal o no se puede responder ---
    "enunciado_oculto_por_imagen": (10, "La UI muestra solo la imagen y oculta el enunciado, pero la imagen es una figura recortada, no la pregunta completa"),
    "imagen_no_carga": (10, "image_url responde error o no existe en Storage"),
    "imagen_vacia_o_minima": (8, "Imagen de muy pocos bytes o dimensiones mínimas"),
    "figura_referida_sin_imagen": (9, "El enunciado o las alternativas mencionan una figura/gráfico/tabla que no existe en la pregunta"),
    "placeholder_figura_visible": (7, "Texto tipo [Figura: ...] que el alumno ve literalmente"),
    "alternativas_faltantes": (9, "Menos de 4 alternativas con texto, sin imagen que las contenga"),
    "alternativa_vacia": (8, "Una alternativa intermedia está vacía"),
    "clave_invalida": (10, "correct_answer vacío o no corresponde a una alternativa existente"),
    # --- contenido sospechoso ---
    "alternativas_duplicadas": (8, "Dos alternativas con el mismo texto"),
    "alternativas_equivalentes": (8, "Dos alternativas numéricamente equivalentes (más de una correcta)"),
    "alternativa_con_prefijo": (3, "Alternativa con 'A)' / 'a.' incrustado (artefacto de extracción)"),
    "alternativa_truncada": (5, "Alternativa que termina cortada o con artefacto de OCR"),
    "ocr_basura": (5, "Caracteres de OCR/extracción (�, cid:, ligaduras rotas, encabezados de página)"),
    "enunciado_muy_corto": (6, "Enunciado de menos de 25 caracteres"),
    "explicacion_vacia": (4, "Sin explicación"),
    "explicacion_contradice_clave": (9, "La explicación nombra como correcta otra letra distinta de la clave"),
    "explicacion_generica": (3, "Explicación genérica o muy corta"),
    "explicacion_sin_ver_imagen": (9, "La explicación admite que se escribió sin ver la imagen ('imagen no visible', 'probablemente'…)"),
    "explicacion_poco_relacionada": (4, "La explicación casi no comparte vocabulario con el enunciado y las alternativas (H/L)"),
    "clave_distinta_al_clavijero": (10, "La clave no coincide con el clavijero oficial DEMRE"),
    "duplicada": (4, "Mismo enunciado y alternativas que otra pregunta activa"),
    "clave_dudosa_marcada": (6, "Marcada en revisión previa como clave dudosa"),
    "reportada_por_usuarios": (6, "Tiene reportes de usuarios abiertos"),
    "origen_ia": (2, "Pregunta generada por IA (requiere verificación más estricta)"),
    "origen_mal_etiquetado": (3, "Marcada origen_tipo='oficial' pero el origen dice que es generada"),
    "activada_en_bloque_sin_revision": (2, "review_status=bulk_activated_*: se activó en bloque sin revisión individual"),
    "clave_distinta_en_duplicado": (10, "Otra copia de la misma pregunta tiene una clave distinta: una de las dos está mal"),
    # --- recorte de imagen (requiere ocr_flags.json, ver ocr_image_check.py) ---
    "imagen_de_otra_pregunta": (10, "La imagen muestra otra pregunta (número distinto)"),
    "imagen_fragmento": (10, "La imagen es solo un fragmento (pocas líneas, sin la pregunta)"),
    "imagen_alternativas_cortadas": (9, "La imagen corta las últimas alternativas"),
    "imagen_empieza_con_resto_de_otra": (5, "La imagen empieza con alternativas de la pregunta anterior"),
    "imagen_incluye_otra_pregunta": (4, "La imagen incluye parte de la pregunta siguiente"),
}

OCR_MAP = {
    "imagen_de_otra_pregunta": "imagen_de_otra_pregunta",
    "imagen_fragmento": "imagen_fragmento",
    "alternativas_cortadas": "imagen_alternativas_cortadas",
    "empieza_con_alternativa_ajena": "imagen_empieza_con_resto_de_otra",
    "incluye_otra_pregunta_abajo": "imagen_incluye_otra_pregunta",
}

FIG_WORDS = re.compile(
    r"\b(figura|gr[aá]fico|diagrama|esquema|imagen|tabla|ilustraci[oó]n|mapa|"
    r"fotograf[ií]a|caricatura|infograf[ií]a|plano cartesiano)\b"
    r"(?=[^.?]*\b(siguiente|adjunt|muestra|presenta|representa|observa|anterior)\b)"
    r"|\b(siguiente|anterior|adjunt[oa])\s+(figura|gr[aá]fico|diagrama|esquema|imagen|tabla|mapa|caricatura|infograf[ií]a)\b"
    r"|\b(en|de|seg[uú]n)\s+(la|el)\s+(figura|gr[aá]fico|diagrama|esquema|imagen|tabla|mapa)\b",
    re.I,
)
PLACEHOLDER = re.compile(r"\[(Figura|Diagrama|Gr[aá]fico|Esquema|Imagen|Estructura|Tabla)[^\]]*\]", re.I)
OPT_PREFIX = re.compile(r"^\s*\(?[A-Ea-e][\).]\s+")
OCR_JUNK = re.compile(
    r"�|\(cid:\d+\)|[\u0080-\u009f]|\bDEMRE\b.*\bP[aá]gina\b|"
    r"\bFORMA\s+\d+\b|-\s*\d+\s*-$|\bPAES\s+(REGULAR|INVIERNO)\b",
    re.I,
)
LETTER_IN_EXPL = re.compile(
    r"(?:alternativa|opci[oó]n|respuesta)\s+correcta\s+es\s+(?:la\s+)?\(?([A-Ea-e])\)?(?![\w])"
    r"|\b(?:la\s+)?respuesta\s+es\s+(?:la\s+)?\(?([A-Ea-e])\)?(?![\w])"
    r"|^\s*\(?([A-Ea-e])\)?\s+es\s+(?:la\s+)?(?:alternativa\s+|opci[oó]n\s+)?correcta",
    re.I | re.M,
)


BLIND_EXPL = re.compile(
    r"imagen no visible|no es visible|inferid[oa] de la imagen|probablemente|no se (puede )?ve|sin (ver|acceso)|"
    r"seg[uú]n las opciones|basada en (la )?imagen|pregunta con imagen|tiene imagen|no tengo acceso|"
    r"no se muestra|asumiendo|o combinaci[oó]n similar|no se proporciona", re.I)
STOP = set("porque entre sobre donde cuando tiene tienen puede pueden estas estos como para desde hasta cuales "
           "otras otros alternativa correcta respuesta opcion incorrecta pregunta texto siguiente siguientes "
           "tanto mientras siendo habia hacia segun durante traves".split())


def content_words(s: str) -> set[str]:
    s = unicodedata.normalize("NFKD", (s or "").lower())
    s = "".join(ch for ch in s if not unicodedata.combining(ch))
    return {w for w in re.findall(r"[a-zñ]{5,}", s) if w not in STOP}


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKC", s or "").lower()
    return re.sub(r"\s+", " ", s).strip()


def as_dict(v):
    if isinstance(v, dict):
        return v
    if isinstance(v, str):
        try:
            d = json.loads(v)
            return d if isinstance(d, dict) else {}
        except json.JSONDecodeError:
            return {}
    if isinstance(v, list):
        return {"abcde"[i]: x for i, x in enumerate(v[:5])}
    return {}


def numeric_value(s: str):
    """Valor numérico aproximado de una alternativa corta (1/2, √2/2, 0,5…)."""
    t = norm(s).replace(" ", "").replace(",", ".")
    if not t or len(t) > 20:
        return None
    t = t.replace("√", "sqrt").replace("π", "pi").replace("·", "*").replace("×", "*")
    if not re.fullmatch(r"[-+*/().0-9a-z]+", t) or re.search(r"[a-oq-z]", t.replace("sqrt", "").replace("pi", "")):
        return None
    t = re.sub(r"sqrt(\d+(?:\.\d+)?)", r"sqrt(\1)", t)
    t = re.sub(r"(\d)(sqrt|pi|\()", r"\1*\2", t)
    try:
        import math
        val = eval(t, {"__builtins__": {}}, {"sqrt": math.sqrt, "pi": math.pi})  # noqa: S307 - expresión filtrada
        return float(val) if isinstance(val, (int, float, Fraction)) else None
    except Exception:
        return None


def image_urls(q) -> list[str]:
    urls = []
    for k in ("image_url", "imagen_url"):
        if q.get(k):
            urls.append(q[k])
    return urls


def check_question(q, ctx) -> list[tuple[str, str]]:
    out = []
    content = q.get("content") or ""
    opts = as_dict(q.get("options"))
    opt_texts = {k.lower(): (str(v) if v is not None else "") for k, v in opts.items()}
    filled = {k: v for k, v in opt_texts.items() if v.strip()}
    imgs = image_urls(q)
    key = (q.get("correct_answer") or "").strip().lower()
    expl = q.get("explanation") or ""
    qid = q["id"]

    # 1. La UI (QuestionView) oculta el enunciado si hay image_url.
    if q.get("image_url") and len(norm(PLACEHOLDER.sub("", content))) > 40:
        full_capture = (q.get("metadata") or {}).get("full_question_capture") if isinstance(q.get("metadata"), dict) else None
        if not full_capture and (str(q.get("image_url")).startswith("rebuild/") or PLACEHOLDER.search(content)):
            out.append(("enunciado_oculto_por_imagen", q.get("image_url")))

    # 2. Imágenes
    for u in imgs:
        info = ctx["images"].get((qid, u))
        if info is None:
            continue
        if info.get("http_status") != 200 or info.get("error"):
            out.append(("imagen_no_carga", f"{u} -> {info.get('http_status') or info.get('error')}"))
        elif (info.get("bytes") or 0) < 1500:
            out.append(("imagen_vacia_o_minima", f"{u} ({info.get('bytes')} B)"))
        elif info.get("width") and (info["width"] < 60 or info["height"] < 30):
            out.append(("imagen_vacia_o_minima", f"{u} ({info['width']}x{info['height']})"))

    # 3. Figuras referidas pero ausentes
    all_text = content + " " + " ".join(filled.values())
    if not imgs and not q.get("reading_id") and (FIG_WORDS.search(content) or PLACEHOLDER.search(all_text)):
        # una tabla en markdown dentro del contenido cuenta como presente
        if not re.search(r"^\s*\|.*\|\s*$", content, re.M):
            m = FIG_WORDS.search(content) or PLACEHOLDER.search(all_text)
            out.append(("figura_referida_sin_imagen", m.group(0)[:60]))
    if PLACEHOLDER.search(all_text) and not q.get("image_url"):
        out.append(("placeholder_figura_visible", PLACEHOLDER.search(all_text).group(0)[:80]))

    # 4. Alternativas
    if len(filled) < 4 and not imgs:
        out.append(("alternativas_faltantes", f"{len(filled)} con texto"))
    letters = [k for k in "abcde" if k in opt_texts]
    if filled:
        last = max(i for i, k in enumerate("abcde") if k in filled)
        gaps = [k for k in "abcde"[:last] if k not in filled]
        if gaps:
            out.append(("alternativa_vacia", ",".join(gaps)))
    if not key or key not in "abcde" or (filled and key not in filled and not imgs):
        out.append(("clave_invalida", repr(q.get("correct_answer"))))

    seen = {}
    for k, v in filled.items():
        nv = re.sub(r"\s+", " ", unicodedata.normalize("NFKC", v)).strip()  # sensible a mayúsculas (X^D vs X^d)
        if nv in seen:
            out.append(("alternativas_duplicadas", f"{seen[nv]}={k}: {v[:40]}"))
        seen[nv] = k
    nums = {k: numeric_value(v) for k, v in filled.items()}
    nums = {k: v for k, v in nums.items() if v is not None}
    ks = sorted(nums)
    for i, a in enumerate(ks):
        for b in ks[i + 1:]:
            if norm(filled[a]) != norm(filled[b]) and abs(nums[a] - nums[b]) < 1e-9 * max(1, abs(nums[a])):
                out.append(("alternativas_equivalentes", f"{a}={filled[a]} ≡ {b}={filled[b]}"))
    for k, v in filled.items():
        if OPT_PREFIX.match(v):
            out.append(("alternativa_con_prefijo", f"{k}: {v[:30]}"))
        vs = v.strip()
        if re.search(r"(\s(de|del|la|el|los|las|y|o|en|a|que|con|por|un|una)|[,;:(])$", vs) and len(vs) > 15:
            out.append(("alternativa_truncada", f"{k}: …{vs[-30:]}"))

    # 5. Basura de extracción
    if OCR_JUNK.search(all_text):
        out.append(("ocr_basura", OCR_JUNK.search(all_text).group(0)[:40]))
    if len(norm(content)) < 25 and not imgs:
        out.append(("enunciado_muy_corto", content[:40]))

    # 6. Explicación
    if not norm(expl):
        out.append(("explicacion_vacia", ""))
    else:
        named = {next(g for g in m.groups() if g).lower() for m in LETTER_IN_EXPL.finditer(expl)}
        if key and named and key not in named:
            out.append(("explicacion_contradice_clave", f"clave={key}, explicación dice {sorted(named)}"))
        elif len(norm(expl)) < 40:
            out.append(("explicacion_generica", expl[:60]))
        m = BLIND_EXPL.search(expl)
        if m:
            out.append(("explicacion_sin_ver_imagen", m.group(0)))
        if q.get("subject") in ("H", "L"):
            e = content_words(expl)
            if len(e) >= 6:
                ctxw = content_words(content + " " + " ".join(filled.values()))
                if len(e & ctxw) / len(e) < 0.1:
                    out.append(("explicacion_poco_relacionada", f"{len(e & ctxw)}/{len(e)} palabras en común"))

    # 7. Señales externas
    if q.get("review_status") in ("clave_dudosa", "needs_review", "rejected"):
        out.append(("clave_dudosa_marcada", q.get("review_status")))
    if ctx["reports"].get(qid):
        out.append(("reportada_por_usuarios", "; ".join(sorted(ctx["reports"][qid]))[:120]))
    origen = norm(q.get("origen") or "")
    generated = ("ai" in origen.split() or origen.startswith("ia-") or "generated" in origen
                 or "generad" in origen or q.get("origen_tipo") == "generada_ia" or q.get("is_generated"))
    if generated:
        out.append(("origen_ia", q.get("origen")))
        if q.get("origen_tipo") == "oficial":
            out.append(("origen_mal_etiquetado", q.get("origen")))
    if str(q.get("review_status") or "").startswith("bulk_activated"):
        out.append(("activada_en_bloque_sin_revision", q.get("review_status")))
    kc = ctx["keys"].get(qid)
    if kc and kc.get("estado") == "distinta":
        out.append(("clave_distinta_al_clavijero", f"BD={kc['clave_bd']} DEMRE={kc['clave_demre']}"))
    for f in ctx["ocr"].get(qid, []):
        if f in OCR_MAP:
            out.append((OCR_MAP[f], f))
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dir", default=str(ROOT / "scripts/output/audit"))
    args = ap.parse_args()
    d = Path(args.dir)

    qs = json.loads((d / "questions_full.json").read_text())
    reports = defaultdict(set)
    rp = d / "question_reports.json"
    if rp.exists():
        for r in json.loads(rp.read_text()):
            if (r.get("status") or "open") in ("open", "reviewing"):
                reports[r.get("question_id")].add(r.get("reason") or "?")
    images = {}
    ip = d / "images_index.json"
    if ip.exists():
        idx = json.loads(ip.read_text())
        idx = idx if isinstance(idx, list) else idx.get("items", [])
        try:
            from PIL import Image
        except ImportError:
            Image = None
        for it in idx:
            local = it.get("local_file") or it.get("file") or it.get("archivo")
            if Image and local and (d / "images" / Path(local).name).exists():
                try:
                    with Image.open(d / "images" / Path(local).name) as im:
                        it["width"], it["height"] = im.size
                except Exception as e:  # imagen corrupta
                    it["error"] = f"no abre: {e}"
            images[(it.get("question_id"), it.get("url"))] = it
            # el índice puede guardar la URL completa; indexa también por ruta relativa
            u = it.get("url") or ""
            if "/questions-images/" in u or "/question-images/" in u:
                rel = re.split(r"/questions?-images/", u, maxsplit=1)[1]
                images[(it.get("question_id"), rel)] = it

    ocr = defaultdict(list)
    op = d / "ocr_flags.json"
    if op.exists():
        for r in json.loads(op.read_text()):
            ocr[r["question_id"]] += r.get("flags", [])
    keys = {}
    kp = d / "key_check.json"
    if kp.exists():
        keys = {r["id"]: r for r in json.loads(kp.read_text())}
    ctx = {"reports": reports, "images": images, "ocr": ocr, "keys": keys}
    active = [q for q in qs if q.get("active")]

    # duplicados exactos entre activas
    sig = defaultdict(list)
    for q in active:
        o = as_dict(q.get("options"))
        sig[(q.get("subject"), norm(q.get("content")), tuple(norm(str(o.get(k, ""))) for k in "abcde"))].append(q["id"])

    key_of = {q["id"]: (q.get("correct_answer") or "").strip().lower() for q in active}
    findings, per_q = [], []
    for q in active:
        f = check_question(q, ctx)
        dup = sig[(q.get("subject"), norm(q.get("content")), tuple(norm(str(as_dict(q.get("options")).get(k, ""))) for k in "abcde"))]
        if len(dup) > 1 and len(norm(q.get("content"))) > 20:
            f.append(("duplicada", f"{len(dup)} copias"))
            keys = {key_of[i] for i in dup}
            if len(keys) > 1:
                f.append(("clave_distinta_en_duplicado", f"claves {sorted(keys)} en {len(dup)} copias"))
        score = sum(CHECKS[c][0] for c, _ in {c: x for c, x in f}.items())
        for c, detail in f:
            findings.append({"id": q["id"], "subject": q.get("subject"), "origen": q.get("origen"),
                             "check": c, "peso": CHECKS[c][0], "detalle": detail})
        per_q.append({
            "id": q["id"], "subject": q.get("subject"), "origen": q.get("origen"), "lote": q.get("lote"),
            "score": score, "n_problemas": len({c for c, _ in f}),
            "problemas": "|".join(sorted({c for c, _ in f})),
            "bloqueante": any(CHECKS[c][0] >= 9 for c, _ in f),
            "content": (q.get("content") or "")[:140].replace("\n", " "),
        })

    per_q.sort(key=lambda r: (-r["score"], r["subject"] or ""))
    with open(d / "audit_findings.csv", "w", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=["id", "subject", "origen", "check", "peso", "detalle"])
        w.writeheader(); w.writerows(findings)
    with open(d / "audit_by_question.csv", "w", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=list(per_q[0].keys()) if per_q else ["id"])
        w.writeheader(); w.writerows(per_q)

    by_subj = defaultdict(Counter)
    for r in per_q:
        s = r["subject"]
        by_subj[s]["activas"] += 1
        by_subj[s]["con_algun_problema"] += r["n_problemas"] > 0
        by_subj[s]["bloqueantes"] += r["bloqueante"]
    by_check = defaultdict(Counter)
    for f in findings:
        by_check[f["check"]][f["subject"]] += 1
    summary = {
        "total_filas": len(qs), "activas": len(active),
        "por_materia": {k: dict(v) for k, v in sorted(by_subj.items(), key=lambda kv: str(kv[0]))},
        "por_problema": {c: {"descripcion": CHECKS[c][1], "peso": CHECKS[c][0], "total": sum(v.values()), "por_materia": dict(v)}
                         for c, v in sorted(by_check.items(), key=lambda kv: -sum(kv[1].values()))},
        "por_origen": dict(Counter((q.get("subject"), q.get("origen")) for q in active).most_common()) if False else
                       {f"{s}|{o}": n for (s, o), n in Counter((q.get("subject"), q.get("origen")) for q in active).most_common()},
    }
    (d / "audit_summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2))
    print(json.dumps(summary["por_materia"], ensure_ascii=False, indent=1))
    for c, v in summary["por_problema"].items():
        print(f"{v['total']:5d}  {c}  {v['por_materia']}")


if __name__ == "__main__":
    main()
