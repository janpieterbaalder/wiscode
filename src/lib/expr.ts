// Kleine expressie-parser en evaluator voor het nakijken van antwoorden en de plotter.
// Ondersteunt: + - * / ^ ! , impliciete vermenigvuldiging (2x, 3(x+1), 2pi, x sin(x)),
// functies (sin cos tan asin acos atan sinh cosh tanh exp ln log log2 sqrt cbrt abs floor ceil round sign),
// constanten pi, π, e, tau, en Unicode-tekens als √ · × ÷ −.

export type Node =
  | { t: 'num'; v: number }
  | { t: 'var'; name: string }
  | { t: 'un'; op: '-'; a: Node }
  | { t: 'bin'; op: '+' | '-' | '*' | '/' | '^'; a: Node; b: Node }
  | { t: 'fact'; a: Node }
  | { t: 'call'; fn: string; args: Node[] };

const FUNCS: Record<string, (...x: number[]) => number> = {
  sin: Math.sin, cos: Math.cos, tan: Math.tan,
  asin: Math.asin, acos: Math.acos, atan: Math.atan, arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan,
  sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh,
  exp: Math.exp, ln: Math.log, log: (x: number, b?: number) => (b === undefined ? Math.log10(x) : Math.log(x) / Math.log(b)),
  log2: Math.log2, log10: Math.log10, sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs,
  floor: Math.floor, ceil: Math.ceil, round: Math.round, sign: Math.sign,
  min: Math.min, max: Math.max, mod: (a: number, b: number) => ((a % b) + b) % b,
};
const CONSTS: Record<string, number> = { pi: Math.PI, 'π': Math.PI, e: Math.E, tau: 2 * Math.PI };

type Tok = { k: 'num'; v: number } | { k: 'id'; v: string } | { k: 'op'; v: string };

function normalize(src: string): string {
  return src
    .replace(/[−–]/g, '-')
    .replace(/[·×⋅]/g, '*')
    .replace(/÷/g, '/')
    .replace(/√/g, 'sqrt')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/\*\*/g, '^');
}

function tokenize(src: string): Tok[] {
  const s = normalize(src);
  const out: Tok[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      if (j < s.length && /[eE]/.test(s[j]) && /[0-9+-]/.test(s[j + 1] ?? '') && /[0-9]/.test(s[j + 1] === '+' || s[j + 1] === '-' ? s[j + 2] ?? '' : s[j + 1])) {
        j += 2;
        while (j < s.length && /[0-9]/.test(s[j])) j++;
      }
      const v = Number(s.slice(i, j));
      if (Number.isNaN(v)) throw new Error(`Ongeldig getal: ${s.slice(i, j)}`);
      out.push({ k: 'num', v });
      i = j;
      continue;
    }
    if (/[a-zA-Zπ_]/.test(c)) {
      let j = i;
      while (j < s.length && /[a-zA-Z0-9π_]/.test(s[j])) j++;
      out.push({ k: 'id', v: s.slice(i, j) });
      i = j;
      continue;
    }
    if ('+-*/^(),!'.includes(c)) { out.push({ k: 'op', v: c }); i++; continue; }
    throw new Error(`Onbekend teken: ${c}`);
  }
  return out;
}

/** Splitst identifiers als "xy" of "2pix" in bekende delen wanneer ze niet als geheel bekend zijn. */
function splitIdent(id: string, vars: Set<string>): string[] {
  if (FUNCS[id] || CONSTS[id] !== undefined || vars.has(id)) return [id];
  const names = [...Object.keys(FUNCS), ...Object.keys(CONSTS), ...vars].sort((a, b) => b.length - a.length);
  const parts: string[] = [];
  let rest = id;
  while (rest.length) {
    const m = names.find((n) => rest.startsWith(n));
    if (!m) return [id];
    parts.push(m);
    rest = rest.slice(m.length);
  }
  return parts;
}

export function parse(src: string, varList: string[] = []): Node {
  const vars = new Set(varList);
  const raw = tokenize(src);
  const toks: Tok[] = [];
  for (const t of raw) {
    if (t.k === 'id') splitIdent(t.v, vars).forEach((p) => toks.push({ k: 'id', v: p }));
    else toks.push(t);
  }
  let p = 0;
  const peek = () => toks[p];
  const isOp = (v: string) => peek()?.k === 'op' && peek()!.v === v;
  const startsAtom = () => {
    const t = peek();
    return !!t && (t.k === 'num' || t.k === 'id' || (t.k === 'op' && t.v === '('));
  };

  function expr(): Node {
    let a = term();
    while (isOp('+') || isOp('-')) {
      const op = (toks[p++] as { v: string }).v as '+' | '-';
      a = { t: 'bin', op, a, b: term() };
    }
    return a;
  }
  function term(): Node {
    let a = unary();
    for (;;) {
      if (isOp('*') || isOp('/')) {
        const op = (toks[p++] as { v: string }).v as '*' | '/';
        a = { t: 'bin', op, a, b: unary() };
      } else if (startsAtom()) {
        a = { t: 'bin', op: '*', a, b: power() };
      } else break;
    }
    return a;
  }
  function unary(): Node {
    if (isOp('-')) { p++; return { t: 'un', op: '-', a: unary() }; }
    if (isOp('+')) { p++; return unary(); }
    return power();
  }
  function power(): Node {
    const base = postfix();
    if (isOp('^')) {
      p++;
      return { t: 'bin', op: '^', a: base, b: unary() };
    }
    return base;
  }
  function postfix(): Node {
    let a = atom();
    while (isOp('!')) { p++; a = { t: 'fact', a }; }
    return a;
  }
  function atom(): Node {
    const t = toks[p++];
    if (!t) throw new Error('Onverwacht einde van de expressie');
    if (t.k === 'num') return { t: 'num', v: t.v };
    if (t.k === 'op' && t.v === '(') {
      const e = expr();
      if (!isOp(')')) throw new Error('Haakje sluiten ontbreekt');
      p++;
      return e;
    }
    if (t.k === 'id') {
      if (FUNCS[t.v]) {
        if (isOp('(')) {
          p++;
          const args: Node[] = [expr()];
          while (isOp(',')) { p++; args.push(expr()); }
          if (!isOp(')')) throw new Error('Haakje sluiten ontbreekt');
          p++;
          return { t: 'call', fn: t.v, args };
        }
        // sin x, ln 2  → functie op het volgende macht-niveau
        return { t: 'call', fn: t.v, args: [power()] };
      }
      if (CONSTS[t.v] !== undefined && !vars.has(t.v)) return { t: 'num', v: CONSTS[t.v] };
      return { t: 'var', name: t.v };
    }
    throw new Error(`Onverwacht symbool: ${(t as { v: string }).v}`);
  }

  const n = expr();
  if (p < toks.length) throw new Error('Onverwachte tekens aan het einde');
  return n;
}

