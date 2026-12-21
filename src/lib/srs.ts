import type { QuestionStep, Step } from '../types';
import { addDays, dayKey, setState, type State } from './store';
import { fullLesson, lessonById } from '../content';

// Leitner-systeem: elke vraag uit een voltooide les wordt een kaart.
// Goed → volgende doos (langer interval), fout → terug naar doos 1.
export const INTERVALS = [0, 1, 3, 7, 16, 35, 80];

export const isQuestion = (s: Step): s is QuestionStep => s.kind === 'choice' || s.kind === 'input' || s.kind === 'order';

export const cardId = (lessonId: string, index: number) => `${lessonId}#${index}`;

export interface Card {
  id: string;
  lessonId: string;
  courseId: string;
  step: QuestionStep;
}

export function enrollLesson(lessonId: string, steps: Step[]) {
  const tomorrow = addDays(dayKey(), 1);
  setState((s) => {
    const cards = { ...s.cards };
    steps.forEach((st, i) => {
      if (!isQuestion(st)) return;
      const id = cardId(lessonId, i);
      if (!cards[id]) cards[id] = { box: 1, due: tomorrow, seen: 0, lapses: 0 };
    });
    return { ...s, cards };
  });
}

export function gradeCard(id: string, ok: boolean) {
  const today = dayKey();
  setState((s) => {
    const c = s.cards[id] ?? { box: 1, due: today, seen: 0, lapses: 0 };
    const box = ok ? Math.min(c.box + 1, INTERVALS.length - 1) : 1;
    const due = addDays(today, ok ? INTERVALS[box] : 1);
    return { ...s, cards: { ...s.cards, [id]: { box, due, seen: c.seen + 1, lapses: c.lapses + (ok ? 0 : 1) } } };
  });
}

/** Cursussen waarvan de stappen nodig zijn om kaarten en voltooide lessen te tonen. */
export function cardCourses(s: State): string[] {
  const ids = new Set<string>();
  for (const id of [...Object.keys(s.cards).map((k) => k.split('#')[0]), ...Object.keys(s.lessons)]) {
    const c = lessonById(id)?.course;
    if (c) ids.add(c.id);
  }
  return [...ids];
}

/** Vereist dat de cursussen uit cardCourses geladen zijn; kaarten van niet-geladen lessen worden overgeslagen. */
export function dueCards(s: State, limit = 12): Card[] {
  const today = dayKey();
  const out: Card[] = [];
  const entries = Object.entries(s.cards)
    .filter(([, c]) => c.due <= today)
    .sort((a, b) => a[1].box - b[1].box || a[1].due.localeCompare(b[1].due));
  for (const [id, _c] of entries) {
    void _c;
    const [lessonId, idx] = id.split('#');
    const ref = lessonById(lessonId);
    const step = fullLesson(lessonId)?.steps[Number(idx)];
    if (!ref || !step || !isQuestion(step)) continue;
    out.push({ id, lessonId, courseId: ref.course.id, step });
    if (out.length >= limit) break;
  }
  return out;
}

export function countDue(s: State): number {
  const today = dayKey();
  return Object.values(s.cards).filter((c) => c.due <= today).length;
}

/** Beheersing per cursus: gemiddelde doos van de kaarten, genormaliseerd 0..1. */
export function mastery(s: State, lessonIds: string[]): number {
  const set = new Set(lessonIds);
  const boxes = Object.entries(s.cards).filter(([id]) => set.has(id.split('#')[0])).map(([, c]) => c.box);
  if (!boxes.length) return 0;
  return boxes.reduce((a, b) => a + b, 0) / boxes.length / (INTERVALS.length - 1);
}
