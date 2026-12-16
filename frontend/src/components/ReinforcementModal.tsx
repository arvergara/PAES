import { useEffect, useState } from 'react';
import { LifeBuoy, Loader2, X, Play, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import type { Subject } from '../types';
import {
  FLAG_REASON_LABEL,
  REINFORCEMENT_THRESHOLD,
  buildReinforcementGuide,
  getFlags,
  groupFlags,
  markGroupInGuide,
  type FlagGroup,
  type FlagReason,
} from '../lib/flagged';

interface ReinforcementModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartGuide: (ids: string[], subject: Subject) => void;
}

const SUBJECT_LABEL: Record<string, string> = {
  M1: 'Matemática 1', M2: 'Matemática 2', L: 'Lenguaje', H: 'Historia',
  C: 'Ciencias', CF: 'Física', CQ: 'Química', CB: 'Biología',
};

/** Mínimo de marcas para dejar empezar antes del umbral. */
const EARLY_START_MIN = 3;

export function ReinforcementModal({ isOpen, onClose, onStartGuide }: ReinforcementModalProps) {
  const { user } = useAuth();
  const [groups, setGroups] = useState<FlagGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen || !user) return;
    setLoading(true);
    getFlags(user.id)
      .then((f) => setGroups(groupFlags(f)))
      .finally(() => setLoading(false));
  }, [isOpen, user]);

  if (!isOpen) return null;

  const start = async (g: FlagGroup) => {
    if (!user) return;
    const key = `${g.subject}::${g.eje}`;
    setStarting(key);
    try {
      const ids = await buildReinforcementGuide(user.id, g);
      if (ids.length === 0) {
        toast.error('No encontramos ejercicios similares para este eje.');
        return;
      }
      await markGroupInGuide(user.id, g);
      onStartGuide(ids, g.subject as Subject);
    } finally {
      setStarting(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <div
        className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white dark:bg-gray-800 flex items-center justify-between p-5 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <LifeBuoy className="w-5 h-5 text-rose-500" />
            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">Guía de refuerzo</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200" aria-label="Cerrar">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5">
          {loading ? (
            <div className="flex items-center justify-center py-16 text-gray-400">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
          ) : groups.length === 0 ? (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              <LifeBuoy className="w-10 h-10 mx-auto mb-3 opacity-40" />
              <p>
                Cuando un ejercicio te cueste, usa el <strong>Botón de emergencia</strong> que aparece arriba de cada pregunta.
                Al juntar {REINFORCEMENT_THRESHOLD} del mismo eje te armamos una guía con ejercicios del mismo tipo.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {groups.map((g) => {
                const key = `${g.subject}::${g.eje}`;
                const n = g.pending.length;
                const pct = Math.min(100, Math.round((n / REINFORCEMENT_THRESHOLD) * 100));
                const canStart = g.practicable && (g.ready || n >= EARLY_START_MIN);
                return (
                  <div
                    key={key}
                    className={`rounded-xl border p-4 ${
                      g.ready
                        ? 'border-rose-300 dark:border-rose-500/50 bg-rose-50 dark:bg-rose-900/10'
                        : 'border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{SUBJECT_LABEL[g.subject] ?? g.subject}</p>
                        <p className="font-semibold text-gray-900 dark:text-gray-100">{g.eje}</p>
                      </div>
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-300 whitespace-nowrap">
                        {n}/{REINFORCEMENT_THRESHOLD}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-gray-100 dark:bg-gray-700 overflow-hidden mb-3">
                      <div className={`h-full ${g.ready ? 'bg-rose-500' : 'bg-rose-300'}`} style={{ width: `${pct}%` }} />
                    </div>

                    {g.ready && (
                      <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300 mb-3">
                        {g.temas.length > 0 && (
                          <p>
                            <span className="font-medium">Donde más te cuesta:</span>{' '}
                            {g.temas.slice(0, 3).map((t) => `${t.label} (${t.count})`).join(', ')}
                          </p>
                        )}
                        <p>
                          <span className="font-medium">Motivos:</span>{' '}
                          {(Object.keys(g.reasons) as FlagReason[])
                            .filter((r) => g.reasons[r] > 0)
                            .map((r) => `${FLAG_REASON_LABEL[r].toLowerCase()} (${g.reasons[r]})`)
                            .join(', ')}
                        </p>
                        {g.misconceptions.length > 0 && (
                          <div>
                            <p className="font-medium flex items-center gap-1">
                              <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                              Errores que se repiten
                            </p>
                            <ul className="list-disc pl-5 mt-1 space-y-0.5">
                              {g.misconceptions.slice(0, 4).map((m) => (
                                <li key={m.label}>
                                  {m.label}
                                  {m.count > 1 && <span className="text-gray-500"> · {m.count} veces</span>}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}

                    {!g.practicable ? (
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        En Lenguaje las preguntas van por texto; por ahora la guía solo resume tus errores.
                      </p>
                    ) : canStart ? (
                      <button
                        onClick={() => start(g)}
                        disabled={starting !== null}
                        className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium disabled:opacity-50 ${
                          g.ready
                            ? 'bg-rose-500 hover:bg-rose-600 text-white'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'
                        }`}
                      >
                        {starting === key ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                        {g.ready ? 'Empezar guía de refuerzo' : 'Practicar ya, sin esperar'}
                      </button>
                    ) : (
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Te faltan {REINFORCEMENT_THRESHOLD - n} para tu guía de este eje.
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
