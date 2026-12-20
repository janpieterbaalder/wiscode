import { useMemo, useState } from 'react';
import { Seg, Slider, useInterval, useWidth, Frame, reduceMotion } from './kit';

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));

/** Modulair rekenen op een klok: optellen, vermenigvuldigen, machten. */
export function ModClock({ n0 = 12, a0 = 5, op0 = 'add' }: { n0?: number; a0?: number; op0?: 'add' | 'mul' | 'pow' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [n, setN] = useState(n0);
  const [a, setA] = useState(a0);
  const [op, setOp] = useState(op0);
  const h = Math.round(Math.min(380, Math.max(240, w * 0.62)));
  const R = h / 2 - 30, cx = Math.min(w / 2, R + 40), cy = h / 2;
  const pos = (k: number) => [cx + R * Math.sin((2 * Math.PI * k) / n), cy - R * Math.cos((2 * Math.PI * k) / n)];
  // reeks: optellen: 0, a, 2a, … ; vermenigvuldigen: k ↦ a·k (permutatie) ; machten: 1, a, a², …
  const seq: number[] = [];
  if (op === 'add') { let x = 0; for (let i = 0; i <= n; i++) { seq.push(x); x = (x + a) % n; if (x === 0) { seq.push(0); break; } } }
  if (op === 'pow') { let x = 1 % n; const seen = new Set<number>(); while (!seen.has(x)) { seen.add(x); seq.push(x); x = (x * a) % n; } seq.push(x); }
  const chords = op === 'mul' ? Array.from({ length: n }, (_, k) => [k, (a * k) % n]) : seq.slice(1).map((v, i) => [seq[i], v]);
  const cycle = op === 'add' ? seq.length - 1 : op === 'pow' ? seq.length - 1 - seq.indexOf(seq[seq.length - 1]) : 0;
  const reached = new Set(op === 'mul' ? chords.map((c) => c[1]) : seq);
  return (
    <Frame caption={op === 'add' ? `Stap telkens ${a} verder. Je bereikt alle ${n} getallen precies als ggd(${a}, ${n}) = 1.` : op === 'mul' ? `Elke k gaat naar ${a}·k mod ${n}.` : `Machten van ${a} modulo ${n}: 1, ${a}, ${a}², … tot het zich herhaalt.`}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label="Modulaire klok">
          <circle cx={cx} cy={cy} r={R} fill="none" stroke="var(--line)" strokeWidth={2} />
          {chords.map(([f, t], i) => {
            const [x1, y1] = pos(f), [x2, y2] = pos(t);
            return f === t ? <circle key={i} cx={x1} cy={y1} r={12} fill="none" stroke="var(--red)" strokeWidth={1.6} /> : <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--red)" strokeWidth={1.8} opacity={0.85} />;
          })}
          {Array.from({ length: n }, (_, k) => {
            const [x, y] = pos(k);
            const on = reached.has(k);
            return <g key={k}><circle cx={x} cy={y} r={n > 24 ? 4 : 11} fill={on ? 'var(--ink)' : 'var(--paper)'} stroke="var(--ink)" strokeWidth={1.5} />{n <= 24 && <text x={x} y={y + 4} textAnchor="middle" style={{ fill: on ? 'var(--paper)' : 'var(--ink)', fontSize: 11, fontWeight: 700 }}>{k}</text>}</g>;
          })}
          {w > 460 && (
            <g>
              <text x={cx + R + 40} y={40} style={{ fontSize: 14, fill: 'var(--ink)', fontWeight: 700 }}>{op === 'mul' ? `k ↦ ${a}k mod ${n}` : op === 'add' ? `+${a} mod ${n}` : `${a}ᵏ mod ${n}`}</text>
              <foreignObject x={cx + R + 40} y={52} width={w - cx - R - 50} height={h - 60}>
                <div style={{ font: '13px/1.6 var(--mono)', color: 'var(--ink-2)', overflowWrap: 'anywhere' }}>{op === 'mul' ? Array.from({ length: n }, (_, k) => (a * k) % n).join(' ') : seq.join(' → ')}</div>
              </foreignObject>
            </g>
          )}
        </svg>
      </div>
      <div className="readout">
        <span>ggd({a}, {n}) = <b>{gcd(a, n)}</b></span>
        {op !== 'mul' && <span>cyclus­lengte = <b>{cycle}</b></span>}
        <span>bereikt = <b>{reached.size} / {n}</b></span>
      </div>
      <div className="controls">
        <Slider id="mod-n" label="modulus n" value={n} min={2} max={40} step={1} onChange={(v) => { setN(v); setA((x) => Math.min(x, v - 1)); }} show={String(n)} />
        <Slider id="mod-a" label="a" value={a} min={1} max={Math.max(1, n - 1)} step={1} onChange={setA} show={String(a)} />
      </div>
      <Seg options={[{ v: 'add', label: 'Optellen' }, { v: 'mul', label: 'Vermenigvuldigen' }, { v: 'pow', label: 'Machten' }]} value={op} onChange={setOp} />
    </Frame>
  );
}

