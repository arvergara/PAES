import { useEffect, useState } from 'react';
import { LifeBuoy, Loader2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import type { Question } from '../types';
import { normalizeEje } from '../lib/masteryMap';
import {
  FLAG_REASON_LABEL,
  REINFORCEMENT_THRESHOLD,
  flagQuestion,
  getFlags,
  groupFlags,
  isQuestionFlagged,
  unflagQuestion,
  type FlagReason,
} from '../lib/flagged';
import { supabase } from '../lib/supabase';

interface FlagQuestionButtonProps {
  question: Question;
  /** Alternativa marcada por el alumno, si ya respondió. */
  userAnswer: string | null;
  /** true/false si la corrección ya se mostró; null si aún no se sabe. */
  wasCorrect: boolean | null;
}

const REASONS: FlagReason[] = ['no_entendi', 'me_caigo', 'adivine', 'otro'];

/**
 * "Botón de emergencia": guarda la pregunta como difícil para la guía de refuerzo.
 */
export function FlagQuestionButton({ question, userAnswer, wasCorrect }: FlagQuestionButtonProps) {
  const [flagged, setFlagged] = useState(false);
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<FlagReason>('no_entendi');
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let alive = true;
    setFlagged(false);
    setOpen(false);
    setNote('');
    isQuestionFlagged(question.id).then((v) => alive && setFlagged(v)).catch(() => {});
    return () => { alive = false; };
  }, [question.id]);

  const announceProgress = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const eje = normalizeEje(question.subject, question.areaTematica ?? question.area_tematica ?? null);
    const group = groupFlags(await getFlags(user.id)).find(
      (g) => g.subject === question.subject && g.eje === eje
    );
    const n = group?.pending.length ?? 1;
    if (n >= REINFORCEMENT_THRESHOLD) {
      toast.success(`Juntaste ${n} en ${eje}. Tu guía de refuerzo está lista en el inicio.`, { duration: 5000 });
    } else {
      toast.success(`Guardado (${n}/${REINFORCEMENT_THRESHOLD} en ${eje}).`);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await flagQuestion({ question, reason, note, userAnswer, wasCorrect });
      setFlagged(true);
      setOpen(false);
      announceProgress().catch(() => {});
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'No se pudo guardar');
    } finally {
      setSaving(false);
    }
  };

  const handleUnflag = async () => {
    setSaving(true);
    try {
      await unflagQuestion(question.id);
      setFlagged(false);
      setOpen(false);
      toast('Marca quitada');
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'No se pudo quitar la marca');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => {
          if (!open && !flagged) setReason(wasCorrect === true ? 'adivine' : 'no_entendi');
          setOpen(!open);
        }}
        className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors ${
          flagged
            ? 'text-rose-600 dark:text-rose-400'
            : 'text-gray-500 dark:text-gray-400 hover:text-rose-600 dark:hover:text-rose-400'
        }`}
        title="Guardar este ejercicio para tu guía de refuerzo"
        aria-expanded={open}
      >
        <LifeBuoy className="w-3.5 h-3.5" />
        {flagged ? 'Guardado para refuerzo' : 'Botón de emergencia'}
      </button>

      {open && (
        <div className="absolute right-0 z-30 mt-2 w-72 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-xl p-4 text-left">
          <div className="flex items-start justify-between mb-3">
            <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
              {flagged ? 'Ya guardaste este ejercicio' : '¿Por qué lo guardas?'}
            </p>
            <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200" aria-label="Cerrar">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-1.5 mb-3">
            {REASONS.map((r) => (
              <label key={r} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
                <input
                  type="radio"
                  name={`flag-reason-${question.id}`}
                  checked={reason === r}
                  onChange={() => setReason(r)}
                  className="accent-rose-500"
                />
                {FLAG_REASON_LABEL[r]}
              </label>
            ))}
          </div>

          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={500}
            rows={2}
            placeholder="Opcional: ¿qué te confundió?"
            className="w-full text-sm rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-100 p-2 mb-3 focus:outline-none focus:ring-2 focus:ring-rose-300"
          />

          <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
            Al juntar {REINFORCEMENT_THRESHOLD} del mismo eje te proponemos una guía de refuerzo con ejercicios del mismo tipo.
          </p>

          <div className="flex gap-2">
            {flagged && (
              <button
                onClick={handleUnflag}
                disabled={saving}
                className="flex-1 px-3 py-2 text-sm rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50"
              >
                Quitar
              </button>
            )}
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 px-3 py-2 text-sm rounded-lg bg-rose-500 hover:bg-rose-600 text-white font-medium disabled:opacity-50 inline-flex items-center justify-center gap-1.5"
            >
              {saving && <Loader2 className="w-4 h-4 animate-spin" />}
              {flagged ? 'Actualizar' : 'Guardar'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
