import { supabase } from './supabase';
import { normalizeEje, PRACTICE_SUBJECTS } from './masteryMap';
import type { Question } from '../types';

/**
 * Botón de emergencia + guía de refuerzo.
 *
 * El alumno marca preguntas que le costó entender o donde sabe que se cae.
 * Se agrupan por materia + eje (normalizado igual que el mapa de dominio).
 * Cuando un eje acumula REINFORCEMENT_THRESHOLD marcas pendientes, se propone
 * una guía de refuerzo con ejercicios del mismo tipo.
 */

/** Marcas pendientes en un mismo eje para proponer la guía. */
export const REINFORCEMENT_THRESHOLD = 10;
/** Ejercicios nuevos del mismo tipo que trae la guía. */
const GUIDE_NEW_QUESTIONS = 10;
/** Marcadas que se repiten dentro de la guía (para comprobar si ya se superaron). */
const GUIDE_RETRY_FLAGGED = 5;

export type FlagReason = 'no_entendi' | 'me_caigo' | 'adivine' | 'otro';
export type FlagStatus = 'pending' | 'in_guide' | 'resolved';

export const FLAG_REASON_LABEL: Record<FlagReason, string> = {
  no_entendi: 'Me costó entenderla',
  me_caigo: 'Siempre me caigo en este tipo',
  adivine: 'Acerté, pero adiviné',
  otro: 'Otro motivo',
};

export interface FlaggedQuestion {
  id: string;
  question_id: string;
  subject: string;
  area_tematica: string | null;
  tema: string | null;
  subtema: string | null;
  reason: FlagReason;
  note: string | null;
  user_answer: string | null;
  was_correct: boolean | null;
  distractor_note: string | null;
  status: FlagStatus;
  created_at: string;
}

export interface FlagInput {
  question: Question;
  reason: FlagReason;
  note?: string;
  /** Alternativa elegida, si ya respondió. */
  userAnswer?: string | null;
  /** Solo se informa si la respuesta ya fue corregida en pantalla. */
  wasCorrect?: boolean | null;
}

async function currentUserId(): Promise<string> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Debes iniciar sesión para guardar ejercicios');
  return user.id;
}

/** Guarda (o actualiza) la marca de emergencia de una pregunta. */
export async function flagQuestion(input: FlagInput): Promise<void> {
  const userId = await currentUserId();
  const q = input.question;
  const answer = input.userAnswer?.toLowerCase() ?? null;
  const distractorNote =
    answer && q.distractor_diagnosis && input.wasCorrect === false
      ? q.distractor_diagnosis[answer] ?? null
      : null;

  const { error } = await supabase.from('flagged_questions').upsert(
    {
      user_id: userId,
      question_id: q.id,
      subject: q.subject,
      area_tematica: q.areaTematica ?? q.area_tematica ?? null,
      tema: q.tema ?? null,
      subtema: q.subtema ?? null,
      reason: input.reason,
      note: input.note?.trim().slice(0, 500) || null,
      user_answer: answer,
      was_correct: input.wasCorrect ?? null,
      distractor_note: distractorNote,
      // Re-marcar una pregunta ya trabajada la vuelve a contar
      status: 'pending',
      guide_started_at: null,
    },
    { onConflict: 'user_id,question_id' }
  );
  if (error) {
    console.error('Error flagging question:', error);
    throw new Error('No se pudo guardar el ejercicio. Intenta nuevamente.');
  }
}

/** Quita la marca (el alumno se arrepintió o ya lo domina). */
export async function unflagQuestion(questionId: string): Promise<void> {
  const userId = await currentUserId();
  const { error } = await supabase
    .from('flagged_questions')
    .delete()
    .eq('user_id', userId)
    .eq('question_id', questionId);
  if (error) {
    console.error('Error unflagging question:', error);
    throw new Error('No se pudo quitar la marca.');
  }
}

