import { useState, type CSSProperties, type ReactNode } from 'react';
import { Frame, Seg, Slider, useWidth } from './kit';

// Figuren voor de cursus Functioneel programmeren.

const nl = (v: number, d = 0) => v.toLocaleString('nl-NL', { minimumFractionDigits: 0, maximumFractionDigits: d });
const code: CSSProperties = { fontFamily: 'var(--mono)', fontVariantLigatures: 'none', fontFeatureSettings: "'liga' 0, 'calt' 0" };
const box = (color: string, fill = false): CSSProperties => ({ ...code, minWidth: 34, padding: '5px 7px', textAlign: 'center', borderRadius: 7, border: `2px solid ${color}`, background: fill ? color : 'var(--paper)', color: fill ? 'var(--paper)' : 'var(--ink)', fontWeight: 700, fontSize: 14 });
const Say = ({ children }: { children: ReactNode }) => <div aria-live="polite" style={{ minHeight: 44, padding: '8px 12px', borderRadius: 10, background: 'var(--paper)', borderLeft: '4px solid var(--red)', margin: '10px 0', fontSize: 14.5 }}>{children}</div>;

/** Twee machines: de ene houdt stiekem iets bij. */
export function PureMachine() {
  const [x, setX] = useState(5);
  const [log, setLog] = useState<[number, number, number][]>([]);
  const machine = (name: string, body: string, k: 1 | 2, note: ReactNode) => (
    <div style={{ borderRadius: 12, border: '2px solid var(--ink-3)', padding: 10, background: 'var(--paper-2)', minWidth: 0 }}>
      <div style={{ ...code, fontWeight: 700, fontSize: 14 }}>{name}</div>
      <div style={{ ...code, fontSize: 12, color: 'var(--ink-2)', whiteSpace: 'pre-wrap', minHeight: 38 }}>{body}</div>
      <div style={{ display: 'grid', gap: 4, marginTop: 8, minHeight: 152, alignContent: 'start' }}>{log.map((l, i) => <div key={i} style={{ ...code, fontSize: 13.5, display: 'flex', justifyContent: 'space-between', padding: '2px 8px', borderRadius: 6, background: 'var(--paper)' }}><span>{l[0]} →</span><b style={{ color: k === 1 ? 'var(--blue)' : 'var(--red)' }}>{l[k]}</b></div>)}</div>
      <div style={{ fontSize: 13, color: 'var(--ink-2)' }}>{note}</div>
    </div>
  );
  const n = log.length;
  return (
    <Frame caption="Stop een paar keer hetzelfde getal in allebei de machines. Kun je de uitkomst voorspellen?">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {machine('f(x)', 'geef 2x + 1', 1, 'Niets bijgehouden.')}
        {machine('g(x)', 'teller += 1\ngeef 2x + teller', 2, <>teller staat op <b>{n}</b></>)}
      </div>
      <div className="controls"><Slider id="zui-x" label="wat stop je erin?" value={x} min={0} max={10} step={1} onChange={setX} show={String(x)} /></div>
      <div className="seg"><button disabled={n >= 5} onClick={() => setLog([...log, [x, 2 * x + 1, 2 * x + n + 1]])}>Stop {x} erin</button><button onClick={() => setLog([])}>Opnieuw</button></div>
    </Frame>
  );
}

const FIL = { alles: ['alles', () => true], even: ['even', (v: number) => v % 2 === 0], groot: ['> 5', (v: number) => v > 5] } as const;
const MAP = { niets: ['x', (v: number) => v], dubbel: ['2·x', (v: number) => 2 * v], kwadraat: ['x·x', (v: number) => v * v] } as const;
const RED = { som: ['+', (a: number, v: number) => a + v, 0], max: ['grootste', (a: number, v: number) => Math.max(a, v), 0], tel: ['tel 1 erbij', (a: number) => a + 1, 0] } as const;

