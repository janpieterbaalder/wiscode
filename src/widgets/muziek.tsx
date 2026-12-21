import { useState } from 'react';
import { Frame, Seg, Slider, useWidth } from './kit';

// Figuren voor de cursus Wiskunde van muziek. Ze kunnen ook klinken (Web Audio).

const nl = (v: number, d = 2) => String(+v.toFixed(d)).replace('.', ',').replace('-', '−');
const NAMES = ['C', 'Cis', 'D', 'Dis', 'E', 'F', 'Fis', 'G', 'Gis', 'A', 'Ais', 'B'];
const C4 = 261.6256;

// ---------- geluid ----------

let ctx: AudioContext | null = null;
function audio(): AudioContext | null {
  try {
    if (!ctx) {
      const C = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!C) return null;
      ctx = new C();
    }
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

/** Speel een of meer tonen tegelijk, zacht in- en uitgeblazen. `harm`: sterkte van de boventonen. */
function play(freqs: number[], { dur = 1.4, at = 0, harm }: { dur?: number; at?: number; harm?: number[] } = {}) {
  const c = audio();
  if (!c) return;
  const t = c.currentTime + 0.03 + at;
  const g = c.createGain();
  g.connect(c.destination);
  const peak = 0.16 / Math.max(1, freqs.length);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(peak, t + 0.03);
  g.gain.setValueAtTime(peak, t + dur - 0.3);
  g.gain.linearRampToValueAtTime(0, t + dur);
  const wave = harm ? c.createPeriodicWave(new Float32Array([0, ...harm.map(() => 0)]), new Float32Array([0, ...harm])) : null;
  for (const f of freqs) {
    const o = c.createOscillator();
    if (wave) o.setPeriodicWave(wave);
    o.frequency.value = f;
    o.connect(g);
    o.start(t);
    o.stop(t + dur + 0.05);
  }
}

/** Een kort tikje (voor ritmes). */
function tick(at: number, f: number, loud = 0.22) {
  const c = audio();
  if (!c) return;
  const t = c.currentTime + 0.05 + at;
  const g = c.createGain();
  g.connect(c.destination);
  g.gain.setValueAtTime(loud, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
  const o = c.createOscillator();
  o.type = 'triangle';
  o.frequency.value = f;
  o.connect(g);
  o.start(t);
  o.stop(t + 0.1);
}

function PlayBar({ buttons }: { buttons: { label: string; onClick: () => void }[] }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '8px 4px 0' }}>
      {buttons.map((b) => <button key={b.label} className="btn ghost" onClick={b.onClick}>▶ {b.label}</button>)}
    </div>
  );
}

const sinePath = (f: (t: number) => number, x0: number, x1: number, yMid: number, amp: number, n = 400) => {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const s = i / n;
    d += `${i ? 'L' : 'M'}${(x0 + (x1 - x0) * s).toFixed(1)},${(yMid - amp * f(s)).toFixed(1)}`;
  }
  return d;
};

// ---------- toon ----------

/** Een trilling: hoe hoger de frequentie, hoe meer golven in 10 milliseconden. */
export function Tone({ f0 = 440 }: { f0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [e, setE] = useState(Math.log2(f0 / 55));
  const f = 55 * 2 ** e;
  const h = 150, mid = 70, left = 8;
  const d = sinePath((s) => Math.sin(2 * Math.PI * f * 0.01 * s), left, w - 8, mid, 50, 600);
  return (
    <Frame caption="Een stukje van 10 milliseconden. Elke golf is één trilling heen en terug.">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`${Math.round(f)} trillingen per seconde`}>
          <line x1={left} x2={w - 8} y1={mid} y2={mid} stroke="var(--line)" />
          <path d={d} fill="none" stroke="var(--blue)" strokeWidth={2} />
          <text x={left} y={h - 6}>0 ms</text>
          <text x={w - 8} y={h - 6} textAnchor="end">10 ms</text>
        </svg>
      </div>
      <div className="readout">
        <span><b className="bl">{Math.round(f)}</b> trillingen per seconde</span>
        <span>één trilling: <b className="r">{nl(1000 / f, 2)}</b> ms</span>
      </div>
      <div className="controls">
        <Slider id="to-f" label="frequentie" value={e} min={0} max={5} step={0.01} onChange={setE} show={`${Math.round(f)} Hz`} />
      </div>
      <PlayBar buttons={[{ label: 'Speel', onClick: () => play([f]) }]} />
    </Frame>
  );
}

