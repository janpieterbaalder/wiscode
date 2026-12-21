import { useMemo, useState } from 'react';
import { Frame, Seg, Slider, useWidth } from './kit';

// Figuren voor de cursus Cijfers kritisch lezen.

/** Getal met komma, zonder overbodige nullen achteraan. */
const nl = (v: number, d = 1) => String(+v.toFixed(d)).replace('.', ',').replace('-', '−');
const euro = (v: number) => '€' + Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

function mulberry(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function gauss(rnd: () => number) {
  let u = 0;
  while (u === 0) u = rnd();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd());
}
function corr(x: number[], y: number[]) {
  const n = x.length;
  if (n < 3) return 0;
  const mx = x.reduce((a, b) => a + b, 0) / n, my = y.reduce((a, b) => a + b, 0) / n;
  let sxy = 0, sxx = 0, syy = 0;
  for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sxx += (x[i] - mx) ** 2; syy += (y[i] - my) ** 2; }
  return sxx && syy ? sxy / Math.sqrt(sxx * syy) : 0;
}
const mix = (p: number) => `color-mix(in srgb, var(--red) ${Math.round(p * 100)}%, var(--blue))`;

// ---------- gemiddelde en mediaan ----------

const STREET = [1800, 2200, 2500, 2800, 3000, 3200, 3500, 4000];

/** Negen inkomens op een lijn; het inkomen van de rijkste is te verschuiven. */
export function MeanMedian({ top0 = 4600 }: { top0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [top, setTop] = useState(top0);
  const vals = [...STREET, top].sort((a, b) => a - b);
  const mean = vals.reduce((s, v) => s + v, 0) / vals.length;
  const median = vals[(vals.length - 1) / 2];
  const below = vals.filter((v) => v < mean).length;
  const h = 150, pad = 16, axis = 104, r = 7;
  const max = Math.max(top, 5000) * 1.04;
  const x = (v: number) => pad + ((w - 2 * pad) * v) / max;
  const placed: { x: number; lvl: number }[] = [];
  for (const v of vals) {
    const px = x(v);
    let lvl = 0;
    while (placed.some((p) => p.lvl === lvl && Math.abs(p.x - px) < 2 * r + 1)) lvl++;
    placed.push({ x: px, lvl });
  }
  return (
    <Frame caption="Negen bewoners van een straat, met hun inkomen per maand. Schuif het inkomen van de rijkste bewoner omhoog.">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`Gemiddelde ${euro(mean)}, mediaan ${euro(median)}`}>
          <line x1={pad} x2={w - pad} y1={axis} y2={axis} stroke="var(--ink)" strokeWidth={1.5} />
          <text x={pad} y={axis + 18}>€0</text>
          <line x1={x(mean)} x2={x(mean)} y1={24} y2={axis} stroke="var(--red)" strokeWidth={2} />
          <text x={x(mean)} y={16} textAnchor={x(mean) > w - 70 ? 'end' : 'middle'} style={{ fill: 'var(--red)', fontWeight: 700 }}>gemiddelde</text>
          <line x1={x(median)} x2={x(median)} y1={axis} y2={axis + 26} stroke="var(--blue)" strokeWidth={2} />
          <text x={x(median)} y={axis + 40} textAnchor="start" style={{ fill: 'var(--blue)', fontWeight: 700 }}>mediaan</text>
          {placed.map((p, i) => (
            <circle key={i} cx={p.x} cy={axis - r - 2 - p.lvl * (2 * r + 1)} r={r} fill="var(--ink-2)" />
          ))}
        </svg>
      </div>
      <div className="readout">
        <span>gemiddelde: <b className="r">{euro(mean)}</b></span>
        <span>mediaan: <b className="bl">{euro(median)}</b></span>
        <span><b>{below}</b> van de 9 verdienen minder dan het gemiddelde</span>
      </div>
      <div className="controls">
        <Slider id="mm-top" label="inkomen van de rijkste" value={top} min={4600} max={60000} step={200} onChange={setTop} show={euro(top)} />
      </div>
    </Frame>
  );
}

// ---------- grafieken ----------

