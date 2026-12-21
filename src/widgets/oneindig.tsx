import { useState, type CSSProperties } from 'react';
import { Frame, Seg, Slider, useWidth } from './kit';

// Figuren voor de cursus Oneindigheid.

function mulberry(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const mono: CSSProperties = { fontFamily: 'var(--mono)' };

// ---------- hotel ----------

type HotelCase = 'een' | 'k' | 'bus';

/** Het hotel van Hilbert: oude gasten verhuizen, nieuwe gasten krijgen een kamer. */
export function Hotel({ case0 = 'een' }: { case0?: HotelCase }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [c, setC] = useState<HotelCase>(case0);
  const [k, setK] = useState(3);
  const [i, setI] = useState(2);
  const N = Math.max(8, Math.min(14, Math.floor((w - 24) / 24)));
  const cw = (w - 24) / N, x = (n: number) => 12 + cw * (n - 0.5);
  const yOld = 34, yNew = 96, yAfter = 170, h = 200, r = Math.min(8, cw / 3);
  const f = (n: number) => (c === 'een' ? n + 1 : c === 'k' ? n + k : 2 * n);
  const nNew = c === 'een' ? 1 : c === 'k' ? k : N;
  const g = (m: number) => (c === 'bus' ? 2 * m - 1 : m);
  const rule = c === 'een' ? 'n → n + 1' : c === 'k' ? `n → n + ${k}` : 'n → 2n';
  const newRule = c === 'bus' ? 'passagier m → kamer 2m − 1' : c === 'een' ? 'de nieuwe gast → kamer 1' : `nieuwe gasten → kamers 1 t/m ${k}`;
  const room = (n: number, y: number) => <rect key={`r${y}-${n}`} x={x(n) - cw / 2 + 1} y={y - 13} width={cw - 2} height={26} rx={4} fill="var(--paper-2)" />;
  return (
    <Frame caption="Boven: de gasten die er al zijn (blauw). Midden: wie er nieuw bijkomt (rood). Onder: wie na de verhuizing in welke kamer slaapt. Het hotel loopt rechts eindeloos door.">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`Verhuisregel ${rule}`}>
          <text x={12} y={12}>kamers nu</text>
          <text x={12} y={yNew - 20}>{c === 'bus' ? 'de bus' : 'nieuw'}</text>
          <text x={12} y={yAfter - 20}>kamers na de verhuizing</text>
          {Array.from({ length: N }, (_, j) => j + 1).map((n) => [room(n, yOld), room(n, yAfter)])}
          {Array.from({ length: N }, (_, j) => j + 1).filter((n) => f(n) <= N).map((n) => (
            <line key={`l${n}`} x1={x(n)} y1={yOld + 9} x2={x(f(n))} y2={yAfter - 9} stroke="var(--blue)" strokeWidth={n === i ? 3 : 1.2} opacity={n === i ? 1 : 0.55} />
          ))}
          {Array.from({ length: nNew }, (_, j) => j + 1).filter((m) => g(m) <= N).map((m) => (
            <line key={`m${m}`} x1={x(m)} y1={yNew + 9} x2={x(g(m))} y2={yAfter - 9} stroke="var(--red)" strokeWidth={1.2} opacity={0.45} />
          ))}
          {Array.from({ length: N }, (_, j) => j + 1).map((n) => (
            <g key={`o${n}`}>
              <circle cx={x(n)} cy={yOld} r={r} fill="var(--blue)" stroke={n === i ? 'var(--ink)' : 'none'} strokeWidth={2} />
              <text x={x(n)} y={yOld + 26} textAnchor="middle" style={{ fontSize: 10.5 }}>{n}</text>
            </g>
          ))}
          {Array.from({ length: nNew }, (_, j) => j + 1).map((m) => <circle key={`n${m}`} cx={x(m)} cy={yNew} r={r} fill="var(--red)" />)}
          {Array.from({ length: N }, (_, j) => j + 1).map((n) => {
            const fromNew = c === 'bus' ? n % 2 === 1 : n <= (c === 'een' ? 1 : k);
            return <circle key={`a${n}`} cx={x(n)} cy={yAfter} r={r} fill={fromNew ? 'var(--red)' : 'var(--blue)'} stroke={!fromNew && f(i) === n ? 'var(--ink)' : 'none'} strokeWidth={2} />;
          })}
          {Array.from({ length: N }, (_, j) => j + 1).map((n) => <text key={`t${n}`} x={x(n)} y={yAfter + 26} textAnchor="middle" style={{ fontSize: 10.5 }}>{n}</text>)}
          <text x={w - 4} y={yOld + 5} textAnchor="end" style={{ fontWeight: 700 }}>…</text>
          <text x={w - 4} y={yAfter + 5} textAnchor="end" style={{ fontWeight: 700 }}>…</text>
        </svg>
      </div>
      <div className="readout">
        <span>regel: <b className="bl">{rule}</b></span>
        <span>{newRule}</span>
        <span>de gast uit kamer <b>{i}</b> gaat naar kamer <b className="r">{f(i)}</b></span>
      </div>
      <Seg options={[{ v: 'een' as const, label: 'één nieuwe gast' }, { v: 'k' as const, label: 'een paar' }, { v: 'bus' as const, label: 'een oneindige bus' }]} value={c} onChange={setC} />
      <div className="controls">
        {c === 'k' && <Slider id="ho-k" label="nieuwe gasten" value={k} min={1} max={5} step={1} onChange={setK} show={String(k)} />}
        <Slider id="ho-i" label="volg de gast uit kamer" value={i} min={1} max={9} step={1} onChange={setI} show={String(i)} />
      </div>
    </Frame>
  );
}