/** Filter, map en reduce achter elkaar. */
export function Pipeline() {
  const xs = [3, 8, 5, 12, 7, 4];
  const [f, setF] = useState<keyof typeof FIL>('groot');
  const [m, setM] = useState<keyof typeof MAP>('dubbel');
  const [r, setR] = useState<keyof typeof RED>('som');
  const kept = xs.map((v) => (FIL[f][1](v) ? v : null)), out = kept.map((v) => (v === null ? null : MAP[m][1](v)));
  let a: number = RED[r][2]; const acc = out.map((v) => (v === null ? null : (a = RED[r][1](a, v))));
  const row = (vals: (number | null)[], color: string, fill = false) => <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 5 }}>{vals.map((v, i) => <div key={i} style={{ ...box(v === null ? 'var(--line)' : color, fill && v !== null), minWidth: 0, padding: '5px 0', opacity: v === null ? 0.45 : 1 }}>{v ?? '·'}</div>)}</div>;
  const opts = <K extends string>(o: Record<K, readonly unknown[]>) => (Object.keys(o) as K[]).map((k) => ({ v: k, label: String(o[k][0]) }));
  const name = (t: string) => <div style={{ ...code, fontWeight: 700, fontSize: 13.5, margin: '10px 0 4px' }}>{t}</div>;
  return (
    <Frame caption="Elke kolom is één getal op de lopende band. Bij reduce loopt er een tussenstand mee, van links naar rechts.">
      {row(xs, 'var(--ink-3)')}
      {name('filter: wie mag door?')}<Seg options={opts(FIL)} value={f} onChange={setF} />{row(kept, 'var(--ink-3)')}
      {name('map: wat doen we met elk?')}<Seg options={opts(MAP)} value={m} onChange={setM} />{row(out, 'var(--blue)')}
      {name('reduce: hoe vouwen we het samen?')}<Seg options={opts(RED)} value={r} onChange={setR} />{row(acc, 'var(--red)')}
      <div className="readout" aria-live="polite"><span>begin met <b>{RED[r][2]}</b></span><span>uitkomst <b className="r">{nl(a)}</b></span></div>
    </Frame>
  );
}

/** Elke teller draagt zijn eigen rugzak mee. */
export function Backpack() {
  const [c, setC] = useState([0]);
  const [last, setLast] = useState<ReactNode>('Druk op een teller.');
  return (
    <Frame caption="Elke keer dat je maak_teller() aanroept, ontstaat er een nieuwe functie met een eigen rugzak. In die rugzak zit zijn eigen n.">
      <pre style={{ ...code, fontSize: 13, margin: 0, padding: '10px 12px', borderRadius: 10, background: 'var(--paper)', overflowX: 'auto' }}>{'def maak_teller():\n    n = 0\n    def tel():\n        nonlocal n\n        n = n + 1\n        return n\n    return tel'}</pre>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, margin: '12px 0', minHeight: 128 }}>
        {c.map((n, i) => <button key={i} onClick={() => { setC(c.map((v, j) => (j === i ? v + 1 : v))); setLast(<><b style={code}>{'abc'[i]}()</b> geeft <b>{n + 1}</b>. De andere rugzakken blijven dicht.</>); }} style={{ borderRadius: 12, border: '2px solid var(--red)', background: 'var(--paper)', color: 'var(--ink)', padding: 8, cursor: 'pointer', font: 'inherit' }}><div style={{ ...code, fontWeight: 700, fontSize: 18 }}>{'abc'[i]}()</div><div style={{ margin: '8px auto 0', width: '80%', borderRadius: '14px 14px 8px 8px', border: '2px solid var(--blue)', padding: '8px 0', background: 'var(--blue-fill)' }}><div style={{ fontSize: 11.5 }}>rugzak</div><div style={{ ...code, fontWeight: 700 }}>n = {n}</div></div></button>)}
      </div>
      <Say>{last}</Say>
      <div className="seg"><button disabled={c.length >= 3} onClick={() => { setC([...c, 0]); setLast(<><b style={code}>{'abc'[c.length]} = maak_teller()</b>. Een nieuwe functie, met een nieuwe rugzak.</>); }}>Maak nog een teller</button><button onClick={() => { setC([0]); setLast('Druk op een teller.'); }}>Opnieuw</button></div>
    </Frame>
  );
}

