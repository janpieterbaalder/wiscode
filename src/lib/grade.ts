import type { ChoiceStep, InputStep, OrderStep, QuestionStep } from '../types';
import { exprsEquivalent, numbersMatch } from './expr';

export type Response = number[] | string | null;

export function normText(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.!]$/, '');
}

/** Tekstantwoorden vergelijken zonder op spaties, keertekens of schrijfwijze van min en kwadraat te letten. */
export function compactText(s: string): string {
  return normText(s).replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/²/g, '^2').replace(/³/g, '^3').replace(/[·*×]/g, '');
}

export function gradeChoice(step: ChoiceStep, picked: number[]): boolean {
  const correct = step.options.map((o, i) => (o.correct ? i : -1)).filter((i) => i >= 0);
  if (picked.length !== correct.length) return false;
  return correct.every((i) => picked.includes(i));
}

export function gradeInput(step: InputStep, given: string): boolean {
  if (!given.trim()) return false;
  const answers = Array.isArray(step.answer) ? step.answer : [step.answer];
  switch (step.mode) {
    case 'number':
      return answers.some((a) => numbersMatch(given, a as number | string, step.tolerance ?? 1e-6));
    case 'expr':
      return answers.some((a) => exprsEquivalent(given, String(a), step.vars ?? ['x']));
    case 'text':
      return answers.some((a) => compactText(String(a)) === compactText(given));
  }
}

export function gradeOrder(_step: OrderStep, order: number[]): boolean {
  return order.every((v, i) => v === i);
}

export function grade(step: QuestionStep, r: Response): boolean {
  if (r === null) return false;
  if (step.kind === 'choice') return gradeChoice(step, r as number[]);
  if (step.kind === 'input') return gradeInput(step, r as string);
  return gradeOrder(step, r as number[]);
}

export function canCheck(step: QuestionStep, r: Response): boolean {
  if (r === null) return false;
  if (step.kind === 'choice') return (r as number[]).length > 0;
  if (step.kind === 'input') return (r as string).trim().length > 0;
  return true;
}

/** Schudt deterministisch per stap zodat de volgorde nooit al goed staat. */
export function shuffledOrder(n: number, seed: string): number[] {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const rand = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0) / 4294967296);
  const a = Array.from({ length: n }, (_, i) => i);
  for (let tries = 0; tries < 10; tries++) {
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    if (a.some((v, i) => v !== i)) break;
  }
  return a;
}