// ---------- paren ----------

type PairCase = 'even' | 'geheel' | 'kwadraat';
const PAIRS: Record<PairCase, { f: (n: number) => number; name: string; rule: string }> = {
  even: { f: (n) => 2 * n, name: 'even getallen', rule: 'n ↔ 2n' },
  geheel: { f: (n) => (n % 2 === 0 ? n / 2 : -(n - 1) / 2), name: 'gehele getallen', rule: '0, 1, −1, 2, −2, …' },
  kwadraat: { f: (n) => n * n, name: 'kwadraten', rule: 'n ↔ n²' },
};

/** Een verzameling netjes koppelen aan 1, 2, 3, … */
export function Pairing({ case0 = 'even' }: { case0?: PairCase }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [c, setC] = useState<PairCase>(case0);
  const [i, setI] = useState(3);
  const N = Math.max(7, Math.min(11, Math.floor((w - 20) / 30)));
  const { f, rule } = PAIRS[c];
  const targets = Array.from({ length: N }, (_, j) => f(j + 1));
  const order = c === 'geheel' ? [...targets].sort((a, b) => a - b) : targets;
  const cw = (w - 20) / N, x = (j: number) => 10 + cw * (j + 0.5);
  const xt = (v: number) => x(order.indexOf(v));
  const h = 150, y1 = 30, y2 = 118;
  const fmtN = (v: number) => String(v).replace('-', '−');
  return (
    <Frame caption={c === 'geheel' ? 'Onder staan de gehele getallen op volgorde. De lijnen springen heen en weer, maar elk getal krijgt precies één partner.' : 'Elk getal boven krijgt precies één partner onder, en niemand blijft over.'}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`Koppeling: ${rule}`}>
          {targets.map((v, j) => (
            <line key={j} x1={x(j)} y1={y1 + 10} x2={xt(v)} y2={y2 - 16} stroke={j + 1 === i ? 'var(--red)' : 'var(--blue)'} strokeWidth={j + 1 === i ? 3 : 1.4} opacity={j + 1 === i ? 1 : 0.6} />
          ))}
          {targets.map((_, j) => <text key={'a' + j} x={x(j)} y={y1} textAnchor="middle" style={{ ...mono, fontSize: 14, fontWeight: 600, fill: j + 1 === i ? 'var(--red)' : 'var(--ink)' }}>{j + 1}</text>)}
          {order.map((v, j) => <text key={'b' + j} x={x(j)} y={y2} textAnchor="middle" style={{ ...mono, fontSize: 14, fontWeight: 600, fill: v === f(i) ? 'var(--red)' : 'var(--ink)' }}>{fmtN(v)}</text>)}
          <text x={w - 2} y={y1} textAnchor="end">…</text>
          <text x={w - 2} y={y2} textAnchor="end">…</text>
        </svg>
      </div>
      <div className="readout">
        <span><b>{i}</b> hoort bij <b className="r">{fmtN(f(i))}</b></span>
        <span>regel: <b className="bl">{rule}</b></span>
      </div>
      <Seg options={(Object.keys(PAIRS) as PairCase[]).map((k) => ({ v: k, label: PAIRS[k].name }))} value={c} onChange={setC} />
      <div className="controls">
        <Slider id="pa-i" label="kies een getal" value={i} min={1} max={N} step={1} onChange={setI} show={String(i)} />
      </div>
    </Frame>
  );
}