/** Twee staven met een as die niet bij nul hoeft te beginnen. */
export function TruncAxis({ a = 50, b = 52, labels = ['vorig jaar', 'dit jaar'], start0 = 0 }: { a?: number; b?: number; labels?: string[]; start0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [start, setStart] = useState(start0);
  const h = 210, top = 26, base = h - 28, left = 40;
  const max = Math.max(a, b) * 1.04;
  const y = (v: number) => base - ((base - top) * (v - start)) / (max - start);
  const bw = Math.min(80, (w - left) / 4);
  const xs = [left + (w - left) / 4 - bw / 2, left + (3 * (w - left)) / 4 - bw / 2];
  const looks = (b - start) / (a - start);
  return (
    <Frame caption="Dezelfde twee getallen. Alleen het beginpunt van de as verandert.">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`As begint bij ${start}`}>
          <line x1={left - 6} x2={left - 6} y1={top - 6} y2={base} stroke="var(--ink-3)" />
          <text x={left - 10} y={base + 4} textAnchor="end">{start}</text>
          <text x={left - 10} y={y(Math.round(max)) + 4} textAnchor="end">{Math.round(max)}</text>
          {start > 0 && <path d={`M${left - 12},${base - 14} l12,-5 M${left - 12},${base - 8} l12,-5`} stroke="var(--red)" strokeWidth={1.5} />}
          {[a, b].map((v, i) => (
            <g key={i}>
              <rect x={xs[i]} y={y(v)} width={bw} height={base - y(v)} fill={i ? 'var(--blue)' : 'var(--ink-3)'} opacity={i ? 0.85 : 0.6} />
              <text x={xs[i] + bw / 2} y={y(v) - 7} textAnchor="middle" style={{ fontWeight: 700, fill: 'var(--ink)' }}>{nl(v)}</text>
              <text x={xs[i] + bw / 2} y={base + 18} textAnchor="middle">{labels[i]}</text>
            </g>
          ))}
          <line x1={left - 6} x2={w - 4} y1={base} y2={base} stroke="var(--ink)" strokeWidth={1.5} />
        </svg>
      </div>
      <div className="readout">
        <span>echt verschil: <b className="bl">{b >= a ? '+' : '−'}{nl((Math.abs(b - a) / a) * 100)}%</b></span>
        <span>op het oog: <b className="r">{nl(looks, 2)}</b> keer zo hoog</span>
      </div>
      <div className="controls">
        <Slider id="ta-s" label="as begint bij" value={start} min={0} max={Math.floor(Math.min(a, b)) - 1} step={1} onChange={setStart} show={String(start)} />
      </div>
    </Frame>
  );
}

const SERIES = (() => {
  const rnd = mulberry(31);
  let v = 100;
  const s = [v];
  for (let i = 1; i < 120; i++) { v *= Math.exp(0.006 + 0.045 * gauss(rnd)); s.push(v); }
  return s;
})();

/** Tien jaar koers van een fonds; je kiest zelf welk stuk je laat zien. */
export function Period({ from0 = 0, to0 = 120 }: { from0?: number; to0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [from, setFrom] = useState(from0);
  const [to, setTo] = useState(to0);
  const [zero, setZero] = useState<'zoom' | 'nul'>('zoom');
  const win = SERIES.slice(from, to);
  const lo = zero === 'nul' ? 0 : Math.min(...win) * 0.97, hi = Math.max(...win) * 1.03;
  const h = 200, top = 14, base = h - 26, left = 40, right = 8;
  const x = (i: number) => left + ((w - left - right) * i) / Math.max(1, win.length - 1);
  const y = (v: number) => base - ((base - top) * (v - lo)) / (hi - lo);
  const d = win.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
  const change = (win[win.length - 1] / win[0] - 1) * 100;
  const setF = (v: number) => { setFrom(v); if (to < v + 6) setTo(Math.min(120, v + 6)); };
  const setT = (v: number) => { setTo(v); if (from > v - 6) setFrom(Math.max(0, v - 6)); };
  return (
    <Frame caption="Tien jaar koers van een verzonnen fonds. Kies welk stuk je laat zien.">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`Van maand ${from + 1} tot ${to}: ${nl(change)} procent`}>
          <line x1={left - 4} x2={left - 4} y1={top} y2={base} stroke="var(--ink-3)" />
          <text x={left - 8} y={base + 4} textAnchor="end">{euro(lo)}</text>
          <text x={left - 8} y={top + 8} textAnchor="end">{euro(hi)}</text>
          <path d={d} fill="none" stroke={change >= 0 ? 'var(--blue)' : 'var(--red)'} strokeWidth={2} />
          <line x1={left - 4} x2={w - right} y1={base} y2={base} stroke="var(--ink)" strokeWidth={1.5} />
          <text x={left} y={base + 18}>maand {from + 1}</text>
          <text x={w - right} y={base + 18} textAnchor="end">maand {to}</text>
        </svg>
      </div>
      <div className="readout">
        <span>van <b>{euro(win[0])}</b> naar <b>{euro(win[win.length - 1])}</b>: <b className={change >= 0 ? 'bl' : 'r'}>{change >= 0 ? '+' : ''}{nl(change, 0)}%</b></span>
      </div>
      <Seg options={[{ v: 'zoom' as const, label: 'ingezoomd' }, { v: 'nul' as const, label: 'as vanaf €0' }]} value={zero} onChange={setZero} />
      <div className="controls">
        <Slider id="pe-f" label="begin" value={from} min={0} max={114} step={1} onChange={setF} show={`maand ${from + 1}`} />
        <Slider id="pe-t" label="eind" value={to} min={6} max={120} step={1} onChange={setT} show={`maand ${to}`} />
      </div>
    </Frame>
  );
}

