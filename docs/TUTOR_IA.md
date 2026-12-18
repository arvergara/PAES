# Tutor IA (chat de dudas en modo práctica)

Después de contestar una pregunta en modo práctica (TestMode y ReadingTestMode), el alumno ve
"¿Te quedó alguna duda? Pregúntale al tutor". El chat no aparece en el ensayo PAES (PAESMode).

## Cómo funciona

- Frontend: `frontend/src/components/TutorChat.tsx` llama a la Edge Function `tutor-chat` con
  `question_id`, la letra que marcó el alumno y el historial del chat. La respuesta llega en streaming.
- Edge Function: `frontend/supabase/functions/tutor-chat/index.ts`.
  - Exige sesión iniciada.
  - Lee la pregunta (enunciado, alternativas, clave, explicación, diagnóstico de distractores) desde la
    base por `question_id`. El cliente no puede mandar otra pregunta ni usarlo como chat general.
  - Límites: 10 consultas por pregunta, 1.500 caracteres por mensaje y `TUTOR_DAILY_LIMIT`
    consultas por alumno en 24 horas (40 por defecto).
  - Guarda cada consulta y respuesta en `tutor_chat_messages` (con tokens usados).
- Limitación: el modelo no ve imágenes ni los textos PDF de Lenguaje. Si la duda depende de eso,
  le pide al alumno que lo describa o copie.

## Puesta en marcha

1. Crear la tabla: correr `supabase/migrations/20261216_tutor_chat.sql` en el SQL Editor del proyecto.
2. Guardar la API key de Anthropic como secreto (console.anthropic.com > API Keys):
   ```bash
   cd frontend
   supabase secrets set ANTHROPIC_API_KEY=sk-ant-... --project-ref bmsmmlymsjpydpealmcw
   # opcionales
   supabase secrets set TUTOR_MODEL=claude-sonnet-5-5 TUTOR_DAILY_LIMIT=40  # el modelo por defecto es claude-haiku-5-5 --project-ref bmsmmlymsjpydpealmcw
   ```
3. Desplegar la función:
   ```bash
   supabase functions deploy tutor-chat --project-ref bmsmmlymsjpydpealmcw
   ```
4. Publicar el frontend como siempre.

## Revisar uso y costo

```sql
select date_trunc('day', created_at) as dia, model,
       count(*) filter (where role = 'user') as consultas,
       sum(input_tokens) as tokens_entrada, sum(output_tokens) as tokens_salida
from tutor_chat_messages group by 1, 2 order by 1 desc;
```

Preguntas que más dudas generan (útil para mejorar explicaciones):

```sql
select question_id, count(*) as consultas
from tutor_chat_messages where role = 'user'
group by 1 order by 2 desc limit 20;
```
