-- ============================================================================
-- Migración: asistente de dudas ("Tutor IA") en modo práctica
-- Fecha: 2026-12-16
-- Registra cada mensaje del chat por pregunta. Sirve para:
--   1) limitar el uso diario por alumno (la Edge Function tutor-chat cuenta
--      los mensajes del día antes de llamar al modelo), y
--   2) que el equipo vea qué dudas aparecen en cada pregunta.
-- Escribe solo la Edge Function (service role). El alumno puede leer lo suyo.
-- Idempotente.
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.tutor_chat_messages (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       uuid NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  question_id   uuid REFERENCES public.questions(id) ON DELETE SET NULL,
  role          text NOT NULL CHECK (role IN ('user', 'assistant')),
  content       text NOT NULL,
  student_answer text,
  model         text,
  input_tokens  integer,
  output_tokens integer,
  created_at    timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS tutor_chat_messages_user_day_idx
  ON public.tutor_chat_messages (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS tutor_chat_messages_question_idx
  ON public.tutor_chat_messages (question_id);

ALTER TABLE public.tutor_chat_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "tutor_chat_select_own" ON public.tutor_chat_messages;
CREATE POLICY "tutor_chat_select_own" ON public.tutor_chat_messages
  FOR SELECT USING (auth.uid() = user_id);

-- Sin políticas de INSERT/UPDATE/DELETE: solo el service role (Edge Function) escribe.
