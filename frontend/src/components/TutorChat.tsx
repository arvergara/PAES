import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Send, Loader2, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { SUPABASE_ANON_KEY, TUTOR_CHAT_URL } from '../config/supabase.config';
import { useThemeColors } from '../hooks/useThemeColors';

type ChatMessage = { role: 'user' | 'assistant'; content: string };

interface TutorChatProps {
  questionId: string;
  /** Letra que marcó el alumno; null si saltó o se le acabó el tiempo. */
  studentAnswer: string | null;
  correctAnswer?: string;
}

const MAX_CHARS = 1500;

/**
 * Chat de dudas con el tutor IA sobre la pregunta recién respondida.
 * Solo se usa en modo práctica (TestMode / ReadingTestMode), nunca en el ensayo PAES.
 * El padre debe montarlo con key={índice de pregunta} para reiniciar la conversación.
 */
export function TutorChat({ questionId, studentAnswer, correctAnswer }: TutorChatProps) {
  const colors = useThemeColors();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages]);

  const isCorrect = !!studentAnswer && studentAnswer.toLowerCase() === correctAnswer?.toLowerCase();
  const suggestions = [
    isCorrect ? 'La acerté, pero no estoy seguro de por qué. ¿Cómo debí razonarla?' : '¿Por qué mi alternativa está mal?',
    'No entendí la explicación, ¿me la explicas de otra forma?',
    '¿Cómo descarto rápido las otras alternativas?',
  ];

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || sending) return;
    setError(null);

    const history: ChatMessage[] = [...messages, { role: 'user', content }];
    setMessages([...history, { role: 'assistant', content: '' }]);
    setInput('');
    setSending(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error('Debes iniciar sesión para usar el tutor.');

      const res = await fetch(TUTOR_CHAT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.access_token}`,
          apikey: SUPABASE_ANON_KEY,
        },
        body: JSON.stringify({ question_id: questionId, student_answer: studentAnswer, messages: history }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error || 'El tutor no está disponible en este momento.');
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let answer = '';
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        setMessages([...history, { role: 'assistant', content: answer }]);
      }
      if (!answer.trim()) throw new Error('El tutor no respondió. Intenta de nuevo.');
    } catch (err) {
      if (controller.signal.aborted) return;
      // Se quita el turno fallido para que el alumno pueda reintentar.
      setMessages(messages);
      setInput(content);
      setError(err instanceof Error ? err.message : 'Error al contactar al tutor.');
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
      setSending(false);
    }
  };

  if (!TUTOR_CHAT_URL) return null;

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`w-full mb-4 px-4 py-3 rounded-lg border-2 border-dashed ${colors.primaryBorder} ${colors.primaryText} flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors`}
      >
        <MessageCircle className="h-5 w-5" />
        <span className="font-medium">¿Te quedó alguna duda? Pregúntale al tutor</span>
        <ChevronDown className="h-4 w-4" />
      </button>
    );
  }

  return (
    <div className="mb-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/60">
      <button
        type="button"
        onClick={() => setOpen(false)}
        className="w-full flex items-center justify-between px-4 py-2 border-b border-gray-200 dark:border-gray-700"
      >
        <span className={`flex items-center gap-2 font-semibold ${colors.primaryText}`}>
          <Sparkles className="h-4 w-4" />
          Tutor IA
        </span>
        <ChevronUp className="h-4 w-4 text-gray-500" />
      </button>

      <div ref={scrollRef} className="max-h-72 overflow-y-auto px-4 py-3 space-y-3">
        {messages.length === 0 && (
          <div className="space-y-2">
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Pregunta lo que no te quedó claro de esta pregunta. Algunas ideas:
            </p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="text-left text-sm px-3 py-1.5 rounded-full border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-700 transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[85%] rounded-lg px-3 py-2 text-sm whitespace-pre-wrap ${
                m.role === 'user'
                  ? `${colors.primary} text-white`
                  : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-600'
              }`}
            >
              {m.content || (
                <span className="flex items-center gap-2 text-gray-500 dark:text-gray-300">
                  <Loader2 className="h-4 w-4 animate-spin" /> Pensando...
                </span>
              )}
            </div>
          </div>
        ))}

        {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex gap-2 px-4 pb-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value.slice(0, MAX_CHARS))}
          placeholder="Escribe tu duda..."
          disabled={sending}
          className="flex-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-offset-0"
        />
        <button
          type="submit"
          disabled={sending || !input.trim()}
          aria-label="Enviar"
          className={`px-3 py-2 rounded-lg text-white ${colors.primary} ${colors.primaryHover} disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        </button>
      </form>
      <p className="px-4 pb-2 text-[11px] text-gray-400">
        El tutor es una IA y puede equivocarse. Si crees que la pregunta tiene un error, usa "Reportar problema".
      </p>
    </div>
  );
}