// ---------- delen zonder kopiëren ----------

type Leaf = { v: number; id: number; born: number }; type Tree = Leaf | { l: Tree; r: Tree; id: number; born: number };
let uid = 0;
const grow = (a: number[], born: number): Tree => (a.length === 1 ? { v: a[0], id: uid++, born } : { l: grow(a.slice(0, a.length / 2), born), r: grow(a.slice(a.length / 2), born), id: uid++, born });
const swap = (t: Tree, i: number, v: number, size: number, born: number): Tree => { if ('v' in t) return { v, id: uid++, born }; const h = size / 2; return i < h ? { l: swap(t.l, i, v, h, born), r: t.r, id: uid++, born } : { l: t.l, r: swap(t.r, i - h, v, h, born), id: uid++, born }; };

/** Een nieuwe versie van een boom deelt bijna alles met de oude. */
export function Sharing() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [vers, setVers] = useState<Tree[]>(() => [grow([3, 1, 4, 1, 5, 9, 2, 6], 0)]);
  const [cur, setCur] = useState(0);
  const [i, setI] = useState(5);
  const W = Math.min(w, 480), H = 212, t = vers[cur];
  const nodes: { t: Tree; x: number; y: number; px?: number; py?: number }[] = [];
  const walk = (u: Tree, d: number, k: number, px?: number, py?: number) => { const x = ((k + 0.5) / 2 ** d) * W, y = 24 + d * 54; nodes.push({ t: u, x, y, px, py }); if (!('v' in u)) { walk(u.l, d + 1, 2 * k, x, y); walk(u.r, d + 1, 2 * k + 1, x, y); } };
  walk(t, 0, 0);
  const fresh = nodes.filter((q) => q.t.born === cur).length, r = Math.min(16, W / 19);
  return (
    <Frame caption="Acht waarden, onderaan een boom. Rood is nieuw gemaakt voor deze versie. De rest wordt gedeeld met een oudere versie: het zijn letterlijk dezelfde knopen.">
      <div ref={ref}>
        <svg className="fig" width={W} height={H} role="img" aria-label={`Versie ${cur + 1}: ${nodes.filter((q) => 'v' in q.t).map((q) => ('v' in q.t ? q.t.v : '')).join(', ')}`} style={{ width: W }}>
          {nodes.map((q) => q.px !== undefined && <line key={'l' + q.t.id} x1={q.px} y1={q.py} x2={q.x} y2={q.y} stroke={cur > 0 && q.t.born === cur ? 'var(--red)' : 'var(--ink-3)'} strokeWidth={cur > 0 && q.t.born === cur ? 3.5 : 2} />)}
          {nodes.map((q) => { const on = cur > 0 && q.t.born === cur, leaf = 'v' in q.t; return <g key={q.t.id}><circle cx={q.x} cy={q.y} r={leaf ? r : 9} fill={on ? 'var(--red)' : leaf ? 'var(--paper)' : 'var(--blue)'} stroke={on ? 'var(--red)' : 'var(--blue)'} strokeWidth={2.5} />{leaf && <text x={q.x} y={q.y + 5} textAnchor="middle" fontSize={14} fontWeight={700} style={{ fill: on ? 'var(--paper)' : 'var(--ink)' }}>{'v' in q.t ? q.t.v : ''}</text>}</g>; })}
        </svg>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', textAlign: 'center', font: '500 11.5px var(--mono)', color: 'var(--ink-3)', maxWidth: W }}>{Array.from({ length: 8 }, (_, k) => <span key={k}>{k}</span>)}</div>
      <div className="readout" aria-live="polite"><span>nieuw gemaakt <b className="r">{fresh}</b></span><span>gedeeld <b className="bl">{15 - fresh}</b></span></div>
      <div className="controls"><Slider id="del-i" label="welke plek vervangen?" value={i} min={0} max={7} step={1} onChange={setI} show={String(i)} /></div>
      <div className="seg"><button disabled={vers.length >= 5} onClick={() => { const n = vers.length; setVers([...vers, swap(vers[cur], i, 9 + n, 8, n)]); setCur(n); }}>Zet {9 + vers.length} op plek {i}</button><button onClick={() => { setVers([vers[0]]); setCur(0); }}>Opnieuw</button></div>
      <Seg options={vers.map((_, k) => ({ v: k, label: `versie ${k + 1}` }))} value={cur} onChange={setCur} />
    </Frame>
  );
}