function factorial(n: number): number {
  if (n < 0 || !Number.isInteger(n)) return gamma(n + 1);
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}
function gamma(z: number): number {
  // Lanczos-benadering
  if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z));
  const g = 7;
  const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  z -= 1;
  let x = c[0];
  for (let i = 1; i < g + 2; i++) x += c[i] / (z + i);
  const t = z + g + 0.5;
  return Math.sqrt(2 * Math.PI) * t ** (z + 0.5) * Math.exp(-t) * x;
}

export function evaluate(n: Node, env: Record<string, number> = {}): number {
  switch (n.t) {
    case 'num': return n.v;
    case 'var': {
      if (n.name in env) return env[n.name];
      if (CONSTS[n.name] !== undefined) return CONSTS[n.name];
      throw new Error(`Onbekende variabele: ${n.name}`);
    }
    case 'un': return -evaluate(n.a, env);
    case 'fact': return factorial(evaluate(n.a, env));
    case 'call': return FUNCS[n.fn](...n.args.map((a) => evaluate(a, env)));
    case 'bin': {
      const a = evaluate(n.a, env), b = evaluate(n.b, env);
      switch (n.op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return a / b;
        case '^': return a ** b;
      }
    }
  }
}

/** Compileert naar een snelle functie van één variabele (voor plots). */
export function compile1(src: string, v = 'x', extra: Record<string, number> = {}): ((x: number) => number) | null {
  try {
    const n = parse(src, [v, ...Object.keys(extra)]);
    return (x: number) => {
      try { return evaluate(n, { ...extra, [v]: x }); } catch { return NaN; }
    };
  } catch {
    return null;
  }
}

export function freeVars(n: Node, acc = new Set<string>()): Set<string> {
  switch (n.t) {
    case 'var': acc.add(n.name); break;
    case 'un': case 'fact': freeVars(n.a, acc); break;
    case 'bin': freeVars(n.a, acc); freeVars(n.b, acc); break;
    case 'call': n.args.forEach((a) => freeVars(a, acc)); break;
  }
  return acc;
}

/** Komma als decimaalteken toestaan ("0,5" → "0.5") zolang er geen functie-argumenten zijn. */
export function dutchDecimal(s: string): string {
  return s.replace(/(\d),(\d)/g, '$1.$2');
}

export function numberValue(src: string): number {
  return evaluate(parse(dutchDecimal(src.trim())));
}

function close(a: number, b: number, tol: number): boolean {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return a === b;
  const scale = Math.max(1, Math.abs(a), Math.abs(b));
  return Math.abs(a - b) <= tol * scale;
}

export function numbersMatch(given: string, expected: number | string, tol = 1e-6): boolean {
  try {
    const g = numberValue(given);
    const e = typeof expected === 'number' ? expected : numberValue(expected);
    return close(g, e, tol);
  } catch {
    return false;
  }
}

/** Controleert of twee expressies gelijkwaardig zijn door ze op willekeurige punten te vergelijken. */
export function exprsEquivalent(given: string, expected: string, vars: string[]): boolean {
  let g: Node, e: Node;
  try {
    g = parse(dutchDecimal(given), vars);
    e = parse(expected, vars);
  } catch {
    return false;
  }
  for (const name of freeVars(g)) if (!vars.includes(name)) return false;
  let rnd = 12345;
  const rand = () => ((rnd = (rnd * 1103515245 + 12345) % 2147483648) / 2147483648);
  let compared = 0;
  for (let i = 0; i < 40 && compared < 10; i++) {
    const env: Record<string, number> = {};
    for (const v of vars) env[v] = rand() * 4 - 1.3 + (i % 3) * 0.37;
    let a: number, b: number;
    try { a = evaluate(g, env); b = evaluate(e, env); } catch { return false; }
    if (!Number.isFinite(b)) continue;
    if (!close(a, b, 1e-7)) return false;
    compared++;
  }
  return compared >= 4;
}
