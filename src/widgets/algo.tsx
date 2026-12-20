import { useMemo, useState } from 'react';
import { fmt, scale, Seg, Slider, useInterval, useWidth, Frame, reduceMotion } from './kit';

type Frame_ = { a: number[]; hi: number[]; sorted: number[]; cmp: number; swp: number; note: string };

function recordSort(alg: string, input: number[]): Frame_[] {
  const a = [...input];
  const frames: Frame_[] = [];
  let cmp = 0, swp = 0;
  const sorted = new Set<number>();
  const snap = (hi: number[], note: string) => frames.push({ a: [...a], hi, sorted: [...sorted], cmp, swp, note });
  if (alg === 'bubble') {
    for (let i = 0; i < a.length; i++) {
      let swapped = false;
      for (let j = 0; j < a.length - 1 - i; j++) {
        cmp++; snap([j, j + 1], `vergelijk ${a[j]} en ${a[j + 1]}`);
        if (a[j] > a[j + 1]) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; swp++; swapped = true; snap([j, j + 1], 'wissel'); }
      }
      sorted.add(a.length - 1 - i);
      if (!swapped) { for (let k = 0; k < a.length; k++) sorted.add(k); break; }
    }
  } else if (alg === 'insertion') {
    sorted.add(0);
    for (let i = 1; i < a.length; i++) {
      let j = i;
      while (j > 0) {
        cmp++; snap([j - 1, j], `vergelijk ${a[j - 1]} en ${a[j]}`);
        if (a[j - 1] <= a[j]) break;
        [a[j - 1], a[j]] = [a[j], a[j - 1]]; swp++; j--; snap([j, j + 1], 'schuif op');
      }
      sorted.add(i);
    }
  } else if (alg === 'selection') {
    for (let i = 0; i < a.length; i++) {
      let m = i;
      for (let j = i + 1; j < a.length; j++) { cmp++; snap([m, j], `kleinste tot nu: ${a[m]}`); if (a[j] < a[m]) m = j; }
      if (m !== i) { [a[i], a[m]] = [a[m], a[i]]; swp++; }
      sorted.add(i); snap([i], `${a[i]} staat op zijn plek`);
    }
  } else if (alg === 'merge') {
    const tmp = [...a];
    const rec = (lo: number, hi: number) => {
      if (hi - lo < 1) return;
      const mid = (lo + hi) >> 1;
      rec(lo, mid); rec(mid + 1, hi);
      let i = lo, j = mid + 1;
      for (let k = lo; k <= hi; k++) tmp[k] = a[k];
      for (let k = lo; k <= hi; k++) {
        if (i > mid) a[k] = tmp[j++];
        else if (j > hi) a[k] = tmp[i++];
        else { cmp++; if (tmp[j] < tmp[i]) a[k] = tmp[j++]; else a[k] = tmp[i++]; }
        swp++;
        snap([k], `samenvoegen [${lo}..${hi}]`);
      }
      if (lo === 0 && hi === a.length - 1) for (let k = 0; k < a.length; k++) sorted.add(k);
    };
    rec(0, a.length - 1);
  } else if (alg === 'quick') {
    const rec = (lo: number, hi: number) => {
      if (lo > hi) return;
      if (lo === hi) { sorted.add(lo); return; }
      const pivot = a[hi];
      let i = lo;
      for (let j = lo; j < hi; j++) {
        cmp++; snap([j, hi], `spil ${pivot}: vergelijk ${a[j]}`);
        if (a[j] < pivot) { [a[i], a[j]] = [a[j], a[i]]; swp++; i++; }
      }
      [a[i], a[hi]] = [a[hi], a[i]]; swp++;
      sorted.add(i); snap([i], `spil ${pivot} op zijn plek`);
      rec(lo, i - 1); rec(i + 1, hi);
    };
    rec(0, a.length - 1);
  }
  for (let k = 0; k < a.length; k++) sorted.add(k);
  snap([], 'gesorteerd');
  return frames;
}

