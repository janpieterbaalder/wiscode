import { useSyncExternalStore } from 'react';

// Voortgang wordt lokaal bewaard (localStorage). Sleutels en vorm blijven
// stabiel; bij een schemawijziging verhogen we `v` en migreren we in load().

export interface LessonProgress {
  done: boolean;
  best: number; // beste score 0..1
  at: number; // tijdstip laatste voltooiing (ms)
  runs: number;
}

export interface CardState {
  box: number; // Leitner-doos 1..6
  due: string; // YYYY-MM-DD
  seen: number;
  lapses: number;
}

export interface Settings {
  theme: 'auto' | 'light' | 'dark';
  sound: boolean;
  pyAuto: boolean;
}

export interface State {
  v: 1;
  xp: number;
  lessons: Record<string, LessonProgress>;
  days: Record<string, number>; // XP per dag
  cards: Record<string, CardState>;
  last?: { lesson: string; course: string };
  settings: Settings;
  freezeUsed?: string[];
}

const KEY = 'wiscode:v1';

const fresh = (): State => ({
  v: 1,
  xp: 0,
  lessons: {},
  days: {},
  cards: {},
  settings: { theme: 'auto', sound: false, pyAuto: true },
});

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return fresh();
    const s = JSON.parse(raw) as Partial<State>;
    const base = fresh();
    return { ...base, ...s, settings: { ...base.settings, ...(s.settings ?? {}) } } as State;
  } catch {
    return fresh();
  }
}

let state: State = load();
const subs = new Set<() => void>();

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* opslag niet beschikbaar */ }
}

export function getState(): State {
  return state;
}

export function setState(fn: (s: State) => State) {
  state = fn(state);
  save();
  subs.forEach((f) => f());
}

export function useStore<T>(sel: (s: State) => T): T {
  return useSyncExternalStore(
    (cb) => { subs.add(cb); return () => subs.delete(cb); },
    () => sel(state),
    () => sel(state),
  );
}

export function resetAll() {
  state = fresh();
  save();
  subs.forEach((f) => f());
}

export function importState(json: string): boolean {
  try {
    const s = JSON.parse(json) as State;
    if (s.v !== 1 || typeof s.xp !== 'number') return false;
    state = { ...fresh(), ...s };
    save();
    subs.forEach((f) => f());
    return true;
  } catch {
    return false;
  }
}

// ---- datums (lokale tijd) ----

export function dayKey(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${dd}`;
}

export function addDays(key: string, n: number): string {
  const [y, m, d] = key.split('-').map(Number);
  const dt = new Date(y, m - 1, d + n);
  return dayKey(dt);
}

export function streak(s: State, today = dayKey()): number {
  let n = 0;
  let k = s.days[today] ? today : addDays(today, -1);
  while (s.days[k]) { n++; k = addDays(k, -1); }
  return n;
}

export function addXp(amount: number) {
  const k = dayKey();
  setState((s) => ({ ...s, xp: s.xp + amount, days: { ...s.days, [k]: (s.days[k] ?? 0) + amount } }));
}
