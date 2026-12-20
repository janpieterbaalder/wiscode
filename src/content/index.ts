import type { Course, Lesson, Track } from '../types';
import { fundamenten } from './courses/fundamenten';
import { analyse } from './courses/analyse';
import { linalg } from './courses/lineaire-algebra';
import { complex } from './courses/complexe-getallen';
import { getaltheorie } from './courses/getaltheorie';
import { kansrekening } from './courses/kansrekening';
import { reeksen } from './courses/reeksen';
import { python } from './courses/python';
import { algoritmen } from './courses/algoritmen';
import { computers } from './courses/computers';
import { ml } from './courses/ml';
import { planned } from './courses/planned';

export const tracks: Track[] = [
  { id: 'wiskunde', title: 'Wiskunde', intro: 'Van getallen en functies tot complexe analyse en abstracte structuren — steeds met de intuïtie vóór de formule.' },
  { id: 'code', title: 'Code', intro: 'Programmeren als denkgereedschap: van je eerste functie tot algoritmen, de machine eronder en neurale netwerken.' },
];

export const courses: Course[] = [
  fundamenten, analyse, linalg, getaltheorie, kansrekening, complex, reeksen,
  python, computers, algoritmen, ml,
  ...planned,
];

export const allLessons: { lesson: Lesson; course: Course; index: number }[] = courses.flatMap((course) =>
  course.lessons.map((lesson, index) => ({ lesson, course, index })),
);

const byCourse = new Map(courses.map((c) => [c.id, c]));
const byLesson = new Map(allLessons.map((l) => [l.lesson.id, l]));

export const courseById = (id: string) => byCourse.get(id);
export const lessonById = (id: string) => byLesson.get(id);

export function nextLesson(lessonId: string) {
  const ref = byLesson.get(lessonId);
  if (!ref) return undefined;
  return ref.course.lessons[ref.index + 1];
}

export const LEVELS = { basis: 1, midden: 2, gevorderd: 3, expert: 4 } as const;
export const LEVEL_LABEL = { basis: 'Basis', midden: 'Midden', gevorderd: 'Gevorderd', expert: 'Expert' } as const;
