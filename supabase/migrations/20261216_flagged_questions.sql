-- ============================================================================
-- Botón de emergencia: preguntas que el alumno marca como difíciles
-- Fecha: 2026-12-16
--
-- Cada fila = una pregunta que al alumno le costó entender o en la que sabe
-- que se cae. Se guarda una foto del contexto del error (qué marcó, qué error
-- representa esa alternativa según distractor_diagnosis, nota libre) para que
-- la guía de refuerzo — y más adelante un asistente IA — sepa EN QUÉ se
-- equivoca, no solo DÓNDE.
--
-- status:
--   pending  -> cuenta para el umbral de la guía de refuerzo de su eje
--   in_guide -> ya se incluyó en una guía generada (deja de contar)
--   resolved -> el alumno la desmarcó o la dio por superada
--
-- Idempotente.
-- ============================================================================

CREATE TABLE IF NOT EXISTS flagged_questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  question_id uuid NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  subject text NOT NULL,
  area_tematica text,
  tema text,
  subtema text,
  reason text NOT NULL DEFAULT 'no_entendi',
  note text,
  user_answer text,
  was_correct boolean,
  distractor_note text,
  status text NOT NULL DEFAULT 'pending',
  guide_started_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT flagged_questions_user_question_key UNIQUE (user_id, question_id)
);

ALTER TABLE flagged_questions DROP CONSTRAINT IF EXISTS valid_flag_reason;
ALTER TABLE flagged_questions ADD CONSTRAINT valid_flag_reason CHECK (
  reason IN ('no_entendi', 'me_caigo', 'adivine', 'otro')
);

ALTER TABLE flagged_questions DROP CONSTRAINT IF EXISTS valid_flag_status;
ALTER TABLE flagged_questions ADD CONSTRAINT valid_flag_status CHECK (
  status IN ('pending', 'in_guide', 'resolved')
);

ALTER TABLE flagged_questions DROP CONSTRAINT IF EXISTS flag_note_length;
ALTER TABLE flagged_questions ADD CONSTRAINT flag_note_length CHECK (
  note IS NULL OR char_length(note) <= 500
);

CREATE INDEX IF NOT EXISTS idx_flagged_user_status
  ON flagged_questions(user_id, status);
CREATE INDEX IF NOT EXISTS idx_flagged_user_subject
  ON flagged_questions(user_id, subject);

-- updated_at automático
CREATE OR REPLACE FUNCTION public.flagged_questions_touch()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS trg_flagged_questions_touch ON flagged_questions;
CREATE TRIGGER trg_flagged_questions_touch
  BEFORE UPDATE ON flagged_questions
  FOR EACH ROW EXECUTE FUNCTION public.flagged_questions_touch();

-- RLS: cada alumno ve y edita solo lo suyo; admins pueden leer todo
ALTER TABLE flagged_questions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users manage own flags select" ON flagged_questions;
DROP POLICY IF EXISTS "Users manage own flags insert" ON flagged_questions;
DROP POLICY IF EXISTS "Users manage own flags update" ON flagged_questions;
DROP POLICY IF EXISTS "Users manage own flags delete" ON flagged_questions;
DROP POLICY IF EXISTS "Admins read all flags" ON flagged_questions;

CREATE POLICY "Users manage own flags select"
  ON flagged_questions FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users manage own flags insert"
  ON flagged_questions FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage own flags update"
  ON flagged_questions FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage own flags delete"
  ON flagged_questions FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

-- public.is_admin() existe desde 20260416_admin_reports_access.sql
CREATE POLICY "Admins read all flags"
  ON flagged_questions FOR SELECT TO authenticated
  USING (public.is_admin());

COMMENT ON TABLE flagged_questions IS 'Botón de emergencia: preguntas marcadas como difíciles por el alumno; alimentan la guía de refuerzo por eje';
COMMENT ON COLUMN flagged_questions.reason IS 'no_entendi=me costó entenderla; me_caigo=siempre me caigo en este tipo; adivine=acerté pero adiviné; otro';
COMMENT ON COLUMN flagged_questions.distractor_note IS 'Copia de distractor_diagnosis[user_answer] al momento de marcar: qué error conceptual representa la alternativa elegida';
