# Auditoría del banco de preguntas

Proceso de solo lectura. No escribe en Supabase.

1. **Export** (en un equipo con acceso a Supabase y `.env.rebuild`): exportar `questions` (select=*),
   `question_reports` y descargar cada `image_url` de preguntas activas a
   `scripts/output/audit/` (`questions_full.json`, `question_reports.json`,
   `images_index.json`, `images/`).
2. **OCR de capturas** (requiere `tesseract` con idioma `spa`):
   `OMP_THREAD_LIMIT=1 python3 scripts/audit/ocr_image_check.py --dir scripts/output/audit`
3. **Claves vs clavijero DEMRE**:
   `python3 scripts/audit/check_keys_vs_clavijero.py --dir scripts/output/audit`
4. **Auditoría y prioridad**:
   `python3 scripts/audit/audit_questions.py --dir scripts/output/audit`
   → `audit_by_question.csv` (una fila por pregunta activa, ordenada por puntaje),
   `audit_findings.csv` (una fila por problema), `audit_summary.json`.

Los pesos de cada chequeo están en `CHECKS` (audit_questions.py). Peso ≥ 9 = bloqueante:
la pregunta no se puede responder bien tal como se muestra.

Lo que esta auditoría NO detecta: claves o explicaciones incorrectas en preguntas
sin clavijero (generadas por IA, o explicaciones de H/L/Ciencias nunca validadas).
Para eso se necesita la pasada con LLM que resuelve cada pregunta antes de mirar la
clave (mismo método que `export_enrich_batches.py` / `load_enrichment.py` en M1/M2).
