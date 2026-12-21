import { useMemo, useRef, useState } from 'react';
import { Frame, Seg, Slider, reduceMotion, scale, useDrag, useInterval, useWidth } from './kit';

// Figuren voor de cursus Topologie.

type P2 = [number, number];
type P3 = [number, number, number];

// ---------- letters ----------

const LETTER_PATHS: Record<string, string> = {
  A: 'M6 52 L20 4 L34 52 M11 35 H29',
  B: 'M8 4 V52 M8 4 H21 Q32 4 32 15 Q32 27 21 27 H8 M21 27 Q34 27 34 39 Q34 52 21 52 H8',
  C: 'M33 12 Q28 4 20 4 Q6 4 6 28 Q6 52 20 52 Q28 52 33 44',
  D: 'M8 4 V52 H18 Q34 52 34 28 Q34 4 18 4 Z',
  E: 'M32 4 H8 V52 H32 M8 28 H26',
  F: 'M32 4 H8 V52 M8 28 H26',
  G: 'M33 12 Q28 4 20 4 Q6 4 6 28 Q6 52 20 52 Q33 52 33 32 H22',
  H: 'M8 4 V52 M32 4 V52 M8 28 H32',
  I: 'M20 4 V52',
  J: 'M28 4 V38 Q28 52 17 52 Q8 52 8 42',
  K: 'M8 4 V52 M32 4 L8 30 L32 52',
  L: 'M8 4 V52 H32',
  M: 'M6 52 V4 L20 32 L34 4 V52',
  N: 'M8 52 V4 L32 52 V4',
  O: 'M20 4 Q34 4 34 28 Q34 52 20 52 Q6 52 6 28 Q6 4 20 4 Z',
  P: 'M8 52 V4 H21 Q33 4 33 16 Q33 28 21 28 H8',
  Q: 'M20 4 Q34 4 34 28 Q34 52 20 52 Q6 52 6 28 Q6 4 20 4 Z M30.5 46 L37 54',
  R: 'M8 52 V4 H21 Q33 4 33 16 Q33 28 21 28 H8 M20 28 L33 52',
  S: 'M32 11 Q28 4 20 4 Q8 4 8 15 Q8 26 20 28 Q32 30 32 41 Q32 52 20 52 Q11 52 7 45',
  T: 'M5 4 H35 M20 4 V52',
  U: 'M8 4 V38 Q8 52 20 52 Q32 52 32 38 V4',
  V: 'M6 4 L20 52 L34 4',
  W: 'M4 4 L12 52 L20 18 L28 52 L36 4',
  X: 'M7 4 L33 52 M33 4 L7 52',
  Y: 'M6 4 L20 27 L34 4 M20 27 V52',
  Z: 'M7 4 H33 L7 52 H33',
};
const LETTER_CLASSES: { letters: string; text: string }[] = [
  { letters: 'CGIJLMNSUVWZ', text: 'een stuk touw: geen gat, twee uiteinden' },
  { letters: 'DO', text: 'een ring: één gat, geen uiteinden' },
  { letters: 'PQ', text: 'een ring met één staart' },
  { letters: 'AR', text: 'een ring met twee staarten' },
  { letters: 'B', text: 'twee gaten' },
  { letters: 'EFTY', text: 'drie armen uit één punt' },
  { letters: 'KX', text: 'vier armen uit één punt' },
  { letters: 'H', text: 'twee splitsingen van drie' },
];
const classOf = (l: string) => LETTER_CLASSES.findIndex((c) => c.letters.includes(l));

