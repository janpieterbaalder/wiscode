import { useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { Frame, Seg, Slider, useWidth } from './kit';

// Figuren voor de cursus Bouw je eigen programmeertaal. Hierin zit een
// complete interpreter voor het taaltje Kruimel.

const nl = (v: number) => v.toLocaleString('nl-NL', { maximumFractionDigits: 4, useGrouping: false });
const code: CSSProperties = { fontFamily: 'var(--mono)', fontVariantLigatures: 'none', fontFeatureSettings: "'liga' 0, 'calt' 0" };
const pre: CSSProperties = { ...code, fontSize: 13.5, lineHeight: 1.6, margin: 0, padding: '8px 0', borderRadius: 10, background: 'var(--paper)', overflowX: 'auto' };
const Say = ({ children }: { children: ReactNode }) => <div aria-live="polite" style={{ minHeight: 44, padding: '8px 12px', borderRadius: 10, background: 'var(--paper)', borderLeft: '4px solid var(--red)', margin: '10px 0', fontSize: 14.5 }}>{children}</div>;

// ---------- de taal ----------

type Kind = 'getal' | 'naam' | 'woord' | 'teken' | 'fout';
interface Tok { s: Kind; t: string; i: number; line: number }
const WORDS = ['laat', 'toon', 'als', 'anders', 'zolang', 'functie', 'geef', 'waar', 'onwaar'];

function tokenize(src: string): Tok[] {
  const out: Tok[] = []; let i = 0, line = 1;
  while (i < src.length) {
    const c = src[i];
    if (c === '\n') { line++; i++; continue; }
    if (/\s/.test(c)) { i++; continue; }
    if (c === '#') { while (i < src.length && src[i] !== '\n') i++; continue; }
    const rest = src.slice(i);
    const m = /^\d+(\.\d+)?/.exec(rest) ?? /^[a-zA-Z_]\w*/.exec(rest) ?? /^(==|!=|<=|>=|[-+*/%(){},=<>])/.exec(rest);
    const t = m ? m[0] : c;
    out.push({ s: !m ? 'fout' : /\d/.test(t[0]) ? 'getal' : /\w/.test(t[0]) ? (WORDS.includes(t) ? 'woord' : 'naam') : 'teken', t, i, line });
    i += t.length;
  }
  return out;
}

type E = { k: 'num'; v: number } | { k: 'bool'; v: boolean } | { k: 'var'; n: string } | { k: 'op'; o: string; a: E; b: E } | { k: 'neg'; a: E } | { k: 'call'; f: E; args: E[] };
type S = { line: number } & ({ k: 'let' | 'set'; n: string; e: E } | { k: 'show' | 'ret' | 'do'; e: E } | { k: 'if'; c: E; a: S[]; b: S[] } | { k: 'while'; c: E; b: S[] } | { k: 'block'; b: S[] } | { k: 'fn'; n: string; ps: string[]; b: S[] });

/** flat = alle bewerkingen even sterk, gewoon van links naar rechts. */
function parser(toks: Tok[], flat = false) {
  let p = 0;
  const peek = () => toks[p]?.t, last = () => toks[Math.min(p, toks.length - 1)]?.line ?? 1;
  const fail = (m: string): never => { throw new Error(`Regel ${last()}: ${m}`); };
  const eat = (t: string) => { if (peek() !== t) fail(`ik verwachtte "${t}", maar ${toks[p] ? `zag "${peek()}"` : 'de tekst is op'}.`); p++; };
  const name = () => { const t = toks[p]; if (t?.s !== 'naam') fail('hier hoort een naam te staan.'); p++; return t.t; };
  const chain = (ops: string[], next: () => E) => () => { let a = next(); while (ops.includes(peek())) { const o = toks[p++].t; a = { k: 'op', o, a, b: next() }; } return a; };
  const list = <T,>(item: () => T) => { eat('('); const out: T[] = []; if (peek() !== ')') { out.push(item()); while (peek() === ',') { p++; out.push(item()); } } eat(')'); return out; };
  const atom = (): E => {
    const t = toks[p];
    if (!t) return fail('hier houdt het ineens op.');
    if (t.s === 'getal') { p++; return { k: 'num', v: Number(t.t) }; }
    if (t.s === 'naam') { p++; return { k: 'var', n: t.t }; }
    if (t.t === 'waar' || t.t === 'onwaar') { p++; return { k: 'bool', v: t.t === 'waar' }; }
    if (t.t === '(') { p++; const e = expr(); eat(')'); return e; }
    return fail(`met "${t.t}" kan een som niet beginnen.`);
  };
  const factor = (): E => { if (peek() === '-') { p++; return { k: 'neg', a: factor() }; } let e = atom(); while (peek() === '(') e = { k: 'call', f: e, args: list(expr) }; return e; };
  const term = chain(['*', '/', '%'], factor), som = flat ? chain(['*', '/', '%', '+', '-'], factor) : chain(['+', '-'], term);
  const expr = (): E => { const a = som(), o = peek(); if (['<', '>', '<=', '>=', '==', '!='].includes(o)) { p++; return { k: 'op', o, a, b: som() }; } return a; };
  const block = (): S[] => { eat('{'); const b: S[] = []; while (peek() !== '}') { if (!toks[p]) fail('er mist een "}".'); b.push(stmt()); } p++; return b; };
  const stmt = (): S => {
    const t = toks[p], line = t.line;
    switch (t.t) {
      case 'laat': { p++; const n = name(); eat('='); return { k: 'let', n, e: expr(), line }; }
      case 'toon': p++; return { k: 'show', e: expr(), line };
      case 'geef': p++; return { k: 'ret', e: expr(), line };
      case '{': return { k: 'block', b: block(), line };
      case 'zolang': { p++; const c = expr(); return { k: 'while', c, b: block(), line }; }
      case 'functie': { p++; const n = name(), ps = list(name); return { k: 'fn', n, ps, b: block(), line }; }
      case 'als': { p++; const c = expr(), a = block(); let b: S[] = []; if (peek() === 'anders') { p++; b = peek() === 'als' ? [stmt()] : block(); } return { k: 'if', c, a, b, line }; }
    }
    if (t.s === 'naam' && toks[p + 1]?.t === '=') { p += 2; return { k: 'set', n: t.t, e: expr(), line }; }
    if (t.s === 'naam') { const e = expr(); if (e.k !== 'call') fail(`wat moet ik doen met "${t.t}"?`); return { k: 'do', e, line }; }
    return fail(`een regel kan niet beginnen met "${t.t}".`);
  };
  return {
    program: () => { const b: S[] = []; while (toks[p]) b.push(stmt()); return b; },
    single: () => { const e = expr(); if (toks[p]) fail(`"${peek()}" had ik hier niet verwacht.`); return e; },
  };
}
const parse = (src: string) => parser(tokenize(src)).program();

interface Env { id: number; name: string; vars: Map<string, Val>; up: Env | null }
type Val = number | boolean | null | { fn: string; ps: string[]; b: S[]; env: Env };
const text = (v: Val) => (v === null ? 'niets' : typeof v === 'number' ? nl(v) : typeof v === 'boolean' ? (v ? 'waar' : 'onwaar') : `functie(${v.ps.join(', ')})`);
class Return { constructor(public v: Val) {} }

function calc(o: string, a: Val, b: Val): Val {
  if (o === '==') return a === b; if (o === '!=') return a !== b;
  if (typeof a !== 'number' || typeof b !== 'number') throw new Error(`"${o}" werkt alleen met getallen.`);
  switch (o) {
    case '+': return a + b; case '-': return a - b; case '*': return a * b;
    case '/': case '%': if (b === 0) throw new Error('delen door nul kan niet.'); return o === '/' ? a / b : ((a % b) + b) % b;
    case '<': return a < b; case '>': return a > b; case '<=': return a <= b; default: return a >= b;
  }
}

/** Voert een programma uit. `watch` wordt vóór elke regel aangeroepen. */
function run(prog: S[], watch?: (line: number, env: Env, calls: Env[], out: string[]) => void) {
  const out: string[] = []; let steps = 0, ids = 0, line = 1; const calls: Env[] = [];
  const env = (name: string, up: Env | null): Env => ({ id: ids++, name, vars: new Map(), up });
  const find = (n: string, e: Env | null): Env => { for (let q = e; q; q = q.up) if (q.vars.has(n)) return q; throw new Error(`"${n}" ken ik niet.`); };
  const ev = (x: E, e: Env): Val => {
    if (++steps > 200000) throw new Error('dit duurt te lang. Zit er een oneindige lus in?');
    switch (x.k) {
      case 'num': case 'bool': return x.v;
      case 'var': return find(x.n, e).vars.get(x.n)!;
      case 'neg': return calc('-', 0, ev(x.a, e));
      case 'op': { const a = ev(x.a, e); return calc(x.o, a, ev(x.b, e)); }
      case 'call': {
        const f = ev(x.f, e), args = x.args.map((a) => ev(a, e));
        if (f === null || typeof f !== 'object') throw new Error('dit is geen functie.');
        if (f.ps.length !== args.length) throw new Error(`${f.fn} wil ${f.ps.length} ${f.ps.length === 1 ? 'waarde' : 'waarden'}, en kreeg er ${args.length}.`);
        if (calls.length > 400) throw new Error('de functies blijven elkaar aanroepen. Mist er een stopregel?');
        const own = env(`${f.fn}(${args.map(text).join(', ')})`, f.env); f.ps.forEach((n, i) => own.vars.set(n, args[i]));
        calls.push(e); const back = line;
        try { body(f.b, own); return null; } catch (r) { if (r instanceof Return) return r.v; throw r; } finally { calls.pop(); line = back; }
      }
    }
  };
  const body = (b: S[], e: Env) => { for (const s of b) exec(s, e); };
  const exec = (s: S, e: Env) => {
    line = s.line; watch?.(line, e, calls, out);
    switch (s.k) {
      case 'let': e.vars.set(s.n, ev(s.e, e)); break;
      case 'set': { const v = ev(s.e, e); find(s.n, e).vars.set(s.n, v); break; }
      case 'show': if (out.length > 300) throw new Error('dat is wel heel veel tekst.'); out.push(text(ev(s.e, e))); break;
      case 'ret': throw new Return(ev(s.e, e));
      case 'do': ev(s.e, e); break;
      case 'block': body(s.b, env('blok', e)); break;
      case 'if': body(ev(s.c, e) ? s.a : s.b, env('blok', e)); break;
      case 'while': while (ev(s.c, e)) { body(s.b, env('blok', e)); line = s.line; watch?.(line, e, calls, out); } break;
      case 'fn': e.vars.set(s.n, { fn: s.n, ps: s.ps, b: s.b, env: e });
    }
  };
  const top = env('hoofdprogramma', null);
  try { body(prog, top); watch?.(0, top, calls, out); } catch (r) { if (r instanceof Return) return { out, err: 'Er staat "geef" buiten een functie.' }; if (r instanceof RangeError) return { out, err: 'De functies zitten te diep in elkaar.' }; return { out, err: `Regel ${line}: ${(r as Error).message}` }; }
  return { out, err: '' };
}

// ---------- figuren ----------

const TONE: Record<Kind, string> = { getal: 'var(--blue)', naam: 'var(--ink)', woord: 'var(--red)', teken: 'var(--ink-3)', fout: 'var(--warn)' };
const Chip = ({ t, on = false, dim = false }: { t: Tok; on?: boolean; dim?: boolean }) => <span style={{ ...code, display: 'inline-block', padding: '3px 9px', borderRadius: 7, border: `2px solid ${TONE[t.s]}`, background: on ? 'var(--blue-fill)' : 'var(--paper)', fontWeight: 700, fontSize: 14, opacity: dim ? 0.4 : 1 }}>{t.t}</span>;

/** Tekst in stukjes knippen. */
export function Tokens() {
  const [src, setSrc] = useState('laat prijs = 3 * 25');
  const all = tokenize(src);
  const [k, setK] = useState(99);
  const pos = Math.min(k, src.length), seen = all.filter((t) => t.i + t.t.length <= pos || pos === src.length), cur = all.find((t) => t.i < pos && t.i + t.t.length > pos);
  const names: [Kind, string][] = [['getal', 'getal'], ['naam', 'naam'], ['woord', 'sleutelwoord'], ['teken', 'teken'], ['fout', 'onbekend']];
  return (
    <Frame caption="Typ zelf iets. Schuif daarna de lezer langs de tekst: hij plakt letters aan elkaar tot het stukje af is.">
      <label htmlFor="knip-in" style={{ fontSize: 14, fontWeight: 600 }}>jouw tekst</label>
      <input id="knip-in" className="input" value={src} maxLength={48} onChange={(e) => { setSrc(e.target.value); setK(99); }} autoComplete="off" autoCapitalize="off" spellCheck={false} />
      <div style={{ ...code, fontSize: 15, padding: '10px 2px', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }} aria-hidden="true"><span>{src.slice(0, cur ? cur.i : pos)}</span><span style={{ background: 'var(--blue-fill)', fontWeight: 700 }}>{cur ? src.slice(cur.i, pos) : ''}</span><span style={{ color: 'var(--red)', fontWeight: 700 }}>|</span><span style={{ opacity: 0.45 }}>{src.slice(pos)}</span></div>
      <div className="controls"><Slider id="knip-k" label="de lezer" value={pos} min={0} max={Math.max(1, src.length)} step={1} onChange={setK} show={`${pos} van ${src.length}`} /></div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, minHeight: 74, alignContent: 'start' }}>{seen.map((t) => <Chip key={t.i} t={t} />)}</div>
      <div className="readout" aria-live="polite"><span>stukjes <b className="r">{seen.length}</b></span>{names.filter(([s]) => seen.some((t) => t.s === s)).map(([s, n]) => <span key={s} style={{ borderBottom: `3px solid ${TONE[s]}` }}>{n} <b>{seen.filter((t) => t.s === s).length}</b></span>)}</div>
    </Frame>
  );
}

