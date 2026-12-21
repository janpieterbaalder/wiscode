import { useEffect, useState } from 'react';
import catalog from 'virtual:wiscode-catalog';
import type { Course, Lesson, Track } from '../types';
import { findCourse, type CourseMeta, type LessonMeta } from './catalog';

export type { CourseMeta, LessonMeta };

export const tracks: Track[] = [
  { id: 'wiskunde', title: 'Wiskunde', intro: 'Van tellen en breuken tot complexe analyse en abstracte structuren — steeds met de intuïtie vóór de formule.' },
  { id: 'code', title: 'Code', intro: 'Programmeren als denkgereedschap: van je eerste functie tot algoritmen, de machine eronder en neurale netwerken.' },
];

// ---------- catalogus (altijd beschikbaar, zonder stappen) ----------

export const courses: CourseMeta[] = catalog;

export const allLessons: { lesson: LessonMeta; course: CourseMeta; index: number }[] = courses.flatMap((course) =>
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

// ---------- lesinhoud: één chunk per cursusbestand, pas geladen als nodig ----------

const loaders = import.meta.glob<Record<string, unknown>>('./courses/*.ts');
const loaded = new Map<string, Course>();
const pending = new Map<string, Promise<Course>>();

export function loadCourse(id: string): Promise<Course> {
  const hit = loaded.get(id);
  if (hit) return Promise.resolve(hit);
  const busy = pending.get(id);
  if (busy) return busy;
  const meta = byCourse.get(id);
  const load = meta && loaders[meta.file];
  if (!load) return Promise.reject(new Error(`Onbekende cursus: ${id}`));
  const p = load().then((mod) => {
    const [course] = findCourse(mod, id);
    if (!course) throw new Error(`Cursus ${id} niet gevonden in ${meta.file}`);
    loaded.set(id, course);
    pending.delete(id);
    return course;
  });
  // Bij een fout (offline, nieuwe versie online) mag een volgende poging opnieuw laden.
  p.catch(() => pending.delete(id));
  pending.set(id, p);
  return p;
}

/** Laadt op de achtergrond; fouten worden pas gemeld als de cursus echt nodig is. */
export function prefetchCourse(id: string | undefined) {
  if (id && byCourse.get(id)?.lessons.length) loadCourse(id).catch(() => {});
}

/** De volledige les, als zijn cursus al geladen is. */
export function fullLesson(lessonId: string): Lesson | undefined {
  const ref = byLesson.get(lessonId);
  return ref && loaded.get(ref.course.id)?.lessons[ref.index];
}

/** Laadt de gegeven cursussen; `ready` is true zodra ze er allemaal zijn. */
export function useCourses(ids: string[]): { ready: boolean; error?: string } {
  const key = [...new Set(ids)].sort().join(',');
  const [, rerender] = useState(0);
  const [error, setError] = useState<string>();
  const ready = key === '' || key.split(',').every((id) => loaded.has(id));
  useEffect(() => {
    if (ready) return;
    let live = true;
    setError(undefined);
    Promise.all(key.split(',').map(loadCourse)).then(
      () => live && rerender((n) => n + 1),
      (e: unknown) => live && setError(e instanceof Error ? e.message : String(e)),
    );
    return () => { live = false; };
  }, [key, ready]);
  return { ready, error };
}

export const LEVELS = { basis: 1, midden: 2, gevorderd: 3, expert: 4 } as const;
export const LEVEL_LABEL = { basis: 'Basis', midden: 'Midden', gevorderd: 'Gevorderd', expert: 'Expert' } as const;