export async function isQuestionFlagged(questionId: string): Promise<boolean> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return false;
  const { data } = await supabase
    .from('flagged_questions')
    .select('id')
    .eq('user_id', user.id)
    .eq('question_id', questionId)
    .neq('status', 'resolved')
    .maybeSingle();
  return !!data;
}

export async function getFlags(userId: string): Promise<FlaggedQuestion[]> {
  const { data, error } = await supabase
    .from('flagged_questions')
    .select('id, question_id, subject, area_tematica, tema, subtema, reason, note, user_answer, was_correct, distractor_note, status, created_at')
    .eq('user_id', userId)
    .neq('status', 'resolved')
    .order('created_at', { ascending: false });
  if (error || !data) {
    if (error) console.error('Error loading flags:', error);
    return [];
  }
  return data as FlaggedQuestion[];
}

// ---------------------------------------------------------------------------
// Agrupación y diagnóstico
// ---------------------------------------------------------------------------

export interface CountedItem {
  label: string;
  count: number;
}

export interface FlagGroup {
  subject: string;
  eje: string;
  /** Marcas que cuentan para el umbral. */
  pending: FlaggedQuestion[];
  /** Todas las marcas activas del eje (pending + in_guide). */
  all: FlaggedQuestion[];
  ready: boolean;
  /** Se puede lanzar como test (Lenguaje va por textos, aparte). */
  practicable: boolean;
  temas: CountedItem[];
  reasons: Record<FlagReason, number>;
  /** Errores conceptuales repetidos (de distractor_diagnosis), más frecuente primero. */
  misconceptions: CountedItem[];
  notes: string[];
  wrongCount: number;
}