// ---------- breukenrooster ----------

/** Alle breuken in een rooster, schuin afgeteld. */
export function FractionGrid({ skip0 = false }: { skip0?: boolean }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [skip, setSkip] = useState(skip0);
  const [k, setK] = useState(8);
  const M = 6;
  const all: [number, number][] = [];
  for (let s = 2; s <= M + 1; s++) for (let p = 1; p < s; p++) all.push([p, s - p]);
  const list = skip ? all.filter(([p, q]) => gcd(p, q) === 1) : all;
  const kk = Math.min(k, list.length);
  const shown = list.slice(0, kk);
  const size = Math.min(52, (w - 36) / M), x0 = 30, y0 = 26;
  const cx = (q: number) => x0 + size * (q - 0.5), cy = (p: number) => y0 + size * (p - 0.5);
  const d = shown.map(([p, q], j) => `${j ? 'L' : 'M'}${cx(q).toFixed(1)},${cy(p).toFixed(1)}`).join('');
  const [cp, cq] = shown[kk - 1];
  return (
    <Frame caption="Rij: de teller. Kolom: de noemer. Zo staat elke positieve breuk ergens in het rooster. De rode lijn telt ze schuin af, diagonaal na diagonaal.">
      <div ref={ref}>
        <svg className="fig" width={w} height={y0 + size * M + 8} role="img" aria-label={`Breuk nummer ${kk}: ${cp}/${cq}`}>
          {Array.from({ length: M }, (_, j) => <text key={'q' + j} x={cx(j + 1)} y={14} textAnchor="middle">{j + 1}</text>)}
          {Array.from({ length: M }, (_, j) => <text key={'p' + j} x={12} y={cy(j + 1) + 4} textAnchor="middle">{j + 1}</text>)}
          {all.map(([p, q]) => {
            const dup = gcd(p, q) > 1;
            const on = shown.some(([a, b]) => a === p && b === q);
            return (
              <g key={`${p}/${q}`}>
                <rect x={cx(q) - size / 2 + 2} y={cy(p) - size / 2 + 2} width={size - 4} height={size - 4} rx={6} fill={p === cp && q === cq ? 'var(--red-soft)' : 'var(--paper-2)'} />
                <text x={cx(q)} y={cy(p) + 5} textAnchor="middle" style={{ ...mono, fontSize: 13.5, fontWeight: on ? 700 : 400, fill: on ? 'var(--ink)' : 'var(--ink-3)', textDecoration: skip && dup ? 'line-through' : undefined, opacity: skip && dup ? 0.45 : 1 }}>{p}/{q}</text>
              </g>
            );
          })}
          <path d={d} fill="none" stroke="var(--red)" strokeWidth={2} opacity={0.75} />
          <circle cx={cx(cq)} cy={cy(cp)} r={4} fill="var(--red)" />
        </svg>
      </div>
      <div className="readout">
        <span>nummer <b>{kk}</b> in de lijst: <b className="r">{cp}/{cq}</b></span>
        <span>de lijst tot nu toe: <code>{shown.map(([p, q]) => `${p}/${q}`).join(', ')}</code></span>
      </div>
      <Seg options={[{ v: false, label: 'alles tellen' }, { v: true, label: 'dubbele overslaan' }].map((o) => ({ v: String(o.v), label: o.label }))} value={String(skip)} onChange={(v) => setSkip(v === 'true')} />
      <div className="controls">
        <Slider id="fg-k" label="stappen" value={kk} min={1} max={list.length} step={1} onChange={setK} show={String(kk)} />
      </div>
    </Frame>
  );
}

// ---------- diagonaal ----------

const ROWS = 6, COLS = 8;
const flipBit = (d: number) => 1 - d;
const flipDigit = (d: number) => (d === 5 ? 6 : 5);

