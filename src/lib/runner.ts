import type { CodeTest } from '../types';

// Code draait in Web Workers die vanuit een blob: URL worden gestart:
// geen eval in de pagina, en een vastgelopen lus wordt na de time-out afgebroken.

export interface TestResult { name: string; ok: boolean; msg?: string }
export interface RunResult {
  ok: boolean; // alle tests geslaagd (of geen tests en geen fout)
  output: string;
  error?: string;
  tests: TestResult[];
  ms: number;
}

const PYODIDE_VERSION = '0.29.5';
// Overschrijfbaar met VITE_PYODIDE_URL, bijvoorbeeld om Pyodide zelf te hosten.
const PYODIDE_URL: string = import.meta.env.VITE_PYODIDE_URL || `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

// ---------------- JavaScript ----------------

function jsWorkerSource(code: string, tests: CodeTest[]): string {
  const testBlocks = tests
    .map(
      (t, i) => `
try { (function(){ ${t.code}\n })(); __results.push({ name: ${JSON.stringify(t.name)}, ok: true }); }
catch (e) { __results.push({ name: ${JSON.stringify(t.name)}, ok: false, msg: String(e && e.message || e) }); }
void ${i};`,
    )
    .join('\n');
  return `
const __out = [];
const __fmt = (v) => { if (typeof v === 'string') return v; try { return JSON.stringify(v, (k, x) => typeof x === 'bigint' ? x.toString() + 'n' : x) ?? String(v); } catch { return String(v); } };
const console = { log: (...a) => __out.push(a.map(__fmt).join(' ')), error: (...a) => __out.push(a.map(__fmt).join(' ')), warn: (...a) => __out.push(a.map(__fmt).join(' ')), info: (...a) => __out.push(a.map(__fmt).join(' ')) };
const __eq = (a, b) => { if (Object.is(a, b)) return true; if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a), Math.abs(b)); if (a && b && typeof a === 'object' && typeof b === 'object') { const ka = Object.keys(a), kb = Object.keys(b); if (Array.isArray(a) !== Array.isArray(b) || ka.length !== kb.length) return false; return ka.every((k) => __eq(a[k], b[k])); } return false; };
function assertEqual(actual, expected, msg) { if (!__eq(actual, expected)) throw new Error((msg ? msg + ': ' : '') + 'verwacht ' + __fmt(expected) + ', maar kreeg ' + __fmt(actual)); }
function assert(cond, msg) { if (!cond) throw new Error(msg || 'bewering klopt niet'); }
const __results = [];
let __error = null;
const __t0 = Date.now();
try {
${code}
${testBlocks}
} catch (e) { __error = (e && e.name ? e.name + ': ' : '') + String(e && e.message || e); }
postMessage({ output: __out.join('\\n'), error: __error, tests: __results, ms: Date.now() - __t0 });
`;
}

export function runJs(code: string, tests: CodeTest[] = [], timeout = 4000): Promise<RunResult> {
  return new Promise((resolve) => {
    const src = jsWorkerSource(code, tests);
    const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
    let w: Worker;
    const t0 = performance.now();
    try {
      w = new Worker(url);
    } catch (e) {
      resolve({ ok: false, output: '', error: `Kon de code niet starten: ${String(e)}`, tests: [], ms: 0 });
      return;
    }
    const timer = setTimeout(() => {
      w.terminate();
      URL.revokeObjectURL(url);
      resolve({ ok: false, output: '', error: `Time-out na ${timeout / 1000} s — zit er een oneindige lus in?`, tests: [], ms: timeout });
    }, timeout);
    w.onmessage = (e) => {
      clearTimeout(timer);
      w.terminate();
      URL.revokeObjectURL(url);
      const d = e.data as { output: string; error: string | null; tests: TestResult[]; ms: number };
      const ok = !d.error && d.tests.every((t) => t.ok);
      resolve({ ok, output: d.output, error: d.error ?? undefined, tests: d.tests, ms: Math.round(performance.now() - t0) });
    };
    w.onerror = (e) => {
      clearTimeout(timer);
      w.terminate();
      URL.revokeObjectURL(url);
      e.preventDefault();
      resolve({ ok: false, output: '', error: `SyntaxError: ${e.message}`, tests: [], ms: 0 });
    };
  });
}

// ---------------- Python (Pyodide) ----------------

const PY_WORKER = `
let py = null;
let loading = null;
async function boot() {
  if (py) return py;
  if (!loading) {
    loading = (async () => {
      importScripts('${PYODIDE_URL}pyodide.js');
      py = await loadPyodide({ indexURL: '${PYODIDE_URL}' });
      py.runPython(\`
import sys, io, traceback
def assert_equal(actual, expected, msg=None):
    ok = actual == expected
    if isinstance(actual, float) or isinstance(expected, float):
        try:
            ok = abs(actual - expected) <= 1e-9 * max(1.0, abs(actual), abs(expected))
        except Exception:
            pass
    if not ok:
        raise AssertionError((msg + ': ' if msg else '') + 'verwacht ' + repr(expected) + ', maar kreeg ' + repr(actual))

def __run(code, tests):
    out = io.StringIO()
    old = sys.stdout, sys.stderr
    sys.stdout = sys.stderr = out
    g = {'__name__': '__main__', 'assert_equal': assert_equal}
    error = None
    results = []
    try:
        exec(compile(code, '<jouw code>', 'exec'), g)
        for name, t in tests:
            try:
                exec(compile(t, '<test>', 'exec'), g)
                results.append((name, True, ''))
            except AssertionError as e:
                results.append((name, False, str(e) or 'bewering klopt niet'))
            except Exception as e:
                results.append((name, False, type(e).__name__ + ': ' + str(e)))
    except Exception as e:
        tb = traceback.format_exception(type(e), e, e.__traceback__)
        lines = [l for l in ''.join(tb).splitlines() if 'File "<exec>"' not in l and '_pyodide' not in l]
        error = '\\\\n'.join(lines[-4:])
    finally:
        sys.stdout, sys.stderr = old
    return out.getvalue(), error, results
\`);
      return py;
    })();
  }
  return loading;
}
self.onmessage = async (e) => {
  const { id, code, tests, warm } = e.data;
  try {
    const p = await boot();
    if (warm) { postMessage({ id, ready: true }); return; }
    const t0 = Date.now();
    const run = p.globals.get('__run');
    const res = run(code, p.toPy(tests.map((t) => [t.name, t.code])));
    const [output, error, results] = res.toJs();
    res.destroy();
    postMessage({ id, output, error: error ?? null, tests: results.map(([name, ok, msg]) => ({ name, ok, msg })), ms: Date.now() - t0 });
  } catch (err) {
    postMessage({ id, fatal: String(err && err.message || err) });
  }
};
`;

let pyWorker: Worker | null = null;
let pyReady = false;
let msgId = 0;
const pending = new Map<number, (d: unknown) => void>();
const readyListeners = new Set<(s: PyStatus) => void>();
export type PyStatus = 'idle' | 'loading' | 'ready' | 'error';
let pyStatus: PyStatus = 'idle';

function setPyStatus(s: PyStatus) {
  pyStatus = s;
  readyListeners.forEach((f) => f(s));
}
export function onPyStatus(f: (s: PyStatus) => void): () => void {
  readyListeners.add(f);
  f(pyStatus);
  return () => readyListeners.delete(f);
}

function ensurePyWorker(): Worker {
  if (pyWorker) return pyWorker;
  const url = URL.createObjectURL(new Blob([PY_WORKER], { type: 'text/javascript' }));
  pyWorker = new Worker(url);
  pyWorker.onmessage = (e) => {
    const d = e.data as { id: number };
    const f = pending.get(d.id);
    if (f) { pending.delete(d.id); f(d); }
  };
  pyWorker.onerror = (e) => {
    e.preventDefault();
    setPyStatus('error');
    pending.forEach((f) => f({ fatal: 'Python kon niet worden geladen. Controleer je internetverbinding.' }));
    pending.clear();
  };
  return pyWorker;
}

function send(msg: Record<string, unknown>): Promise<Record<string, unknown>> {
  const w = ensurePyWorker();
  const id = ++msgId;
  return new Promise((resolve) => {
    pending.set(id, resolve as (d: unknown) => void);
    w.postMessage({ id, ...msg });
  });
}

/** Laadt Python alvast op de achtergrond (eerste keer ±5–10 MB). */
export async function warmPython(): Promise<boolean> {
  if (pyReady) return true;
  if (pyStatus !== 'loading') setPyStatus('loading');
  const d = await send({ warm: true, code: '', tests: [] });
  if (d.fatal) { setPyStatus('error'); return false; }
  pyReady = true;
  setPyStatus('ready');
  return true;
}

export async function runPython(code: string, tests: CodeTest[] = [], timeout = 8000): Promise<RunResult> {
  if (!pyReady) {
    const ok = await warmPython();
    if (!ok) return { ok: false, output: '', error: 'Python kon niet worden geladen. Controleer je internetverbinding en probeer opnieuw.', tests: [], ms: 0 };
  }
  const t0 = performance.now();
  const result = send({ code, tests });
  const timer = new Promise<'timeout'>((r) => setTimeout(() => r('timeout'), timeout));
  const d = await Promise.race([result, timer]);
  if (d === 'timeout') {
    // De worker zit vast: opnieuw opstarten.
    pyWorker?.terminate();
    pyWorker = null;
    pyReady = false;
    pending.clear();
    setPyStatus('idle');
    void warmPython();
    return { ok: false, output: '', error: `Time-out na ${timeout / 1000} s — zit er een oneindige lus in? Python wordt opnieuw gestart.`, tests: [], ms: timeout };
  }
  if (d.fatal) return { ok: false, output: '', error: String(d.fatal), tests: [], ms: 0 };
  const tr = d.tests as TestResult[];
  const error = (d.error as string | null) ?? undefined;
  return { ok: !error && tr.every((t) => t.ok), output: String(d.output ?? ''), error, tests: tr, ms: Math.round(performance.now() - t0) };
}

export function run(lang: 'python' | 'javascript', code: string, tests: CodeTest[] = []): Promise<RunResult> {
  return lang === 'python' ? runPython(code, tests) : runJs(code, tests);
}