interface Row { name: string; depth: number; res?: string }
interface Snap { rows: Row[]; pos: number; on: number; say: ReactNode }
/** Legt vast welke functie welke functie aanroept. */
function descend(toks: Tok[]): Snap[] {
  const out: Snap[] = [], rows: Row[] = []; let p = 0;
  const snap = (on: number, say: ReactNode) => out.push({ rows: rows.map((r) => ({ ...r })), pos: p, on, say });
  const level = (name: string, ops: string[], next: (d: number) => string) => (d: number): string => {
    const me = rows.push({ name, depth: d }) - 1; snap(me, <><b style={code}>{name}</b> begint, en vraagt eerst om een <b style={code}>{name === 'som' ? 'term' : 'factor'}</b>.</>);
    let a = next(d + 1);
    while (ops.includes(toks[p]?.t)) { const o = toks[p++].t; snap(me, <><b style={code}>{name}</b> ziet een <b style={code}>{o}</b>. Die is van mij! Nog een <b style={code}>{name === 'som' ? 'term' : 'factor'}</b> erbij.</>); a = `(${a} ${o} ${next(d + 1)})`; }
    rows[me].res = a; snap(me, <>{toks[p] ? <>De <b style={code}>{toks[p].t}</b> is niet van <b style={code}>{name}</b>.</> : 'De tekst is op.'} Dus klaar: <b style={code}>{a}</b>.</>); return a;
  };
  const factor = (d: number): string => {
    const me = rows.push({ name: 'factor', depth: d }) - 1, t = toks[p++];
    if (t.t !== '(') { rows[me].res = t.t; snap(me, <><b style={code}>factor</b> leest het getal <b style={code}>{t.t}</b>.</>); return t.t; }
    snap(me, <><b style={code}>factor</b> ziet een haakje. Daarbinnen begint alles <b>opnieuw</b>, met een hele <b style={code}>som</b>.</>); const a = som(d + 1); p++; rows[me].res = a; snap(me, <><b style={code}>factor</b> eet het sluithaakje op, en geeft <b style={code}>{a}</b> terug.</>); return a;
  };
  const term = level('term', ['*', '/'], factor), som: (d: number) => string = level('som', ['+', '-'], term);
  som(0); return out;
}

