import { describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import vm from 'node:vm';
import katex from 'katex';
import { courses, allLessons, entries } from '../src/content/all';
import { toCatalog } from '../src/content/catalog';
import { WIDGETS } from '../src/widgets/registry';
import { gradeInput } from '../src/lib/grade';
import { numberValue, parse } from '../src/lib/expr';
import type { CodeStep, Step } from '../src/types';

// Alle tekst met wiskunde uit een stap verzamelen
function texts(s: Step): string[] {
  const out = [s.title ?? '', s.body ?? ''];
  if (s.kind === 'choice') out.push(s.question, s.explain ?? '', ...s.options.flatMap((o) => [o.text, o.why ?? '']));
  if (s.kind === 'input') out.push(s.question, s.explain ?? '', s.hint ?? '');
  if (s.kind === 'order') out.push(s.question, s.explain ?? '', ...s.items);
  if (s.kind === 'code') out.push(s.explain ?? '', s.hint ?? '');
  return out.filter(Boolean);
}

function mathSegments(src: string): { tex: string; display: boolean }[] {
  const noCode = src.replace(/```[\s\S]*?```|`[^`\n]+`/g, '');
  const segs: { tex: string; display: boolean }[] = [];
  const rest = noCode.replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => { segs.push({ tex: t, display: true }); return ''; });
  rest.replace(/(^|[^\\$])\$([^$\n]+?)\$/g, (_m, _p, t) => { segs.push({ tex: t, display: false }); return ''; });
  return segs;
}

describe('cursusstructuur', () => {
  it('heeft unieke, geldige ids', () => {
    const cids = courses.map((c) => c.id);
    expect(new Set(cids).size).toBe(cids.length);
    const lids = allLessons.map((l) => l.lesson.id);
    expect(new Set(lids).size).toBe(lids.length);
    for (const id of [...cids, ...lids]) expect(id).toMatch(/^[a-z0-9-]+$/);
  });
  it('verwijst alleen naar bestaande voorkennis', () => {
    for (const c of courses) for (const p of c.prereq ?? []) expect(cids()).toContain(p);
  });
});
const cids = () => courses.map((c) => c.id);

describe('catalogus', () => {
  const cat = toCatalog(entries);
  it('beschrijft elke cursus en les zonder stappen', () => {
    expect(cat.map((c) => c.id)).toEqual(courses.map((c) => c.id));
    expect(cat.flatMap((c) => c.lessons.map((l) => l.id))).toEqual(allLessons.map((l) => l.lesson.id));
    expect(JSON.stringify(cat)).not.toContain('"steps"');
    for (const c of cat) expect(c.file, c.id).toMatch(/^\.\/courses\/[a-z0-9-]+\.ts$/);
  });
  it('blijft klein ten opzichte van de inhoud', () => {
    const full = JSON.stringify(courses).length;
    expect(JSON.stringify(cat).length).toBeLessThan(full / 5);
  });
});

for (const { lesson, course } of allLessons) {
  describe(`${course.id} / ${lesson.id}`, () => {
    it('heeft geldige stappen', () => {
      expect(lesson.steps.length).toBeGreaterThan(2);
      lesson.steps.forEach((s, i) => {
        const where = `${lesson.id} stap ${i + 1}`;
        if (s.widget) expect(WIDGETS[s.widget.type], `${where}: onbekende widget ${s.widget.type}`).toBeTruthy();
        if (s.kind === 'choice') {
          const n = s.options.filter((o) => o.correct).length;
          expect(n, `${where}: aantal juiste opties`).toBeGreaterThan(0);
          if (!s.multi) expect(n, `${where}: precies één juist antwoord`).toBe(1);
          expect(s.options.length).toBeGreaterThan(1);
        }
        if (s.kind === 'input') {
          const answers = Array.isArray(s.answer) ? s.answer : [s.answer];
          for (const a of answers) {
            if (s.mode === 'number') expect(() => numberValue(String(a)), `${where}: antwoord ${a}`).not.toThrow();
            if (s.mode === 'expr') expect(() => parse(String(a), s.vars ?? ['x']), `${where}: antwoord ${a}`).not.toThrow();
            expect(gradeInput(s, String(a)), `${where}: eigen antwoord ${a} wordt goedgekeurd`).toBe(true);
          }
          if (s.mode !== 'text') expect(gradeInput(s, '12345.678'), `${where}: onzin wordt afgekeurd`).toBe(false);
        }
        if (s.kind === 'order') expect(s.items.length).toBeGreaterThan(2);
      });
    });
    it('rendert alle wiskunde zonder fouten', () => {
      for (const s of lesson.steps) for (const t of [lesson.summary, ...texts(s)]) for (const m of mathSegments(t)) {
        expect(() => katex.renderToString(m.tex, { displayMode: m.display, throwOnError: true, strict: 'ignore' }), `${lesson.id}: ${m.tex}`).not.toThrow();
      }
    });
  });
}

describe('cursusteksten', () => {
  it('rendert wiskunde in beschrijvingen en geplande lessen', () => {
    for (const c of courses) {
      for (const t of [c.title, c.tagline, c.description, ...(c.planned ?? []).flatMap((p) => [p.title, p.summary])]) {
        for (const m of mathSegments(t)) {
          expect(() => katex.renderToString(m.tex, { displayMode: m.display, throwOnError: true, strict: 'ignore' }), `${c.id}: ${m.tex}`).not.toThrow();
        }
      }
    }
  });
  it('elke cursus heeft lessen of geplande lessen', () => {
    for (const c of courses) expect(c.lessons.length + (c.planned?.length ?? 0), c.id).toBeGreaterThan(0);
  });
});

// ---------- code-oefeningen ----------

const PY_HARNESS = `
import sys, json, io
def assert_equal(actual, expected, msg=None):
    ok = actual == expected
    if isinstance(actual, float) or isinstance(expected, float):
        try:
            ok = abs(actual - expected) <= 1e-9 * max(1.0, abs(actual), abs(expected))
        except Exception:
            pass
    if not ok:
        raise AssertionError((msg + ': ' if msg else '') + 'verwacht ' + repr(expected) + ', maar kreeg ' + repr(actual))
spec = json.load(open(sys.argv[1], encoding='utf-8'))
g = {'__name__': '__main__', 'assert_equal': assert_equal}
res = {'error': None, 'tests': []}
old = sys.stdout
sys.stdout = io.StringIO()
try:
    exec(compile(spec['code'], '<code>', 'exec'), g)
    for t in spec['tests']:
        try:
            exec(compile(t['code'], '<test>', 'exec'), g)
            res['tests'].append(True)
        except Exception as e:
            res['tests'].append(str(e) or type(e).__name__)
except Exception as e:
    res['error'] = type(e).__name__ + ': ' + str(e)
sys.stdout = old
print(json.dumps(res))
`;

// Op Windows heet de interpreter meestal `python`; overschrijfbaar met PYTHON=...
const PYTHON = process.env.PYTHON || (process.platform === 'win32' ? 'python' : 'python3');

const dir = mkdtempSync(join(tmpdir(), 'wiscode-'));
writeFileSync(join(dir, 'harness.py'), PY_HARNESS);

function runPy(code: string, step: CodeStep) {
  const f = join(dir, 'spec.json');
  writeFileSync(f, JSON.stringify({ code, tests: step.tests }));
  const out = execFileSync(PYTHON, [join(dir, 'harness.py'), f], { timeout: 20000 }).toString();
  return JSON.parse(out.trim().split('\n').pop()!) as { error: string | null; tests: (true | string)[] };
}

function runJs(code: string, step: CodeStep) {
  const results: (true | string)[] = [];
  let error: string | null = null;
  const fmt = (v: unknown) => { try { return JSON.stringify(v); } catch { return String(v); } };
  const eq = (a: unknown, b: unknown): boolean => {
    if (Object.is(a, b)) return true;
    if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
    if (a && b && typeof a === 'object' && typeof b === 'object') { const ka = Object.keys(a), kb = Object.keys(b); return ka.length === kb.length && ka.every((k) => eq((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k])); }
    return false;
  };
  const ctx = vm.createContext({
    console: { log() {}, error() {}, warn() {}, info() {} },
    assertEqual: (a: unknown, b: unknown, m?: string) => { if (!eq(a, b)) throw new Error(`${m ? m + ': ' : ''}verwacht ${fmt(b)}, maar kreeg ${fmt(a)}`); },
    assert: (c: unknown, m?: string) => { if (!c) throw new Error(m || 'bewering klopt niet'); },
    __results: results,
  });
  const src = `${code}\n${step.tests.map((t) => `try { (function(){ ${t.code}\n })(); __results.push(true); } catch (e) { __results.push(String(e && e.message || e)); }`).join('\n')}`;
  try { vm.runInContext(src, ctx, { timeout: 5000 }); } catch (e) { error = String(e); }
  return { error, tests: results };
}

const codeSteps = allLessons.flatMap(({ lesson }) => lesson.steps.map((s, i) => ({ s, where: `${lesson.id} stap ${i + 1}` }))).filter((x): x is { s: CodeStep; where: string } => x.s.kind === 'code');

describe('code-oefeningen', () => {
  for (const { s, where } of codeSteps) {
    it(`${where}: oplossing slaagt, begincode niet`, () => {
      const run = s.lang === 'python' ? runPy : runJs;
      const sol = run(s.solution, s);
      expect(sol.error, `${where}: fout in oplossing`).toBeNull();
      sol.tests.forEach((t, i) => expect(t, `${where}: test "${s.tests[i].name}"`).toBe(true));
      const st = run(s.starter, s);
      const allPass = !st.error && st.tests.length === s.tests.length && st.tests.every((t) => t === true);
      expect(allPass, `${where}: begincode slaagt al voor alle tests`).toBe(false);
    });
  }
});
