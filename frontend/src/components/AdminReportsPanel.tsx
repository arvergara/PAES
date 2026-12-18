import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Flag, RefreshCw, Check, X, Eye, ChevronLeft, ExternalLink, Loader2, Pencil, Search, Save,
} from 'lucide-react';
import toast from 'react-hot-toast';
import {
  getAdminReports,
  updateReportStatus,
  saveQuestionCorrection,
  type AdminReportRow,
  type QuestionReportStatus,
  type QuestionReportReason,
} from '../lib/questions';
import { displayQuestionCode } from './QuestionIdBadge';

const SUPABASE_STORAGE_URL =
  'https://bmsmmlymsjpydpealmcw.supabase.co/storage/v1/object/public/questions-images';

const STATUS_META: Record<QuestionReportStatus, { label: string; classes: string }> = {
  open: { label: 'Abierto', classes: 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300' },
  reviewing: { label: 'En revisión', classes: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300' },
  resolved: { label: 'Corregido', classes: 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300' },
  rejected: { label: 'Descartado', classes: 'bg-gray-200 text-gray-600 dark:bg-gray-600/40 dark:text-gray-300' },
};

const REASON_LABEL: Record<QuestionReportReason, string> = {
  clave_incorrecta: 'Clave incorrecta',
  opciones_incorrectas: 'Opciones incorrectas',
  enunciado_confuso: 'Enunciado confuso',
  error_tipografico: 'Error tipográfico',
  imagen_no_carga: 'Imagen no carga',
  otro: 'Otro',
};

const SUBJECT_LABEL: Record<string, string> = {
  M1: 'Matemática 1', M2: 'Matemática 2', L: 'Lenguaje', H: 'Historia',
  C: 'Ciencias', CF: 'Física', CQ: 'Química', CB: 'Biología',
};

const STATUS_FILTERS: { value: QuestionReportStatus | 'all'; label: string }[] = [
  { value: 'open', label: 'Abiertos' },
  { value: 'reviewing', label: 'En revisión' },
  { value: 'resolved', label: 'Corregidos' },
  { value: 'rejected', label: 'Descartados' },
  { value: 'all', label: 'Todos' },
];

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString('es-CL', {
    day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit',
  });
}

interface AdminReportsPanelProps {
  onExit: () => void;
}

export function AdminReportsPanel({ onExit }: AdminReportsPanelProps) {
  const [reports, setReports] = useState<AdminReportRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<QuestionReportStatus | 'all'>('open');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const rows = await getAdminReports({
        status: statusFilter,
        subject: subjectFilter,
      });
      setReports(rows);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Error al cargar reportes');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, subjectFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const subjectsInData = useMemo(() => {
    const set = new Set(reports.map((r) => r.question.subject));
    return Array.from(set).sort();
  }, [reports]);

  // Cuántos reportes (de los cargados) tiene cada pregunta
  const reportsPerQuestion = useMemo(() => {
    const m = new Map<string, number>();
    for (const r of reports) m.set(r.question.id, (m.get(r.question.id) ?? 0) + 1);
    return m;
  }, [reports]);

  const visibleReports = useMemo(() => {
    const term = search.trim().toLowerCase().replace(/^#/, '');
    if (!term) return reports;
    return reports.filter((r) =>
      displayQuestionCode(r.question.id, r.question.ref_code).toLowerCase().includes(term) ||
      r.question.id.toLowerCase().startsWith(term) ||
      r.question.content?.toLowerCase().includes(term) ||
      r.details?.toLowerCase().includes(term)
    );
  }, [reports, search]);

  const handleQuestionSaved = (
    questionId: string,
    updated: Pick<AdminReportRow['question'], 'content' | 'options' | 'correct_answer' | 'explanation'>,
    resolvedReports: boolean,
  ) => {
    setReports((prev) =>
      prev
        .map((r) => {
          if (r.question.id !== questionId) return r;
          const closes = resolvedReports && (r.status === 'open' || r.status === 'reviewing');
          return {
            ...r,
            status: closes ? ('resolved' as const) : r.status,
            question: { ...r.question, ...updated },
          };
        })
        .filter((r) => statusFilter === 'all' || r.status === statusFilter)
    );
  };

  const handleAction = async (report: AdminReportRow, status: QuestionReportStatus) => {
    setBusyId(report.id);
    try {
      await updateReportStatus(report.id, status);
      toast.success(`Reporte marcado como "${STATUS_META[status].label}"`);
      // Si el filtro es por status específico, el ítem sale de la lista
      if (statusFilter !== 'all' && statusFilter !== status) {
        setReports((prev) => prev.filter((r) => r.id !== report.id));
      } else {
        setReports((prev) =>
          prev.map((r) => (r.id === report.id ? { ...r, status } : r))
        );
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Error al actualizar');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={onExit}
            className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
            aria-label="Volver"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2">
            <Flag className="w-6 h-6 text-orange-500" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Reportes de preguntas
            </h2>
          </div>
        </div>
        <button
          onClick={load}
          disabled={loading}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Actualizar
        </button>
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <div className="flex flex-wrap gap-1.5">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setStatusFilter(f.value)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                statusFilter === f.value
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="relative">
          <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por código (M1_00967) o texto"
            className="pl-8 pr-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm text-gray-700 dark:text-gray-200 w-64"
          />
        </div>
        {subjectsInData.length > 1 && (
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            className="ml-auto px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm text-gray-700 dark:text-gray-200"
          >
            <option value="all">Todas las materias</option>
            {subjectsInData.map((s) => (
              <option key={s} value={s}>{SUBJECT_LABEL[s] ?? s}</option>
            ))}
          </select>
        )}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20 text-gray-400">
          <Loader2 className="w-8 h-8 animate-spin" />
        </div>
      ) : visibleReports.length === 0 ? (
        <div className="text-center py-20 text-gray-500 dark:text-gray-400">
          <Flag className="w-10 h-10 mx-auto mb-3 opacity-40" />
          <p>No hay reportes con este filtro.</p>
        </div>
      ) : (
        <div className="space-y-4 max-w-4xl mx-auto">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {visibleReports.length} reporte{visibleReports.length !== 1 ? 's' : ''}
          </p>
          {visibleReports.map((report) => (
            <ReportCard
              key={report.id}
              report={report}
              busy={busyId === report.id}
              onAction={handleAction}
              siblingCount={reportsPerQuestion.get(report.question.id) ?? 1}
              onQuestionSaved={handleQuestionSaved}
            />
          ))}
        </div>
      )}
    </div>
  );
}

interface ReportCardProps {
  report: AdminReportRow;
  busy: boolean;
  onAction: (report: AdminReportRow, status: QuestionReportStatus) => void;
  siblingCount: number;
  onQuestionSaved: (
    questionId: string,
    updated: Pick<AdminReportRow['question'], 'content' | 'options' | 'correct_answer' | 'explanation'>,
    resolvedReports: boolean,
  ) => void;
}

function ReportCard({ report, busy, onAction, siblingCount, onQuestionSaved }: ReportCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [editing, setEditing] = useState(false);
  const q = report.question;
  const statusMeta = STATUS_META[report.status];
  const imageSrc = q.image_url ? `${SUPABASE_STORAGE_URL}/${q.image_url}` : null;
  const dashboardUrl = `https://supabase.com/dashboard/project/bmsmmlymsjpydpealmcw/editor?filter=id:eq:${q.id}`;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
      <div className="p-4">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
            #{displayQuestionCode(q.id, q.ref_code)}
          </span>
          {siblingCount > 1 && (
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-300">
              {siblingCount} reportes de esta pregunta
            </span>
          )}
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusMeta.classes}`}>
            {statusMeta.label}
          </span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-300">
            {REASON_LABEL[report.reason] ?? report.reason}
          </span>
          <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
            {SUBJECT_LABEL[q.subject] ?? q.subject}
          </span>
          {q.tema && (
            <span className="text-xs text-gray-400">{q.tema}</span>
          )}
          <span className="ml-auto text-xs text-gray-400">{formatDate(report.created_at)}</span>
        </div>

        {report.details && (
          <div className="mb-3 text-sm text-gray-800 dark:text-gray-100 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 rounded-lg px-3 py-2">
            <span className="font-medium text-amber-700 dark:text-amber-300">Comentario: </span>
            {report.details}
          </div>
        )}

        <button
          onClick={() => setExpanded((v) => !v)}
          className="w-full text-left text-sm text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white flex items-start gap-2"
        >
          <Eye className="w-4 h-4 mt-0.5 shrink-0 text-gray-400" />
          <span className={expanded ? '' : 'line-clamp-2'}>{q.content}</span>
        </button>

        {expanded && (
          <div className="mt-3 space-y-3">
            {imageSrc && (
              <img
                src={imageSrc}
                alt="Imagen de la pregunta"
                className="max-h-64 rounded-lg border border-gray-200 dark:border-gray-700"
              />
            )}
            {q.options && (
              <ul className="space-y-1">
                {Object.entries(q.options).map(([key, val]) => {
                  const isCorrect = key.toUpperCase() === q.correct_answer?.toUpperCase();
                  return (
                    <li
                      key={key}
                      className={`text-sm px-3 py-1.5 rounded-lg border ${
                        isCorrect
                          ? 'border-green-400 bg-green-50 dark:bg-green-500/10 text-green-800 dark:text-green-300 font-medium'
                          : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      <span className="font-semibold mr-2">{key.toUpperCase()})</span>
                      {val}
                      {isCorrect && <span className="ml-2 text-xs">✓ clave</span>}
                    </li>
                  );
                })}
              </ul>
            )}
            {report.user_answer && (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Respuesta del alumno: <span className="font-medium">{report.user_answer.toUpperCase()}</span>
              </p>
            )}
            {q.explanation && (
              <div className="text-sm text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-700/40 rounded-lg px-3 py-2">
                <span className="font-medium">Explicación: </span>{q.explanation}
              </div>
            )}
            <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400">
              {q.origen && <span>Origen: {q.origen}</span>}
              {report.reporter_email && <span>Reportado por: {report.reporter_email}</span>}
              <a
                href={dashboardUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-indigo-500 hover:text-indigo-600"
              >
                <ExternalLink className="w-3 h-3" /> Ver en Supabase
              </a>
            </div>
          </div>
        )}
      </div>

      {editing && (
        <QuestionEditor
          report={report}
          onCancel={() => setEditing(false)}
          onSaved={(updated, resolved) => {
            setEditing(false);
            onQuestionSaved(q.id, updated, resolved);
          }}
        />
      )}

      {/* Acciones */}
      <div className="flex flex-wrap gap-2 px-4 py-3 bg-gray-50 dark:bg-gray-700/30 border-t border-gray-200 dark:border-gray-700">
        {!editing && (
          <button
            onClick={() => {
              setEditing(true);
              setExpanded(true);
            }}
            disabled={busy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            <Pencil className="w-4 h-4" /> Corregir pregunta
          </button>
        )}
        {report.status !== 'reviewing' && (
          <button
            onClick={() => onAction(report, 'reviewing')}
            disabled={busy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-500/30 disabled:opacity-50"
          >
            <Eye className="w-4 h-4" /> En revisión
          </button>
        )}
        {report.status !== 'resolved' && (
          <button
            onClick={() => onAction(report, 'resolved')}
            disabled={busy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-500/30 disabled:opacity-50"
          >
            <Check className="w-4 h-4" /> Corregido
          </button>
        )}
        {report.status !== 'rejected' && (
          <button
            onClick={() => onAction(report, 'rejected')}
            disabled={busy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-200 text-gray-600 dark:bg-gray-600/40 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50"
          >
            <X className="w-4 h-4" /> Descartar
          </button>
        )}
        {busy && <Loader2 className="w-4 h-4 animate-spin text-gray-400 self-center" />}
      </div>
    </div>
  );
}

const OPTION_KEYS = ['a', 'b', 'c', 'd', 'e'] as const;

interface QuestionEditorProps {
  report: AdminReportRow;
  onCancel: () => void;
  onSaved: (
    updated: Pick<AdminReportRow['question'], 'content' | 'options' | 'correct_answer' | 'explanation'>,
    resolvedReports: boolean,
  ) => void;
}

function QuestionEditor({ report, onCancel, onSaved }: QuestionEditorProps) {
  const q = report.question;
  const [content, setContent] = useState(q.content ?? '');
  const [options, setOptions] = useState<Record<string, string>>(() => {
    const base: Record<string, string> = {};
    for (const k of OPTION_KEYS) base[k] = q.options?.[k] ?? q.options?.[k.toUpperCase()] ?? '';
    return base;
  });
  const [correct, setCorrect] = useState((q.correct_answer ?? '').toLowerCase());
  const [explanation, setExplanation] = useState(q.explanation ?? '');
  const [note, setNote] = useState('');
  const [resolveReports, setResolveReports] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const save = async () => {
    setSaving(true);
    setError(null);
    try {
      const closed = await saveQuestionCorrection(
        q.id,
        { content, options, correct_answer: correct, explanation },
        { resolveReports, resolutionNote: note },
      );
      const cleanOptions = Object.fromEntries(
        Object.entries(options).filter(([, v]) => v.trim()).map(([k, v]) => [k, v.trim()])
      );
      toast.success(
        resolveReports
          ? `Pregunta guardada. ${closed} reporte${closed !== 1 ? 's' : ''} marcado${closed !== 1 ? 's' : ''} como corregido${closed !== 1 ? 's' : ''}.`
          : 'Pregunta guardada.'
      );
      onSaved(
        {
          content: content.trim(),
          options: cleanOptions,
          correct_answer: correct,
          explanation: explanation.trim() || null,
        },
        resolveReports,
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudo guardar');
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none';

  return (
    <div className="px-4 pb-4 space-y-3 border-t border-gray-200 dark:border-gray-700 pt-4 bg-indigo-50/40 dark:bg-indigo-500/5">
      <div>
        <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">Enunciado</label>
        <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={5} className={inputClass} />
      </div>

      <div className="space-y-2">
        <span className="block text-xs font-semibold text-gray-600 dark:text-gray-300">
          Alternativas (marca la clave correcta)
        </span>
        {OPTION_KEYS.map((k) => (
          <div key={k} className="flex items-start gap-2">
            <label className="flex items-center gap-1 pt-2 text-sm font-semibold text-gray-700 dark:text-gray-200 w-10 shrink-0">
              <input
                type="radio"
                name={`correct-${report.id}`}
                checked={correct === k}
                onChange={() => setCorrect(k)}
              />
              {k.toUpperCase()}
            </label>
            <textarea
              value={options[k]}
              onChange={(e) => setOptions((prev) => ({ ...prev, [k]: e.target.value }))}
              rows={1}
              placeholder={k === 'e' ? '(opcional)' : ''}
              className={inputClass}
            />
          </div>
        ))}
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">Explicación</label>
        <textarea value={explanation} onChange={(e) => setExplanation(e.target.value)} rows={4} className={inputClass} />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
          Nota de resolución (opcional, queda en el reporte)
        </label>
        <input value={note} onChange={(e) => setNote(e.target.value)} className={inputClass} placeholder="Ej: clave cambiada de B a D" />
      </div>

      <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-200">
        <input type="checkbox" checked={resolveReports} onChange={(e) => setResolveReports(e.target.checked)} />
        Marcar como corregidos todos los reportes abiertos de esta pregunta
      </label>

      {q.image_url && (
        <p className="text-xs text-gray-500 dark:text-gray-400">
          La imagen no se edita aquí: si está mala, hay que reemplazarla en Storage (questions-images/{q.image_url}).
        </p>
      )}

      {error && (
        <div role="alert" className="rounded-lg border border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-900/20 p-3 text-sm text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      <div className="flex gap-2">
        <button
          onClick={save}
          disabled={saving}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Guardar
        </button>
        <button
          onClick={onCancel}
          disabled={saving}
          className="px-4 py-2 rounded-lg text-sm font-medium border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50"
        >
          Cancelar
        </button>
      </div>
    </div>
  );
}
