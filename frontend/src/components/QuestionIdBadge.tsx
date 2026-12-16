import { useEffect, useState } from 'react';
import { Hash } from 'lucide-react';
import toast from 'react-hot-toast';
import { supabase } from '../lib/supabase';

// Cache en memoria: id de pregunta -> ref_code, para no repetir consultas.
const refCodeCache = new Map<string, string | null>();

/** Código visible de una pregunta: ref_code si existe, si no los primeros 8 caracteres del id. */
export function displayQuestionCode(id: string, refCode?: string | null): string {
  return refCode || id.slice(0, 8).toUpperCase();
}

/**
 * Muestra siempre el identificador único de la pregunta.
 * Si la pregunta llegó sin ref_code (algunos modos cargan filas con su propio
 * select), lo busca una vez por id.
 */
export function useQuestionRefCode(questionId: string, refCode?: string | null) {
  const [code, setCode] = useState<string | null>(
    refCode ?? refCodeCache.get(questionId) ?? null
  );

  useEffect(() => {
    if (refCode) {
      refCodeCache.set(questionId, refCode);
      setCode(refCode);
      return;
    }
    if (refCodeCache.has(questionId)) {
      setCode(refCodeCache.get(questionId) ?? null);
      return;
    }
    setCode(null);
    let cancelled = false;
    (async () => {
      const { data } = await supabase
        .from('questions')
        .select('ref_code')
        .eq('id', questionId)
        .maybeSingle();
      const value = (data as { ref_code?: string | null } | null)?.ref_code ?? null;
      refCodeCache.set(questionId, value);
      if (!cancelled) setCode(value);
    })();
    return () => {
      cancelled = true;
    };
  }, [questionId, refCode]);

  return displayQuestionCode(questionId, code);
}

interface QuestionIdBadgeProps {
  questionId: string;
  refCode?: string | null;
  className?: string;
}

export function QuestionIdBadge({ questionId, refCode, className = '' }: QuestionIdBadgeProps) {
  const code = useQuestionRefCode(questionId, refCode);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      toast.success(`Código ${code} copiado`);
    } catch {
      /* el portapapeles puede no estar disponible; el código igual queda visible */
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      title="Código único de la pregunta (clic para copiar)"
      className={`inline-flex items-center gap-1 text-xs font-mono text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 ${className}`}
    >
      <Hash className="w-3 h-3" />
      {code}
    </button>
  );
}