/** Som, term en factor die elkaar aanroepen. */
export function Descent({ e0 = '2 + 3 * 4' }: { e0?: string }) {
  const [src, setSrc] = useState(e0);
  const [k, setK] = useState(0);
  const toks = useMemo(() => tokenize(src), [src]), snaps = useMemo(() => descend(toks), [toks]), s = snaps[k];
  return (
    <Frame caption="Elke regel is een aanroep. Wie verder naar rechts staat, is door de regel erboven aangeroepen. Achter de pijl staat wat hij teruggeeft.">
      <Seg options={['2 + 3 * 4', '(2 + 3) * 4', '8 - 3 - 2'].map((v) => ({ v, label: <span style={code}>{v}</span> }))} value={src} onChange={(v) => { setSrc(v); setK(0); }} />
      <div style={{ display: 'flex', gap: 6, margin: '10px 0', flexWrap: 'wrap' }}>{toks.map((t, i) => <Chip key={i} t={t} on={i === s.pos} dim={i < s.pos} />)}</div>
      <div style={{ ...pre, padding: 8, minHeight: 228 }}>{s.rows.map((r, i) => <div key={i} style={{ paddingLeft: 6 + r.depth * 16, borderRadius: 6, background: i === s.on ? 'var(--blue-fill)' : 'none', color: r.res && i !== s.on ? 'var(--ink-2)' : 'var(--ink)', whiteSpace: 'nowrap' }}>{r.name}{r.res && <span> → <b>{r.res}</b></span>}</div>)}</div>
      <Say>{s.say}</Say>
      <div className="seg"><button disabled={k >= snaps.length - 1} onClick={() => setK(k + 1)}>Volgende stap</button><button disabled={k === 0} onClick={() => setK(k - 1)}>Terug</button><button onClick={() => setK(0)}>Opnieuw</button></div>
    </Frame>
  );
}