// ---------- snaar ----------

const FRACS: [number, string][] = [[1, '1'], [3 / 4, '3/4'], [2 / 3, '2/3'], [1 / 2, '1/2'], [1 / 3, '1/3'], [1 / 4, '1/4']];

/** Een snaar die je korter maakt: de toon gaat omhoog. */
export function StringLen({ base = 220 }: { base?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [L, setL] = useState(1);
  const f = base / L;
  const h = 130, mid = 64, x0 = 14, full = w - 28, x1 = x0 + full * L;
  const frac = FRACS.find(([v]) => Math.abs(v - L) < 0.005)?.[1];
  const amp = 26 * Math.min(1, L + 0.2);
  return (
    <Frame caption={`De hele snaar klinkt op ${base} Hz. Een vinger (rood) maakt het trillende deel korter.`}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`Snaar ${frac ?? nl(L)} lang, ${Math.round(f)} Hz`}>
          <line x1={x0} x2={w - 14} y1={mid} y2={mid} stroke="var(--ink-3)" strokeWidth={1.5} />
          <path d={sinePath((s) => Math.sin(Math.PI * s), x0, x1, mid, amp, 60)} fill="none" stroke="var(--blue)" strokeWidth={2} />
          <path d={sinePath((s) => -Math.sin(Math.PI * s), x0, x1, mid, amp, 60)} fill="none" stroke="var(--blue)" strokeWidth={2} opacity={0.4} />
          <rect x={x0 - 6} y={mid - 30} width={6} height={60} fill="var(--ink-2)" />
          <rect x={w - 14} y={mid - 30} width={6} height={60} fill="var(--ink-2)" />
          {L < 1 && <circle cx={x1} cy={mid} r={8} fill="var(--red)" />}
          <text x={x0} y={h - 8}>{L === 1 ? 'de hele snaar trilt' : `trillend deel: ${frac ?? nl(L)} van de snaar`}</text>
        </svg>
      </div>
      <div className="readout">
        <span>toon: <b className="bl">{Math.round(f)}</b> Hz</span>
        <span>{nl(f / base, 2)} keer zo hoog</span>
      </div>
      <Seg options={FRACS.map(([v, l]) => ({ v, label: l }))} value={FRACS.find(([v]) => Math.abs(v - L) < 0.005)?.[0] ?? -1} onChange={setL} />
      <div className="controls">
        <Slider id="sn-l" label="lengte" value={L} min={0.25} max={1} step={0.01} onChange={setL} show={frac ?? nl(L)} />
      </div>
      <PlayBar buttons={[{ label: 'Speel', onClick: () => play([f]) }, { label: 'Samen met de hele snaar', onClick: () => play([base, f], { dur: 2 }) }]} />
    </Frame>
  );
}

// ---------- intervallen ----------

const INTERVALS: { r: [number, number]; name: string }[] = [
  { r: [2, 1], name: 'octaaf' },
  { r: [3, 2], name: 'kwint' },
  { r: [4, 3], name: 'kwart' },
  { r: [5, 4], name: 'grote terts' },
  { r: [45, 32], name: 'tritonus' },
];