// ---------- twee sporen ----------

type Res = { ok: true; v: string | number } | { ok: false; why: string };
const STATIONS: [string, (v: string | number) => Res][] = [
  ['lees getal', (v) => (/^-?\d+$/.test(String(v)) ? { ok: true, v: Number(v) } : { ok: false, why: `"${v}" is geen getal` })],
  ['100 : x', (v) => (v === 0 ? { ok: false, why: 'delen door nul' } : { ok: true, v: 100 / Number(v) })],
  ['wortel', (v) => (Number(v) < 0 ? { ok: false, why: 'wortel uit min' } : { ok: true, v: Math.sqrt(Number(v)) })],
];

/** Wie eenmaal op het foutspoor zit, slaat de rest over. */
export function TwoTracks() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [inp, setInp] = useState('4');
  let cur: Res = { ok: true, v: inp }; const seen: { r: Res; ran: boolean }[] = STATIONS.map(([, f]) => { if (!cur.ok) return { r: cur, ran: false }; cur = f(cur.v); return { r: cur, ran: true }; });
  const show = (r: Res) => (r.ok ? (typeof r.v === 'number' ? nl(r.v, 2) : `"${r.v}"`) : '✗');
  const W = Math.min(w, 480), H = 172, X = (k: number) => 30 + (k * (W - 60)) / 3, bw = Math.min(76, (W - 60) / 3 - 16), yg = 52, yf = 132, lost = seen.findIndex((s) => !s.r.ok);
  return (
    <Frame caption="Boven het goede spoor, onder het foutspoor. Een station dat mislukt, zet de trein over op het foutspoor. Daar doet geen station meer iets.">
      <Seg options={['4', '0', '-2', 'kat'].map((v) => ({ v, label: <span style={code}>"{v}"</span> }))} value={inp} onChange={setInp} />
      <div ref={ref}>
        <svg className="fig" width={W} height={H} role="img" aria-label={lost < 0 ? `Goed, uitkomst ${show(seen[2].r)}` : `Mislukt bij ${STATIONS[lost][0]}`} style={{ width: W }}>
          <line x1={X(0)} x2={X(3)} y1={yg} y2={yg} stroke="var(--line)" strokeWidth={5} /><line x1={X(0.5)} x2={X(3)} y1={yf} y2={yf} stroke="var(--line)" strokeWidth={5} />
          {seen.map((s, k) => { const from = k === 0 || seen[k - 1].r.ok ? yg : yf, to = s.r.ok ? yg : yf; return <path key={k} d={from === to ? `M${X(k)} ${from}H${X(k + 1)}` : `M${X(k)} ${from}H${X(k + 0.5)}L${X(k + 1)} ${to}`} fill="none" stroke={s.r.ok ? 'var(--blue)' : 'var(--red)'} strokeWidth={5} />; })}
          {STATIONS.map(([n], k) => <g key={n} opacity={seen[k].ran ? 1 : 0.4}><rect x={X(k + 0.5) - bw / 2} y={yg - 17} width={bw} height={34} rx={8} fill="var(--paper)" stroke={seen[k].ran ? 'var(--ink)' : 'var(--ink-3)'} strokeWidth={2} /><text x={X(k + 0.5)} y={yg + 4} textAnchor="middle" fontSize={bw < 72 ? 11 : 12.5} fontWeight={700}>{n}</text></g>)}
          <text x={X(0)} y={yg - 26} textAnchor="middle" fontSize={13} fontWeight={700}>{inp}</text>
          {seen.map((s, k) => <text key={k} x={X(k + 1)} y={(s.r.ok ? yg : yf) - 26} textAnchor={k === 2 ? 'end' : 'middle'} dx={k === 2 ? 14 : 0} fontSize={13} fontWeight={700} style={{ fill: s.r.ok ? 'var(--blue)' : 'var(--red)' }}>{show(s.r)}</text>)}
          <text x={X(0)} y={yf + 28} fontSize={12}>foutspoor</text>
        </svg>
      </div>
      <Say>{lost < 0 ? <>Alles ging goed. Uitkomst: <b>{show(seen[2].r)}</b>.</> : <><b style={{ color: 'var(--red)' }}>Mis: {(seen[lost].r as { why: string }).why}.</b> {lost < 2 ? 'De stations daarna zijn overgeslagen.' : 'Dat was het laatste station.'}</>}</Say>
    </Frame>
  );
}