const lowest = (e: E): E | null => (e.k === 'op' ? lowest(e.a) ?? lowest(e.b) ?? e : e.k === 'neg' ? lowest(e.a) ?? e : null);
const swap = (e: E, at: E, by: E): E => (e === at ? by : e.k === 'op' ? { ...e, a: swap(e.a, at, by), b: swap(e.b, at, by) } : e.k === 'neg' ? { ...e, a: swap(e.a, at, by) } : e);

/** De boom van een som, en stap voor stap uitrekenen. */
export function SyntaxTree({ e0 = '2 + 3 * 4', v0 = 1 }: { e0?: string; v0?: 0 | 1 }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [src, setSrc] = useState(e0);
  const [prec, setPrec] = useState<number>(v0);
  const [k, setK] = useState(0);
  let tree: E | null = null, err = '', note: ReactNode = null, done = false;
  try {
    const toks = tokenize(src), odd = toks.find((t) => t.s !== 'getal' && !(t.s === 'teken' && '+-*/()'.includes(t.t)));
    if (!toks.length) throw new Error('Typ een som.'); if (odd) throw new Error(`Hier gebruiken we alleen getallen, + - * / en haakjes. Geen "${odd.t}".`);
    tree = parser(toks, !prec).single();
    for (let i = 0; i < k; i++) { const at = lowest(tree); if (!at) break; const num = (x: E) => (x as { v: number }).v, v = (at.k === 'op' ? calc(at.o, num(at.a), num(at.b)) : -num((at as { a: E }).a)) as number; note = at.k === 'op' ? <><b style={code}>{nl(num(at.a))} {at.o} {nl(num(at.b))}</b> wordt <b>{nl(v)}</b>.</> : <>Het tegengestelde: <b>{nl(v)}</b>.</>; tree = swap(tree, at, { k: 'num', v }); }
    done = !lowest(tree);
  } catch (e) { err = (e as Error).message.replace(/^Regel 1: /, ''); if (err) err = err[0].toUpperCase() + err.slice(1); }
  const nodes: { e: E; c: number; d: number; p: number }[] = []; let col = 0;
  const walk = (e: E, d: number, p: number): void => { const me = nodes.push({ e, c: 0, d, p }) - 1; if (e.k === 'op') walk(e.a, d + 1, me); nodes[me].c = col++; if (e.k === 'op') walk(e.b, d + 1, me); if (e.k === 'neg') walk(e.a, d + 1, me); };
  if (tree && !err) walk(tree, 0, -1);
  const W = Math.min(w, 480), deep = Math.max(0, ...nodes.map((n) => n.d)), gap = Math.min(54, W / Math.max(1, col)), X = (c: number) => W / 2 + (c - (col - 1) / 2) * gap, Y = (d: number) => 22 + d * 46, H = Math.max(160, Y(deep) + 24), r = Math.min(18, gap * 0.48), next = tree && !err ? lowest(tree) : null;
  return (
    <Frame caption="Een teken staat boven de twee dingen waar het op werkt. Rekenen gaat van onder naar boven. Rood is als volgende aan de beurt.">
      <label htmlFor="ont-in" style={{ fontSize: 14, fontWeight: 600 }}>jouw som</label>
      <input id="ont-in" className="input" value={src} maxLength={26} onChange={(e) => { setSrc(e.target.value); setK(0); }} autoComplete="off" spellCheck={false} />
      <Seg options={[{ v: 1, label: 'keer gaat voor plus' }, { v: 0, label: 'gewoon van links naar rechts' }]} value={prec} onChange={(v) => { setPrec(v); setK(0); }} />
      <div ref={ref}>
        {err ? <div style={{ minHeight: 160 }}><Say><b style={{ color: 'var(--red)' }}>Dat snap ik niet.</b> {err}</Say></div> : (
          <svg className="fig" width={W} height={H} role="img" aria-label={`Boom van ${src}`} style={{ width: W }}>
            {nodes.map((n, i) => n.p >= 0 && <line key={i} x1={X(nodes[n.p].c)} y1={Y(nodes[n.p].d)} x2={X(n.c)} y2={Y(n.d)} stroke="var(--ink-3)" strokeWidth={2.5} />)}
            {nodes.map((n, i) => { const leaf = n.e.k === 'num', on = n.e === next, t = n.e.k === 'num' ? nl(n.e.v) : n.e.k === 'op' ? n.e.o : '−'; return <g key={i}>{leaf ? <rect x={X(n.c) - Math.max(r, t.length * 4.6 + 4)} y={Y(n.d) - 15} width={2 * Math.max(r, t.length * 4.6 + 4)} height={30} rx={7} fill="var(--paper)" stroke="var(--blue)" strokeWidth={2.5} /> : <circle cx={X(n.c)} cy={Y(n.d)} r={Math.max(12, r)} fill={on ? 'var(--red)' : 'var(--paper)'} stroke={on ? 'var(--red)' : 'var(--ink)'} strokeWidth={2.5} />}<text x={X(n.c)} y={Y(n.d) + 5} textAnchor="middle" fontSize={leaf ? 14 : 16} fontWeight={700} style={{ fill: on ? 'var(--paper)' : 'var(--ink)', fontFamily: 'var(--mono)' }}>{t}</text></g>; })}
          </svg>
        )}
      </div>
      {!err && <Say>{note ?? 'Druk op "Reken een stap".'}{k > 0 && done && <> Klaar.</>}</Say>}
      <div className="seg"><button disabled={!!err || done} onClick={() => setK(k + 1)}>Reken een stap</button><button onClick={() => setK(0)}>Opnieuw</button></div>
    </Frame>
  );
}