/** Algoritme van Euclides als tegels: vierkanten afhakken van een rechthoek. */
export function Euclid({ a0 = 21, b0 = 9 }: { a0?: number; b0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [a, setA] = useState(a0);
  const [b, setB] = useState(b0);
  const steps = useMemo(() => {
    const s: { a: number; b: number; q: number; r: number }[] = [];
    let x = Math.max(a, b), y = Math.min(a, b);
    while (y > 0) { s.push({ a: x, b: y, q: Math.floor(x / y), r: x % y }); [x, y] = [y, x % y]; }
    return s;
  }, [a, b]);
  const g = steps.length ? steps[steps.length - 1].b : Math.max(a, b);
  const big = Math.max(a, b), small = Math.min(a, b);
  const h = Math.round(Math.min(320, Math.max(160, (w - 8) * (small / big))));
  const k = Math.min((w - 8) / big, (h - 8) / small);
  // tegels tekenen
  const tiles: React.ReactNode[] = [];
  let X = 4, Y = 4, cw = big, ch = small, horiz = true, idx = 0;
  const cols = ['var(--red)', 'var(--blue)', 'var(--ink)', 'var(--ink-3)'];
  for (const st of steps) {
    for (let i = 0; i < st.q; i++) {
      const s = st.b;
      tiles.push(<rect key={tiles.length} x={X + (horiz ? i * s * k : 0)} y={Y + (horiz ? 0 : i * s * k)} width={s * k - 1.5} height={s * k - 1.5} fill={`color-mix(in srgb, ${cols[idx % 4]} 18%, var(--paper))`} stroke={cols[idx % 4]} strokeWidth={1.5} />);
    }
    if (horiz) { X += st.q * st.b * k; cw = st.r; } else { Y += st.q * st.b * k; ch = st.r; }
    horiz = !horiz; idx++;
    void cw; void ch;
  }
  return (
    <Frame caption={`Hak steeds zo veel mogelijk vierkanten af. Het laatste vierkant heeft zijde ggd(${a}, ${b}) = ${g}.`}>
      <div ref={ref}>
        <svg className="fig" width={w} height={Math.max(h, small * k + 8)} role="img" aria-label="Euclides met tegels">{tiles}</svg>
      </div>
      <div className="readout" style={{ fontFamily: 'var(--mono)', display: 'grid', gap: 2 }}>
        {steps.map((s, i) => <span key={i}><b>{s.a}</b> = {s.q} · <b>{s.b}</b> + <span className={s.r === 0 ? '' : 'r'}>{s.r}</span></span>)}
      </div>
      <div className="controls">
        <Slider id="euc-a" label="a" value={a} min={1} max={120} step={1} onChange={setA} show={String(a)} />
        <Slider id="euc-b" label="b" value={b} min={1} max={120} step={1} onChange={setB} show={String(b)} />
      </div>
    </Frame>
  );
}

/** Zeef van Eratosthenes. */
export function Sieve({ max = 120 }: { max?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [p, setP] = useState(1); // huidig priemgetal dat zeeft (1 = nog niet begonnen)
  const [playing, setPlaying] = useState(false);
  const primesUpTo = (lim: number) => { const ps: number[] = []; for (let k = 2; k <= lim; k++) if (ps.every((q) => k % q)) ps.push(k); return ps; };
  const sievers = primesUpTo(Math.floor(Math.sqrt(max)));
  const done = sievers.filter((q) => q <= p);
  const crossed = new Map<number, number>();
  for (const q of done) for (let m = q * q; m <= max; m += q) if (!crossed.has(m)) crossed.set(m, q);
  const next = () => { const nx = sievers.find((q) => q > p); if (nx) setP(nx); else { setP(max); setPlaying(false); } };
  useInterval(next, playing ? (reduceMotion() ? 200 : 1100) : null);
  const cols = w < 420 ? 10 : 12, s = Math.floor((w - 8) / cols);
  const rows = Math.ceil(max / cols);
  const finished = p >= sievers[sievers.length - 1];
  const colorOf = (q: number) => ['var(--blue)', 'var(--ink-3)', 'var(--ink-2)', 'color-mix(in srgb, var(--blue) 50%, var(--ink-3))'][sievers.indexOf(q) % 4];
  return (
    <Frame caption={finished ? `Klaar: alles wat over is, is priem. Je hoeft alleen te zeven met priemgetallen tot √${max} ≈ ${Math.floor(Math.sqrt(max))}.` : 'Elk priemgetal streept zijn veelvouden door, te beginnen bij zijn kwadraat.'}>
      <div ref={ref}>
        <svg className="fig" width={w} height={rows * s + 8} role="img" aria-label="Zeef van Eratosthenes">
          {Array.from({ length: max }, (_, i) => {
            const k = i + 1, x = 4 + (i % cols) * s, y = 4 + Math.floor(i / cols) * s;
            const by = crossed.get(k);
            const isPrime = k > 1 && !by && (finished || done.includes(k) || k <= p);
            return (
              <g key={k}>
                <rect x={x + 2} y={y + 2} width={s - 4} height={s - 4} rx={6} fill={isPrime ? 'var(--red)' : by ? 'var(--paper-3)' : 'var(--paper)'} stroke={by ? 'none' : 'var(--line)'} />
                <text x={x + s / 2} y={y + s / 2 + 4} textAnchor="middle" style={{ fontSize: Math.min(14, s / 2.6), fontWeight: 600, fill: isPrime ? '#fff' : by ? 'var(--ink-3)' : 'var(--ink)' }}>{k}</text>
                {by && <line x1={x + 6} y1={y + s - 6} x2={x + s - 6} y2={y + 6} stroke={colorOf(by)} strokeWidth={2} />}
              </g>
            );
          })}
        </svg>
      </div>
      <div className="readout"><span>zeef met: <b>{done.join(', ') || '—'}</b></span><span>priemgetallen ≤ {max}: <b>{finished ? primesUpTo(max).length : '?'}</b></span></div>
      <div className="seg">
        <button onClick={next} disabled={finished}>Volgende priem</button>
        <button onClick={() => setPlaying((v) => !v)} disabled={finished}>{playing ? 'Pauze' : 'Afspelen'}</button>
        <button onClick={() => { setP(1); setPlaying(false); }}>Opnieuw</button>
      </div>
    </Frame>
  );
}
