-- ============================================================================
-- Migración: gestión de reportes + identificador único visible por pregunta
-- Fecha: 2026-12-16
-- Idempotente: se puede correr varias veces en el SQL Editor de Supabase.
--
-- 1) Admins (profiles.is_admin) pueden editar preguntas desde el panel de
--    reportes. La policy antigua exigía auth.jwt()->>'role' = 'admin', que en
--    Supabase nunca se cumple para un usuario normal (su role es
--    'authenticated'), así que nadie podía editar desde la app.
-- 2) Cierra la vista question_reports_admin a anon/authenticated: como toda
--    vista de Postgres corre con los permisos de su dueño, saltaba la RLS y
--    exponía todos los reportes y el email de quien reportó a cualquiera con la
--    anon key. La app no la usa (lee question_reports con RLS).
-- 3) Completa questions.ref_code (ej. M1_00967) en todas las preguntas que no
--    lo tienen (hoy: todas las de Ciencias activas), lo hace único y lo asigna
--    automáticamente a cada pregunta nueva.
-- ============================================================================

-- Requisito: función public.is_admin() de 20260416_admin_reports_access.sql
DO $$
BEGIN
  IF to_regprocedure('public.is_admin()') IS NULL THEN
    RAISE EXCEPTION 'Falta public.is_admin(): corre antes supabase/migrations/20260416_admin_reports_access.sql';
  END IF;
END $$;

-- ---------------------------------------------------------------------------
-- 1) Admins pueden editar preguntas
-- ---------------------------------------------------------------------------
DROP POLICY IF EXISTS "Admins can update questions" ON questions;
CREATE POLICY "Admins can update questions"
  ON questions FOR UPDATE TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Los admins también deben poder leer preguntas inactivas que tengan reportes.
DROP POLICY IF EXISTS "Admins can read all questions" ON questions;
CREATE POLICY "Admins can read all questions"
  ON questions FOR SELECT TO authenticated
  USING (public.is_admin());

GRANT SELECT, UPDATE ON questions TO authenticated;

-- ---------------------------------------------------------------------------
-- 2) Cerrar la vista admin expuesta
-- ---------------------------------------------------------------------------
DO $$
BEGIN
  IF to_regclass('public.question_reports_admin') IS NOT NULL THEN
    REVOKE ALL ON public.question_reports_admin FROM anon, authenticated;
  END IF;
END $$;

-- ---------------------------------------------------------------------------
-- 3) ref_code: identificador único y visible
-- ---------------------------------------------------------------------------
ALTER TABLE questions ADD COLUMN IF NOT EXISTS ref_code text;

-- 3a) Backfill: <SUBJECT>_<00000>, continuando después del mayor número que
--     ya exista para esa materia con ese formato. Orden estable: created_at, id.
WITH base AS (
  SELECT subject,
         COALESCE(MAX(CASE WHEN ref_code ~ ('^' || subject || '_[0-9]+$')
                           THEN split_part(ref_code, '_', 2)::int END), 0) AS mx
  FROM questions
  GROUP BY subject
),
numbered AS (
  SELECT id, subject,
         row_number() OVER (PARTITION BY subject ORDER BY created_at, id) AS rn
  FROM questions
  WHERE ref_code IS NULL OR btrim(ref_code) = ''
)
UPDATE questions q
SET ref_code = n.subject || '_' || lpad((b.mx + n.rn)::text, 5, '0')
FROM numbered n
JOIN base b USING (subject)
WHERE q.id = n.id;

-- 3b) Único (si esto falla, hay códigos duplicados: revísalos con
--     SELECT ref_code, count(*) FROM questions GROUP BY 1 HAVING count(*) > 1;)
CREATE UNIQUE INDEX IF NOT EXISTS questions_ref_code_key
  ON questions (ref_code) WHERE ref_code IS NOT NULL;

-- 3c) Asignación automática en cada INSERT sin ref_code
CREATE OR REPLACE FUNCTION public.assign_question_ref_code()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
  next_n int;
BEGIN
  IF NEW.ref_code IS NOT NULL AND btrim(NEW.ref_code) <> '' THEN
    RETURN NEW;
  END IF;
  -- Serializa por materia para que dos inserts simultáneos no tomen el mismo número
  PERFORM pg_advisory_xact_lock(hashtext('questions.ref_code.' || NEW.subject));
  SELECT COALESCE(MAX(split_part(ref_code, '_', 2)::int), 0) + 1
    INTO next_n
    FROM questions
   WHERE ref_code ~ ('^' || NEW.subject || '_[0-9]+$');
  NEW.ref_code := NEW.subject || '_' || lpad(next_n::text, 5, '0');
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_assign_question_ref_code ON questions;
CREATE TRIGGER trg_assign_question_ref_code
  BEFORE INSERT ON questions
  FOR EACH ROW EXECUTE FUNCTION public.assign_question_ref_code();

COMMENT ON COLUMN questions.ref_code IS
  'Identificador único y visible de la pregunta (ej. M1_00967). Se muestra al alumno y en el panel de reportes.';

-- Verificación (debe devolver 0 filas)
-- SELECT subject, count(*) FROM questions WHERE ref_code IS NULL GROUP BY 1;