function Glyph({ l, hot, dim }: { l: string; hot: boolean; dim: boolean }) {
  return (
    <svg viewBox="0 0 40 56" width={26} height={36} aria-hidden="true">
      <path d={LETTER_PATHS[l]} fill="none" stroke={hot ? 'var(--red)' : dim ? 'var(--ink-3)' : 'var(--ink)'} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Hoofdletters als buigzaam draad: welke letters kun je in elkaar vervormen? */
export function Letters() {
  const [sel, setSel] = useState('O');
  const [grouped, setGrouped] = useState(false);
  const c = classOf(sel);
  const btn = (l: string) => (
    <button key={l} onClick={() => setSel(l)} aria-pressed={l === sel} aria-label={`Letter ${l}`} style={{ minWidth: 44, minHeight: 48, padding: 2, display: 'grid', placeItems: 'center', borderRadius: 10, border: 'none', background: classOf(l) === c ? 'var(--red-fill)' : 'var(--paper)', boxShadow: l === sel ? 'inset 0 0 0 2px var(--red)' : 'inset 0 0 0 1px var(--line)', cursor: 'pointer' }}>
      <Glyph l={l} hot={classOf(l) === c} dim={false} />
    </button>
  );
  return (
    <Frame caption="Denk je elke letter als een buigzaam draadje. Tik op een letter: de letters met dezelfde kleur kun je erin vervormen zonder te knippen of te plakken.">
      {grouped ? (
        <div style={{ display: 'grid', gap: 6, padding: 4 }}>
          {LETTER_CLASSES.map((g, i) => (
            <div key={i} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 4 }}>
              {Array.from(g.letters).map(btn)}
              <span style={{ fontSize: 13, color: 'var(--ink-2)', marginLeft: 4 }}>{g.text}</span>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(44px, 1fr))', gap: 4, padding: 4 }}>
          {Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ').map(btn)}
        </div>
      )}
      <div className="readout" aria-live="polite">
        <span><b>{sel}</b>: {LETTER_CLASSES[c].text}</span>
        <span>zelfde vorm: <b className="r">{LETTER_CLASSES[c].letters.split('').join(' ')}</b></span>
      </div>
      <div className="seg"><button aria-pressed={grouped} onClick={() => setGrouped((g) => !g)}>{grouped ? 'Alfabet' : 'Alle groepen'}</button></div>
    </Frame>
  );
}

// ---------- vervormen ----------

const MORPH: Record<string, { label: string; r: (t: number) => number }> = {
  vierkant: { label: 'Vierkant', r: (t) => 0.92 / Math.max(Math.abs(Math.cos(t)), Math.abs(Math.sin(t))) },
  ster: { label: 'Ster', r: (t) => 1 + 0.42 * Math.cos(5 * t) },
  vlek: { label: 'Vlek', r: (t) => 1 + 0.25 * Math.sin(2 * t) + 0.18 * Math.cos(3 * t + 1) + 0.1 * Math.sin(5 * t) },
};

/** Een cirkel van rubber vervormen: alle afstanden veranderen, maar buren blijven buren. */
export function Morph() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [shape, setShape] = useState('vierkant');
  const [t, setT] = useState(0);
  const size = Math.min(w, 300);
  const S = scale([-1.6, 1.6], [0, size]);
  const R = (th: number) => (1 - t) + t * MORPH[shape].r(th);
  const map = (x: number, y: number): P2 => { const rho = Math.hypot(x, y), th = Math.atan2(y, x); return [rho * R(th) * Math.cos(th), rho * R(th) * Math.sin(th)]; };
  const poly = (pts: P2[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${S(x).toFixed(1)} ${S(-y).toFixed(1)}`).join('');
  const lines: string[] = [];
  for (let k = -4; k <= 4; k++) {
    const c = k / 5;
    const half = Math.sqrt(1 - c * c);
    const a: P2[] = [], b: P2[] = [];
    for (let i = 0; i <= 40; i++) { const s = -half + (2 * half * i) / 40; a.push(map(c, s)); b.push(map(s, c)); }
    lines.push(poly(a), poly(b));
  }
  const rim = poly(Array.from({ length: 241 }, (_, i) => { const th = (2 * Math.PI * i) / 240; return map(Math.cos(th), Math.sin(th)); }));
  const dot = map(0.5, 0.35), dot2 = map(0.62, 0.42);
  return (
    <Frame caption="Een schijf van rubber met een raster erop. Schuif om hem uit te rekken. De lijnen worden krom en ongelijk lang, maar wat naast elkaar lag, ligt nog steeds naast elkaar.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={size} height={size} role="img" aria-label="Vervormde schijf">
          {lines.map((d, i) => <path key={i} d={d} fill="none" stroke="var(--blue)" strokeWidth={1} opacity={0.6} />)}
          <path d={rim} fill="none" stroke="var(--ink)" strokeWidth={3} />
          <circle cx={S(dot[0])} cy={S(-dot[1])} r={5} fill="var(--red)" />
          <circle cx={S(dot2[0])} cy={S(-dot2[1])} r={5} fill="var(--red)" />
        </svg>
      </div>
      <div className="controls"><Slider id="morph-t" label="uitrekken" value={t} min={0} max={1} step={0.01} onChange={setT} show={`${Math.round(t * 100)} %`} /></div>
      <Seg options={Object.entries(MORPH).map(([v, o]) => ({ v, label: o.label }))} value={shape} onChange={setShape} />
    </Frame>
  );
}

// ---------- Euler ----------

const PHI = (1 + Math.sqrt(5)) / 2;
type Solid = { label: string; v: P3[]; f: number; e?: [number, number][] };
const cyc = <T,>(a: T[]): T[][] => a.map((_, i) => [a[i], a[(i + 1) % a.length]]);
const SOLIDS: Record<string, Solid> = {
  tetra: { label: 'Viervlak', v: [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]], f: 4 },
  kubus: { label: 'Kubus', v: [-1, 1].flatMap((x) => [-1, 1].flatMap((y) => [-1, 1].map((z) => [x, y, z] as P3))), f: 6 },
  octa: { label: 'Achtvlak', v: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], f: 8 },
  dodeca: {
    label: 'Twaalfvlak',
    v: [
      ...[-1, 1].flatMap((x) => [-1, 1].flatMap((y) => [-1, 1].map((z) => [x, y, z] as P3))),
      ...[-1, 1].flatMap((a) => [-1, 1].flatMap((b) => [[0, a / PHI, b * PHI], [a / PHI, b * PHI, 0], [a * PHI, 0, b / PHI]] as P3[])),
    ],
    f: 12,
  },
  icosa: { label: 'Twintigvlak', v: [-1, 1].flatMap((a) => [-1, 1].flatMap((b) => [[0, a, b * PHI], [a, b * PHI, 0], [a * PHI, 0, b]] as P3[])), f: 20 },
  prisma: { label: 'Prisma', v: [0, 1, 2].flatMap((k) => [-0.5, 0.5].map((z) => [Math.cos((2 * Math.PI * k) / 3) / Math.sqrt(3), Math.sin((2 * Math.PI * k) / 3) / Math.sqrt(3), z] as P3)), f: 5 },
  lijst: {
    label: 'Lijst',
    v: [2, 1].flatMap((s) => [0.4, -0.4].flatMap((z) => [[s, s, z], [-s, s, z], [-s, -s, z], [s, -s, z]] as P3[])),
    f: 16,
    e: [
      ...[0, 4, 8, 12].flatMap((o) => cyc([o, o + 1, o + 2, o + 3]) as [number, number][]),
      ...[0, 1, 2, 3].flatMap((i) => [[i, i + 4], [i + 8, i + 12], [i, i + 8], [i + 4, i + 12]] as [number, number][]),
    ],
  },
};
function solidEdges(s: Solid): [number, number][] {
  if (s.e) return s.e;
  const d = (a: P3, b: P3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  let min = Infinity;
  for (let i = 0; i < s.v.length; i++) for (let j = i + 1; j < s.v.length; j++) min = Math.min(min, d(s.v[i], s.v[j]));
  const out: [number, number][] = [];
  for (let i = 0; i < s.v.length; i++) for (let j = i + 1; j < s.v.length; j++) if (d(s.v[i], s.v[j]) < min * 1.01) out.push([i, j]);
  return out;
}

const HOUSE: P2[] = [[0, 0], [1, 0], [1, 1], [0, 1], [0.5, 1.65], [1.75, 0.3]];
const HOUSE_STEPS: { add?: number; e?: [number, number]; text: string }[] = [
  { add: 0, text: 'Begin met één punt. Er is één gebied: het hele papier.' },
  { add: 1, e: [0, 1], text: 'Nieuw punt met een lijn ernaartoe: H en R worden allebei 1 groter.' },
  { add: 2, e: [1, 2], text: 'Weer een nieuw punt met een lijn: H en R allebei 1 erbij.' },
  { add: 3, e: [2, 3], text: 'Nog een nieuw punt met een lijn.' },
  { e: [3, 0], text: 'Een lijn tussen twee punten die er al zijn: hij snijdt een gebied in tweeën. R en V worden 1 groter.' },
  { add: 4, e: [3, 4], text: 'Nieuw punt (de nok) met een lijn.' },
  { e: [4, 2], text: 'Lijn tussen bestaande punten: het dak is een nieuw gebied.' },
  { e: [0, 2], text: 'Een diagonaal: weer een gebied in tweeën.' },
  { add: 5, e: [1, 5], text: 'Een losse tak naar een nieuw punt: geen nieuw gebied.' },
];

/** H − R + V voor veelvlakken, en een tekening die stap voor stap groeit. */
export function Euler({ mode0 = 'veelvlak' }: { mode0?: 'veelvlak' | 'tekening' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [mode, setMode] = useState(mode0);
  const [solid, setSolid] = useState('kubus');
  const [ang, setAng] = useState(30);
  const [spin, setSpin] = useState(!reduceMotion());
  const [k, setK] = useState(0);
  useInterval(() => setAng((a) => (a + 1.2) % 360), mode === 'veelvlak' && spin ? 40 : null);
  const size = Math.min(w, 320);
  if (mode === 'tekening') {
    const st = HOUSE_STEPS.slice(0, k + 1);
    const pts = st.filter((s) => s.add !== undefined).map((s) => s.add!);
    const edges = st.filter((s) => s.e).map((s) => s.e!);
    const regions = 1 + edges.length - pts.length + 1;
    const sx = scale([-0.3, 2.05], [10, size - 10]), sy = scale([-0.25, 1.9], [size * 0.8 - 10, 10]);
    const last = HOUSE_STEPS[k];
    return (
      <Frame caption="H: hoekpunten, R: lijnen (ribben), V: gebieden (vlakken), het gebied buiten de tekening telt mee. Bouw de tekening stap voor stap op.">
        <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
          <svg className="fig" width={size} height={size * 0.8} role="img" aria-label="Tekening die groeit">
            {k >= 6 && <path d={`M${sx(0)} ${sy(1)} L${sx(0.5)} ${sy(1.65)} L${sx(1)} ${sy(1)} Z`} fill="var(--red-fill)" />}
            {edges.map(([a, b], i) => <line key={i} x1={sx(HOUSE[a][0])} y1={sy(HOUSE[a][1])} x2={sx(HOUSE[b][0])} y2={sy(HOUSE[b][1])} stroke={i === edges.length - 1 && last.e ? 'var(--red)' : 'var(--ink)'} strokeWidth={3} />)}
            {pts.map((p) => <circle key={p} cx={sx(HOUSE[p][0])} cy={sy(HOUSE[p][1])} r={7} fill={last.add === p ? 'var(--red)' : 'var(--blue)'} stroke="var(--paper)" strokeWidth={2} />)}
          </svg>
        </div>
        <div className="readout" style={{ display: 'grid', gap: 4 }} aria-live="polite">
          <span>{last.text}</span>
          <span>H = <b>{pts.length}</b> · R = <b>{edges.length}</b> · V = <b>{regions}</b> · H − R + V = <b className="r">{pts.length - edges.length + regions}</b></span>
        </div>
        <div className="seg">
          <button onClick={() => setK((v) => Math.min(v + 1, HOUSE_STEPS.length - 1))} disabled={k >= HOUSE_STEPS.length - 1}>Volgende stap</button>
          <button onClick={() => setK(0)}>Opnieuw</button>
        </div>
        <Seg options={[{ v: 'veelvlak', label: 'Veelvlakken' }, { v: 'tekening', label: 'Tekening' }]} value={mode} onChange={setMode} />
      </Frame>
    );
  }
  const S = SOLIDS[solid];
  const E = solidEdges(S);
  const a = (ang * Math.PI) / 180, b = 0.5;
  const sc = Math.max(...S.v.map((p) => Math.hypot(...p)));
  const proj = S.v.map(([x, y, z]) => {
    const X = x * Math.cos(a) + y * Math.sin(a), Y = -x * Math.sin(a) + y * Math.cos(a);
    const Y2 = Y * Math.cos(b) - z * Math.sin(b), Z2 = Y * Math.sin(b) + z * Math.cos(b);
    return [size / 2 + (X / sc) * size * 0.4, size / 2 - (Z2 / sc) * size * 0.4, Y2 / sc] as P3;
  });
  const V = S.v.length, R = E.length, F = S.f;
  return (
    <Frame caption="Tel de hoekpunten (H), ribben (R) en vlakken (V). Bij elk veelvlak zonder gat komt H − R + V op hetzelfde uit.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={size} height={size} role="img" aria-label={`${S.label} als draadmodel`}>
          {E.map(([i, j], n) => {
            const back = (proj[i][2] + proj[j][2]) / 2 > 0.05;
            return <line key={n} x1={proj[i][0]} y1={proj[i][1]} x2={proj[j][0]} y2={proj[j][1]} stroke={back ? 'var(--ink-3)' : 'var(--blue)'} strokeWidth={back ? 1.5 : 3} strokeDasharray={back ? '4 4' : undefined} />;
          })}
          {proj.map(([x, y, d], i) => <circle key={i} cx={x} cy={y} r={d > 0.05 ? 3 : 5} fill={d > 0.05 ? 'var(--ink-3)' : 'var(--red)'} />)}
        </svg>
      </div>
      <div className="readout">
        <span>H = <b>{V}</b></span><span>R = <b>{R}</b></span><span>V = <b>{F}</b></span>
        <span>H − R + V = <b className="r">{V - R + F}</b></span>
      </div>
      <Seg options={Object.entries(SOLIDS).map(([v, o]) => ({ v, label: o.label }))} value={solid} onChange={setSolid} />
      <div className="seg"><button aria-pressed={spin} onClick={() => setSpin((s) => !s)}>{spin ? 'Stop draaien' : 'Draaien'}</button></div>
      <Seg options={[{ v: 'veelvlak', label: 'Veelvlakken' }, { v: 'tekening', label: 'Tekening' }]} value={mode} onChange={setMode} />
    </Frame>
  );
}

// ---------- Möbiusband ----------

const BAND_N = 120, BAND_W = 0.42;
function bandPoint(u: number, v: number, k: number): P3 {
  const phi = Math.PI / 2 + (k * u) / 2;
  const r = 1 + v * Math.cos(phi);
  return [r * Math.cos(u), r * Math.sin(u), v * Math.sin(phi)];
}

/** Een papieren band met nul, één of twee halve slagen: verven en doorknippen. */
export function Band({ twist0 = 1, cut0 = 'niet' }: { twist0?: number; cut0?: 'niet' | 'midden' | 'derde' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [k, setK] = useState(twist0);
  const [cut, setCut] = useState(cut0);
  const [paint, setPaint] = useState(0);
  const [ang, setAng] = useState(110);
  const [spin, setSpin] = useState(false);
  useInterval(() => setAng((a) => (a + 1.5) % 360), spin ? 40 : null);
  const size = Math.min(w, 360);
  const h = Math.round(size * 0.72);
  const a = (ang * Math.PI) / 180, b = 0.5;
  const view = (p: P3): P3 => {
    const X = p[0] * Math.cos(a) - p[1] * Math.sin(a), Y = p[0] * Math.sin(a) + p[1] * Math.cos(a);
    return [X, Y * Math.cos(b) - p[2] * Math.sin(b), Y * Math.sin(b) + p[2] * Math.cos(b)];
  };
  const odd = k % 2 === 1;
  const strips: [number, number, number][] = cut === 'niet' ? [[-BAND_W, BAND_W, 0]]
    : cut === 'midden' ? [[-BAND_W, -0.03, 0], [0.03, BAND_W, odd ? 0 : 1]]
    : odd ? [[-BAND_W, -BAND_W / 3 - 0.025, 0], [-BAND_W / 3 + 0.025, BAND_W / 3 - 0.025, 1], [BAND_W / 3 + 0.025, BAND_W, 0]]
    : [[-BAND_W, BAND_W / 3 - 0.025, 0], [BAND_W / 3 + 0.025, BAND_W, 1]];
  const pieces = new Set(strips.map((s) => s[2])).size;
  const maxPaint = odd ? 2 : 1;
  const pt = Math.min(paint, maxPaint);
  type Quad = { d: string; depth: number; fill: string; edge?: boolean };
  const quads: Quad[] = [];
  const pieceCol = ['var(--red)', 'var(--blue)', 'var(--ok)'];
  for (const [v0, v1, piece] of strips) {
    const M = cut === 'niet' ? 6 : 3;
    for (let i = 0; i < BAND_N; i++) {
      const u0 = (2 * Math.PI * i) / BAND_N, u1 = (2 * Math.PI * (i + 1)) / BAND_N;
      for (let j = 0; j < M; j++) {
        const va = v0 + ((v1 - v0) * j) / M, vb = v0 + ((v1 - v0) * (j + 1)) / M;
        const c = [bandPoint(u0, va, k), bandPoint(u1, va, k), bandPoint(u1, vb, k), bandPoint(u0, vb, k)].map(view);
        const n = (() => { const e1 = [c[1][0] - c[0][0], c[1][1] - c[0][1], c[1][2] - c[0][2]], e2 = [c[3][0] - c[0][0], c[3][1] - c[0][1], c[3][2] - c[0][2]]; return e1[2] * e2[0] - e1[0] * e2[2]; })();
        const side = n < 0 ? 1 : -1;
        const um = (u0 + u1) / 2;
        let fill: string;
        if (cut !== 'niet') fill = `color-mix(in srgb, ${pieceCol[piece]} ${side > 0 ? 62 : 42}%, var(--paper))`;
        else {
          const painted = (side > 0 && um <= 2 * Math.PI * Math.min(pt, 1)) || (odd && side < 0 && um <= 2 * Math.PI * (pt - 1));
          fill = painted ? `color-mix(in srgb, var(--red) ${side > 0 ? 70 : 52}%, var(--paper))` : `color-mix(in srgb, var(--ink) ${side > 0 ? 6 : 16}%, var(--paper))`;
        }
        const sx = (p: P3) => size / 2 + p[0] * size * 0.31, sy = (p: P3) => h / 2 - p[2] * size * 0.31;
        const depth = c.reduce((s, p) => s + p[1], 0) / 4;
        quads.push({ d: `M${c.map((p) => `${sx(p).toFixed(1)} ${sy(p).toFixed(1)}`).join('L')}Z`, depth, fill });
        const seg = (p: P3, q: P3) => quads.push({ d: `M${sx(p).toFixed(1)} ${sy(p).toFixed(1)}L${sx(q).toFixed(1)} ${sy(q).toFixed(1)}`, depth: depth - 1e-4, fill: 'none', edge: true });
        if (j === 0) seg(c[0], c[1]);
        if (j === M - 1) seg(c[3], c[2]);
      }
    }
  }
  quads.sort((p, q) => q.depth - p.depth);
  const names = ['Gewone ring', 'Möbiusband', 'Twee halve slagen'];
  const cutText = cut === 'niet' ? '' : cut === 'midden'
    ? (k === 0 ? 'Twee losse ringen.' : k === 1 ? 'Eén band, twee keer zo lang, met twee volle slagen.' : 'Twee ringen die door elkaar hangen.')
    : (k === 0 ? 'Twee losse ringen: een brede en een smalle.' : k === 1 ? 'Twee stukken: een smalle Möbiusband en een lange band, door elkaar heen.' : 'Twee ringen, een brede en een smalle, die door elkaar hangen.');
  const paintText = paint === 0 ? 'Schuif om te gaan verven, zonder over de rand te gaan.'
    : !odd && paint >= 1 ? 'Rondje klaar. De binnenkant is nog niet geverfd: daar kom je niet zonder over de rand te gaan.'
    : odd && paint >= 2 ? 'Klaar: na twee rondjes is de hele band geverfd. Er is maar één kant.'
    : odd && paint > 1 ? 'Je bent terug bij het begin, maar aan de andere kant van het papier.' : 'Je verft één kant van de band.';
  return (
    <Frame caption={cut === 'niet' ? 'Een papieren band. Verf vanaf één plek in de lengte, zonder ooit over de rand te gaan.' : 'De band is in de lengte doorgeknipt. Elke kleur is één stuk papier.'}>
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={size} height={h} role="img" aria-label={names[k]}>
          {quads.map((q, i) => q.edge ? <path key={i} d={q.d} fill="none" stroke="var(--ink)" strokeWidth={1.6} strokeLinecap="round" /> : <path key={i} d={q.d} fill={q.fill} stroke={q.fill} strokeWidth={0.6} />)}
        </svg>
      </div>
      <div className="readout" aria-live="polite">
        <span><b>{names[k]}</b></span>
        <span>{cut === 'niet' ? paintText : <>{cutText} <b className="r">{pieces} {pieces === 1 ? 'stuk' : 'stukken'}</b></>}</span>
      </div>
      <div className="controls">
        {cut === 'niet' && <Slider id="band-paint" label="verven" value={paint} min={0} max={2} step={0.01} onChange={setPaint} show={`${Math.min(paint, maxPaint).toFixed(1).replace('.', ',')} rondje${Math.min(paint, maxPaint) > 1 ? 's' : ''}`} />}
        <Slider id="band-ang" label="draaien" value={ang} min={0} max={359} step={1} onChange={setAng} show={`${Math.round(ang)}°`} />
      </div>
      <Seg options={[0, 1, 2].map((v) => ({ v, label: `${v} halve ${v === 1 ? 'slag' : 'slagen'}` }))} value={k} onChange={(v) => { setK(v); setPaint(0); }} />
      <Seg options={[{ v: 'niet', label: 'Heel' }, { v: 'midden', label: 'Knip in het midden' }, { v: 'derde', label: 'Knip op een derde' }]} value={cut} onChange={setCut} />
      <div className="seg"><button aria-pressed={spin} onClick={() => setSpin((s) => !s)}>{spin ? 'Stop draaien' : 'Laat draaien'}</button></div>
    </Frame>
  );
}

// ---------- plakvierkant ----------

type Surf = { label: string; x: 'gewoon' | 'gespiegeld'; y: 'gewoon' | 'gespiegeld' | 'rand'; chi: number; orient: boolean };
const SURFS: Record<string, Surf> = {
  cilinder: { label: 'Cilinder', x: 'gewoon', y: 'rand', chi: 0, orient: true },
  mobius: { label: 'Möbiusband', x: 'gespiegeld', y: 'rand', chi: 0, orient: false },
  torus: { label: 'Torus', x: 'gewoon', y: 'gewoon', chi: 0, orient: true },
  klein: { label: 'Fles van Klein', x: 'gewoon', y: 'gespiegeld', chi: 0, orient: false },
  projectief: { label: 'Projectief vlak', x: 'gespiegeld', y: 'gespiegeld', chi: 1, orient: false },
};

/** Een vierkant met geplakte randen: loop eruit en kom aan de overkant terug, misschien gespiegeld. */
export function Glue({ surf0 = 'torus' }: { surf0?: string }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [surf, setSurf] = useState(surf0 in SURFS ? surf0 : 'torus');
  const [dir, setDir] = useState(25);
  const [st, setSt] = useState({ x: 0.3, y: 0.4, th: (25 * Math.PI) / 180, mirror: false, trail: [[[0.3, 0.4]]] as P2[][] });
  const [run, setRun] = useState(false);
  const S = SURFS[surf];
  const step = () => setSt((s) => {
    let { x, y, th, mirror } = s;
    const trail = s.trail.map((t) => [...t]);
    x += 0.018 * Math.cos(th); y += 0.018 * Math.sin(th);
    let wrapped = false;
    if (x > 1 || x < 0) {
      x = x > 1 ? x - 1 : x + 1;
      if (S.x === 'gespiegeld') { y = 1 - y; th = -th; mirror = !mirror; }
      wrapped = true;
    }
    if (y > 1 || y < 0) {
      if (S.y === 'rand') { y = y > 1 ? 2 - y : -y; th = -th; }
      else {
        y = y > 1 ? y - 1 : y + 1;
        if (S.y === 'gespiegeld') { x = 1 - x; th = Math.PI - th; mirror = !mirror; }
        wrapped = true;
      }
    }
    if (wrapped) trail.push([[x, y]]); else trail[trail.length - 1].push([x, y]);
    while (trail.reduce((n, t) => n + t.length, 0) > 900) { trail[0].shift(); if (!trail[0].length) trail.shift(); }
    return { x, y, th, mirror, trail };
  });
  useInterval(step, run ? (reduceMotion() ? 120 : 40) : null);
  const reset = (sf = surf) => { setRun(false); setSurf(sf); setSt({ x: 0.3, y: 0.4, th: (dir * Math.PI) / 180, mirror: false, trail: [[[0.3, 0.4]]] }); };
  const size = Math.min(w, 320);
  const m = 26, L = size - 2 * m;
  const X = (v: number) => m + v * L, Y = (v: number) => m + (1 - v) * L;
  const arrow = (x1: number, y1: number, x2: number, y2: number, n: number, col: string, key: string) => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = (x2 - x1) / Math.hypot(x2 - x1, y2 - y1), dy = (y2 - y1) / Math.hypot(x2 - x1, y2 - y1);
    return <g key={key}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={col} strokeWidth={4} />
      {Array.from({ length: n }, (_, i) => { const cx = mx + dx * (i - (n - 1) / 2) * 12, cy = my + dy * (i - (n - 1) / 2) * 12; return <path key={i} d={`M${cx + dx * 6} ${cy + dy * 6} L${cx - dx * 6 - dy * 6} ${cy - dy * 6 + dx * 6} L${cx - dx * 6 + dy * 6} ${cy - dy * 6 - dx * 6} Z`} fill={col} />; })}
    </g>;
  };
  const glyphAng = -st.th;
  const gx = X(st.x), gy = Y(st.y);
  return (
    <Frame caption="Randen met dezelfde kleur zijn aan elkaar geplakt, zo dat de pijlen dezelfde kant op wijzen. Loop het vierkant uit en kijk waar je terugkomt. Het stipje laat zien of je gespiegeld bent.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={size} height={size} role="img" aria-label={`${S.label} als geplakt vierkant`}>
          <rect x={m} y={m} width={L} height={L} fill="var(--paper-2)" />
          {st.trail.map((t, i) => <path key={i} d={t.map(([x, y], j) => `${j ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)}`).join('')} fill="none" stroke="var(--red)" strokeWidth={2} opacity={0.55} />)}
          {arrow(X(0), Y(0), X(0), Y(1), 1, 'var(--blue)', 'l')}
          {S.x === 'gewoon' ? arrow(X(1), Y(0), X(1), Y(1), 1, 'var(--blue)', 'r') : arrow(X(1), Y(1), X(1), Y(0), 1, 'var(--blue)', 'r')}
          {S.y === 'rand' ? <><line x1={X(0)} y1={Y(0)} x2={X(1)} y2={Y(0)} stroke="var(--ink)" strokeWidth={4} /><line x1={X(0)} y1={Y(1)} x2={X(1)} y2={Y(1)} stroke="var(--ink)" strokeWidth={4} /></>
            : <>{arrow(X(0), Y(0), X(1), Y(0), 2, 'var(--red)', 'b')}{S.y === 'gewoon' ? arrow(X(0), Y(1), X(1), Y(1), 2, 'var(--red)', 't') : arrow(X(1), Y(1), X(0), Y(1), 2, 'var(--red)', 't')}</>}
          <g transform={`translate(${gx} ${gy}) rotate(${(glyphAng * 180) / Math.PI})`}>
            <path d="M-11 -6 L9 0 L-11 6 Z" fill="var(--ink)" />
            <circle cx={-3} cy={st.mirror ? 9 : -9} r={3.5} fill="var(--red)" />
          </g>
        </svg>
      </div>
      <div className="readout" aria-live="polite">
        <span><b>{S.label}</b></span>
        <span>Euler-getal <b>{S.chi}</b></span>
        <span>{S.orient ? 'twee kanten' : 'één kant'}</span>
        {st.mirror && <span className="r"><b>je bent gespiegeld</b></span>}
      </div>
      <div className="controls"><Slider id="glue-dir" label="richting" value={dir} min={0} max={359} step={1} onChange={(v) => { setDir(v); setSt((s) => ({ ...s, th: (s.mirror ? -1 : 1) * (v * Math.PI) / 180 })); }} show={`${dir}°`} /></div>
      <div className="seg">
        <button onClick={() => setRun((r) => !r)}>{run ? 'Stop' : 'Lopen'}</button>
        <button onClick={() => { for (let i = 0; i < 8; i++) step(); }}>Stapje</button>
        <button onClick={() => reset()}>Opnieuw</button>
      </div>
      <Seg options={Object.entries(SURFS).map(([v, o]) => ({ v, label: o.label }))} value={surf} onChange={(v) => reset(v)} />
    </Frame>
  );
}

// ---------- knopen ----------

const KNOTS: Record<string, { label: string; f: (t: number) => P3 }> = {
  cirkel: { label: 'Cirkel', f: (t) => [Math.cos(t), Math.sin(t), 0] },
  lus: { label: 'Gedraaide cirkel', f: (t) => [1.4 * Math.cos(t), 0.8 * Math.sin(2 * t), Math.sin(t)] },
  klaver: { label: 'Klaverblad', f: (t) => [Math.sin(t) + 2 * Math.sin(2 * t), Math.cos(t) - 2 * Math.cos(2 * t), -Math.sin(3 * t)] },
  acht: { label: 'Achtknoop', f: (t) => [(2 + Math.cos(2 * t)) * Math.cos(3 * t), (2 + Math.cos(2 * t)) * Math.sin(3 * t), Math.sin(4 * t)] },
};
const KN = 720;
type Crossing = { over: number; under: number; x: number; y: number };
function knotData(f: (t: number) => P3) {
  const pts = Array.from({ length: KN }, (_, i) => f((2 * Math.PI * i) / KN));
  const cr: Crossing[] = [];
  for (let i = 0; i < KN; i++) {
    const a = pts[i], b = pts[(i + 1) % KN];
    for (let j = i + 2; j < KN; j++) {
      if (i === 0 && j === KN - 1) continue;
      const c = pts[j], d = pts[(j + 1) % KN];
      const den = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]);
      if (Math.abs(den) < 1e-12) continue;
      const s = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / den;
      const r = ((c[0] - a[0]) * (b[1] - a[1]) - (c[1] - a[1]) * (b[0] - a[0])) / den;
      if (s < 0 || s >= 1 || r < 0 || r >= 1) continue;
      const za = a[2] + s * (b[2] - a[2]), zc = c[2] + r * (d[2] - c[2]);
      const ti = i + s, tj = j + r;
      cr.push({ over: za > zc ? ti : tj, under: za > zc ? tj : ti, x: a[0] + s * (b[0] - a[0]), y: a[1] + s * (b[1] - a[1]) });
    }
  }
  const unders = cr.map((c) => c.under).sort((p, q) => p - q);
  const arcOf = (t: number) => {
    if (!unders.length) return 0;
    let idx = unders.findIndex((u) => u > t);
    if (idx === -1) idx = 0;
    return (idx - 1 + unders.length) % unders.length;
  };
  return { pts, cr, unders, arcOf };
}
const KCOL = ['var(--red)', 'var(--blue)', 'var(--ok)'];

/** Kleur de bogen van een knoopdiagram met drie kleuren: bij elke kruising alles gelijk of alles verschillend. */
export function Knot({ knot0 = 'klaver' }: { knot0?: string }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [knot, setKnot] = useState(knot0 in KNOTS ? knot0 : 'klaver');
  const data = useMemo(() => knotData(KNOTS[knot].f), [knot]);
  const nArcs = Math.max(1, data.unders.length);
  const [cols, setCols] = useState<number[]>(() => Array(8).fill(0));
  const size = Math.min(w, 320);
  const ext = Math.max(...data.pts.map((p) => Math.max(Math.abs(p[0]), Math.abs(p[1]))));
  const S = (v: number) => size / 2 + (v / ext) * size * 0.42;
  const T = (v: number) => size / 2 - (v / ext) * size * 0.42;
  const gapIdx = (u: number, dirn: 1 | -1) => {
    const base = Math.round(u);
    const p0 = data.pts[((base % KN) + KN) % KN];
    let k = 0;
    while (k < 60) { k++; const p = data.pts[(((base + dirn * k) % KN) + KN) % KN]; if (Math.hypot(S(p[0]) - S(p0[0]), T(p[1]) - T(p0[1])) > 12) break; }
    return base + dirn * k;
  };
  const arcs = data.unders.length === 0
    ? [Array.from({ length: KN + 1 }, (_, i) => data.pts[i % KN])]
    : data.unders.map((u, i) => {
      const next = data.unders[(i + 1) % data.unders.length] + (i + 1 === data.unders.length ? KN : 0);
      const from = gapIdx(u, 1), to = gapIdx(next, -1);
      return Array.from({ length: Math.max(2, to - from + 1) }, (_, k) => data.pts[(((from + k) % KN) + KN) % KN]);
    });
  const checks = data.cr.map((c) => {
    const o = cols[data.arcOf(c.over)], u1 = cols[data.arcOf(c.under - 0.5)], u2 = cols[data.arcOf(c.under + 0.5)];
    const set = new Set([o, u1, u2]).size;
    return set === 1 || set === 3;
  });
  const used = new Set(cols.slice(0, nArcs)).size;
  const ok = checks.every(Boolean) && used >= 2;
  const pathOf = (pts: P3[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${S(p[0]).toFixed(1)} ${T(p[1]).toFixed(1)}`).join('');
  const tap = (i: number) => setCols((c) => c.map((v, k) => (k === i ? (v + 1) % 3 : v)));
  return (
    <Frame caption="Tik op een boog om zijn kleur te wisselen. Regel: bij elke kruising zijn de drie bogen óf allemaal gelijk, óf allemaal verschillend. En je moet minstens twee kleuren gebruiken.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={size} height={size} role="img" aria-label={`Knoopdiagram: ${KNOTS[knot].label}`}>
          {arcs.map((pts, i) => <g key={i} onClick={() => tap(i)} style={{ cursor: 'pointer' }}>
            <path d={pathOf(pts)} fill="none" stroke="transparent" strokeWidth={22} />
            <path d={pathOf(pts)} fill="none" stroke={KCOL[cols[i]]} strokeWidth={6} strokeLinecap="round" />
          </g>)}
          {data.cr.map((c, i) => <circle key={i} cx={S(c.x)} cy={T(c.y)} r={19} fill="none" stroke={checks[i] ? 'var(--ok)' : 'var(--ink)'} strokeWidth={1.5} strokeDasharray={checks[i] ? undefined : '3 3'} />)}
        </svg>
      </div>
      <div className="readout" aria-live="polite">
        <span>{data.cr.length} {data.cr.length === 1 ? 'kruising' : 'kruisingen'} · {nArcs} {nArcs === 1 ? 'boog' : 'bogen'}</span>
        <span>kruisingen in orde: <b>{checks.filter(Boolean).length}</b> van {data.cr.length}</span>
        <span>kleuren: <b>{used}</b></span>
        {ok && <span className="r"><b>Geldige driekleuring!</b></span>}
      </div>
      <div className="seg">
        {Array.from({ length: nArcs }, (_, i) => <button key={i} onClick={() => tap(i)} aria-label={`Boog ${i + 1}: wissel kleur`}><span style={{ display: 'inline-block', width: 14, height: 14, borderRadius: 7, background: KCOL[cols[i]], marginRight: 6, verticalAlign: -2 }} />{i + 1}</button>)}
        <button onClick={() => setCols(Array(8).fill(0))}>Wis</button>
      </div>
      <Seg options={Object.entries(KNOTS).map(([v, o]) => ({ v, label: o.label }))} value={knot} onChange={(v) => { setKnot(v); setCols(Array(8).fill(0)); }} />
    </Frame>
  );
}

// ---------- vaste punten ----------

function spline(ys: number[], x: number) {
  const n = ys.length - 1;
  const t = Math.min(n - 1e-9, Math.max(0, x * n));
  const i = Math.floor(t), s = t - i;
  const p0 = ys[Math.max(0, i - 1)], p1 = ys[i], p2 = ys[i + 1], p3 = ys[Math.min(n, i + 2)];
  const v = 0.5 * (2 * p1 + (-p0 + p2) * s + (2 * p0 - 5 * p1 + 4 * p2 - p3) * s * s + (-p0 + 3 * p1 - 3 * p2 + p3) * s * s * s);
  return Math.min(1, Math.max(0, v));
}

/** Brouwer in één dimensie (een grafiek die de diagonaal moet raken) en in twee (een kaart op de vloer). */
export function FixedPoint({ mode0 = 'lijn' }: { mode0?: 'lijn' | 'kaart' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [mode, setMode] = useState(mode0);
  const [ys, setYs] = useState([0.8, 0.95, 0.3, 0.6, 0.1]);
  const [sc, setSc] = useState(0.4);
  const [rot, setRot] = useState(35);
  const [c, setC] = useState<P2>([0.62, 0.38]);
  const size = Math.min(w, 320);
  const m = 22, L = size - 2 * m;
  const X = (v: number) => m + v * L, Y = (v: number) => m + (1 - v) * L;
  const drag = useDrag(svg, (x, y, id) => {
    const vx = Math.min(1, Math.max(0, (x - m) / L)), vy = Math.min(1, Math.max(0, 1 - (y - m) / L));
    if (id === 'map') setC([vx, vy]);
    else { const i = Number(id); setYs((p) => p.map((v, k) => (k === i ? vy : v))); }
  });
  if (mode === 'lijn') {
    const N = 400;
    const fx = Array.from({ length: N + 1 }, (_, i) => spline(ys, i / N));
    const fixed: number[] = [];
    for (let i = 0; i < N; i++) { const a = fx[i] - i / N, b = fx[i + 1] - (i + 1) / N; if (a === 0 || a * b < 0) fixed.push((i + (a / (a - b || 1))) / N); }
    return (
      <Frame caption="Een functie van [0, 1] naar [0, 1], zonder sprongen. Sleep de punten. De grafiek begint boven of op de diagonaal en eindigt eronder of erop, dus hij moet hem ergens raken: een vast punt.">
        <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
          <svg ref={svg} className="fig" width={size} height={size} role="img" aria-label="Grafiek met vaste punten">
            <rect x={X(0)} y={Y(1)} width={L} height={L} fill="var(--paper-2)" stroke="var(--line)" />
            <line x1={X(0)} y1={Y(0)} x2={X(1)} y2={Y(1)} stroke="var(--ink-3)" strokeWidth={2} strokeDasharray="5 4" />
            <path d={fx.map((v, i) => `${i ? 'L' : 'M'}${X(i / N).toFixed(1)} ${Y(v).toFixed(1)}`).join('')} fill="none" stroke="var(--blue)" strokeWidth={3} />
            {fixed.map((x, i) => <circle key={i} cx={X(x)} cy={Y(x)} r={7} fill="var(--red)" stroke="var(--paper)" strokeWidth={2} />)}
            {ys.map((v, i) => <g key={i}><circle cx={X(i / (ys.length - 1))} cy={Y(v)} r={7} className="handle b" /><circle cx={X(i / (ys.length - 1))} cy={Y(v)} r={22} className="hit" {...drag(String(i))} /></g>)}
          </svg>
        </div>
        <div className="readout"><span>vaste punten (f(x) = x): <b className="r">{fixed.length}</b></span></div>
        <div className="seg"><button onClick={() => setYs(ys.map(() => Math.round(Math.random() * 100) / 100))}>Willekeurig</button></div>
        <Seg options={[{ v: 'lijn', label: 'Lijn' }, { v: 'kaart', label: 'Kaart' }]} value={mode} onChange={setMode} />
      </Frame>
    );
  }
  const ph = (rot * Math.PI) / 180;
  const ar = sc * Math.cos(ph), ai = sc * Math.sin(ph);
  const half: P2 = [0.5, 0.5];
  const T = ([x, y]: P2): P2 => { const dx = x - half[0], dy = y - half[1]; return [c[0] + ar * dx - ai * dy, c[1] + ai * dx + ar * dy]; };
  const corners = ([[0, 0], [1, 0], [1, 1], [0, 1]] as P2[]).map(T);
  const inside = corners.every(([x, y]) => x >= -1e-9 && x <= 1 + 1e-9 && y >= -1e-9 && y <= 1 + 1e-9);
  // vast punt van z -> a (z - h) + c: z = (c - a h) / (1 - a)
  const nr = c[0] - (ar * half[0] - ai * half[1]), ni = c[1] - (ai * half[0] + ar * half[1]);
  const dr = 1 - ar, di = -ai, dd = dr * dr + di * di;
  const fp: P2 = [(nr * dr + ni * di) / dd, (ni * dr - nr * di) / dd];
  const room = (tr: (p: P2) => P2, strong: boolean) => {
    const poly = (ps: P2[]) => ps.map(tr).map(([x, y], i) => `${i ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)}`).join('') + 'Z';
    return <g>
      <path d={poly([[0, 0], [1, 0], [1, 1], [0, 1]])} fill={strong ? 'color-mix(in srgb, var(--blue) 12%, var(--paper))' : 'var(--paper-2)'} stroke={strong ? 'var(--blue)' : 'var(--line)'} strokeWidth={strong ? 2 : 1} />
      <path d={poly([[0.12, 0.62], [0.42, 0.62], [0.42, 0.86], [0.12, 0.86]])} fill={strong ? 'var(--blue)' : 'var(--ink-3)'} opacity={0.5} />
      <path d={poly([[0.68, 0.1], [0.9, 0.1], [0.9, 0.24], [0.68, 0.24]])} fill={strong ? 'var(--blue)' : 'var(--ink-3)'} opacity={0.5} />
      <path d={poly([[0.45, 0], [0.62, 0], [0.62, 0.04], [0.45, 0.04]])} fill={strong ? 'var(--blue)' : 'var(--ink)'} />
    </g>;
  };
  return (
    <Frame caption="De grote kamer, met een tafel, een kast en een deur. Daarop ligt een kaart van dezelfde kamer, kleiner en gedraaid. Sleep de kaart. Het rode punt ligt op de kaart precies boven de plek die het voorstelt.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg ref={svg} className="fig" width={size} height={size} role="img" aria-label="Kaart van de kamer op de vloer">
          {room((p) => p, false)}
          {room(T, true)}
          {inside && <circle cx={X(fp[0])} cy={Y(fp[1])} r={7} fill="var(--red)" stroke="var(--paper)" strokeWidth={2} />}
          <circle cx={X(c[0])} cy={Y(c[1])} r={24} className="hit" {...drag('map')} />
        </svg>
      </div>
      <div className="readout">{inside ? <span>vast punt: <b className="r">({fp[0].toFixed(2).replace('.', ',')}; {fp[1].toFixed(2).replace('.', ',')})</b></span> : <span>De kaart steekt buiten de kamer: dan geldt de stelling niet.</span>}</div>
      <div className="controls">
        <Slider id="fp-sc" label="schaal" value={sc} min={0.15} max={0.8} step={0.01} onChange={setSc} show={sc.toFixed(2).replace('.', ',')} />
        <Slider id="fp-rot" label="draaiing" value={rot} min={0} max={359} step={1} onChange={setRot} show={`${rot}°`} />
      </div>
      <Seg options={[{ v: 'lijn', label: 'Lijn' }, { v: 'kaart', label: 'Kaart' }]} value={mode} onChange={setMode} />
    </Frame>
  );
}