function strip(s: string): string {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

function countBy(values: (string | null | undefined)[]): CountedItem[] {
  const m = new Map<string, CountedItem>();
  for (const v of values) {
    const label = (v ?? '').trim();
    if (!label) continue;
    const key = strip(label);
    const item = m.get(key) ?? { label, count: 0 };
    item.count++;
    m.set(key, item);
  }
  return Array.from(m.values()).sort((a, b) => b.count - a.count);
}

/** Agrupa marcas por materia + eje; listas, primero las que ya llegaron al umbral. */
export function groupFlags(flags: FlaggedQuestion[]): FlagGroup[] {
  const map = new Map<string, FlaggedQuestion[]>();
  for (const f of flags) {
    const key = `${f.subject}::${normalizeEje(f.subject, f.area_tematica)}`;
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(f);
  }

  const groups: FlagGroup[] = [];
  for (const [key, all] of map) {
    const [subject, eje] = key.split('::');
    const pending = all.filter((f) => f.status === 'pending');
    const reasons: Record<FlagReason, number> = { no_entendi: 0, me_caigo: 0, adivine: 0, otro: 0 };
    for (const f of all) reasons[f.reason] = (reasons[f.reason] ?? 0) + 1;
    groups.push({
      subject,
      eje,
      pending,
      all,
      ready: pending.length >= REINFORCEMENT_THRESHOLD,
      practicable: PRACTICE_SUBJECTS.has(subject),
      temas: countBy(all.map((f) => f.tema)),
      reasons,
      misconceptions: countBy(all.map((f) => f.distractor_note)),
      notes: all.map((f) => f.note).filter((n): n is string => !!n && n.trim().length > 0),
      wrongCount: all.filter((f) => f.was_correct === false).length,
    });
  }

  return groups.sort(
    (a, b) => Number(b.ready) - Number(a.ready) || b.pending.length - a.pending.length
  );
}

// ---------------------------------------------------------------------------
// Guía de refuerzo
// ---------------------------------------------------------------------------

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Arma la guía: ejercicios NUEVOS del mismo eje, priorizando los temas donde
 * más marcó (mismo tipo de ejercicio), y al final algunas de las marcadas para
 * comprobar si ya las supera.
 */
export async function buildReinforcementGuide(
  userId: string,
  group: FlagGroup
): Promise<string[]> {
  const [{ data: qData }, { data: aData }] = await Promise.all([
    supabase
      .from('questions')
      .select('id, area_tematica, tema')
      .eq('subject', group.subject)
      .eq('active', true),
    supabase
      .from('question_attempts')
      .select('question_id, is_correct, created_at')
      .eq('user_id', userId)
      .eq('subject', group.subject)
      .order('created_at', { ascending: true }),
  ]);
  if (!qData) return [];

  const flaggedIds = new Set(group.all.map((f) => f.question_id));
  const temaWeight = new Map(group.temas.map((t) => [strip(t.label), t.count]));

  const latest = new Map<string, boolean>();
  for (const a of (aData ?? []) as { question_id: string; is_correct: boolean }[]) {
    latest.set(a.question_id, a.is_correct);
  }

  const pool = (qData as { id: string; area_tematica: string | null; tema: string | null }[])
    .filter((q) => !flaggedIds.has(q.id))
    .filter((q) => normalizeEje(group.subject, q.area_tematica) === group.eje);

  // Orden: mismo tema marcado (más marcas primero) → nunca vista → fallada → ya correcta
  const seenRank = (id: string) => (!latest.has(id) ? 0 : latest.get(id) ? 2 : 1);
  const ranked = shuffle(pool).sort((a, b) => {
    const wa = temaWeight.get(strip(a.tema ?? '')) ?? 0;
    const wb = temaWeight.get(strip(b.tema ?? '')) ?? 0;
    return wb - wa || seenRank(a.id) - seenRank(b.id);
  });

  const fresh = ranked.slice(0, GUIDE_NEW_QUESTIONS).map((q) => q.id);
  const retry = shuffle(group.pending.map((f) => f.question_id)).slice(0, GUIDE_RETRY_FLAGGED);
  return [...fresh, ...retry];
}

/** Marca las pendientes del eje como "en guía" para que el contador vuelva a cero. */
export async function markGroupInGuide(userId: string, group: FlagGroup): Promise<void> {
  const ids = group.pending.map((f) => f.id);
  if (ids.length === 0) return;
  const { error } = await supabase
    .from('flagged_questions')
    .update({ status: 'in_guide', guide_started_at: new Date().toISOString() })
    .eq('user_id', userId)
    .in('id', ids);
  if (error) console.error('Error marking flags in guide:', error);
}

/**
 * Resumen en texto plano de en qué se equivoca el alumno dentro de un eje.
 * No depende de ningún backend: pensado para usarse como contexto de un
 * asistente IA (system prompt / mensaje inicial) cuando exista.
 */
export function buildReinforcementContext(group: FlagGroup): string {
  const lines: string[] = [];
  lines.push(`Materia: ${group.subject}. Eje: ${group.eje}.`);
  lines.push(
    `El alumno marcó ${group.all.length} ejercicios como difíciles en este eje` +
      (group.wrongCount ? ` (en ${group.wrongCount} respondió mal).` : '.')
  );
  const reasonParts = (Object.keys(group.reasons) as FlagReason[])
    .filter((r) => group.reasons[r] > 0)
    .map((r) => `${FLAG_REASON_LABEL[r].toLowerCase()}: ${group.reasons[r]}`);
  if (reasonParts.length) lines.push(`Motivos declarados: ${reasonParts.join('; ')}.`);
  if (group.temas.length) {
    lines.push(`Temas más marcados: ${group.temas.slice(0, 5).map((t) => `${t.label} (${t.count})`).join(', ')}.`);
  }
  if (group.misconceptions.length) {
    lines.push('Errores conceptuales detectados por la alternativa que eligió:');
    for (const m of group.misconceptions.slice(0, 6)) lines.push(`- ${m.label} (${m.count} ${m.count === 1 ? 'vez' : 'veces'})`);
  }
  if (group.notes.length) {
    lines.push('Lo que el alumno escribió sobre su dificultad:');
    for (const n of group.notes.slice(0, 6)) lines.push(`- "${n}"`);
  }
  return lines.join('\n');
}