/** Een getal als plaatje: groeit alleen de hoogte mee, of ook de breedte? */
export function Picture({ ratio0 = 2 }: { ratio0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [r, setR] = useState(ratio0);
  const [mode, setMode] = useState<'alles' | 'hoogte'>('alles');
  const h = 230, base = h - 30, u = Math.min(52, (w - 40) / 4.4);
  const house = (x: number, bw: number, bh: number) => `M${x},${base - bh * 0.62} L${x + bw / 2},${base - bh} L${x + bw},${base - bh * 0.62} V${base} H${x} Z`;
  const wa = u, ha = u * 1.1;
  const wb = mode === 'alles' ? u * r : u, hb = ha * r;
  const xa = (w - (wa + wb + 40)) / 2, xb = xa + wa + 40;
  const area = mode === 'alles' ? r * r : r;
  return (
    <Frame caption="Huis B staat voor een getal dat zoveel keer zo groot is als dat van huis A.">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`B is ${nl(r)} keer A; het plaatje is ${nl(area)} keer zo groot`}>
          <path d={house(xa, wa, ha)} fill="var(--blue-soft)" stroke="var(--blue)" strokeWidth={1.5} />
          <path d={house(xb, wb, hb)} fill="var(--red-soft)" stroke="var(--red)" strokeWidth={1.5} />
          <line x1={0} x2={w} y1={base} y2={base} stroke="var(--ink)" strokeWidth={1.5} />
          <text x={xa + wa / 2} y={base + 18} textAnchor="middle" style={{ fontWeight: 700 }}>A: 1</text>
          <text x={xb + wb / 2} y={base + 18} textAnchor="middle" style={{ fontWeight: 700 }}>B: {nl(r)}</text>
        </svg>
      </div>
      <div className="readout">
        <span>getal: <b className="bl">{nl(r)}</b> keer zo groot</span>
        <span>plaatje: <b className="r">{nl(area)}</b> keer zo veel oppervlak</span>
      </div>
      <Seg options={[{ v: 'alles' as const, label: 'hoogte én breedte mee' }, { v: 'hoogte' as const, label: 'alleen hoogte' }]} value={mode} onChange={setMode} />
      <div className="controls">
        <Slider id="pi-r" label="B is … keer A" value={r} min={1} max={3} step={0.1} onChange={setR} show={nl(r)} />
      </div>
    </Frame>
  );
}

// ---------- risico ----------