/** Het diagonaalbewijs: de nieuwe rij verschilt van elke rij in de lijst. */
export function Diagonal({ mode0 = 'bits' }: { mode0?: 'bits' | 'cijfers' }) {
  const [mode, setMode] = useState(mode0);
  const [seed, setSeed] = useState(7);
  const [added, setAdded] = useState<number[][]>([]);
  const rnd = mulberry(seed * 31 + (mode === 'bits' ? 1 : 2));
  const base = Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => (mode === 'bits' ? (rnd() < 0.5 ? 0 : 1) : Math.floor(rnd() * 10))));
  const rows = [...added, ...base].slice(0, ROWS);
  const flip = mode === 'bits' ? flipBit : flipDigit;
  const anti = rows.map((r, j) => flip(r[j]));
  const cell = mode === 'cijfers' ? 29 : 32, left = 42;
  const box = (v: number | string, key: string, style: CSSProperties) => (
    <span key={key} style={{ display: 'inline-grid', placeItems: 'center', width: cell - 4, height: cell - 4, margin: 2, borderRadius: 6, ...mono, fontSize: 15, ...style }}>{v}</span>
  );
  const reset = (m: 'bits' | 'cijfers') => { setMode(m); setAdded([]); };
  return (
    <Frame caption={mode === 'bits' ? 'Elke rij gaat eindeloos door. De nieuwe rij draait elk vakje op de diagonaal om: 0 wordt 1, 1 wordt 0.' : 'Elke rij is een getal tussen 0 en 1. De nieuwe rij maakt van elk cijfer op de diagonaal een 5, of een 6 als het al een 5 was.'}>
      <div style={{ overflowX: 'auto' }}>
        {rows.map((r, j) => (
          <div key={j} style={{ display: 'flex', alignItems: 'center' }}>
            <span style={{ width: left, fontSize: 13, color: 'var(--ink-3)' }}>rij {j + 1}</span>
            {mode === 'cijfers' && <span style={{ ...mono, fontSize: 15 }}>0,</span>}
            {r.map((v, k) => box(v, `${j}-${k}`, { background: j === k ? 'var(--red-soft)' : 'var(--paper-2)', boxShadow: j === k ? 'inset 0 0 0 2px var(--red)' : undefined, fontWeight: j === k ? 700 : 400 }))}
            <span style={{ color: 'var(--ink-3)', paddingLeft: 4 }}>…</span>
          </div>
        ))}
        <div style={{ display: 'flex', alignItems: 'center', marginTop: 10 }}>
          <span style={{ width: left, fontSize: 13, color: 'var(--red)', fontWeight: 700 }}>nieuw</span>
          {mode === 'cijfers' && <span style={{ ...mono, fontSize: 15 }}>0,</span>}
          {anti.map((v, k) => box(v, `n${k}`, { background: 'var(--red)', color: 'var(--paper)', fontWeight: 700 }))}
          {Array.from({ length: COLS - ROWS }, (_, k) => box('·', `d${k}`, { color: 'var(--ink-3)' }))}
          <span style={{ color: 'var(--ink-3)', paddingLeft: 4 }}>…</span>
        </div>
      </div>
      <div className="readout">
        <span>de nieuwe rij verschilt van rij <i>n</i> op plek <i>n</i>, dus staat ze <b className="r">niet</b> in de lijst</span>
        {added.length > 0 && <span>al <b>{added.length}</b> keer een nieuwe rij toegevoegd, en weer ontbreekt er één</span>}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '6px 4px 0' }}>
        <button className="btn ghost" onClick={() => setAdded([[...anti, ...Array.from({ length: COLS - ROWS }, () => (mode === 'bits' ? 0 : 5))], ...added])}>Zet de nieuwe rij bovenaan</button>
        <button className="btn ghost" onClick={() => { setSeed(seed + 1); setAdded([]); }}>Andere lijst</button>
      </div>
      <Seg options={[{ v: 'bits' as const, label: 'nullen en enen' }, { v: 'cijfers' as const, label: 'kommagetallen' }]} value={mode} onChange={reset} />
    </Frame>
  );
}

// ---------- deelverzamelingen ----------

const EL = ['a', 'b', 'c', 'd'];