function shuffled(n: number, seed: number) {
  let s = seed;
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const a = Array.from({ length: n }, (_, i) => i + 1);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** Sorteeralgoritmen stap voor stap. */
export function Sorter({ alg0 = 'bubble', n0 = 16 }: { alg0?: string; n0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [alg, setAlg] = useState(alg0);
  const [n, setN] = useState(n0);
  const [seed, setSeed] = useState(7);
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(false);
  const frames = useMemo(() => recordSort(alg, shuffled(n, seed)), [alg, n, seed]);
  const f = frames[Math.min(i, frames.length - 1)];
  useInterval(() => setI((v) => { if (v >= frames.length - 1) { setPlay(false); return v; } return v + 1; }), play ? Math.max(12, (reduceMotion() ? 300 : 900) / n) : null);
  const h = Math.round(Math.min(300, Math.max(180, w * 0.42)));
  const bw = (w - 8) / n;
  const reset = () => { setI(0); setPlay(false); };
  return (
    <Frame caption={f.note}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label="Sorteren">
          {f.a.map((v, k) => {
            const hi = f.hi.includes(k), done = f.sorted.includes(k);
            return <rect key={k} x={4 + k * bw + 1} y={h - 4 - (v / n) * (h - 12)} width={Math.max(1, bw - 2)} height={(v / n) * (h - 12)} rx={Math.min(3, bw / 4)} fill={hi ? 'var(--red)' : done ? 'var(--ink)' : 'var(--ink-3)'} opacity={done || hi ? 1 : 0.55} />;
          })}
        </svg>
      </div>
      <div className="readout"><span>vergelijkingen <b>{f.cmp}</b></span><span>verplaatsingen <b>{f.swp}</b></span><span>stap <b>{Math.min(i, frames.length - 1) + 1}/{frames.length}</b></span></div>
      <div className="seg">
        <button onClick={() => setPlay((p) => !p)}>{play ? 'Pauze' : i >= frames.length - 1 ? 'Klaar' : 'Afspelen'}</button>
        <button onClick={() => setI((v) => Math.min(v + 1, frames.length - 1))}>Stap</button>
        <button onClick={() => { setSeed((s) => s + 1); reset(); }}>Schudden</button>
      </div>
      <div className="controls"><Slider id="srt-n" label="aantal elementen" value={n} min={6} max={64} step={1} onChange={(v) => { setN(v); reset(); }} show={String(n)} /></div>
      <Seg options={[{ v: 'bubble', label: 'Bubble' }, { v: 'insertion', label: 'Insertion' }, { v: 'selection', label: 'Selection' }, { v: 'merge', label: 'Merge' }, { v: 'quick', label: 'Quick' }]} value={alg} onChange={(v) => { setAlg(v); reset(); }} />
    </Frame>
  );
}

/** Binair zoeken versus lineair zoeken. */
export function BinarySearch({ n0 = 31 }: { n0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [n, setN] = useState(n0);
  const arr = useMemo(() => { const a: number[] = []; let x = 2; for (let i = 0; i < n; i++) { x += 1 + ((i * 7) % 4); a.push(x); } return a; }, [n]);
  const [target, setTarget] = useState(() => arr[Math.floor(n * 0.7)]);
  const [lo, setLo] = useState(0);
  const [hi, setHi] = useState(n - 1);
  const [log, setLog] = useState<string[]>([]);
  const [found, setFound] = useState<number | null>(null);
  const mid = (lo + hi) >> 1;
  const step = () => {
    if (found !== null || lo > hi) return;
    if (arr[mid] === target) { setFound(mid); setLog((l) => [...l, `a[${mid}] = ${arr[mid]} — gevonden!`]); }
    else if (arr[mid] < target) { setLo(mid + 1); setLog((l) => [...l, `a[${mid}] = ${arr[mid]} < ${target} → rechts verder`]); }
    else { setHi(mid - 1); setLog((l) => [...l, `a[${mid}] = ${arr[mid]} > ${target} → links verder`]); }
  };
  const reset = (t = target, nn = n) => { setLo(0); setHi(nn - 1); setLog([]); setFound(null); setTarget(t); };
  const cols = Math.min(n, w < 500 ? 8 : 16), s = (w - 8) / cols, rows = Math.ceil(n / cols);
  return (
    <Frame caption={`Elke stap halveert het zoekgebied: hooguit ⌈log₂(${n + 1})⌉ = ${Math.ceil(Math.log2(n + 1))} stappen.`}>
      <div ref={ref}>
        <svg className="fig" width={w} height={rows * s + 8} role="img" aria-label="Gesorteerde lijst">
          {arr.map((v, k) => {
            const x = 4 + (k % cols) * s, y = 4 + Math.floor(k / cols) * s;
            const out = k < lo || k > hi;
            const isMid = k === mid && found === null && lo <= hi;
            return <g key={k} opacity={out && found !== k ? 0.25 : 1}>
              <rect x={x + 2} y={y + 2} width={s - 4} height={s - 4} rx={7} fill={found === k ? 'var(--red)' : isMid ? 'var(--ink)' : 'var(--paper)'} stroke="var(--line)" />
              <text x={x + s / 2} y={y + s / 2 + 4} textAnchor="middle" style={{ fontSize: Math.min(14, s / 2.6), fontWeight: 600, fill: found === k || isMid ? 'var(--paper)' : 'var(--ink)' }}>{v}</text>
            </g>;
          })}
        </svg>
      </div>
      <div className="readout"><span>zoek <b>{target}</b></span><span>stappen <b>{log.length}</b></span>{lo > hi && found === null && <span className="r">niet aanwezig</span>}</div>
      {log.length > 0 && <div className="readout" style={{ display: 'grid', gap: 2, fontFamily: 'var(--mono)', fontSize: 13 }}>{log.map((l, k) => <span key={k}>{k + 1}. {l}</span>)}</div>}
      <div className="seg">
        <button onClick={step} disabled={found !== null || lo > hi}>Stap</button>
        <button onClick={() => reset(arr[Math.floor(Math.random() * n)])}>Nieuw doel</button>
        <button onClick={() => reset(arr[n - 1] + 1)}>Zoek iets dat er niet is</button>
      </div>
      <div className="controls"><Slider id="bs-n" label="lengte van de lijst" value={n} min={7} max={127} step={1} onChange={(v) => { setN(v); reset(target, v); }} show={String(n)} /></div>
    </Frame>
  );
}

/** Groeisnelheden: hoeveel stappen kost invoer van grootte n? */
export function Growth({ n0 = 20 }: { n0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [n, setN] = useState(n0);
  const [logY, setLogY] = useState(false);
  const h = Math.round(Math.min(340, Math.max(220, w * 0.55)));
  const fns = [
    { l: 'log n', f: (x: number) => Math.log2(Math.max(1, x)), c: 'var(--ink-3)' },
    { l: 'n', f: (x: number) => x, c: 'var(--blue)' },
    { l: 'n log n', f: (x: number) => x * Math.log2(Math.max(1, x)), c: 'var(--ink)' },
    { l: 'n²', f: (x: number) => x * x, c: 'var(--red)' },
    { l: '2ⁿ', f: (x: number) => 2 ** x, c: 'color-mix(in srgb, var(--red) 55%, var(--ink))' },
  ];
  const ymax = logY ? Math.log10(Math.max(10, 2 ** n)) : n * n * 1.1;
  const sx = scale([1, n], [40, w - 60]), sy = scale([0, ymax], [h - 20, 8]);
  const Y = (v: number) => sy(logY ? Math.log10(Math.max(1, v)) : v);
  return (
    <Frame caption="Bij n = 60 kost 2ⁿ al meer stappen dan er seconden zijn verstreken sinds de oerknal (≈ 4·10¹⁷).">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label="Groeifuncties">
          <line className="ax" x1={40} x2={w - 60} y1={h - 20} y2={h - 20} />
          <line className="ax" x1={40} x2={40} y1={8} y2={h - 20} />
          <text x={w - 60} y={h - 4} textAnchor="end">n = {n}</text>
          {fns.map((F) => {
            let d = '';
            for (let i = 0; i <= 100; i++) { const x = 1 + ((n - 1) * i) / 100; const y = Math.max(8, Y(F.f(x))); d += `${i ? 'L' : 'M'}${sx(x)} ${y}`; }
            const ly = Math.max(14, Y(F.f(n)));
            return <g key={F.l}><path d={d} fill="none" stroke={F.c} strokeWidth={2.3} /><text x={w - 56} y={ly + 4} style={{ fill: F.c, fontWeight: 700 }}>{F.l}</text></g>;
          })}
        </svg>
      </div>
      <div className="readout">{fns.map((F) => <span key={F.l}>{F.l}: <b>{fmt(F.f(n), 0)}</b></span>)}</div>
      <div className="controls"><Slider id="gr-n" label="invoergrootte n" value={n} min={2} max={64} step={1} onChange={setN} show={String(n)} /></div>
      <Seg options={[{ v: 0, label: 'Lineaire as' }, { v: 1, label: 'Logaritmische as' }]} value={logY ? 1 : 0} onChange={(v) => setLogY(v === 1)} />
    </Frame>
  );
}

/** De aanroepboom van fib(n), met en zonder memoisatie. */
export function FibTree({ n0 = 6 }: { n0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [n, setN] = useState(n0);
  const [memo, setMemo] = useState(false);
  type T = { n: number; kids: T[]; cached: boolean };
  const tree = useMemo(() => {
    const seen = new Set<number>();
    let calls = 0;
    const build = (k: number): T => {
      calls++;
      if (memo && seen.has(k)) return { n: k, kids: [], cached: true };
      const t: T = { n: k, kids: k < 2 ? [] : [build(k - 1), build(k - 2)], cached: false };
      if (memo) seen.add(k);
      return t;
    };
    const t = build(n);
    return { t, calls };
  }, [n, memo]);
  // lay-out: bladeren van links naar rechts
  const nodes: { x: number; y: number; n: number; cached: boolean; px?: number; py?: number }[] = [];
  let leaf = 0;
  const depthOf = (t: T): number => 1 + Math.max(0, ...t.kids.map(depthOf));
  const D = depthOf(tree.t);
  const place = (t: T, d: number, px?: number, py?: number): number => {
    let x: number;
    const myIndex = nodes.length;
    nodes.push({ x: 0, y: d, n: t.n, cached: t.cached, px, py });
    if (!t.kids.length) x = leaf++;
    else { const xs = t.kids.map((k) => place(k, d + 1)); x = (xs[0] + xs[xs.length - 1]) / 2; }
    nodes[myIndex].x = x;
    return x;
  };
  place(tree.t, 0);
  const h = Math.round(Math.min(380, 40 + D * 46));
  const sx = (x: number) => 14 + (x / Math.max(1, leaf - 1)) * (w - 28);
  const sy = (d: number) => 18 + d * ((h - 36) / Math.max(1, D - 1));
  // ouders koppelen
  const stack: number[] = [];
  const edges: [number, number][] = [];
  nodes.forEach((nd, i) => { while (stack.length && nodes[stack[stack.length - 1]].y >= nd.y) stack.pop(); if (stack.length) edges.push([stack[stack.length - 1], i]); stack.push(i); });
  const r = Math.max(3, Math.min(12, (w / Math.max(1, leaf)) * 0.35));
  return (
    <Frame caption={memo ? 'Met memoisatie wordt elke fib(k) maar één keer echt berekend; grijze knopen komen uit het geheugen.' : 'Zonder memoisatie wordt hetzelfde werk steeds opnieuw gedaan.'}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label="Aanroepboom">
          {edges.map(([a, b], i) => <line key={i} x1={sx(nodes[a].x)} y1={sy(nodes[a].y)} x2={sx(nodes[b].x)} y2={sy(nodes[b].y)} stroke="var(--ink-3)" strokeWidth={1.2} />)}
          {nodes.map((nd, i) => <g key={i}><circle cx={sx(nd.x)} cy={sy(nd.y)} r={r} fill={nd.cached ? 'var(--paper-3)' : nd.n === 2 ? 'var(--red)' : 'var(--paper)'} stroke={nd.cached ? 'var(--ink-3)' : 'var(--ink)'} strokeWidth={1.5} />{r >= 9 && <text x={sx(nd.x)} y={sy(nd.y) + 4} textAnchor="middle" style={{ fontSize: 11, fontWeight: 700, fill: nd.n === 2 && !nd.cached ? '#fff' : 'var(--ink)' }}>{nd.n}</text>}</g>)}
        </svg>
      </div>
      <div className="readout"><span>aanroepen <b>{tree.calls}</b></span><span>rood = fib(2), telkens opnieuw berekend</span></div>
      <div className="controls"><Slider id="fib-n" label="n" value={n} min={2} max={memo ? 20 : 10} step={1} onChange={setN} show={String(n)} /></div>
      <Seg options={[{ v: 0, label: 'Naïef' }, { v: 1, label: 'Met memoisatie' }]} value={memo ? 1 : 0} onChange={(v) => { setMemo(v === 1); if (v === 0) setN((x) => Math.min(x, 10)); }} />
    </Frame>
  );
}

/** Breadth-first search in een doolhof. */
export function Maze({ algo0 = 'bfs' }: { algo0?: 'bfs' | 'dfs' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const C = 15, R = 9;
  const walls = useMemo(() => {
    const s = new Set<number>();
    const pat = ['...............', '.###.#####.###.', '.#.....#.....#.', '.#.###.#.###.#.', '...#...#...#...', '##.#.#####.#.##', '...#.....#.#...', '.#####.#.#.###.', '.......#.......'];
    pat.forEach((row, y) => row.split('').forEach((c, x) => { if (c === '#') s.add(y * C + x); }));
    return s;
  }, []);
  const [algo, setAlgo] = useState(algo0);
  const [k, setK] = useState(0);
  const [play, setPlay] = useState(false);
  const start = 0, goal = R * C - 1;
  const { order, parent } = useMemo(() => {
    const order: number[] = [];
    const parent = new Map<number, number>();
    const seen = new Set([start]);
    const frontier = [start];
    while (frontier.length) {
      const cur = algo === 'bfs' ? frontier.shift()! : frontier.pop()!;
      order.push(cur);
      if (cur === goal) break;
      const x = cur % C, y = Math.floor(cur / C);
      for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
        const nx = x + dx, ny = y + dy, id = ny * C + nx;
        if (nx < 0 || ny < 0 || nx >= C || ny >= R || walls.has(id) || seen.has(id)) continue;
        seen.add(id); parent.set(id, cur); frontier.push(id);
      }
    }
    return { order, parent };
  }, [algo, walls, goal]);
  useInterval(() => setK((v) => { if (v >= order.length) { setPlay(false); return v; } return v + 1; }), play ? (reduceMotion() ? 120 : 45) : null);
  const visited = new Set(order.slice(0, k));
  const path = new Set<number>();
  if (k >= order.length) { let c: number | undefined = goal; while (c !== undefined) { path.add(c); c = parent.get(c); } }
  const s = (w - 8) / C;
  return (
    <Frame caption={algo === 'bfs' ? 'BFS verkent laag voor laag, als een golf. Het eerste pad naar het doel is gegarandeerd het kortste.' : 'DFS duikt zo diep mogelijk één kant op. Het vindt een pad, maar niet per se het kortste.'}>
      <div ref={ref}>
        <svg className="fig" width={w} height={R * s + 8} role="img" aria-label="Doolhof">
          {Array.from({ length: C * R }, (_, id) => {
            const x = 4 + (id % C) * s, y = 4 + Math.floor(id / C) * s;
            const fill = walls.has(id) ? 'var(--ink)' : path.has(id) ? 'var(--red)' : visited.has(id) ? 'color-mix(in srgb, var(--blue) 30%, var(--paper))' : 'var(--paper)';
            return <rect key={id} x={x + 1} y={y + 1} width={s - 2} height={s - 2} rx={3} fill={fill} />;
          })}
          <text x={4 + s / 2} y={4 + s / 2 + 4} textAnchor="middle" style={{ fontWeight: 800, fill: 'var(--ink)' }}>S</text>
          <text x={4 + (C - 0.5) * s} y={4 + (R - 0.5) * s + 4} textAnchor="middle" style={{ fontWeight: 800, fill: path.size ? '#fff' : 'var(--ink)' }}>D</text>
        </svg>
      </div>
      <div className="readout"><span>bezocht <b>{Math.min(k, order.length)}</b></span>{path.size > 0 && <span className="r">padlengte <b>{path.size - 1}</b></span>}</div>
      <div className="seg">
        <button onClick={() => setPlay((p) => !p)}>{play ? 'Pauze' : 'Afspelen'}</button>
        <button onClick={() => setK((v) => Math.min(v + 1, order.length))}>Stap</button>
        <button onClick={() => { setK(0); setPlay(false); }}>Opnieuw</button>
      </div>
      <Seg options={[{ v: 'bfs', label: 'Breedte eerst (BFS)' }, { v: 'dfs', label: 'Diepte eerst (DFS)' }]} value={algo} onChange={(v) => { setAlgo(v); setK(0); setPlay(false); }} />
    </Frame>
  );
}
