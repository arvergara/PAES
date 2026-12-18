import { useState, useEffect } from 'react';
import { ChevronLeft, Globe2, MapPin } from 'lucide-react';
import { historiaTimelines, type TimelineEvent } from '../../data/timelines/historia';

interface TimelineViewProps {
  onBack: () => void;
}

type Side = 'world' | 'chile';
interface Row extends TimelineEvent {
  side: Side;
  sortKey: number;
}

function startYear(year: string): number {
  const match = year.match(/\d{4}/);
  return match ? parseInt(match[0], 10) : 0;
}

function EventCard({ event, side }: { event: TimelineEvent; side: Side }) {
  const accent = side === 'world' ? 'border-sky-500/40 bg-sky-500/5' : 'border-rose-500/40 bg-rose-500/5';
  const yearColor = side === 'world' ? 'text-sky-300' : 'text-rose-300';
  return (
    <div className={`rounded-lg border ${accent} p-3`}>
      <p className={`text-xs font-bold ${yearColor}`}>{event.year}</p>
      <p className="text-sm font-semibold text-white mt-0.5">{event.title}</p>
      <p className="text-xs text-gray-400 mt-1 leading-relaxed">{event.detail}</p>
    </div>
  );
}

export function TimelineView({ onBack }: TimelineViewProps) {
  useEffect(() => {
    document.getElementById('content-modal-scroll')?.scrollTo({ top: 0 });
  }, []);

  const [periodId, setPeriodId] = useState(historiaTimelines[0].id);
  const period = historiaTimelines.find((p) => p.id === periodId) ?? historiaTimelines[0];

  const rows: Row[] = [
    ...period.world.map((e) => ({ ...e, side: 'world' as const, sortKey: startYear(e.year) })),
    ...period.chile.map((e) => ({ ...e, side: 'chile' as const, sortKey: startYear(e.year) })),
  ].sort((a, b) => a.sortKey - b.sortKey || (a.side === 'world' ? -1 : 1));

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-3">
        <button
          onClick={onBack}
          aria-label="Volver al temario"
          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors flex-shrink-0"
        >
          <ChevronLeft className="w-4 h-4 text-gray-400" />
        </button>
        <div>
          <p className="text-xs text-gray-500">Historia y Ciencias Sociales</p>
          <h3 className="text-xl font-bold text-white leading-tight">Líneas de tiempo: Mundo y Chile</h3>
        </div>
      </div>

      {/* Selector de periodo */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {historiaTimelines.map((p) => (
          <button
            key={p.id}
            onClick={() => setPeriodId(p.id)}
            className={`rounded-lg px-3 py-2 text-left transition-colors border ${
              p.id === periodId
                ? 'bg-amber-500/15 border-amber-500/50 text-amber-100'
                : 'bg-white/5 border-transparent text-gray-400 hover:bg-white/10'
            }`}
          >
            <span className="block text-xs font-semibold">{p.label}</span>
            <span className="block text-[11px] opacity-70">{p.range}</span>
          </button>
        ))}
      </div>

      {/* Idea central */}
      <div className="rounded-xl bg-gray-800/40 border border-gray-700/50 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-300 mb-1.5">
          {period.label} · idea central
        </p>
        <p className="text-sm text-gray-200 leading-relaxed">{period.overview}</p>
      </div>

      {/* Leyenda */}
      <div className="hidden sm:grid grid-cols-[1fr_auto_1fr] gap-3 text-xs font-semibold uppercase tracking-wide">
        <span className="flex items-center gap-1.5 justify-end text-sky-300">
          <Globe2 className="w-3.5 h-3.5" /> Mundo
        </span>
        <span className="w-3" />
        <span className="flex items-center gap-1.5 text-rose-300">
          <MapPin className="w-3.5 h-3.5" /> Chile
        </span>
      </div>

      {/* Línea doble (escritorio) */}
      <div className="hidden sm:block relative">
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-700 -translate-x-1/2" />
        <div className="space-y-3">
          {rows.map((row, i) => (
            <div key={i} className="grid grid-cols-[1fr_auto_1fr] gap-3 items-center">
              <div>{row.side === 'world' && <EventCard event={row} side="world" />}</div>
              <div
                className={`w-3 h-3 rounded-full border-2 border-gray-900 ${
                  row.side === 'world' ? 'bg-sky-400' : 'bg-rose-400'
                } relative z-10`}
              />
              <div>{row.side === 'chile' && <EventCard event={row} side="chile" />}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Móvil: una columna por línea */}
      <div className="sm:hidden space-y-5">
        {(['world', 'chile'] as const).map((side) => (
          <div key={side}>
            <p
              className={`flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide mb-2 ${
                side === 'world' ? 'text-sky-300' : 'text-rose-300'
              }`}
            >
              {side === 'world' ? <Globe2 className="w-3.5 h-3.5" /> : <MapPin className="w-3.5 h-3.5" />}
              {side === 'world' ? 'Mundo' : 'Chile'}
            </p>
            <div className="space-y-2 border-l border-gray-700 pl-3">
              {period[side].map((e, i) => (
                <EventCard key={i} event={e} side={side} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-500 text-center">
        Tip: lee las dos líneas a la vez. La PAES pregunta mucho por simultaneidad: qué pasaba en Chile mientras ocurría algo en el mundo.
      </p>
    </div>
  );
}
