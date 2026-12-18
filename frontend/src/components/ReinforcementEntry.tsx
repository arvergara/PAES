import { useEffect, useState } from 'react';
import { LifeBuoy, ChevronRight } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { REINFORCEMENT_THRESHOLD, getFlags, groupFlags, type FlagGroup } from '../lib/flagged';

interface ReinforcementEntryProps {
  onOpen: () => void;
}

/** Acceso a la guía de refuerzo en el inicio. No se muestra si no hay marcas. */
export function ReinforcementEntry({ onOpen }: ReinforcementEntryProps) {
  const { user } = useAuth();
  const [groups, setGroups] = useState<FlagGroup[] | null>(null);

  useEffect(() => {
    if (!user) return;
    getFlags(user.id).then((f) => setGroups(groupFlags(f)));
  }, [user]);

  if (!groups || groups.length === 0) return null;

  const ready = groups.filter((g) => g.ready);
  const total = groups.reduce((n, g) => n + g.all.length, 0);
  const closest = [...groups].sort((a, b) => b.pending.length - a.pending.length)[0];

  return (
    <div className="max-w-5xl mx-auto mb-8">
      <button
        onClick={onOpen}
        className={`w-full flex items-center gap-4 text-left rounded-2xl border p-4 transition-all hover:shadow-md ${
          ready.length > 0
            ? 'border-rose-300 dark:border-rose-500/50 bg-rose-50 dark:bg-rose-900/10'
            : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
        }`}
      >
        <div className="p-2.5 rounded-xl bg-rose-100 dark:bg-rose-500/20">
          <LifeBuoy className="w-5 h-5 text-rose-600 dark:text-rose-400" />
        </div>
        <div className="flex-1">
          {ready.length > 0 ? (
            <>
              <p className="font-semibold text-gray-900 dark:text-gray-100">
                Tu guía de refuerzo está lista: {ready.map((g) => g.eje).join(', ')}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Ejercicios del mismo tipo que los que guardaste con el botón de emergencia.
              </p>
            </>
          ) : (
            <>
              <p className="font-semibold text-gray-900 dark:text-gray-100">
                {total} {total === 1 ? 'ejercicio guardado' : 'ejercicios guardados'} para refuerzo
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {closest.eje}: {closest.pending.length}/{REINFORCEMENT_THRESHOLD} para tu guía
              </p>
            </>
          )}
        </div>
        <ChevronRight className="w-5 h-5 text-gray-400" />
      </button>
    </div>
  );
}
