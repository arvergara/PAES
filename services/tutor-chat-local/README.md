# Chat del tutor: servicio local

Atiende el chat "Pregúntale al tutor" usando el CLI `claude` con una sesión ya
iniciada, sin API key. Mismo contrato y mismas reglas que la Edge Function
`frontend/supabase/functions/tutor-chat` (que queda como alternativa con API key).

Requisitos: Node 18+, el CLI `claude` con sesión en `CLAUDE_CONFIG_DIR`, la
migración `supabase/migrations/20261216_tutor_chat.sql` aplicada.

## Variables

| Variable | Obligatoria | Uso |
| --- | --- | --- |
| `SUPABASE_SERVICE_KEY` | sí | Leer la pregunta y guardar el chat. No va al repo. |
| `CLAUDE_CONFIG_DIR` | recomendado | Configuración de Claude con la sesión a usar. |
| `CLAUDE_BIN` | no | Por defecto `~/.local/bin/claude`. |
| `TUTOR_MODEL` | no | Por defecto `claude-haiku-5-5`. |
| `TUTOR_DAILY_LIMIT` | no | Mensajes por alumno en 24 h (40). |
| `TUTOR_MAX_PARALLEL` | no | Procesos `claude` a la vez (3). |
| `PORT` | no | 8521. Escucha solo en 127.0.0.1. |

## Publicarlo

1. Correrlo como LaunchAgent (macOS) con esas variables.
2. Exponer `http://127.0.0.1:8521` por un túnel (por ejemplo Cloudflare) con HTTPS.
3. En Vercel, definir `VITE_TUTOR_CHAT_URL=https://<host del túnel>/tutor-chat`
   y volver a desplegar. Sin esa variable el chat no aparece en la app.

Prueba: `curl https://<host>/health` debe responder `{"ok":true,...}`.

Si la sesión del CLI vence, el servicio responde 503 ("El tutor no está
disponible") y deja el aviso en su log.
