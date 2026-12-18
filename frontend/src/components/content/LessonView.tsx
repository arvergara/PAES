import { useState, useEffect } from 'react';
import {
  ChevronLeft,
  BookOpen,
  ListChecks,
  Sigma,
  PenLine,
  AlertTriangle,
  Target,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Eye,
} from 'lucide-react';
import type { Lesson, PracticeExercise } from '../../data/lessons';
import { RichText } from './RichText';

interface LessonViewProps {
  subjectName: string;
  temaName: string;
  subtemas: string[];
  lesson: Lesson;
  gradient: string;
  /** 'math' muestra 'Fórmulas'; 'humanities' muestra 'Conceptos clave'. */
  variant?: 'math' | 'humanities';
  onBack: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

function SectionTitle({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-gray-300 mb-3">
      {icon}
      {children}
    </h4>
  );
}

function PracticeItem({ exercise, index }: { exercise: PracticeExercise; index: number }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const hasOptions = !!exercise.options?.length;
  const answered = hasOptions ? selected !== null : revealed;

  return (
    <div className="rounded-xl border border-gray-700/50 bg-gray-800/40 p-4">
      <div className="flex gap-3">
        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-700 text-xs font-bold text-gray-200 flex items-center justify-center">
          {index + 1}
        </span>
        <div className="flex-1 space-y-3">
          <RichText text={exercise.question} className="text-sm text-gray-200 leading-relaxed" />

          {hasOptions && (
            <div className="grid gap-2">
              {exercise.options!.map((opt, i) => {
                const isCorrect = i === exercise.correctIndex;
                const isSelected = i === selected;
                let style = 'border-gray-700 hover:border-gray-500 hover:bg-white/5 text-gray-300';
                if (answered && isCorrect) style = 'border-emerald-500/70 bg-emerald-500/10 text-emerald-200';
                else if (answered && isSelected) style = 'border-red-500/70 bg-red-500/10 text-red-200';
                else if (answered) style = 'border-gray-800 text-gray-500';
                return (
                  <button
                    key={i}
                    type="button"
                    disabled={answered}
                    onClick={() => setSelected(i)}
                    className={`flex items-center gap-3 text-left text-sm rounded-lg border px-3 py-2 transition-colors ${style}`}
                  >
                    <span className="font-semibold w-4">{LETTERS[i]}</span>
                    <span className="flex-1">{opt}</span>
                    {answered && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                    {answered && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-red-400" />}
                  </button>
                );
              })}
            </div>
          )}

          {!hasOptions && !revealed && (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300 hover:text-indigo-200"
            >
              <Eye className="w-3.5 h-3.5" /> Ver solución
            </button>
          )}

          {answered && (
            <div className="rounded-lg bg-gray-900/70 border border-gray-700/60 p-3 text-sm text-gray-300 space-y-1">
              {hasOptions && (
                <p className={`font-semibold ${selected === exercise.correctIndex ? 'text-emerald-300' : 'text-red-300'}`}>
                  {selected === exercise.correctIndex
                    ? '¡Correcto!'
                    : `Incorrecto. La respuesta es ${LETTERS[exercise.correctIndex ?? 0]}.`}
                </p>
              )}
              {!hasOptions && exercise.answer && (
                <p className="font-semibold text-emerald-300">Respuesta: {exercise.answer}</p>
              )}
              <RichText text={exercise.solution} className="leading-relaxed" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function LessonView({ subjectName, temaName, subtemas, lesson, gradient, variant = 'math', onBack }: LessonViewProps) {
  const isMath = variant === 'math';
  useEffect(() => {
    document.getElementById('content-modal-scroll')?.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex items-start gap-3">
        <button
          onClick={onBack}
          aria-label="Volver al temario"
          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors flex-shrink-0"
        >
          <ChevronLeft className="w-4 h-4 text-gray-400" />
        </button>
        <div>
          <p className="text-xs text-gray-500">{subjectName}</p>
          <h3 className="text-xl font-bold text-white leading-tight">{temaName}</h3>
        </div>
      </div>

      {/* Qué es */}
      <section className="rounded-xl p-4 bg-gray-800/40 border border-gray-700/50 relative overflow-hidden">
        <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${gradient}`} />
        <div className="relative space-y-3 pl-1">
          <SectionTitle icon={<BookOpen className="w-4 h-4" />}>Qué es</SectionTitle>
          <RichText text={lesson.summary} className="text-[15px] text-gray-200 leading-relaxed" />
          <div className="pt-2">
            <p className="text-xs text-gray-500 mb-1.5">Lo que evalúa el DEMRE en este tema:</p>
            <ul className="space-y-1">
              {subtemas.map((s) => (
                <li key={s} className="text-xs text-gray-400 flex gap-2">
                  <span className="text-gray-600">•</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Lo que tienes que saber */}
      <section>
        <SectionTitle icon={<ListChecks className="w-4 h-4" />}>Lo que tienes que saber</SectionTitle>
        <ul className="space-y-2">
          {lesson.keyPoints.map((p, i) => (
            <li key={i} className="flex gap-2.5 text-sm text-gray-300 leading-relaxed">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Fórmulas */}
      {lesson.formulas && lesson.formulas.length > 0 && (
        <section>
          <SectionTitle icon={<Sigma className="w-4 h-4" />}>{isMath ? 'Fórmulas y reglas' : 'Conceptos clave'}</SectionTitle>
          <div className={`grid gap-2 ${isMath ? 'sm:grid-cols-2' : ''}`}>
            {lesson.formulas.map((f) => (
              <div key={f.label} className="rounded-lg bg-gray-800/60 border border-gray-700/50 px-3 py-2.5">
                <p className="text-xs text-gray-500">{f.label}</p>
                <p className={`text-sm text-indigo-200 mt-0.5 ${isMath ? 'font-mono' : 'leading-relaxed'}`}>{f.value}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Ejemplos resueltos */}
      <section>
        <SectionTitle icon={<PenLine className="w-4 h-4" />}>{isMath ? 'Ejemplos resueltos' : 'Preguntas resueltas paso a paso'}</SectionTitle>
        <div className="space-y-3">
          {lesson.examples.map((ex, i) => (
            <div key={i} className="rounded-xl border border-gray-700/50 bg-gray-800/30 p-4">
              <p className="text-xs font-semibold text-indigo-300 mb-1">
                Ejemplo {i + 1} · {ex.title}
              </p>
              <RichText text={ex.problem} className="text-sm text-gray-100 leading-relaxed mb-3" />
              <ol className="space-y-1.5 mb-3">
                {ex.steps.map((step, sIdx) => (
                  <li key={sIdx} className="flex gap-2.5 text-sm text-gray-300 leading-relaxed">
                    <span className="flex-shrink-0 text-xs text-gray-500 font-semibold mt-0.5 w-12 whitespace-nowrap">
                      Paso {sIdx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <p className="text-sm">
                <span className="text-gray-500">Respuesta: </span>
                <span className="font-semibold text-emerald-300">{ex.answer}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Errores comunes */}
      <section className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
        <SectionTitle icon={<AlertTriangle className="w-4 h-4 text-amber-400" />}>Errores comunes</SectionTitle>
        <ul className="space-y-2">
          {lesson.commonMistakes.map((m, i) => (
            <li key={i} className="text-sm text-amber-100/90 leading-relaxed flex gap-2">
              <span className="text-amber-400">✗</span>
              <span>{m}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Práctica */}
      <section>
        <SectionTitle icon={<Target className="w-4 h-4" />}>Ponte a prueba</SectionTitle>
        <div className="space-y-3">
          {lesson.practice.map((ex, i) => (
            <PracticeItem key={i} exercise={ex} index={i} />
          ))}
        </div>
      </section>

      {lesson.paesTip && (
        <section className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-4 flex gap-3">
          <Lightbulb className="w-5 h-5 text-indigo-300 flex-shrink-0" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-300 mb-1">Dato para la PAES</p>
            <p className="text-sm text-indigo-100/90 leading-relaxed">{lesson.paesTip}</p>
          </div>
        </section>
      )}

      <button
        onClick={onBack}
        className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-sm text-gray-300 transition-colors"
      >
        Volver al temario
      </button>
    </div>
  );
}
