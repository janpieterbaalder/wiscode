import type { Course, Lesson } from '../types';

// De catalogus: alles wat de app over cursussen en lessen weet zónder de
// stappen zelf. Hij wordt tijdens dev en build gegenereerd (vite-catalog.ts)
// en zit in de hoofdbundel; de stappen per cursus laden pas als ze nodig zijn.

export interface LessonMeta {
  id: string;
  title: string;
  summary: string;
  minutes?: number;
  /** Aantal stappen in de les. */
  stepCount: number;
  /** Aantal stappen dat geen uitleg is (vragen en code). */
  exercises: number;
  /** Staptitels, voor het zoeken. */
  keywords: string;
}

export interface CourseMeta extends Omit<Course, 'lessons'> {
  /** Sleutel van het bronbestand in `import.meta.glob('./courses/*.ts')`. */
  file: string;
  lessons: LessonMeta[];
}

export interface CourseEntry {
  course: Course;
  file: string;
}

export function lessonMeta(l: Lesson): LessonMeta {
  return {
    id: l.id,
    title: l.title,
    summary: l.summary,
    minutes: l.minutes,
    stepCount: l.steps.length,
    exercises: l.steps.filter((s) => s.kind !== 'learn').length,
    keywords: l.steps.map((s) => s.title ?? '').filter(Boolean).join(' · '),
  };
}

export function toCatalog(entries: CourseEntry[]): CourseMeta[] {
  return entries.map(({ course, file }) => {
    const { lessons, ...rest } = course;
    return { ...rest, file, lessons: lessons.map(lessonMeta) };
  });
}

/** Haalt de cursus met dit id uit een module (named exports, ook arrays). */
export function findCourse(mod: Record<string, unknown>, id?: string): Course[] {
  const out: Course[] = [];
  for (const v of Object.values(mod)) {
    for (const c of Array.isArray(v) ? v : [v]) {
      if (c && typeof c === 'object' && 'id' in c && 'lessons' in c && 'track' in c && (id === undefined || c.id === id)) out.push(c as Course);
    }
  }
  return out;
}
