import type { Lesson } from './types';
import { m1Lessons } from './m1';

export type { Lesson, WorkedExample, PracticeExercise } from './types';

const allLessons: Record<string, Lesson> = {
  ...m1Lessons,
};

export function lessonKey(subject: string, tema: string): string {
  return `${subject}::${tema}`;
}

export function getLesson(subject: string, tema: string): Lesson | undefined {
  return allLessons[lessonKey(subject, tema)];
}