const PROGS: Record<string, string> = {
  namen: 'laat prijs = 20\nlaat aantal = 3\ntoon prijs * aantal\nprijs = prijs - 5\ntoon prijs * aantal',
  blok: 'laat x = 1\nlaat y = 5\n{\n  laat x = 2\n  y = x + 10\n  toon x\n}\ntoon x\ntoon y',
  lus: 'laat n = 3\nlaat uit = 1\nzolang n > 0 {\n  uit = uit * 2\n  n = n - 1\n}\ntoon uit',
  fac: 'functie fac(n) {\n  als n == 0 { geef 1 }\n  geef n * fac(n - 1)\n}\ntoon fac(3)',
  teller: 'functie maak() {\n  laat n = 0\n  functie tel() {\n    n = n + 1\n    geef n\n  }\n  geef tel\n}\nlaat a = maak()\nlaat b = maak()\ntoon a()\ntoon a()\ntoon b()',
  bereik: 'laat x = 1\nfunctie f() { geef x }\nfunctie g() {\n  laat x = 2\n  geef f()\n}\ntoon g()',
};
interface Shot { line: number; cur: number; envs: { id: number; name: string; up: number; live: boolean; vars: [string, string][] }[]; out: string[] }

/** Een programma regel voor regel, met alle omgevingen in beeld. */
export function EnvSteps({ p0 = 'namen' }: { p0?: string }) {
  const [k, setK] = useState(0);
  const src = PROGS[p0];
  const shots = useMemo(() => {
    const all: Shot[] = [];
    run(parse(src), (line, env, calls, out) => {
      const seen = new Map<number, Env>(), stack = new Set<number>(); const add = (e: Env | null) => { if (!e || seen.has(e.id)) return; seen.set(e.id, e); add(e.up); e.vars.forEach((v) => v && typeof v === 'object' && add(v.env)); };
      [env, ...calls].forEach((e) => { add(e); for (let q: Env | null = e; q; q = q.up) stack.add(q.id); });
      all.push({ line, cur: env.id, out: [...out], envs: [...seen.values()].sort((a, b) => a.id - b.id).map((e) => ({ id: e.id, name: e.name, up: e.up ? e.up.id : -1, live: stack.has(e.id), vars: [...e.vars].map(([n, v]) => [n, text(v)]) })) });
    });
    const ids = new Map<string, Set<number>>(); // zelfde naam vaker? Dan een nummer erbij.
    all.forEach((q) => q.envs.forEach((e) => ids.set(e.name, (ids.get(e.name) ?? new Set()).add(e.id))));
    const nr = new Map<number, string>(); ids.forEach((set, n) => [...set].sort((a, b) => a - b).forEach((id, i) => nr.set(id, set.size > 1 ? `${n} nr. ${i + 1}` : n)));
    all.forEach((q) => q.envs.forEach((e) => { e.name = nr.get(e.id)!; }));
    return all;
  }, [src]);
  const s = shots[k], name = (id: number) => { const e = s.envs.find((q) => q.id === id)!; return e.name; };
  return (
    <Frame caption="De blauwe regel is zo aan de beurt. Elk vak is een omgeving: een lijstje namen met hun waarde. De rode omgeving is waar we nu zijn. Staat een naam daar niet in, dan zoekt hij verder bij de omgeving achter de pijl.">
      <div style={pre}>{src.split('\n').map((l, i) => <div key={i} style={{ padding: '0 10px', background: s.line === i + 1 ? 'var(--blue-fill)' : 'none', whiteSpace: 'pre' }}><span style={{ color: 'var(--ink-3)', marginRight: 10 }}>{String(i + 1).padStart(2)}</span>{l}</div>)}</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(126px, 1fr))', gap: 8, margin: '10px 0', minHeight: 96, alignContent: 'start' }}>
        {s.envs.map((e) => <div key={e.id} style={{ borderRadius: 10, border: `2px solid ${e.id === s.cur ? 'var(--red)' : 'var(--line)'}`, background: 'var(--paper)', padding: '6px 9px', opacity: e.live ? 1 : 0.65, minWidth: 0 }}><div style={{ fontSize: 12.5, fontWeight: 700, overflowWrap: 'anywhere' }}>{e.name}</div>{e.vars.length ? e.vars.map(([n, v]) => <div key={n} style={{ ...code, fontSize: 13, overflowWrap: 'anywhere' }}>{n} = <b>{v}</b></div>) : <div style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>nog leeg</div>}{e.up >= 0 && <div style={{ fontSize: 11.5, color: 'var(--ink-2)', marginTop: 3 }}>→ {name(e.up)}</div>}</div>)}
      </div>
      <div className="readout" aria-live="polite"><span>getoond <b className="bl">{s.out.join('  ') || 'nog niets'}</b></span><span>{s.line === 0 ? 'klaar' : <>nu op regel <b className="r">{s.line}</b></>}</span></div>
      <div className="seg"><button disabled={k >= shots.length - 1} onClick={() => setK(k + 1)}>Volgende regel</button><button disabled={k === 0} onClick={() => setK(k - 1)}>Terug</button><button onClick={() => setK(0)}>Opnieuw</button></div>
    </Frame>
  );
}

