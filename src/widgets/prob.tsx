import { useEffect, useRef, useState } from 'react';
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