/** Een zaal met 1000 (of 100) mensen: wie treft het, zonder en met? */
export function RiskGrid({ per = 1000, base0 = 1, with0 = 2 }: { per?: 100 | 1000; base0?: number; with0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [base, setBase] = useState(base0);
  const [withN, setWith] = useState(with0);
  const cols = per === 1000 ? 40 : 10, rows = per / cols;
  const cell = Math.min(per === 1000 ? 9 : 28, (w - 4) / cols);
  const order = useMemo(() => {
    const rnd = mulberry(per);
    const a = Array.from({ length: per }, (_, i) => i);
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }, [per]);
  const state = new Uint8Array(per);
  for (let k = 0; k < withN; k++) state[order[k]] = k < base ? 1 : 2;
  const gx = (w - cols * cell) / 2;
  const setB = (v: number) => { setBase(v); if (withN < v) setWith(v); };
  const rel = ((withN - base) / base) * 100;
  return (
    <Frame caption={`Elk vakje is één persoon, ${per} in totaal. Blauw: getroffen, ook zonder. Rood: getroffen door de extra kans.`}>
      <div ref={ref}>
        <svg className="fig" width={w} height={rows * cell + 4} role="img" aria-label={`Van ${base} naar ${withN} op ${per}`}>
          {Array.from(state, (s, i) => (
            <rect key={i} x={gx + (i % cols) * cell + cell * 0.12} y={2 + Math.floor(i / cols) * cell + cell * 0.12} width={cell * 0.76} height={cell * 0.76} rx={cell * 0.15}
              fill={s === 2 ? 'var(--red)' : s === 1 ? 'var(--blue)' : 'var(--line)'} />
          ))}
        </svg>
      </div>
      <div className="readout">
        <span>relatief: <b className="r">+{nl(rel, 0)}%</b>{withN > base && rel % 100 === 0 ? ` (${nl(withN / base, 1)} keer zo veel)` : ''}</span>
        <span>absoluut: <b className="bl">+{withN - base}</b> op de {per}</span>
      </div>
      <div className="controls">
        <Slider id="rg-b" label="zonder" value={base} min={1} max={per === 1000 ? 40 : 20} step={1} onChange={setB} show={`${base} op ${per}`} />
        <Slider id="rg-w" label="met" value={withN} min={base} max={per === 1000 ? 80 : 40} step={1} onChange={setWith} show={`${withN} op ${per}`} />
      </div>
    </Frame>
  );
}

// ---------- samenhang ----------

const DAYS = (() => {
  const rnd = mulberry(42);
  return Array.from({ length: 200 }, (_, i) => {
    const t = 4 + 28 * rnd();
    const ijs = Math.max(0, 40 + 9 * t + 25 * gauss(rnd));
    const d = Math.max(0, Math.round(-0.4 + 0.12 * t + 0.7 * gauss(rnd)));
    return { t, ijs, d, j: (((i * 37) % 11) / 10 - 0.5) * 0.4 };
  });
})();

/** Ijsjes en verdrinkingen per dag; houd de temperatuur vast en de samenhang verdwijnt. */
export function Confound() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [mode, setMode] = useState<'alle' | 'band'>('alle');
  const [temp, setTemp] = useState(20);
  const on = (t: number) => mode === 'alle' || Math.abs(t - temp) <= 2;
  const vis = DAYS.filter((d) => on(d.t));
  const r = corr(vis.map((d) => d.ijs), vis.map((d) => d.d));
  const h = 220, left = 14, top = 18, base = h - 24;
  const xm = 430, ym = 5.6;
  const x = (v: number) => left + ((w - left - 8) * v) / xm;
  const y = (v: number) => base - ((base - top) * v) / ym;
  return (
    <Frame caption="Elk punt is een dag (verzonnen gegevens). Blauw: koude dag. Rood: warme dag.">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`Samenhang r = ${nl(r, 2)} bij ${vis.length} dagen`}>
          <line x1={left} x2={left} y1={top - 8} y2={base} stroke="var(--ink-3)" />
          <line x1={left} x2={w - 8} y1={base} y2={base} stroke="var(--ink-3)" />
          <text x={left + 6} y={top}>verdrinkingen ↑</text>
          <text x={w - 8} y={base + 18} textAnchor="end">ijsjes verkocht →</text>
          {DAYS.map((d, i) => (
            <circle key={i} cx={x(d.ijs)} cy={y(d.d + d.j)} r={4} style={{ fill: mix((d.t - 4) / 28) }} opacity={on(d.t) ? 0.9 : 0.08} />
          ))}
        </svg>
      </div>
      <div className="readout">
        <span>samenhang: <b className={Math.abs(r) > 0.4 ? 'r' : 'bl'}>r = {nl(r, 2)}</b></span>
        <span>{vis.length} dagen{mode === 'band' ? ` tussen ${temp - 2} en ${temp + 2} °C` : ''}</span>
      </div>
      <Seg options={[{ v: 'alle' as const, label: 'alle dagen' }, { v: 'band' as const, label: 'één temperatuur' }]} value={mode} onChange={setMode} />
      {mode === 'band' && (
        <div className="controls">
          <Slider id="cf-t" label="temperatuur" value={temp} min={7} max={29} step={1} onChange={setTemp} show={`${temp} °C`} />
        </div>
      )}
    </Frame>
  );
}

