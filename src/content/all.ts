import type { Course, Lesson } from '../types';
import { findCourse, type CourseEntry } from './catalog';
import { ORDER } from './order';

// Alle cursussen volledig, mét stappen. Alleen voor de inhoudstests en de
// catalogusgenerator — de app zelf laadt cursussen los (zie index.ts).

const mods = import.meta.glob<Record<string, unknown>>('./courses/*.ts', { eager: true });

function collect(): CourseEntry[] {
  const found: CourseEntry[] = [];
  for (const [file, mod] of Object.entries(mods)) for (const course of findCourse(mod)) found.push({ course, file });
  const rank = new Map(ORDER.map((id, i) => [id, i]));
  for (const e of found) if (!rank.has(e.course.id)) throw new Error(`Cursus "${e.course.id}" (${e.file}) ontbreekt in src/content/order.ts`);
  for (const id of ORDER) if (!found.some((e) => e.course.id === id)) throw new Error(`src/content/order.ts noemt onbekende cursus "${id}"`);
  return found.sort((a, b) => rank.get(a.course.id)! - rank.get(b.course.id)!);
}

export const entries: CourseEntry[] = collect();
export const courses: Course[] = entries.map((e) => e.course);
export const allLessons: { lesson: Lesson; course: Course; index: number }[] = courses.flatMap((course) =>
  course.lessons.map((lesson, index) => ({ lesson, course, index })),
);