/** Twee tonen en hun som: bij een eenvoudige verhouding herhaalt het patroon zich snel. */
export function Interval({ ratio0 = '3:2', base = 220 }: { ratio0?: string; base?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [key, setKey] = useState(ratio0);
  const it = INTERVALS.find((i) => i.r.join(':') === key) ?? INTERVALS[1];
  const [p, q] = it.r;
  const periods = 8;
  const h = 210, left = 8, right = w - 8;
  const lo = (s: number) => Math.sin(2 * Math.PI * periods * s);
  const hi = (s: number) => Math.sin((2 * Math.PI * periods * p * s) / q);
  const marks = q <= periods ? Array.from({ length: Math.floor(periods / q) + 1 }, (_, i) => left + ((right - left) * i * q) / periods) : [left];
  return (
    <Frame caption={`Blauw: de lage toon (${base} Hz). Rood: de hoge toon. Zwart: wat je samen hoort. De stippellijnen tonen waar het patroon opnieuw begint.`}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`${it.name}, verhouding ${p} : ${q}`}>
          {marks.map((x, i) => <line key={i} x1={x} x2={x} y1={4} y2={h - 4} stroke="var(--ink-3)" strokeDasharray="3 4" />)}
          <path d={sinePath(lo, left, right, 34, 22, 500)} fill="none" stroke="var(--blue)" strokeWidth={1.8} />
          <path d={sinePath(hi, left, right, 86, 22, 700)} fill="none" stroke="var(--red)" strokeWidth={1.8} />
          <path d={sinePath((s) => (lo(s) + hi(s)) / 2, left, right, 158, 40, 800)} fill="none" stroke="var(--ink)" strokeWidth={2} />
        </svg>
      </div>
      <div className="readout">
        <span>{it.name}: <b className="r">{p} : {q}</b></span>
        <span>{q <= periods ? <>herhaalt na <b className="bl">{q}</b> {q === 1 ? 'trilling' : 'trillingen'} van de lage toon</> : <>herhaalt pas na <b className="bl">{q}</b> trillingen</>}</span>
      </div>
      <Seg options={INTERVALS.map((i) => ({ v: i.r.join(':'), label: i.r.join(':') }))} value={key} onChange={setKey} />
      <PlayBar buttons={[{ label: 'Samen', onClick: () => play([base, (base * p) / q], { dur: 2 }) }, { label: 'Na elkaar', onClick: () => { play([base], { dur: 0.8 }); play([(base * p) / q], { dur: 0.8, at: 0.85 }); } }]} />
    </Frame>
  );
}

// ---------- kwintencirkel ----------