// ---------- Simpson ----------

const STONES = {
  A: { name: 'A: open operatie', klein: [81, 87], groot: [192, 263] },
  B: { name: 'B: kijkoperatie', klein: [234, 270], groot: [55, 80] },
} as const;

/** Nierstenen (Charig e.a., 1986): A wint in elke groep, B wint in het totaal. */
export function Simpson({ group0 = 'alle' }: { group0?: 'alle' | 'klein' | 'groot' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [g, setG] = useState(group0);
  const rows = (['A', 'B'] as const).map((k) => {
    const t = STONES[k];
    const [s, n] = g === 'alle' ? [t.klein[0] + t.groot[0], t.klein[1] + t.groot[1]] : t[g];
    return { k, name: t.name, s, n, p: s / n, klein: t.klein[1], groot: t.groot[1] };
  });
  const best = rows[0].p > rows[1].p ? 'A' : 'B';
  const left = 8, bw = w - 2 * left;
  return (
    <Frame caption="Nierstenen, onderzoek uit 1986. De balk is het percentage geslaagde behandelingen. Daaronder: hoeveel patiënten met een kleine (blauw) en grote (rood) steen elke behandeling kreeg.">
      <div ref={ref}>
        <svg className="fig" width={w} height={196} role="img" aria-label={`A ${nl(rows[0].p * 100, 0)} procent, B ${nl(rows[1].p * 100, 0)} procent`}>
          {rows.map((r, i) => {
            const y0 = 8 + i * 94;
            const kw = (bw * r.klein) / (r.klein + r.groot);
            const showMix = g === 'alle';
            return (
              <g key={r.k}>
                <text x={left} y={y0 + 12} style={{ fontWeight: 700 }}>{r.name}</text>
                <rect x={left} y={y0 + 20} width={bw} height={22} rx={4} fill="var(--paper-3)" />
                <rect x={left} y={y0 + 20} width={bw * r.p} height={22} rx={4} fill={r.k === best ? 'var(--ok)' : 'var(--ink-3)'} />
                <text x={left + 8} y={y0 + 36} style={{ fontWeight: 700, fill: 'var(--paper)' }}>{nl(r.p * 100, 0)}%</text>
                <text x={w - left} y={y0 + 58} textAnchor="end">{r.s} van {r.n} geslaagd</text>
                <rect x={left} y={y0 + 66} width={kw} height={10} fill="var(--blue)" opacity={showMix || g === 'klein' ? 0.85 : 0.2} />
                <rect x={left + kw} y={y0 + 66} width={bw - kw} height={10} fill="var(--red)" opacity={showMix || g === 'groot' ? 0.85 : 0.2} />
                <text x={left} y={y0 + 90}>{r.klein} klein · {r.groot} groot</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="readout"><span>hier het best: <b className="r">{best}</b></span></div>
      <Seg options={[{ v: 'alle' as const, label: 'alle stenen' }, { v: 'klein' as const, label: 'kleine' }, { v: 'groot' as const, label: 'grote' }]} value={g} onChange={setG} />
    </Frame>
  );
}

// ---------- steekproeven ----------

const SIZES = [10, 25, 50, 100, 250, 500, 1000, 2500, 5000];

/** Honderd peilingen tegelijk; met of zonder scheve selectie. */
export function Sample({ p = 40, k0 = 1, bias0 = false, choose = false }: { p?: number; k0?: number; bias0?: boolean; choose?: boolean }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [k, setK] = useState(k0);
  const [bias, setBias] = useState(bias0);
  const [seed, setSeed] = useState(5);
  const n = SIZES[k];
  const q = bias ? (2 * p) / (2 * p + (100 - p)) : p / 100;
  const est = useMemo(() => {
    const rnd = mulberry(seed * 100 + k + (bias ? 50 : 0));
    return Array.from({ length: 100 }, () => {
      let c = 0;
      for (let i = 0; i < n; i++) if (rnd() < q) c++;
      return (100 * c) / n;
    });
  }, [seed, k, bias, n, q]);
  const h = 170, left = 12, base = h - 26, top = 10, d = 7;
  const x = (v: number) => left + ((w - 2 * left) * v) / 100;
  const bins = new Map<number, number>();
  const pos = est.map((v) => { const b = Math.round(x(v) / d); const c = bins.get(b) ?? 0; bins.set(b, c + 1); return { b, c }; });
  const maxStack = Math.max(...bins.values());
  const dy = Math.min(d, (base - top) / maxStack);
  const avg = est.reduce((s, v) => s + v, 0) / est.length;
  return (
    <Frame caption={`Elk bolletje is één peiling. In werkelijkheid is ${p}% voor (de stippellijn).${bias ? ' Voorstanders reageren twee keer zo vaak als tegenstanders.' : ''}`}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`Peilingen van ${n} mensen, gemiddeld ${nl(avg, 0)} procent`}>
          <line x1={x(p)} x2={x(p)} y1={top - 4} y2={base} stroke="var(--blue)" strokeDasharray="4 4" strokeWidth={1.5} />
          {pos.map((o, i) => <circle key={i} cx={o.b * d} cy={base - dy * (o.c + 0.5)} r={d / 2 - 0.5} fill={bias ? 'var(--red)' : 'var(--ink-2)'} opacity={0.85} />)}
          <line x1={left} x2={w - left} y1={base} y2={base} stroke="var(--ink)" strokeWidth={1.5} />
          {[0, 25, 50, 75, 100].map((t) => <text key={t} x={x(t)} y={base + 18} textAnchor="middle">{t}%</text>)}
        </svg>
      </div>
      <div className="readout">
        <span>foutmarge ≈ <b className="bl">±{nl(100 / Math.sqrt(n), 1)}</b> procentpunt</span>
        <span>gemiddeld: <b className={Math.abs(avg - p) > 3 ? 'r' : ''}>{nl(avg, 0)}%</b></span>
      </div>
      {choose && <Seg options={[{ v: 0, label: 'willekeurig gekozen' }, { v: 1, label: 'wie zelf reageert' }]} value={bias ? 1 : 0} onChange={(v) => setBias(v === 1)} />}
      <div className="controls">
        <Slider id="sa-n" label="mensen per peiling" value={k} min={0} max={SIZES.length - 1} step={1} onChange={setK} show={String(n)} />
      </div>
      <div style={{ padding: '6px 4px 0' }}><button className="btn ghost small" onClick={() => setSeed((s) => s + 1)}>Nieuwe peilingen</button></div>
    </Frame>
  );
}

// ---------- onderzoek ----------

/** Een pil die niets doet. Kiezen patiënten zelf, of wordt er geloot? */
export function Trial({ way0 = 'zelf', effect = 0 }: { way0?: 'zelf' | 'loten'; effect?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [way, setWay] = useState(way0);
  const [seed, setSeed] = useState(3);
  const groups = useMemo(() => {
    const rnd = mulberry(seed * 10 + (way === 'zelf' ? 1 : 2));
    const g: { fit: number; ok: boolean }[][] = [[], []];
    for (let i = 0; i < 120; i++) {
      const fit = rnd();
      const pill = way === 'zelf' ? rnd() < fit : rnd() < 0.5;
      const ok = rnd() < 0.25 + 0.55 * fit + (pill ? effect : 0);
      g[pill ? 0 : 1].push({ fit, ok });
    }
    return g;
  }, [seed, way, effect]);
  const half = (w - 12) / 2, cols = 8, cell = Math.min(20, half / cols);
  const maxRows = Math.ceil(Math.max(groups[0].length, groups[1].length) / cols);
  const h = 30 + maxRows * cell + 6;
  const stats = groups.map((g) => ({ ok: g.filter((p) => p.ok).length / Math.max(1, g.length), fit: g.reduce((s, p) => s + p.fit, 0) / Math.max(1, g.length), n: g.length }));
  return (
    <Frame caption="Elk bolletje is een patiënt. Blauw: binnen een week beter. Rood: nog ziek. De pil doet in deze figuur niets.">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`Met pil ${nl(stats[0].ok * 100, 0)} procent beter, zonder ${nl(stats[1].ok * 100, 0)} procent`}>
          {groups.map((g, gi) => (
            <g key={gi}>
              <text x={gi * (half + 12) + 2} y={16} style={{ fontWeight: 700 }}>{gi ? 'zonder pil' : 'met pil'} ({g.length})</text>
              {g.map((p, i) => (
                <circle key={i} cx={gi * (half + 12) + (i % cols) * cell + cell / 2} cy={30 + Math.floor(i / cols) * cell + cell / 2} r={cell * 0.38} fill={p.ok ? 'var(--blue)' : 'var(--red)'} opacity={0.85} />
              ))}
            </g>
          ))}
        </svg>
      </div>
      <div className="readout">
        <span>beter met pil: <b className="bl">{nl(stats[0].ok * 100, 0)}%</b></span>
        <span>zonder: <b className="bl">{nl(stats[1].ok * 100, 0)}%</b></span>
      </div>
      <div className="readout">
        <span>conditie vooraf: <b>{nl(stats[0].fit * 10, 1)}</b> tegen <b>{nl(stats[1].fit * 10, 1)}</b> (op 10)</span>
      </div>
      <Seg options={[{ v: 'zelf' as const, label: 'patiënten kiezen zelf' }, { v: 'loten' as const, label: 'loten' }]} value={way} onChange={setWay} />
      <div style={{ padding: '6px 4px 0' }}><button className="btn ghost small" onClick={() => setSeed((s) => s + 1)}>Nieuwe patiënten</button></div>
    </Frame>
  );
}

/** Veel kleine onderzoeken naar een pil die niets doet: een paar 'vinden' toch iets. */
export function Studies({ k0 = 20, effect = 0 }: { k0?: number; effect?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [k, setK] = useState(k0);
  const [seed, setSeed] = useState(20);
  const res = useMemo(() => {
    const rnd = mulberry(seed * 1000 + 7);
    return Array.from({ length: 40 }, () => effect + gauss(rnd));
  }, [seed, effect]).slice(0, k);
  const rowH = Math.min(12, 240 / k), top = 8, h = top + k * rowH + 30;
  const x = (v: number) => w / 2 + ((w / 2 - 10) * v) / 4.5;
  const hits = res.filter((e) => Math.abs(e) > 1.96).length;
  return (
    <Frame caption="Elke streep is één onderzoek: de punt is de gemeten uitkomst, de streep de foutmarge. Raakt de streep de nul-lijn niet, dan 'vindt' het onderzoek een effect (rood).">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`${hits} van de ${k} onderzoeken vinden een effect`}>
          <line x1={x(0)} x2={x(0)} y1={2} y2={top + k * rowH} stroke="var(--ink-3)" strokeDasharray="4 4" />
          {res.map((e, i) => {
            const hit = Math.abs(e) > 1.96, cy = top + i * rowH + rowH / 2;
            return (
              <g key={i}>
                <line x1={x(e - 1.96)} x2={x(e + 1.96)} y1={cy} y2={cy} stroke={hit ? 'var(--red)' : 'var(--ink-3)'} strokeWidth={Math.max(1.5, rowH / 4)} strokeLinecap="round" />
                <circle cx={x(e)} cy={cy} r={Math.max(2, rowH / 3)} fill={hit ? 'var(--red)' : 'var(--ink-2)'} />
              </g>
            );
          })}
          <text x={8} y={h - 8}>← minder beter</text>
          <text x={w / 2} y={h - 8} textAnchor="middle">0</text>
          <text x={w - 8} y={h - 8} textAnchor="end">meer beter →</text>
        </svg>
      </div>
      <div className="readout">
        <span><b className="r">{hits}</b> van de {k} onderzoeken vinden een effect{effect === 0 ? ', terwijl de pil niets doet' : ''}</span>
      </div>
      <div className="controls">
        <Slider id="st-k" label="aantal onderzoeken" value={k} min={1} max={40} step={1} onChange={setK} show={String(k)} />
      </div>
      <div style={{ padding: '6px 4px 0' }}><button className="btn ghost small" onClick={() => setSeed((s) => s + 1)}>Nieuwe onderzoeken</button></div>
    </Frame>
  );
}
