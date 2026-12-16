import type { Lesson } from './types';
import { m1Lessons } from './m1';
import { m2Lessons } from './m2';

export type { Lesson, WorkedExample, PracticeExercise } from './types';

const allLessons: Record<string, Lesson> = {
  ...m1Lessons,
  ...m2Lessons,
};

export function lessonKey(subject: string, tema: string): string {
  return `${subject}::${tema}`;
}

export function getLesson(subject: string, tema: string): Lesson | undefined {
  return allLessons[lessonKey(subject, tema)];
}