/** Stapel kwinten: na twaalf stappen ben je bijna, maar net niet, terug. */
export function Fifths({ k0 = 0 }: { k0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [k, setK] = useState(k0);
  const size = Math.min(w, 300), R = size / 2 - 34, cx = w / 2, cy = size / 2;
  const pos = (i: number, r = R) => [cx + r * Math.sin((i * Math.PI) / 6), cy - r * Math.cos((i * Math.PI) / 6)];
  const ratio = 1.5 ** k;
  const oct = Math.floor(Math.log2(ratio));
  const folded = ratio / 2 ** oct;
  const semis = (7 * k) % 12;
  const cents = 1200 * Math.log2(folded);
  const diff = cents - semis * 100;
  const path = Array.from({ length: k + 1 }, (_, j) => pos((7 * j) % 12, R - 6 - j * 1.2));
  const d = path.map(([x, y], j) => `${j ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join('');
  const nameOf = (j: number) => {
    const s = (7 * j) % 12;
    return j >= 11 && s <= 5 ? (s === 5 ? 'Eis' : 'Bis') : NAMES[s];
  };
  return (
    <Frame caption="De twaalf tonen van een octaaf in een cirkel. Elke stap is een zuivere kwint omhoog (keer 3/2), daarna terug in hetzelfde octaaf.">
      <div ref={ref}>
        <svg className="fig" width={w} height={size} role="img" aria-label={`${k} kwinten: ${nameOf(k)}, ${nl(diff, 1)} cent naast de piano`}>
          <circle cx={cx} cy={cy} r={R} fill="none" stroke="var(--line)" />
          {NAMES.map((n, i) => {
            const [x, y] = pos(i, R + 20);
            return <text key={n} x={x} y={y + 5} textAnchor="middle" style={{ fontWeight: 700, fill: i === semis ? 'var(--red)' : 'var(--ink-2)' }}>{n}</text>;
          })}
          <path d={d} fill="none" stroke="var(--blue)" strokeWidth={1.8} />
          {path.map(([x, y], j) => <circle key={j} cx={x} cy={y} r={j === k ? 6 : 3.5} fill={j === k ? 'var(--red)' : 'var(--blue)'} />)}
        </svg>
      </div>
      <div className="readout">
        <span>{k} {k === 1 ? 'kwint' : 'kwinten'}: (3/2)<sup>{k}</sup> = <b>{nl(ratio, 3)}</b></span>
        <span>op <b className="r">{nameOf(k)}</b>, <b className={Math.abs(diff) > 10 ? 'r' : 'bl'}>{diff >= 0 ? '+' : ''}{nl(diff, 1)}</b> cent naast de piano</span>
      </div>
      <div className="controls">
        <Slider id="fi-k" label="aantal kwinten" value={k} min={0} max={12} step={1} onChange={setK} show={String(k)} />
      </div>
      <PlayBar buttons={[{ label: 'Samen met C', onClick: () => play([C4, C4 * folded], { dur: 2.5 }) }]} />
    </Frame>
  );
}

// ---------- toetsenbord ----------

const JUST = [1, 16 / 15, 9 / 8, 6 / 5, 5 / 4, 4 / 3, 45 / 32, 3 / 2, 8 / 5, 5 / 3, 9 / 5, 15 / 8];
const JUST_TXT = ['1', '16/15', '9/8', '6/5', '5/4', '4/3', '45/32', '3/2', '8/5', '5/3', '9/5', '15/8'];

/** Eén octaaf van C tot B, gelijkzwevend of rein gestemd. */
export function Keyboard({ tuning0 = 'gelijk' }: { tuning0?: 'gelijk' | 'rein' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [tuning, setTuning] = useState(tuning0);
  const [last, setLast] = useState<number | null>(null);
  const freq = (n: number) => C4 * (tuning === 'gelijk' ? 2 ** (n / 12) : JUST[n]);
  const whites = [0, 2, 4, 5, 7, 9, 11], blacks = [1, 3, 6, 8, 10];
  const ww = Math.min(60, (w - 4) / 7), x0 = (w - 7 * ww) / 2, h = 150, bh = 92, bw = ww * 0.62;
  const bx = (n: number) => x0 + ww * (whites.filter((x) => x < n).length) - bw / 2;
  const hit = (n: number) => { setLast(n); play([freq(n)], { dur: 1 }); };
  const et = last === null ? 0 : 100 * last, jc = last === null ? 0 : 1200 * Math.log2(JUST[last]);
  return (
    <Frame caption="Tik op een toets. Bij gelijkzwevend is elke stap keer 2^(1/12); bij rein gestemd heeft elke toon een eenvoudige breuk ten opzichte van C.">
      <div ref={ref}>
        <svg className="fig" width={w} height={h + 4} role="img" aria-label="Toetsenbord van C tot B">
          {whites.map((n, i) => (
            <rect key={n} x={x0 + i * ww + 1} y={2} width={ww - 2} height={h} rx={4} fill={last === n ? 'var(--blue-fill)' : 'var(--key-white)'} stroke="var(--key-black)" onClick={() => hit(n)} role="button" aria-label={NAMES[n]} style={{ cursor: 'pointer' }} />
          ))}
          {whites.map((n, i) => <text key={'t' + n} x={x0 + i * ww + ww / 2} y={h - 10} textAnchor="middle" style={{ pointerEvents: 'none', fontWeight: 700, fill: 'var(--key-black)' }}>{NAMES[n]}</text>)}
          {blacks.map((n) => (
            <rect key={n} x={bx(n)} y={2} width={bw} height={bh} rx={3} fill={last === n ? 'var(--blue)' : 'var(--key-black)'} onClick={() => hit(n)} role="button" aria-label={NAMES[n]} style={{ cursor: 'pointer' }} />
          ))}
        </svg>
      </div>
      <div className="readout">
        {last === null ? <span>Tik op een toets.</span> : <>
          <span><b className="r">{NAMES[last]}</b>: <b>{nl(freq(last), 1)}</b> Hz</span>
          <span>{tuning === 'gelijk' ? <>keer 2<sup>{last}/12</sup> = {nl(2 ** (last / 12), 4)}</> : <>keer {JUST_TXT[last]}</>}</span>
          <span>rein {jc - et >= 0 ? '+' : ''}{nl(jc - et, 1)} cent t.o.v. gelijkzwevend</span>
        </>}
      </div>
      <Seg options={[{ v: 'gelijk' as const, label: 'gelijkzwevend' }, { v: 'rein' as const, label: 'rein' }]} value={tuning} onChange={setTuning} />
      <PlayBar buttons={[{ label: 'Akkoord C–E–G', onClick: () => play([freq(0), freq(4), freq(7)], { dur: 2.5 }) }]} />
    </Frame>
  );
}

// ---------- klankkleur ----------

const SHAPES = {
  zaagtand: (n: number) => 1 / n,
  blokgolf: (n: number) => (n % 2 ? 1 / n : 0),
  zacht: (n: number) => 0.5 ** (n - 1),
} as const;

/** Bouw een golfvorm op uit boventonen, en hoor het verschil. */
export function Timbre({ shape0 = 'zaagtand', n0 = 1 }: { shape0?: keyof typeof SHAPES; n0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [shape, setShape] = useState<keyof typeof SHAPES>(shape0);
  const [n, setN] = useState(n0);
  const amps = Array.from({ length: 16 }, (_, i) => (i < n ? SHAPES[shape](i + 1) : 0));
  const raw = (s: number) => amps.reduce((acc, a, i) => acc + a * Math.sin(2 * Math.PI * (i + 1) * 2 * s), 0);
  let peak = 0;
  for (let i = 0; i <= 400; i++) peak = Math.max(peak, Math.abs(raw(i / 400)));
  const sum = (s: number) => raw(s) / (peak || 1);
  const h = 230, left = 8, right = w - 8, barTop = 140, barH = 70;
  const bw = (right - left) / 16;
  return (
    <Frame caption="Boven: twee trillingen van de golfvorm. Onder: hoe sterk elke boventoon is (1 is de grondtoon, 2 de eerste boventoon, enzovoort).">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`${shape} met ${n} boventonen`}>
          <line x1={left} x2={right} y1={64} y2={64} stroke="var(--line)" />
          <path d={sinePath(sum, left, right, 64, 50, 800)} fill="none" stroke="var(--blue)" strokeWidth={2} />
          {amps.map((a, i) => (
            <g key={i}>
              <rect x={left + i * bw + 2} y={barTop + barH * (1 - a)} width={bw - 4} height={barH * a} fill={a ? 'var(--red)' : 'var(--line)'} />
              {(i < 9 || i % 2 === 1) && <text x={left + i * bw + bw / 2} y={h - 4} textAnchor="middle" style={{ fontSize: 11 }}>{i + 1}</text>}
            </g>
          ))}
        </svg>
      </div>
      <div className="readout"><span><b className="r">{amps.filter((a) => a > 0).length}</b> tonen samen, op 1×, 2×, 3×, … de grondtoon</span></div>
      <Seg options={[{ v: 'zaagtand' as const, label: 'zaagtand' }, { v: 'blokgolf' as const, label: 'blokgolf' }, { v: 'zacht' as const, label: 'zacht' }]} value={shape} onChange={setShape} />
      <div className="controls">
        <Slider id="tb-n" label="aantal tonen" value={n} min={1} max={16} step={1} onChange={setN} show={String(n)} />
      </div>
      <PlayBar buttons={[{ label: 'Speel', onClick: () => play([220], { dur: 1.6, harm: amps }) }]} />
    </Frame>
  );
}

// ---------- ritme ----------

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

/** Polyritme (a tegen b) of k slagen zo gelijk mogelijk verdeeld over n tellen. */
export function Rhythm({ mode0 = 'poly', a0 = 3, b0 = 2, k0 = 3, n0 = 8 }: { mode0?: 'poly' | 'verdeeld'; a0?: number; b0?: number; k0?: number; n0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [mode, setMode] = useState(mode0);
  const [a, setA] = useState(a0);
  const [b, setB] = useState(b0);
  const [k, setK] = useState(k0);
  const [n, setN] = useState(n0);
  const lcm = (a * b) / gcd(a, b);
  const rows: { label: string; hits: boolean[]; color: string }[] = mode === 'poly'
    ? [
      { label: `${a}`, hits: Array.from({ length: lcm }, (_, i) => i % (lcm / a) === 0), color: 'var(--red)' },
      { label: `${b}`, hits: Array.from({ length: lcm }, (_, i) => i % (lcm / b) === 0), color: 'var(--blue)' },
    ]
    : [{ label: `${Math.min(k, n)}/${n}`, hits: Array.from({ length: n }, (_, i) => Math.floor((i * Math.min(k, n)) / n) !== Math.floor(((i - 1) * Math.min(k, n)) / n)), color: 'var(--red)' }];
  const cells = rows[0].hits.length;
  const left = 36, cw = Math.min(44, (w - left - 6) / cells), rh = Math.min(40, cw + 8);
  const h = rows.length * (rh + 8) + 8;
  const loop = () => {
    const bar = 2;
    for (let rep = 0; rep < 2; rep++) {
      rows.forEach((r, ri) => r.hits.forEach((on, i) => { if (on) tick(rep * bar + (i * bar) / cells, ri ? 660 : 1100); }));
      if (mode === 'verdeeld') for (let i = 0; i < cells; i++) tick(rep * bar + (i * bar) / cells, 400, 0.05);
    }
  };
  return (
    <Frame caption={mode === 'poly' ? 'Elk vakje is een even lang stukje tijd. De bovenste rij slaat ' + a + ' keer, de onderste ' + b + ' keer in dezelfde tijd. Groen: allebei tegelijk.' : 'De slagen staan zo gelijk mogelijk verdeeld over de tellen.'}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={mode === 'poly' ? `${a} tegen ${b}, raster van ${lcm}` : `${k} slagen over ${n} tellen`}>
          {rows.map((r, ri) => (
            <g key={ri}>
              <text x={4} y={8 + ri * (rh + 8) + rh / 2 + 5} style={{ fontWeight: 700, fill: r.color }}>{r.label}</text>
              {r.hits.map((on, i) => {
                const both = mode === 'poly' && rows[0].hits[i] && rows[1].hits[i];
                return <rect key={i} x={left + i * cw + 1.5} y={8 + ri * (rh + 8)} width={cw - 3} height={rh} rx={4} fill={on ? (both ? 'var(--ok)' : r.color) : 'var(--paper-3)'} opacity={on ? 0.9 : 1} />;
              })}
            </g>
          ))}
        </svg>
      </div>
      <div className="readout">
        {mode === 'poly'
          ? <span>raster: <b className="r">{lcm}</b> vakjes (het kleinste gemene veelvoud van {a} en {b}); samen op <b>{gcd(a, b)}</b> {gcd(a, b) === 1 ? 'plek' : 'plekken'}</span>
          : <span>patroon: <b className="r">{rows[0].hits.map((x) => (x ? 'x' : '·')).join(' ')}</b></span>}
      </div>
      <Seg options={[{ v: 'poly' as const, label: 'twee ritmes' }, { v: 'verdeeld' as const, label: 'verdeeld' }]} value={mode} onChange={setMode} />
      <div className="controls">
        {mode === 'poly' ? <>
          <Slider id="rh-a" label="bovenste rij" value={a} min={1} max={8} step={1} onChange={setA} show={`${a} slagen`} />
          <Slider id="rh-b" label="onderste rij" value={b} min={1} max={8} step={1} onChange={setB} show={`${b} slagen`} />
        </> : <>
          <Slider id="rh-k" label="slagen" value={k} min={1} max={n} step={1} onChange={setK} show={String(Math.min(k, n))} />
          <Slider id="rh-n" label="tellen" value={n} min={2} max={16} step={1} onChange={(v) => { setN(v); if (k > v) setK(v); }} show={String(n)} />
        </>}
      </div>
      <PlayBar buttons={[{ label: 'Speel twee keer', onClick: loop }]} />
    </Frame>
  );
}
