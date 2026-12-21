import { useEffect, useMemo, useRef, useState } from 'react';
import { cssColor, fmt, scale, Seg, Slider, useWidth, Frame, reduceMotion } from './kit';

/** Galtonbord: binomiaal wordt normaal. */
export function Galton({ rows0 = 10 }: { rows0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const cv = useRef<HTMLCanvasElement>(null);
  const [rows, setRows] = useState(rows0);
  const [p, setP] = useState(0.5);
  const [counts, setCounts] = useState<number[]>(() => Array(rows0 + 1).fill(0));
  const [total, setTotal] = useState(0);
  const balls = useRef<{ x: number; y: number; k: number; r: number; path: number[] }[]>([]);
  const h = Math.round(Math.min(460, Math.max(300, w * 0.8)));
  const pending = useRef(0);

  useEffect(() => { setCounts(Array(rows + 1).fill(0)); setTotal(0); balls.current = []; }, [rows, p]);

  useEffect(() => {
    const c = cv.current!;
    const ctx = c.getContext('2d')!;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    c.width = w * dpr; c.height = h * dpr;
    const colors = { ink: cssColor(c, '--ink-3'), red: cssColor(c, '--red'), blue: cssColor(c, '--blue'), bar: cssColor(c, '--ink') };
    const top = 24, boardH = h * 0.5, gap = (w - 40) / (rows + 1);
    const pegY = (r: number) => top + (r + 1) * (boardH / (rows + 1));
    const pegX = (r: number, k: number) => w / 2 + (k - r / 2) * gap;
    let raf = 0;
    const local = { counts: [...counts] };
    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = colors.ink;
      for (let r = 0; r < rows; r++) for (let k = 0; k <= r; k++) { ctx.beginPath(); ctx.arc(pegX(r, k), pegY(r), 2.4, 0, 7); ctx.fill(); }
      // histogram
      const base = h - 8, maxH = h - boardH - top - 30;
      const maxC = Math.max(1, ...local.counts);
      local.counts.forEach((cnt, k) => {
        const x = w / 2 + (k - rows / 2) * gap;
        const bh = (cnt / maxC) * maxH;
        ctx.fillStyle = colors.bar; ctx.globalAlpha = 0.85;
        ctx.fillRect(x - gap * 0.38, base - bh, gap * 0.76, bh);
        ctx.globalAlpha = 1;
      });
      // verwachte binomiale verdeling als curve
      const tot = local.counts.reduce((a, b) => a + b, 0);
      if (tot > 0) {
        ctx.strokeStyle = colors.blue; ctx.lineWidth = 2; ctx.beginPath();
        for (let k = 0; k <= rows; k++) {
          const pk = binom(rows, k) * p ** k * (1 - p) ** (rows - k);
          const x = w / 2 + (k - rows / 2) * gap, y = base - ((pk * tot) / maxC) * maxH;
          if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y);
        }
        ctx.stroke();
      }
      // ballen
      ctx.fillStyle = colors.red;
      const still: typeof balls.current = [];
      for (const b of balls.current) {
        b.k += reduceMotion() ? 1 : 0.12;
        const r = Math.floor(b.k);
        if (r >= rows) {
          const bin = b.path.reduce((a, v) => a + v, 0);
          local.counts[bin]++;
          continue;
        }
        const f = b.k - r;
        const right = b.path.slice(0, r).reduce((a, v) => a + v, 0);
        const x0 = pegX(r, right), y0 = pegY(r) - 6;
        const x1 = pegX(r + 1 < rows ? r + 1 : r, right + b.path[r]) , y1 = pegY(Math.min(r + 1, rows)) - 6;
        const x = x0 + (x1 - x0) * f, y = y0 + (y1 - y0) * f - Math.sin(f * Math.PI) * 6;
        ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill();
        still.push(b);
      }
      const landed = balls.current.length - still.length;
      balls.current = still;
      if (landed) { setCounts([...local.counts]); setTotal((t) => t + landed); }
      if (pending.current > 0) {
        const n = Math.min(pending.current, 3);
        for (let i = 0; i < n; i++) balls.current.push({ x: 0, y: 0, k: 0, r: 0, path: Array.from({ length: rows }, () => (Math.random() < p ? 1 : 0)) });
        pending.current -= n;
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [w, h, rows, p]);

  const instant = (n: number) => {
    const c = [...counts];
    for (let i = 0; i < n; i++) { let k = 0; for (let r = 0; r < rows; r++) if (Math.random() < p) k++; c[k]++; }
    setCounts(c); setTotal((t) => t + n);
  };
  const mean = rows * p, sd = Math.sqrt(rows * p * (1 - p));
  return (
    <Frame caption="Elke bal gaat bij elke pin met kans p naar rechts. Blauw: de binomiale verdeling die je verwacht.">
      <div ref={ref}><canvas ref={cv} className="fig" style={{ height: h }} role="img" aria-label="Galtonbord" /></div>
      <div className="readout"><span>ballen = <b>{total}</b></span><span>verwachting np = <b>{fmt(mean)}</b></span><span>σ = √(np(1−p)) = <b>{fmt(sd)}</b></span></div>
      <div className="controls">
        <Slider id="gal-r" label="rijen n" value={rows} min={2} max={16} step={1} onChange={setRows} show={String(rows)} />
        <Slider id="gal-p" label="kans naar rechts p" value={p} min={0.05} max={0.95} step={0.05} onChange={setP} />
      </div>
      <div className="seg">
        <button onClick={() => { pending.current += 1; }}>1 bal</button>
        <button onClick={() => { pending.current += 50; }}>50 ballen</button>
        <button onClick={() => instant(5000)}>+5000 direct</button>
        <button onClick={() => { setCounts(Array(rows + 1).fill(0)); setTotal(0); }}>Leeg</button>
      </div>
    </Frame>
  );
}
function binom(n: number, k: number) { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return r; }

/** Bayes met een populatie van 1000 stippen. */
export function Bayes({ prev0 = 0.01, sens0 = 0.9, spec0 = 0.95 }: { prev0?: number; sens0?: number; spec0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [prev, setPrev] = useState(prev0);
  const [sens, setSens] = useState(sens0);
  const [spec, setSpec] = useState(spec0);
  const N = 1000;
  const sick = Math.round(N * prev);
  const tp = Math.round(sick * sens), fn = sick - tp;
  const fp = Math.round((N - sick) * (1 - spec)), tn = N - sick - fp;
  const cols = 40, s = (w - 8) / cols, rows = N / cols;
  // volgorde: TP, FN, FP, TN
  const kind = (i: number) => (i < tp ? 'tp' : i < sick ? 'fn' : i < sick + fp ? 'fp' : 'tn');
  const fill: Record<string, string> = { tp: 'var(--red)', fn: 'color-mix(in srgb, var(--red) 35%, var(--paper))', fp: 'var(--blue)', tn: 'var(--paper-3)' };
  const ppv = tp + fp ? tp / (tp + fp) : 0;
  return (
    <Frame caption="Elke stip is een persoon. Rood: ziek. Blauw: gezond maar toch positief getest.">
      <div ref={ref}>
        <svg className="fig" width={w} height={rows * s + 8} role="img" aria-label="Populatie van 1000">
          {Array.from({ length: N }, (_, i) => <circle key={i} cx={4 + (i % cols) * s + s / 2} cy={4 + Math.floor(i / cols) * s + s / 2} r={s * 0.36} fill={fill[kind(i)]} />)}
        </svg>
      </div>
      <div className="readout">
        <span className="r">ziek & positief <b>{tp}</b></span>
        <span>ziek & negatief <b>{fn}</b></span>
        <span className="bl">gezond & positief <b>{fp}</b></span>
        <span>gezond & negatief <b>{tn}</b></span>
      </div>
      <div className="readout" style={{ fontSize: 16 }}>
        <span>P(ziek | positief) = {tp} / ({tp} + {fp}) = <b className="r" style={{ color: 'var(--red)' }}>{fmt(ppv * 100, 1)}%</b></span>
      </div>
      <div className="controls">
        <Slider id="bay-p" label="hoe vaak komt de ziekte voor" value={prev} min={0.001} max={0.5} step={0.001} onChange={setPrev} show={`${fmt(prev * 100, 1)}%`} />
        <Slider id="bay-s" label="sensitiviteit P(+ | ziek)" value={sens} min={0.5} max={1} step={0.01} onChange={setSens} show={`${fmt(sens * 100, 0)}%`} />
        <Slider id="bay-c" label="specificiteit P(− | gezond)" value={spec} min={0.5} max={1} step={0.005} onChange={setSpec} show={`${fmt(spec * 100, 1)}%`} />
      </div>
    </Frame>
  );
}

/** Wet van de grote aantallen: lopend gemiddelde van worpen. */
export function LawLarge({ die0 = 'coin' }: { die0?: 'coin' | 'die' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [die, setDie] = useState(die0);
  const [runs, setRuns] = useState<number[][]>([]);
  const h = Math.round(Math.min(340, Math.max(220, w * 0.5)));
  const exp = die === 'coin' ? 0.5 : 3.5;
  const yr: [number, number] = die === 'coin' ? [0, 1] : [1, 6];
  const add = (n: number) => {
    setRuns((rs) => {
      const r = rs.length ? [...rs] : [[]];
      const cur = [...r[r.length - 1]];
      let sum = cur.length ? cur[cur.length - 1] * cur.length : 0;
      for (let i = 0; i < n && cur.length < 5000; i++) { sum += die === 'coin' ? (Math.random() < 0.5 ? 1 : 0) : 1 + Math.floor(Math.random() * 6); cur.push(sum / (cur.length + 1)); }
      r[r.length - 1] = cur;
      return r;
    });
  };
  const maxN = Math.max(10, ...runs.map((r) => r.length));
  const sx = scale([1, maxN], [36, w - 8]), sy = scale(yr, [h - 20, 10]);
  const cols = ['var(--red)', 'var(--blue)', 'var(--ink)', 'var(--ink-3)'];
  const last = runs.length ? runs[runs.length - 1] : [];
  return (
    <Frame caption={`Het lopende gemiddelde komt steeds dichter bij de verwachting ${exp} — maar het pad ernaartoe is grillig.`}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label="Lopend gemiddelde">
          <line className="ax" x1={36} x2={w - 8} y1={sy(exp)} y2={sy(exp)} style={{ strokeDasharray: '5 4' }} />
          <text x={30} y={sy(exp) + 4} textAnchor="end">{exp}</text>
          <text x={30} y={sy(yr[1]) + 4} textAnchor="end">{yr[1]}</text>
          <text x={30} y={sy(yr[0]) + 4} textAnchor="end">{yr[0]}</text>
          <text x={w - 8} y={h - 4} textAnchor="end">n = {maxN}</text>
          {runs.map((r, i) => (
            <polyline key={i} fill="none" stroke={cols[i % 4]} strokeWidth={i === runs.length - 1 ? 2.2 : 1.3} opacity={i === runs.length - 1 ? 1 : 0.6}
              points={r.filter((_, k) => r.length < 800 || k % Math.ceil(r.length / 800) === 0).map((v, k, arr) => `${sx(1 + (k * (r.length - 1)) / Math.max(1, arr.length - 1))},${sy(v)}`).join(' ')} />
          ))}
        </svg>
      </div>
      <div className="readout"><span>worpen = <b>{last.length}</b></span><span>gemiddelde = <b>{last.length ? fmt(last[last.length - 1], 4) : '—'}</b></span></div>
      <div className="seg">
        <button onClick={() => add(1)}>1 worp</button>
        <button onClick={() => add(100)}>+100</button>
        <button onClick={() => add(1000)}>+1000</button>
        <button onClick={() => setRuns((r) => [...r.slice(-3), []])}>Nieuwe reeks</button>
        <button onClick={() => setRuns([])}>Wissen</button>
      </div>
      <Seg options={[{ v: 'coin', label: 'Munt (kop = 1)' }, { v: 'die', label: 'Dobbelsteen' }]} value={die} onChange={(v) => { setDie(v); setRuns([]); }} />
    </Frame>
  );
}

/** Normale verdeling: oppervlakte tussen grenzen. */
export function Normal({ mu0 = 0, sigma0 = 1 }: { mu0?: number; sigma0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [mu, setMu] = useState(mu0);
  const [sig, setSig] = useState(sigma0);
  const [k, setK] = useState(1);
  const h = Math.round(Math.min(320, Math.max(200, w * 0.45)));
  const sx = scale([-5, 5], [4, w - 4]), sy = scale([0, 0.85], [h - 20, 6]);
  const pdf = (x: number) => Math.exp(-((x - mu) ** 2) / (2 * sig * sig)) / (sig * Math.sqrt(2 * Math.PI));
  const erf = (x: number) => { const t = 1 / (1 + 0.3275911 * Math.abs(x)); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x >= 0 ? y : -y; };
  const area = erf(k / Math.SQRT2);
  const a = mu - k * sig, b = mu + k * sig;
  let fill = `M${sx(a)} ${sy(0)}`;
  for (let i = 0; i <= 80; i++) { const x = a + ((b - a) * i) / 80; fill += `L${sx(x)} ${sy(pdf(x))}`; }
  fill += `L${sx(b)} ${sy(0)}Z`;
  let curve = '';
  for (let i = 0; i <= 300; i++) { const x = -5 + (10 * i) / 300; curve += `${i ? 'L' : 'M'}${sx(x)} ${sy(pdf(x))}`; }
  return (
    <Frame caption={`Binnen ${k} standaardafwijking${k === 1 ? '' : 'en'} van het gemiddelde ligt ${fmt(area * 100, 1)}% van de kansmassa.`}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label="Normale verdeling">
          <line className="ax" x1={4} x2={w - 4} y1={sy(0)} y2={sy(0)} />
          {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((v) => <text key={v} x={sx(v)} y={h - 4} textAnchor="middle">{v}</text>)}
          <path d={fill} fill="color-mix(in srgb, var(--red) 22%, transparent)" />
          <path d={curve} className="f1" />
          <line x1={sx(mu)} x2={sx(mu)} y1={sy(0)} y2={sy(pdf(mu))} stroke="var(--ink-3)" strokeDasharray="4 4" />
        </svg>
      </div>
      <div className="controls">
        <Slider id="nor-m" label="μ (gemiddelde)" value={mu} min={-2} max={2} step={0.1} onChange={setMu} />
        <Slider id="nor-s" label="σ (spreiding)" value={sig} min={0.5} max={2.5} step={0.05} onChange={setSig} />
        <Slider id="nor-k" label="k (aantal σ)" value={k} min={0.1} max={3.5} step={0.05} onChange={setK} />
      </div>
    </Frame>
  );
}

// ---------- Markovketens ----------

type Chain = { names: string[]; pos: [number, number][]; P: number[][]; links: [number, number, string][] };
const WEB_LINKS: [number, number][] = [[0, 1], [0, 2], [1, 2], [2, 0], [3, 2]];
const webChain = (): Chain => {
  const N = 4, d = 0.85;
  const out = [0, 1, 2, 3].map((i) => WEB_LINKS.filter((l) => l[0] === i).map((l) => l[1]));
  const P = out.map((o) => [0, 1, 2, 3].map((j) => (1 - d) / N + (o.includes(j) ? d / o.length : 0)));
  return { names: ['A', 'B', 'C', 'D'], pos: [[0.22, 0.2], [0.8, 0.24], [0.56, 0.8], [0.12, 0.82]], P, links: WEB_LINKS.map(([i, j]) => [i, j, '']) };
};
const stationary = (P: number[][]) => {
  let v = P.map(() => 1 / P.length);
  for (let k = 0; k < 500; k++) v = v.map((_, j) => v.reduce((s, x, i) => s + x * P[i][j], 0));
  return v;
};

/** Een Markovketen doorlopen: hoe vaak ben je op den duur in elke toestand? */
export function Markov({ mode0 = 'weer' }: { mode0?: 'weer' | 'web' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [mode, setMode] = useState(mode0);
  const [a, setA] = useState(0.2);
  const [b, setB] = useState(0.5);
  const [cur, setCur] = useState(0);
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);
  const [trail, setTrail] = useState<number[]>([]);
  const chain: Chain = mode === 'weer'
    ? { names: ['zon', 'regen'], pos: [[0.27, 0.55], [0.73, 0.55]], P: [[1 - a, a], [b, 1 - b]], links: [[0, 1, fmt(a, 2)], [1, 0, fmt(b, 2)]] }
    : webChain();
  const pi = useMemo(() => stationary(chain.P), [mode, a, b]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { setCur(0); setCounts([0, 0, 0, 0]); setTrail([]); }, [mode, a, b]);
  const step = (n: number) => {
    let c = cur;
    const cnt = [...counts];
    const tr = [...trail];
    for (let k = 0; k < n; k++) {
      let r = Math.random(), j = 0;
      while (j < chain.P[c].length - 1 && r >= chain.P[c][j]) { r -= chain.P[c][j]; j++; }
      c = j; cnt[c]++; tr.push(c);
    }
    setCur(c); setCounts(cnt); setTrail(tr.slice(-24));
  };
  const total = counts.reduce((s, x) => s + x, 0);
  const h = mode === 'weer' ? 150 : 210, R = 22;
  const P = (i: number): [number, number] => [chain.pos[i][0] * w, chain.pos[i][1] * h];
  const colors = mode === 'weer' ? ['var(--warn)', 'var(--blue)'] : ['var(--ink-2)', 'var(--ink-2)', 'var(--ink-2)', 'var(--ink-2)'];
  const arrow = (i: number, j: number, lab: string, bend: number, key: string) => {
    const [x1, y1] = P(i), [x2, y2] = P(j);
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    const mx = (x1 + x2) / 2 - uy * bend, my = (y1 + y2) / 2 + ux * bend;
    const sx = x1 + ux * R, sy = y1 + uy * R, ex = x2 - ux * (R + 6), ey = y2 - uy * (R + 6);
    return (
      <g key={key}>
        <path d={`M${sx} ${sy} Q${mx} ${my} ${ex} ${ey}`} fill="none" stroke="var(--ink-3)" strokeWidth={1.8} markerEnd="url(#mk-arrow)" />
        {lab && <text x={mx} y={my + (bend > 0 ? 14 : -4)} textAnchor="middle" style={{ fontSize: 12, fill: 'var(--ink-2)', fontWeight: 700 }}>{lab}</text>}
      </g>
    );
  };
  return (
    <Frame caption={mode === 'weer' ? 'Het weer van morgen hangt alleen af van het weer van vandaag. De balkjes tonen hoe vaak het tot nu toe zon of regen was; het streepje is de evenwichtsverdeling.' : 'Een surfer klikt op een willekeurige link, en springt in 15 % van de gevallen naar een willekeurige pagina. Hoe vaak komt de surfer op elke pagina?'}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={mode === 'weer' ? 'Markovketen van het weer' : 'Vier webpagina’s met links'}>
          <defs><marker id="mk-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink-3)" /></marker></defs>
          {mode === 'weer'
            ? <>{arrow(0, 1, fmt(a, 2), -30, 'zr')}{arrow(1, 0, fmt(b, 2), -30, 'rz')}
              {[0, 1].map((i) => { const [x, y] = P(i); return <text key={'s' + i} x={x} y={y - R - 10} textAnchor="middle" style={{ fontSize: 12, fill: 'var(--ink-3)' }}>blijft: {fmt(chain.P[i][i], 2)}</text>; })}</>
            : chain.links.map(([i, j], k) => arrow(i, j, '', WEB_LINKS.some((l) => l[0] === j && l[1] === i) ? -18 : 0, 'l' + k))}
          {chain.names.map((nm, i) => {
            const [x, y] = P(i);
            return <g key={nm}><circle cx={x} cy={y} r={R} fill={i === cur && total ? 'var(--red)' : 'var(--paper)'} stroke={colors[i]} strokeWidth={3} /><text x={x} y={y + 5} textAnchor="middle" style={{ fontSize: mode === 'weer' ? 12 : 15, fontWeight: 700, fill: i === cur && total ? 'var(--paper)' : 'var(--ink)' }}>{nm}</text></g>;
          })}
        </svg>
      </div>
      <div style={{ display: 'flex', gap: 3, minHeight: 18, margin: '4px 0 8px', flexWrap: 'wrap' }} aria-label="laatste stappen">
        {trail.map((s, i) => <span key={i} style={{ width: 12, height: 16, borderRadius: 2, background: mode === 'weer' ? colors[s] : 'var(--ink-3)', color: 'var(--paper)', fontSize: 9, textAlign: 'center', lineHeight: '16px' }}>{mode === 'web' ? chain.names[s] : ''}</span>)}
      </div>
      {chain.names.map((nm, i) => (
        <div key={nm} style={{ display: 'grid', gridTemplateColumns: '52px 1fr 112px', alignItems: 'center', gap: 8, fontSize: 13, margin: '3px 0' }}>
          <span>{nm}</span>
          <span style={{ position: 'relative', height: 14, background: 'var(--paper-3)', borderRadius: 3 }}>
            <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${total ? (100 * counts[i]) / total : 0}%`, background: mode === 'weer' ? colors[i] : 'var(--ink-2)', borderRadius: 3 }} />
            <span style={{ position: 'absolute', left: `${100 * pi[i]}%`, top: -3, bottom: -3, width: 3, background: 'var(--red)' }} />
          </span>
          <span style={{ fontFamily: 'var(--mono)', fontSize: 12 }}>{total ? fmt(counts[i] / total, 3) : '—'} / <b className="r">{fmt(pi[i], 3)}</b></span>
        </div>
      ))}
      <div className="readout"><span>stappen = <b>{total}</b></span><span>links: zo vaak tot nu toe, rechts: <b className="r">evenwicht</b></span></div>
      <div className="seg">
        <button onClick={() => step(1)}>1 stap</button>
        <button onClick={() => step(100)}>+100</button>
        <button onClick={() => step(1000)}>+1000</button>
        <button onClick={() => { setCur(0); setCounts([0, 0, 0, 0]); setTrail([]); }}>Opnieuw</button>
      </div>
      {mode === 'weer' && <div className="controls">
        <Slider id="mk-a" label="kans zon → regen" value={a} min={0.05} max={0.95} step={0.05} onChange={setA} show={fmt(a, 2)} />
        <Slider id="mk-b" label="kans regen → zon" value={b} min={0.05} max={0.95} step={0.05} onChange={setB} show={fmt(b, 2)} />
      </div>}
      <Seg options={[{ v: 'weer', label: 'Het weer' }, { v: 'web', label: 'Vier webpagina’s' }]} value={mode} onChange={setMode} />
    </Frame>
  );
}

// ---------- betrouwbaarheidsintervallen ----------

/** Veel peilingen, elk met een 95%-interval: hoeveel vangen de echte waarde? */
export function Intervals({ p0 = 0.4 }: { p0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [p, setP] = useState(p0);
  const [n, setN] = useState(1000);
  const [list, setList] = useState<number[]>([]);
  useEffect(() => setList([]), [p, n]);
  const draw = (k: number) => {
    const add: number[] = [];
    for (let j = 0; j < k; j++) { let s = 0; for (let i = 0; i < n; i++) if (Math.random() < p) s++; add.push(s / n); }
    setList((l) => [...l, ...add]);
  };
  const ci = (q: number): [number, number] => { const m = 1.96 * Math.sqrt((q * (1 - q)) / n); return [q - m, q + m]; };
  const hit = (q: number) => { const [lo, hi] = ci(q); return lo <= p && p <= hi; };
  const shown = list.slice(-40);
  const hits = list.filter(hit).length;
  const row = 6, h = 24 + 40 * row + 8;
  const sx = scale([Math.max(0, p - 0.2), Math.min(1, p + 0.2)], [10, w - 10]);
  const last = list.length ? list[list.length - 1] : null;
  return (
    <Frame caption={`Elke lijn is één peiling onder ${n} mensen: de stip is de schatting, de lijn het 95%-interval. Rood: het interval mist de echte waarde ${fmt(p, 2)}.`}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`${hits} van de ${list.length} intervallen bevatten de echte waarde`}>
          {[-0.2, -0.1, 0, 0.1, 0.2].map((d) => p + d >= 0 && p + d <= 1 && <text key={d} x={sx(p + d)} y={14} textAnchor="middle" style={{ fontSize: 11, fill: 'var(--ink-3)' }}>{fmt(p + d, 1)}</text>)}
          <line x1={sx(p)} x2={sx(p)} y1={20} y2={h - 4} stroke="var(--blue)" strokeWidth={2} strokeDasharray="4 3" />
          {shown.map((q, i) => {
            const [lo, hi] = ci(q), y = 26 + i * row, ok = hit(q);
            return <g key={list.length - shown.length + i}><line x1={sx(Math.max(lo, sx.d[0]))} x2={sx(Math.min(hi, sx.d[1]))} y1={y} y2={y} stroke={ok ? 'var(--ink-2)' : 'var(--red)'} strokeWidth={ok ? 2 : 3} /><circle cx={sx(q)} cy={y} r={2.2} fill={ok ? 'var(--ink)' : 'var(--red)'} /></g>;
          })}
        </svg>
      </div>
      <div className="readout">
        {last !== null && <span>laatste peiling: {fmt(last, 3)}, interval {fmt(ci(last)[0], 3)} tot {fmt(ci(last)[1], 3)}</span>}
        <span>raak: <b>{hits}</b> van de <b>{list.length}</b>{list.length ? <> ({fmt((100 * hits) / list.length, 1)} %)</> : null}</span>
      </div>
      <div className="seg">
        <button onClick={() => draw(1)}>1 peiling</button>
        <button onClick={() => draw(20)}>+20 peilingen</button>
        <button onClick={() => draw(200)}>+200</button>
        <button onClick={() => setList([])}>Wissen</button>
      </div>
      <div className="controls">
        <Slider id="ci-p" label="echte waarde" value={p} min={0.1} max={0.9} step={0.05} onChange={setP} show={fmt(p, 2)} />
      </div>
      <Seg options={[100, 400, 1000].map((v) => ({ v, label: `${v} mensen` }))} value={n} onChange={setN} />
    </Frame>
  );
}

// ---------- hypothesetoetsen ----------

/** Is de munt eerlijk? De p-waarde als rode staarten, en twintig onderzoeken naar niets. */
export function Test({ mode0 = 'munt', n0 = 100, k0 = 60 }: { mode0?: 'munt' | 'veel'; n0?: number; k0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [mode, setMode] = useState(mode0);
  const [n, setN] = useState(n0);
  const [k, setK] = useState(k0);
  const [ps, setPs] = useState<number[]>([]);
  const [rounds, setRounds] = useState({ r: 0, s: 0 });
  const pmf = useMemo(() => { const f = [Math.pow(0.5, n)]; for (let j = 0; j < n; j++) f.push((f[j] * (n - j)) / (j + 1)); return f; }, [n]);
  const dev = Math.abs(Math.min(n, Math.max(0, k)) - n / 2);
  const pval = Math.min(1, pmf.reduce((s, x, j) => (Math.abs(j - n / 2) >= dev - 1e-9 ? s + x : s), 0));
  const h = 220;
  if (mode === 'veel') {
    const sy = (q: number) => 18 + ((Math.log10(Math.max(q, 0.001)) - 0) / -3) * (h - 40);
    const sx = (i: number) => 40 + ((i + 0.5) * (w - 50)) / 20;
    const run = () => {
      const q = Array.from({ length: 20 }, () => Math.random());
      setPs(q);
      setRounds((o) => ({ r: o.r + 1, s: o.s + (q.some((x) => x < 0.05) ? 1 : 0) }));
    };
    const sig = ps.filter((x) => x < 0.05).length;
    return (
      <Frame caption="Twintig onderzoeken naar een effect dat niet bestaat. Elke stip is een p-waarde; onder de rode lijn heet het resultaat significant. Let op: de as is logaritmisch.">
        <div ref={ref}>
          <svg className="fig" width={w} height={h} role="img" aria-label={`${sig} van de 20 onderzoeken significant`}>
            {([[1, '1'], [0.1, '0,1'], [0.01, '0,01'], [0.001, '0,001']] as [number, string][]).map(([q, t]) => <g key={q}><line className="grid" x1={40} x2={w - 10} y1={sy(q)} y2={sy(q)} /><text x={34} y={sy(q) + 4} textAnchor="end" style={{ fontSize: 11, fill: 'var(--ink-3)' }}>{t}</text></g>)}
            <rect x={40} y={sy(0.05)} width={w - 50} height={sy(0.001) - sy(0.05)} fill="var(--red-fill)" opacity={0.5} />
            <line x1={40} x2={w - 10} y1={sy(0.05)} y2={sy(0.05)} stroke="var(--red)" strokeWidth={2} />
            <text x={w - 12} y={sy(0.05) - 5} textAnchor="end" style={{ fontSize: 11, fill: 'var(--red)', fontWeight: 700 }}>0,05</text>
            {ps.map((q, i) => <circle key={i} cx={sx(i)} cy={sy(q)} r={q < 0.05 ? 6 : 4.5} fill={q < 0.05 ? 'var(--red)' : 'var(--ink-2)'} />)}
          </svg>
        </div>
        <div className="readout">
          <span>deze ronde: <b className="r">{sig}</b> van de 20 "significant"</span>
          <span>rondes met minstens één significant resultaat: <b>{rounds.s}</b> van de <b>{rounds.r}</b></span>
        </div>
        <div className="seg"><button onClick={run}>Doe 20 onderzoeken</button><button onClick={() => { setPs([]); setRounds({ r: 0, s: 0 }); }}>Wissen</button></div>
        <Seg options={[{ v: 'munt', label: 'Eén munt' }, { v: 'veel', label: 'Twintig onderzoeken' }]} value={mode} onChange={setMode} />
      </Frame>
    );
  }
  const sd = Math.sqrt(n) / 2, lo = Math.max(0, Math.round(n / 2 - 4.5 * sd)), hi = n - lo;
  const kk = Math.min(hi, Math.max(lo, k));
  const xs = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
  const sx = scale([lo - 0.5, hi + 0.5], [8, w - 8]);
  const top = pmf[Math.floor(n / 2)];
  const sy = scale([0, top * 1.08], [h - 22, 8]);
  const bw = Math.max(1, (w - 16) / xs.length - (xs.length > 60 ? 0 : 1));
  return (
    <Frame caption={`Stel dat de munt eerlijk is. Dan geven de staafjes de kans op elk aantal keer kop bij ${n} worpen. De p-waarde is de kans op een uitkomst die minstens zo ver van ${n / 2} ligt als de jouwe: de rode staafjes samen.`}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`p-waarde ${fmt(pval, 3)} bij ${kk} keer kop uit ${n}`}>
          {xs.map((j) => <rect key={j} x={sx(j) - bw / 2} y={sy(pmf[j])} width={bw} height={sy(0) - sy(pmf[j])} fill={Math.abs(j - n / 2) >= dev - 1e-9 ? 'var(--red)' : 'var(--ink-3)'} opacity={j === kk ? 1 : 0.85} />)}
          <line className="ax" x1={8} x2={w - 8} y1={sy(0)} y2={sy(0)} />
          {[lo, n / 2, hi].map((t) => <text key={t} x={sx(t)} y={h - 6} textAnchor="middle" style={{ fontSize: 11, fill: 'var(--ink-3)' }}>{t}</text>)}
          <line x1={sx(kk)} x2={sx(kk)} y1={8} y2={sy(0)} stroke="var(--ink)" strokeWidth={1.5} strokeDasharray="3 3" />
        </svg>
      </div>
      <div className="readout">
        <span>{kk} keer kop uit {n}: p-waarde = <b className={pval < 0.05 ? 'r' : ''}>{fmt(pval, 3)}</b></span>
        <span>{pval < 0.05 ? 'p < 0,05: "significant", de munt lijkt niet eerlijk' : 'p ≥ 0,05: geen reden om aan de munt te twijfelen'}</span>
      </div>
      <div className="controls">
        <Slider id="ts-k" label="aantal keer kop" value={kk} min={lo} max={hi} step={1} onChange={setK} show={String(kk)} />
      </div>
      <Seg options={[20, 100, 1000].map((v) => ({ v, label: `${v} worpen` }))} value={n} onChange={(v) => { setN(v); setK(Math.round(v / 2 + Math.sqrt(v))); }} />
      <Seg options={[{ v: 'munt', label: 'Eén munt' }, { v: 'veel', label: 'Twintig onderzoeken' }]} value={mode} onChange={setMode} />
    </Frame>
  );
}