/** Alle deelverzamelingen van een kleine verzameling. */
export function PowerSet({ n0 = 2 }: { n0?: number }) {
  const [n, setN] = useState(n0);
  const subsets = Array.from({ length: 2 ** n }, (_, m) => EL.slice(0, n).filter((_, j) => (m >> (n - 1 - j)) & 1));
  subsets.sort((a, b) => a.length - b.length);
  const bits = (s: string[]) => EL.slice(0, n).map((e) => (s.includes(e) ? '1' : '0')).join('');
  return (
    <Frame caption="Elke deelverzameling kiest per element: erin (1) of eruit (0). Onder elke deelverzameling staat die keuze als rijtje.">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '4px 2px 8px' }}>
        {subsets.map((s) => (
          <span key={bits(s) || 'leeg'} style={{ display: 'inline-grid', justifyItems: 'center', padding: '6px 10px', borderRadius: 8, background: 'var(--paper-2)', minWidth: 52 }}>
            <span style={{ ...mono, fontSize: 15, fontWeight: 600 }}>{'{' + s.join(', ') + '}'}</span>
            {n > 0 && <span style={{ ...mono, fontSize: 12, color: 'var(--blue)' }}>{bits(s)}</span>}
          </span>
        ))}
      </div>
      <div className="readout">
        <span>verzameling: <b>{'{' + EL.slice(0, n).join(', ') + '}'}</b></span>
        <span><b>{n}</b> {n === 1 ? 'element' : 'elementen'} geeft <b className="r">{2 ** n}</b> deelverzamelingen = 2<sup>{n}</sup></span>
      </div>
      <div className="controls">
        <Slider id="ps-n" label="aantal elementen" value={n} min={0} max={4} step={1} onChange={setN} show={String(n)} />
      </div>
    </Frame>
  );
}

// ---------- stelling van Cantor ----------

const S3 = ['a', 'b', 'c'];

/** Elk element kiest een deelverzameling; de diagonaalverzameling D wordt door niemand gekozen. */
export function CantorGrid() {
  const [m, setM] = useState<boolean[][]>([[true, false, true], [false, false, true], [true, true, false]]);
  const toggle = (x: number, y: number) => setM(m.map((r, i) => (i === x ? r.map((v, j) => (j === y ? !v : v)) : r)));
  const set = (r: boolean[]) => '{' + S3.filter((_, j) => r[j]).join(', ') + '}';
  const D = S3.map((_, j) => !m[j][j]);
  const cellStyle = (on: boolean, diag: boolean): CSSProperties => ({
    width: 46, height: 44, borderRadius: 8, border: 0, cursor: 'pointer', ...mono, fontSize: 15, fontWeight: 700,
    background: on ? 'var(--blue)' : 'var(--paper-2)', color: on ? 'var(--paper)' : 'var(--ink-3)',
    boxShadow: diag ? 'inset 0 0 0 2.5px var(--red)' : 'inset 0 0 0 1px var(--line)',
  });
  return (
    <Frame caption="Elk element van {a, b, c} kiest een deelverzameling. Tik op een vakje om te kiezen of het element in die deelverzameling zit. D bevat precies de elementen die níet in hun eigen keuze zitten.">
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'separate', borderSpacing: 3 }}>
          <thead><tr><th /><th colSpan={3} style={{ fontSize: 13, color: 'var(--ink-3)', fontWeight: 600 }}>bevat …</th><th /></tr>
            <tr><th />{S3.map((e) => <th key={e} style={{ ...mono, color: 'var(--ink-2)' }}>{e}</th>)}<th /></tr></thead>
          <tbody>
            {S3.map((x, i) => (
              <tr key={x}>
                <th style={{ ...mono, paddingRight: 4, color: 'var(--ink-2)', whiteSpace: 'nowrap' }}>{x} kiest</th>
                {S3.map((y, j) => (
                  <td key={y}><button style={cellStyle(m[i][j], i === j)} aria-pressed={m[i][j]} aria-label={`${y} in de keuze van ${x}`} onClick={() => toggle(i, j)}>{m[i][j] ? 'ja' : 'nee'}</button></td>
                ))}
                <td style={{ ...mono, paddingLeft: 4, whiteSpace: 'nowrap' }}>{set(m[i])}</td>
              </tr>
            ))}
            <tr>
              <th style={{ ...mono, paddingRight: 6, color: 'var(--red)' }}>D</th>
              {D.map((v, j) => <td key={j}><span style={{ ...cellStyle(v, false), display: 'grid', placeItems: 'center', background: v ? 'var(--red)' : 'var(--paper-2)', cursor: 'default' }}>{v ? 'ja' : 'nee'}</span></td>)}
              <td style={{ ...mono, paddingLeft: 4, color: 'var(--red)', fontWeight: 700, whiteSpace: 'nowrap' }}>{set(D)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="readout">
        {S3.map((x) => <span key={x}>D ≠ keuze van {x}: verschil bij <b className="r">{x}</b></span>)}
      </div>
    </Frame>
  );
}

