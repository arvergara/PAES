// Tipos de las lecciones de la sección "Contenidos PAES".
// Formato de texto: se admite **negrita** y saltos de línea (\n).

export interface WorkedExample {
  title: string;
  problem: string;
  steps: string[];
  answer: string;
}

export interface PracticeExercise {
  question: string;
  /** Alternativas tipo PAES. Si se omite, el ejercicio es de respuesta abierta. */
  options?: string[];
  /** Para alternativas: índice de la correcta (0 = A). */
  correctIndex?: number;
  /** Para respuesta abierta: la respuesta final. */
  answer?: string;
  solution: string;
}

export interface Lesson {
  /** Qué es y para qué sirve, en 1-2 párrafos. */
  summary: string;
  /** Lo mínimo que hay que saber. */
  keyPoints: string[];
  /** Fórmulas, reglas o definiciones para memorizar. */
  formulas?: { label: string; value: string }[];
  examples: WorkedExample[];
  commonMistakes: string[];
  practice: PracticeExercise[];
  /** Cómo suele aparecer en la PAES. */
  paesTip?: string;
}

/** Clave de lección: `${materia}::${nombre del tema}` tal como aparece en el temario. */
export type LessonKey = string;
