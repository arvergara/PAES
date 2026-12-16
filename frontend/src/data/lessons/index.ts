import type { Lesson } from './types';
import { m1Lessons } from './m1';
import { m2Lessons } from './m2';
import { hLessons } from './h';
import { lLessons } from './l';
import { cLessons } from './c';

export type { Lesson, WorkedExample, PracticeExercise } from './types';

const allLessons: Record<string, Lesson> = {
  ...m1Lessons,
  ...m2Lessons,
  ...hLessons,
  ...lLessons,
  ...cLessons,
};

/**
 * Busca la lección de un tema. Primero prueba `${materia}::${área}::${tema}`
 * (para temas con el mismo nombre en dos áreas) y luego `${materia}::${tema}`.
 */
export function getLesson(subject: string, tema: string, area?: string): Lesson | undefined {
  return (area && allLessons[`${subject}::${area}::${tema}`]) || allLessons[`${subject}::${tema}`];
}