// ---------- paradox ----------

type ParadoxKind = 'barbier' | 'russell' | 'stop';
const PARADOX: Record<ParadoxKind, { q: string; ja: string[]; nee: string[]; end: string }> = {
  barbier: {
    q: 'Scheert de barbier zichzelf?',
    ja: ['Stel: de barbier scheert zichzelf.', 'Maar hij scheert alleen mannen die zichzelf níet scheren.', 'Dus scheert hij zichzelf niet.'],
    nee: ['Stel: de barbier scheert zichzelf niet.', 'Dan is hij een man die zichzelf niet scheert.', 'Die scheert de barbier allemaal: dus scheert hij zichzelf wél.'],
    end: 'Allebei de antwoorden lopen vast. Zo’n barbier kan niet bestaan.',
  },
  russell: {
    q: 'Bevat R zichzelf?',
    ja: ['Stel: R bevat zichzelf.', 'In R zitten alleen verzamelingen die zichzelf níet bevatten.', 'Dus bevat R zichzelf niet.'],
    nee: ['Stel: R bevat zichzelf niet.', 'Dan is R een verzameling die zichzelf niet bevat.', 'Die zitten allemaal in R: dus bevat R zichzelf wél.'],
    end: 'Allebei de antwoorden lopen vast. R kan geen verzameling zijn.',
  },
  stop: {
    q: 'Stopt omgekeerd(omgekeerd)?',
    ja: ['Stel: omgekeerd(omgekeerd) stopt.', 'Dan antwoordt stopt(omgekeerd, omgekeerd): ja.', 'Bij ja gaat omgekeerd eindeloos door: hij stopt níet.'],
    nee: ['Stel: omgekeerd(omgekeerd) stopt niet.', 'Dan antwoordt stopt(omgekeerd, omgekeerd): nee.', 'Bij nee stopt omgekeerd meteen: hij stopt wél.'],
    end: 'Allebei de antwoorden lopen vast. Het programma stopt kan niet bestaan.',
  },
};

/** Doorloop beide antwoorden van een paradox, stap voor stap. */
export function Paradox({ kind = 'barbier' }: { kind?: ParadoxKind }) {
  const p = PARADOX[kind];
  const [pick, setPick] = useState<'ja' | 'nee' | null>(null);
  const [step, setStep] = useState(0);
  const [seen, setSeen] = useState<{ ja: boolean; nee: boolean }>({ ja: false, nee: false });
  const lines = pick ? p[pick] : [];
  const done = pick !== null && step >= lines.length;
  const choose = (v: 'ja' | 'nee') => { setPick(v); setStep(1); };
  const next = () => {
    const s = step + 1;
    setStep(s);
    if (pick && s >= lines.length) setSeen({ ...seen, [pick]: true });
  };
  return (
    <Frame caption="Kies een antwoord en volg de redenering stap voor stap. Probeer daarna het andere antwoord.">
      <div style={{ fontWeight: 700, fontSize: 17, padding: '4px 4px 8px' }}>{p.q}</div>
      <ol style={{ margin: 0, padding: '0 4px 0 26px', display: 'grid', gap: 6, minHeight: 96 }}>
        {lines.slice(0, step).map((l, j) => <li key={j} style={{ color: j === lines.length - 1 ? 'var(--red)' : 'var(--ink)' }}>{l}</li>)}
      </ol>
      {done && <div style={{ padding: '8px 4px 0', fontWeight: 700, color: 'var(--red)' }}>Tegenspraak: dat is het omgekeerde van wat we aannamen.</div>}
      {seen.ja && seen.nee && <div style={{ padding: '8px 4px 0', fontWeight: 700 }}>{p.end}</div>}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '10px 4px 0' }}>
        <button className="btn ghost" onClick={() => choose('ja')}>Stel: ja{seen.ja ? ' ✓' : ''}</button>
        <button className="btn ghost" onClick={() => choose('nee')}>Stel: nee{seen.nee ? ' ✓' : ''}</button>
        {pick && !done && <button className="btn ghost" onClick={next}>Volgende stap</button>}
      </div>
    </Frame>
  );
}