const DEMOS: Record<string, [string, string]> = {
  lus: ['tafel van 7', '# de tafel van 7\nlaat i = 1\nzolang i <= 10 {\n  toon i * 7\n  i = i + 1\n}'],
  priem: ['priemgetallen', 'laat n = 2\nzolang n < 40 {\n  laat d = 2\n  zolang n % d != 0 {\n    d = d + 1\n  }\n  als d == n { toon n }\n  n = n + 1\n}'],
  fib: ['Fibonacci', 'functie fib(n) {\n  als n < 2 { geef n }\n  geef fib(n - 1) + fib(n - 2)\n}\n\nlaat i = 0\nzolang i < 15 {\n  toon fib(i)\n  i = i + 1\n}'],
  teller: ['tellers', PROGS.teller],
};
const treeText = (b: S[], d = 0): string => {
  const ex = (e: E): string => (e.k === 'num' ? nl(e.v) : e.k === 'bool' ? (e.v ? 'waar' : 'onwaar') : e.k === 'var' ? e.n : e.k === 'neg' ? `(-${ex(e.a)})` : e.k === 'op' ? `(${ex(e.a)} ${e.o} ${ex(e.b)})` : `${ex(e.f)}(${e.args.map(ex).join(', ')})`);
  const pad = '  '.repeat(d), sub = (x: S[]) => treeText(x, d + 2);
  const one = (s: S): string => {
    switch (s.k) {
      case 'let': return `laat ${s.n}\n${pad}  ${ex(s.e)}`;
      case 'set': return `wijzig ${s.n}\n${pad}  ${ex(s.e)}`;
      case 'show': return `toon ${ex(s.e)}`;
      case 'ret': return `geef ${ex(s.e)}`;
      case 'do': return `doe ${ex(s.e)}`;
      case 'block': return `blok\n${treeText(s.b, d + 1)}`;
      case 'while': return `zolang\n${pad}  vraag ${ex(s.c)}\n${pad}  doe\n${sub(s.b)}`;
      case 'fn': return `functie ${s.n}(${s.ps.join(', ')})\n${treeText(s.b, d + 1)}`;
      case 'if': return `als\n${pad}  vraag ${ex(s.c)}\n${pad}  dan\n${sub(s.a)}${s.b.length ? `\n${pad}  anders\n${sub(s.b)}` : ''}`;
    }
  };
  return b.map((s) => pad + one(s)).join('\n');
};