// ---------- lambdacalculus ----------

type T = { k: 'v'; n: string } | { k: 'l'; n: string; b: T } | { k: 'a'; f: T; x: T };
const V = (n: string): T => ({ k: 'v', n }), L = (n: string, b: T): T => ({ k: 'l', n, b }), A = (f: T, ...xs: T[]): T => xs.reduce<T>((g, x) => ({ k: 'a', f: g, x }), f);
function parse(s: string): T {
  let i = 0; const ws = () => { while (s[i] === ' ') i++; };
  const atom = (): T => { ws(); if (s[i] === '(') { i++; const t = expr(); ws(); i++; return t; } return V(s[i++]); };
  const expr = (): T => { ws(); if (s[i] === 'λ') { const n = s[i + 1]; i += 3; return L(n, expr()); } let t = atom(); for (;;) { ws(); if (i >= s.length || s[i] === ')') return t; t = A(t, s[i] === 'λ' ? expr() : atom()); } };
  return expr();
}
const free = (t: T): Set<string> => (t.k === 'v' ? new Set([t.n]) : t.k === 'a' ? new Set([...free(t.f), ...free(t.x)]) : new Set([...free(t.b)].filter((n) => n !== t.n)));
function subst(t: T, n: string, x: T): T {
  if (t.k === 'v') return t.n === n ? x : t;
  if (t.k === 'a') return { k: 'a', f: subst(t.f, n, x), x: subst(t.x, n, x) };
  if (t.n === n) return t;
  const fx = free(x); if (!fx.has(t.n) || !free(t.b).has(n)) return L(t.n, subst(t.b, n, x));
  const used = new Set([...fx, ...free(t.b), n]); const fresh = [...'xyzuvwpqrst'].find((c) => !used.has(c)) ?? 'z';
  return L(fresh, subst(subst(t.b, t.n, V(fresh)), n, x));
}
/** Zoek de buitenste, meest linkse stap. */
const redex = (t: T): T | null => (t.k === 'v' ? null : t.k === 'l' ? redex(t.b) : t.f.k === 'l' ? t : redex(t.f) ?? redex(t.x));
const reduce = (t: T, at: T): T => (t === at && t.k === 'a' && t.f.k === 'l' ? subst(t.f.b, t.f.n, t.x) : t.k === 'v' ? t : t.k === 'l' ? L(t.n, reduce(t.b, at)) : { k: 'a', f: reduce(t.f, at), x: reduce(t.x, at) });
function read(t: T): string | null {
  if (t.k !== 'l' || t.b.k !== 'l') return null;
  const [f, x] = [t.n, t.b.n]; let b = t.b.b, n = 0;
  if (b.k === 'v' && b.n === f) return 'WAAR';
  while (b.k === 'a' && b.f.k === 'v' && b.f.n === f && f !== x) { n++; b = b.x; }
  return b.k === 'v' && b.n === x ? (n ? `het getal ${n}` : 'ONWAAR (en ook het getal 0)') : null;
}
const EX: Record<string, [string, string, ReactNode]> = {
  zelfde: ['zichzelf', '(λx.x) a', 'De functie die teruggeeft wat je erin stopt.'],
  eerste: ['de eerste', '(λx.λy.x) a b', 'Krijgt er twee, en houdt de eerste.'],
  niet: ['niet waar', '(λp.p (λx.λy.y) (λx.λy.x)) (λx.λy.x)', 'NIET, toegepast op WAAR.'],
  plus: ['1 + 2', '(λm.λn.λf.λx.m f (n f x)) (λf.λx.f x) (λf.λx.f (f x))', 'PLUS, toegepast op 1 en 2.'],
  omega: ['eindeloos', '(λx.x x) (λx.x x)', 'Een functie die zichzelf op zichzelf toepast.'],
};