/** Schrijf en draai je eigen Kruimelprogramma. */
export function Playground({ p0 = 'lus' }: { p0?: string }) {
  const [src, setSrc] = useState(DEMOS[p0][1]);
  const [ran, setRan] = useState(DEMOS[p0][1]);
  const [tab, setTab] = useState<'uit' | 'tokens' | 'boom'>('uit');
  const res = useMemo(() => { try { return run(parse(ran)); } catch (e) { return { out: [], err: (e as Error).message }; } }, [ran]);
  const toks = tokenize(ran); let tree = ''; try { tree = treeText(parse(ran)); } catch { tree = 'Er is nog geen boom: de tekst klopt niet.'; }
  return (
    <Frame caption={<>Kruimel kent <span style={code}>laat</span>, <span style={code}>toon</span>, <span style={code}>als</span>, <span style={code}>anders</span>, <span style={code}>zolang</span>, <span style={code}>functie</span> en <span style={code}>geef</span>. Je kunt niets stukmaken.</>}>
      <div className="seg">{Object.entries(DEMOS).map(([v, [n, t]]) => <button key={v} aria-pressed={src === t} onClick={() => { setSrc(t); setRan(t); }}>{n}</button>)}</div>
      <label htmlFor="kruimel-in" style={{ fontSize: 14, fontWeight: 600 }}>jouw programma</label>
      <textarea id="kruimel-in" value={src} rows={Math.min(14, Math.max(8, src.split('\n').length))} onChange={(e) => setSrc(e.target.value)} autoCapitalize="off" autoComplete="off" autoCorrect="off" spellCheck={false} style={{ ...code, width: '100%', boxSizing: 'border-box', fontSize: 16, lineHeight: 1.5, padding: '10px 12px', borderRadius: 12, border: '1.5px solid var(--line)', background: 'var(--paper)', color: 'var(--ink)', resize: 'vertical', whiteSpace: 'pre', overflowX: 'auto' }} />
      <div className="seg"><button onClick={() => { setRan(src); setTab('uit'); }} style={{ background: 'var(--red)', color: 'var(--paper)' }}>Voer uit</button>{ran !== src && <span style={{ alignSelf: 'center', fontSize: 13.5, color: 'var(--ink-2)' }}>gewijzigd, nog niet uitgevoerd</span>}</div>
      <Seg options={[{ v: 'uit', label: 'uitkomst' }, { v: 'tokens', label: 'tokens' }, { v: 'boom', label: 'boom' }]} value={tab} onChange={setTab} />
      <div aria-live="polite" style={{ ...pre, padding: '10px 12px', minHeight: 72, maxHeight: 260, overflowY: 'auto', whiteSpace: tab === 'boom' ? 'pre' : 'pre-wrap' }}>
        {tab === 'uit' && <>{res.out.join('\n')}{res.err && <div style={{ color: 'var(--red)', fontWeight: 700 }}>{res.err}</div>}{!res.out.length && !res.err && <span style={{ color: 'var(--ink-3)' }}>Er is niets getoond.</span>}</>}
        {tab === 'tokens' && <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>{toks.map((t) => <Chip key={t.i} t={t} />)}</div>}
        {tab === 'boom' && tree}
      </div>
    </Frame>
  );
}

// ---------- vertalen naar een stapelmachine ----------

type Ins = { op: string; arg?: string | number };
function compile(b: S[]): Ins[] {
  const out: Ins[] = [];
  const ex = (e: E): void => { if (e.k === 'num') out.push({ op: 'ZET', arg: e.v }); else if (e.k === 'var') out.push({ op: 'LAAD', arg: e.n }); else if (e.k === 'op') { ex(e.a); ex(e.b); out.push({ op: 'DOE', arg: e.o }); } };
  const st = (s: S): void => {
    if (s.k === 'let' || s.k === 'set') { ex(s.e); out.push({ op: 'BEWAAR', arg: s.n }); }
    if (s.k === 'show') { ex(s.e); out.push({ op: 'TOON' }); }
    if (s.k === 'while') { const top = out.length; ex(s.c); const j = out.push({ op: 'SPRING_ONWAAR', arg: 0 }) - 1; s.b.forEach(st); out.push({ op: 'SPRING', arg: top }); out[j].arg = out.length; }
  };
  b.forEach(st); return out;
}
interface Mach { pc: number; st: Val[]; vars: Record<string, Val>; out: string[]; n: number }
function tick(c: Ins[], m: Mach): Mach {
  const i = c[m.pc], st = [...m.st], vars = { ...m.vars }, out = [...m.out]; let pc = m.pc + 1;
  if (i.op === 'ZET') st.push(i.arg as number); else if (i.op === 'LAAD') st.push(vars[i.arg as string]); else if (i.op === 'BEWAAR') vars[i.arg as string] = st.pop()!; else if (i.op === 'TOON') out.push(text(st.pop()!));
  else if (i.op === 'SPRING') pc = i.arg as number; else if (i.op === 'SPRING_ONWAAR') { if (!st.pop()) pc = i.arg as number; }
  else { const b = st.pop()!, a = st.pop()!; st.push(calc(i.arg as string, a, b)); }
  return { pc, st, vars, out, n: m.n + 1 };
}
const COMP: Record<string, string> = { som: 'toon 2 + 3 * 4', haak: 'toon (2 + 3) * 4', lus: 'laat x = 3\nzolang x > 0 {\n  toon x\n  x = x - 1\n}' };

/** Opdrachten voor een machine die alleen een stapel heeft. */
export function StackMachine({ c0 = 'som' }: { c0?: string }) {
  const [c, setC] = useState(c0);
  const prog = useMemo(() => compile(parse(COMP[c])), [c]);
  const start: Mach = { pc: 0, st: [], vars: {}, out: [], n: 0 };
  const [m, setM] = useState(start);
  const end = m.pc >= prog.length;
  return (
    <Frame caption="Links de vertaling, rechts de machine. Ze weet niets van bomen of haakjes. Ze doet gewoon de blauwe regel, en gaat door naar de volgende.">
      <Seg options={[{ v: 'som', label: <span style={code}>2 + 3 * 4</span> }, { v: 'haak', label: <span style={code}>(2 + 3) * 4</span> }, { v: 'lus', label: 'een lus' }]} value={c} onChange={(v) => { setC(v); setM(start); }} />
      <div style={{ ...pre, padding: '8px 12px', whiteSpace: 'pre', margin: '8px 0' }}>{COMP[c]}</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.45fr 1fr', gap: 10 }}>
        <div style={{ ...pre, fontSize: 12.5, overflowX: 'visible' }}>{prog.map((i, k) => <div key={k} style={{ padding: '0 8px', background: k === m.pc ? 'var(--blue-fill)' : 'none', fontWeight: k === m.pc ? 700 : 400, whiteSpace: 'nowrap' }}><span style={{ color: 'var(--ink-3)' }}>{String(k).padStart(2).replace(' ', '\u00a0')}</span> {i.op}{i.arg !== undefined && ` ${i.arg}`}</div>)}</div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 700 }}>stapel</div>
          <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: 4, minHeight: 100, border: '2px solid var(--ink-3)', borderTop: 'none', borderRadius: '0 0 10px 10px', padding: 6 }}>{m.st.map((v, k) => <div key={k} style={{ ...code, textAlign: 'center', fontWeight: 700, fontSize: 14, borderRadius: 6, padding: '3px 0', border: `2px solid ${k === m.st.length - 1 ? 'var(--red)' : 'var(--blue)'}`, background: 'var(--paper)' }}>{text(v)}</div>)}</div>
          {Object.entries(m.vars).map(([n, v]) => <div key={n} style={{ ...code, fontSize: 13.5, marginTop: 8 }}>{n} = <b>{text(v)}</b></div>)}
        </div>
      </div>
      <div className="readout" aria-live="polite"><span>getoond <b className="bl">{m.out.join('  ') || 'nog niets'}</b></span><span>stappen <b className="r">{m.n}</b></span>{end && <span>klaar</span>}</div>
      <div className="seg"><button disabled={end} onClick={() => setM(tick(prog, m))}>Volgende opdracht</button><button onClick={() => setM(start)}>Opnieuw</button></div>
    </Frame>
  );
}