/** Lambda-uitdrukkingen stap voor stap uitrekenen. */
export function LambdaSteps({ e0 = 'zelfde' }: { e0?: string }) {
  const [e, setE] = useState(e0);
  const [hist, setHist] = useState<T[]>(() => [parse(EX[e0][1])]);
  const t = hist[hist.length - 1], at = redex(t), res = at ? null : read(t);
  const show = (u: T, hl: T | null, par = false): ReactNode => {
    let r: ReactNode;
    if (u.k === 'v') return u.n;
    if (u.k === 'l') r = <>λ{u.n}.{show(u.b, hl)}</>;
    else if (u === hl && u.f.k === 'l') r = <><span style={{ color: 'var(--red)', fontWeight: 700 }}>(λ{u.f.n}.</span>{show(u.f.b, null)}<span style={{ color: 'var(--red)', fontWeight: 700 }}>)</span> <span style={{ background: 'var(--blue-fill)', borderRadius: 4, padding: '1px 3px', fontWeight: 700 }}>{show(u.x, null, u.x.k !== 'v')}</span></>;
    else r = <>{show(u.f, hl, u.f.k === 'l')} {show(u.x, hl, u.x.k !== 'v')}</>;
    return par ? <>({r})</> : r;
  };
  const pick = (v: string) => { setE(v); setHist([parse(EX[v][1])]); };
  return (
    <Frame caption="Rood is de functie die aan de beurt is, blauw is wat erin gaat. Bij elke stap wordt blauw ingevuld op alle plekken waar de letter achter de rode λ staat.">
      <Seg options={Object.keys(EX).map((v) => ({ v, label: EX[v][0] }))} value={e} onChange={pick} />
      <div style={{ fontSize: 14, margin: '8px 0', color: 'var(--ink-2)' }}>{EX[e][2]}</div>
      <div style={{ display: 'grid', gap: 5, minHeight: 170, alignContent: 'start' }}>{hist.map((u, i) => <div key={i} style={{ ...code, fontSize: 14.5, lineHeight: 1.6, padding: '4px 10px', borderRadius: 8, background: 'var(--paper)', overflowWrap: 'anywhere', opacity: i < hist.length - 1 ? 0.6 : 1, borderLeft: `4px solid ${i === hist.length - 1 ? 'var(--red)' : 'var(--line)'}` }}>{show(u, i === hist.length - 1 ? at : null)}</div>)}</div>
      <div className="readout" aria-live="polite"><span>stappen <b className="r">{hist.length - 1}</b></span>{!at && <span>klaar{res && <>: dit is <b className="bl">{res}</b></>}</span>}{at && e === 'omega' && hist.length > 2 && <span>nog steeds hetzelfde…</span>}</div>
      <div className="seg"><button disabled={!at || hist.length > 9} onClick={() => at && setHist([...hist, reduce(t, at)])}>Volgende stap</button><button onClick={() => pick(e)}>Opnieuw</button></div>
    </Frame>
  );
}
