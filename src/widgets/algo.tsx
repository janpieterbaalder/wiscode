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

// ---------- kortste paden: Dijkstra en A* ----------

const DJ_POS: Record<string, [number, number]> = { A: [30, 110], B: [125, 40], C: [125, 180], D: [220, 40], E: [220, 180], F: [312, 110] };
const DJ_EDGES: [string, string, number][] = [['A', 'B', 4], ['A', 'C', 2], ['C', 'B', 1], ['B', 'D', 5], ['C', 'E', 10], ['D', 'E', 3], ['D', 'F', 6], ['E', 'F', 2]];
type DjFrame = { dist: Record<string, number>; prev: Record<string, string>; done: string[]; cur: string | null; queue: [string, number][]; note: string };

function dijkstraFrames(): DjFrame[] {
  const nodes = Object.keys(DJ_POS);
  const dist: Record<string, number> = Object.fromEntries(nodes.map((n) => [n, Infinity]));
  const prev: Record<string, string> = {};
  dist.A = 0;
  const done: string[] = [];
  let queue: [string, number][] = [['A', 0]];
  const frames: DjFrame[] = [{ dist: { ...dist }, prev: { ...prev }, done: [], cur: null, queue: [...queue], note: 'Begin: A heeft afstand 0, de rest nog ∞. A staat in de wachtrij.' }];
  while (queue.length) {
    queue.sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0]));
    const [u] = queue.shift()!;
    if (done.includes(u)) continue;
    done.push(u);
    const changed: string[] = [];
    for (const [x, y, w] of DJ_EDGES) {
      const v = x === u ? y : y === u ? x : null;
      if (!v || done.includes(v)) continue;
      if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; prev[v] = u; queue.push([v, dist[v]]); changed.push(`${v} → ${dist[v]}`); }
    }
    queue = queue.filter(([n, d]) => !done.includes(n) && d === dist[n]);
    frames.push({ dist: { ...dist }, prev: { ...prev }, done: [...done], cur: u, queue: [...queue].sort((a, b) => a[1] - b[1]), note: `${u} heeft de kleinste afstand in de wachtrij (${dist[u]}), dus die ligt nu vast. ${changed.length ? 'Verbeterd: ' + changed.join(', ') + '.' : 'Geen buur wordt korter.'}` });
  }
  return frames;
}

const GRID_C = 15, GRID_R = 9;
const GRID_WALLS = new Set<number>([2, 3, 4, 5, 6].map((y) => y * GRID_C + 7));
function gridSearch(astar: boolean) {
  const start = 4 * GRID_C, goal = 4 * GRID_C + 14;
  const g = new Map<number, number>([[start, 0]]);
  const parent = new Map<number, number>();
  const done = new Set<number>();
  const order: number[] = [];
  const h = (id: number) => (astar ? Math.abs((id % GRID_C) - (goal % GRID_C)) + Math.abs(Math.floor(id / GRID_C) - Math.floor(goal / GRID_C)) : 0);
  let pq: [number, number, number, number][] = [[h(start), h(start), 0, start]];
  let cnt = 0;
  while (pq.length) {
    pq.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
    const [, , , u] = pq.shift()!;
    if (done.has(u)) continue;
    done.add(u); order.push(u);
    if (u === goal) break;
    const x = u % GRID_C, y = Math.floor(u / GRID_C);
    for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
      const nx = x + dx, ny = y + dy, v = ny * GRID_C + nx;
      if (nx < 0 || ny < 0 || nx >= GRID_C || ny >= GRID_R || GRID_WALLS.has(v)) continue;
      const ng = g.get(u)! + 1;
      if (!g.has(v) || ng < g.get(v)!) { g.set(v, ng); parent.set(v, u); pq.push([ng + h(v), h(v), ++cnt, v]); }
    }
  }
  return { order, parent, start, goal };
}

/** Dijkstra stap voor stap in een gewogen graaf, en Dijkstra tegen A* in een rooster. */
export function Dijkstra({ mode0 = 'graaf' }: { mode0?: 'graaf' | 'rooster' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [mode, setMode] = useState(mode0);
  const [k, setK] = useState(0);
  const [alg, setAlg] = useState<'dijkstra' | 'astar'>('dijkstra');
  const [play, setPlay] = useState(false);
  const frames = useMemo(dijkstraFrames, []);
  const grid = useMemo(() => gridSearch(alg === 'astar'), [alg]);
  const max = mode === 'graaf' ? frames.length - 1 : grid.order.length;
  useInterval(() => setK((v) => { if (v >= max) { setPlay(false); return v; } return v + 1; }), play ? (mode === 'graaf' ? 900 : reduceMotion() ? 120 : 40) : null);
  const reset = () => { setK(0); setPlay(false); };
  const controls = (
    <div className="seg">
      <button onClick={() => setPlay((p) => !p)}>{play ? 'Pauze' : 'Afspelen'}</button>
      <button onClick={() => setK((v) => Math.min(v + 1, max))}>Stap</button>
      <button onClick={reset}>Opnieuw</button>
    </div>
  );
  if (mode === 'rooster') {
    const visited = new Set(grid.order.slice(0, k));
    const path = new Set<number>();
    if (k >= grid.order.length) { let c: number | undefined = grid.goal; while (c !== undefined) { path.add(c); c = grid.parent.get(c); } }
    const s = (w - 8) / GRID_C;
    return (
      <Frame caption={alg === 'dijkstra' ? 'Dijkstra breidt in alle richtingen even ver uit, als een cirkel. Hij weet niet waar het doel ligt.' : 'A* kiest steeds het vakje met de kleinste afgelegde afstand plus geschatte rest. Zo zoekt hij gericht naar het doel.'}>
        <div ref={ref}>
          <svg className="fig" width={w} height={GRID_R * s + 8} role="img" aria-label={`${alg === 'dijkstra' ? 'Dijkstra' : 'A*'} in een rooster`}>
            {Array.from({ length: GRID_C * GRID_R }, (_, id) => {
              const x = 4 + (id % GRID_C) * s, y = 4 + Math.floor(id / GRID_C) * s;
              const fill = GRID_WALLS.has(id) ? 'var(--ink)' : path.has(id) ? 'var(--red)' : visited.has(id) ? 'color-mix(in srgb, var(--blue) 30%, var(--paper))' : 'var(--paper)';
              return <rect key={id} x={x + 1} y={y + 1} width={s - 2} height={s - 2} rx={3} fill={fill} stroke="var(--line)" strokeWidth={0.75} />;
            })}
            <text x={4 + s / 2} y={4 + 4.5 * s + 4} textAnchor="middle" style={{ fontWeight: 800, fill: path.size ? '#fff' : 'var(--ink)' }}>S</text>
            <text x={4 + 14.5 * s} y={4 + 4.5 * s + 4} textAnchor="middle" style={{ fontWeight: 800, fill: path.size ? '#fff' : 'var(--ink)' }}>D</text>
          </svg>
        </div>
        <div className="readout"><span>bekeken vakjes: <b>{Math.min(k, grid.order.length)}</b></span>{path.size > 0 && <span className="r">kortste pad: <b>{path.size - 1}</b> stappen</span>}</div>
        {controls}
        <Seg options={[{ v: 'dijkstra', label: 'Dijkstra' }, { v: 'astar', label: 'A*' }]} value={alg} onChange={(v) => { setAlg(v); reset(); }} />
        <Seg options={[{ v: 'graaf', label: 'Graaf' }, { v: 'rooster', label: 'Rooster' }]} value={mode} onChange={(v) => { setMode(v); reset(); }} />
      </Frame>
    );
  }
  const f = frames[Math.min(k, frames.length - 1)];
  const last = k >= frames.length - 1;
  const onPath = new Set<string>();
  if (last) { let c: string | undefined = 'F'; while (c && f.prev[c]) { onPath.add(`${f.prev[c]}${c}`); onPath.add(`${c}${f.prev[c]}`); c = f.prev[c]; } }
  const tree = new Set(Object.entries(f.prev).flatMap(([v, u]) => [`${u}${v}`, `${v}${u}`]));
  return (
    <Frame caption="Het getal bij elke weg is de lengte. Bij elke knoop staat de kortste afstand vanaf A die tot nu toe bekend is. Blauw: ligt vast. Rood: wordt nu vastgelegd.">
      <svg className="fig" viewBox="0 0 340 222" role="img" aria-label="Gewogen graaf met Dijkstra" style={{ maxHeight: 320 }}>
        {DJ_EDGES.map(([a, b, wt]) => {
          const [x1, y1] = DJ_POS[a], [x2, y2] = DJ_POS[b];
          const hot = onPath.has(`${a}${b}`), inTree = tree.has(`${a}${b}`);
          return (
            <g key={a + b}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={hot ? 'var(--red)' : inTree ? 'var(--blue)' : 'var(--ink-3)'} strokeWidth={hot ? 4 : inTree ? 2.5 : 1.5} />
              <rect x={(x1 + x2) / 2 - 11} y={(y1 + y2) / 2 - 10} width={22} height={20} rx={5} fill="var(--paper-2)" />
              <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 + 5} textAnchor="middle" style={{ fontSize: 13, fontWeight: 700, fill: 'var(--ink-2)' }}>{wt}</text>
            </g>
          );
        })}
        {Object.entries(DJ_POS).map(([n, [x, y]]) => {
          const isDone = f.done.includes(n), isCur = f.cur === n;
          const ly = y < 60 ? y - 24 : y > 160 ? y + 34 : y - 26;
          return (
            <g key={n}>
              <circle cx={x} cy={y} r={16} fill={isCur ? 'var(--red)' : isDone ? 'var(--blue)' : 'var(--paper)'} stroke="var(--ink)" strokeWidth={2} />
              <text x={x} y={y + 5} textAnchor="middle" style={{ fontWeight: 800, fontSize: 14, fill: isCur || isDone ? '#fff' : 'var(--ink)' }}>{n}</text>
              <text x={x} y={ly} textAnchor="middle" style={{ fontWeight: 800, fontSize: 14, fill: isCur ? 'var(--red)' : 'var(--ink)' }}>{Number.isFinite(f.dist[n]) ? f.dist[n] : '∞'}</text>
            </g>
          );
        })}
      </svg>
      <div className="readout" style={{ display: 'grid', gap: 4 }} aria-live="polite">
        <span>{last ? `Klaar. De kortste route van A naar F is ${f.dist.F} lang.` : f.note}</span>
        <span>wachtrij: <b>{f.queue.length ? f.queue.map(([n, d]) => `${n} (${d})`).join(', ') : 'leeg'}</b></span>
      </div>
      {controls}
      <Seg options={[{ v: 'graaf', label: 'Graaf' }, { v: 'rooster', label: 'Rooster' }]} value={mode} onChange={(v) => { setMode(v); reset(); }} />
    </Frame>
  );
}

// ---------- hashing ----------

const HASH_WORDS = ['kat', 'tak', 'hond', 'vis', 'pot', 'top', 'melk', 'klem', 'muis', 'boom', 'huis', 'fiets', 'appel', 'peer', 'rest', 'ster'];
const hashSom = (s: string) => Array.from(s).reduce((a, c) => a + c.codePointAt(0)!, 0);
const hash31 = (s: string) => Array.from(s).reduce((a, c) => (a * 31 + c.codePointAt(0)!) % 1000000007, 0);

/** Een hashtabel met laatjes: kies de hashfunctie en het aantal laatjes. */
export function HashTable() {
  const [words, setWords] = useState<string[]>(['kat', 'hond', 'vis']);
  const [fn, setFn] = useState<'som' | 'beter'>('som');
  const [m, setM] = useState(10);
  const [txt, setTxt] = useState('');
  const h = fn === 'som' ? hashSom : hash31;
  const buckets: string[][] = Array.from({ length: m }, () => []);
  for (const wd of words) buckets[h(wd) % m].push(wd);
  const longest = Math.max(...buckets.map((b) => b.length));
  const last = words[words.length - 1];
  const add = (wd: string) => { const v = wd.trim().toLowerCase(); if (v && !words.includes(v)) setWords([...words, v]); };
  const nextWord = HASH_WORDS.find((x) => !words.includes(x));
  const explainLast = last ? (fn === 'som'
    ? `${last}: ${Array.from(last).map((c) => c.codePointAt(0)).join(' + ')} = ${hashSom(last)} → laatje ${hashSom(last) % m}`
    : `${last}: h = ${hash31(last)} → laatje ${hash31(last) % m}`) : '';
  return (
    <Frame caption={fn === 'som' ? 'Hashfunctie: tel de lettercodes op. Het laatje is de rest bij deling door het aantal laatjes.' : 'Betere hashfunctie: h = 31·h + lettercode, letter voor letter. Nu telt ook de volgorde van de letters.'}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 6, padding: 4 }}>
        {buckets.map((b, i) => (
          <div key={i} style={{ minHeight: 52, borderRadius: 8, padding: '3px 4px', background: b.length > 1 ? 'var(--red-fill)' : 'var(--paper)', boxShadow: 'inset 0 0 0 1.5px var(--line)' }}>
            <div style={{ font: '700 11px var(--mono)', color: 'var(--ink-3)' }}>{i}</div>
            {b.map((wd) => <div key={wd} style={{ font: '600 12px/1.35 var(--mono)', overflowWrap: 'anywhere', color: wd === last ? 'var(--red)' : 'var(--ink)' }}>{wd}</div>)}
          </div>
        ))}
      </div>
      <div className="readout" style={{ display: 'grid', gap: 4 }}>
        {explainLast && <span>{explainLast}</span>}
        <span>{words.length} sleutels in {m} laatjes · vullingsgraad <b>{(words.length / m).toFixed(2).replace('.', ',')}</b> · langste rij <b className={longest > 1 ? 'r' : undefined}>{longest}</b></span>
      </div>
      <div className="field" style={{ margin: '6px 4px 0' }}>
        <label htmlFor="hash-in">Eigen woord</label>
        <div style={{ display: 'flex', gap: 6 }}>
          <input id="hash-in" className="input" value={txt} onChange={(e) => setTxt(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { add(txt); setTxt(''); } }} autoComplete="off" spellCheck={false} />
        </div>
      </div>
      <div className="seg">
        <button onClick={() => { add(txt); setTxt(''); }} disabled={!txt.trim()}>Voeg toe</button>
        <button onClick={() => nextWord && add(nextWord)} disabled={!nextWord}>{nextWord ? `+ ${nextWord}` : 'Alle woorden erin'}</button>
        <button onClick={() => setWords([])}>Leeg</button>
      </div>
      <Seg options={[{ v: 'som', label: 'Som van letters' }, { v: 'beter', label: '31·h + letter' }]} value={fn} onChange={setFn} />
      <Seg options={[10, 13, 29].map((v) => ({ v, label: `${v} laatjes` }))} value={m} onChange={setM} />
    </Frame>
  );
}

// ---------- minimale opspannende boom (Kruskal) ----------

const MST_POS: [number, number][] = [[30, 60], [110, 25], [200, 40], [305, 30], [60, 175], [150, 120], [240, 150], [318, 178]];
const MST_EDGES: [number, number, number][] = [[0, 1, 4], [0, 4, 6], [0, 5, 7], [1, 2, 5], [1, 5, 3], [2, 3, 6], [2, 5, 4], [2, 6, 5], [3, 6, 4], [3, 7, 8], [4, 5, 5], [5, 6, 6], [6, 7, 3]];

/** Kruskal: neem de kanten van kort naar lang, behalve als ze een kringetje maken. */
export function Kruskal() {
  const [k, setK] = useState(0);
  const sorted = useMemo(() => [...MST_EDGES].map((e, i) => ({ e, i })).sort((a, b) => a.e[2] - b.e[2] || a.i - b.i).map((x) => x.e), []);
  const verdict = useMemo(() => {
    const p = MST_POS.map((_, i) => i);
    const find = (x: number): number => (p[x] === x ? x : (p[x] = find(p[x])));
    return sorted.map(([a, b]) => { const ra = find(a), rb = find(b); if (ra === rb) return false; p[ra] = rb; return true; });
  }, [sorted]);
  const taken = sorted.filter((_, i) => i < k && verdict[i]);
  const total = taken.reduce((s, e) => s + e[2], 0);
  const cur = k < sorted.length ? sorted[k] : null;
  const prevE = k > 0 ? sorted[k - 1] : null;
  const prevOk = k > 0 ? verdict[k - 1] : null;
  const done = taken.length === MST_POS.length - 1;
  const state = (i: number) => (i >= k ? 'open' : verdict[i] ? 'in' : 'uit');
  return (
    <Frame caption="Acht dorpen en mogelijke kabels met hun lengte. Kruskal bekijkt de kabels van kort naar lang. Rood: aangelegd. Gestippeld: overgeslagen, want die zou een kringetje maken.">
      <svg className="fig" viewBox="0 0 340 205" role="img" aria-label="Graaf met minimale opspannende boom" style={{ maxHeight: 300 }}>
        {sorted.map(([a, b, wt], i) => {
          const [x1, y1] = MST_POS[a], [x2, y2] = MST_POS[b];
          const st = state(i), isCur = !done && cur && cur[0] === a && cur[1] === b;
          return (
            <g key={`${a}-${b}`}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={st === 'in' ? 'var(--red)' : isCur ? 'var(--blue)' : 'var(--ink-3)'} strokeWidth={st === 'in' ? 4 : isCur ? 3 : 1.5} strokeDasharray={st === 'uit' ? '4 4' : undefined} opacity={st === 'uit' ? 0.6 : 1} />
              <rect x={(x1 + x2) / 2 - 9} y={(y1 + y2) / 2 - 9} width={18} height={18} rx={4} fill="var(--paper-2)" />
              <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 + 4.5} textAnchor="middle" style={{ fontSize: 12, fontWeight: 700, fill: isCur ? 'var(--blue)' : 'var(--ink-2)' }}>{wt}</text>
            </g>
          );
        })}
        {MST_POS.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={12} fill="var(--paper)" stroke="var(--ink)" strokeWidth={2} /><text x={x} y={y + 4.5} textAnchor="middle" style={{ fontSize: 12, fontWeight: 800, fill: 'var(--ink)' }}>{i + 1}</text></g>)}
      </svg>
      <div className="readout" style={{ display: 'grid', gap: 4 }} aria-live="polite">
        <span>{prevE ? `Kabel ${prevE[0] + 1}–${prevE[1] + 1} (${prevE[2]}): ${prevOk ? 'verbindt twee losse stukken, dus aanleggen.' : 'beide dorpen zijn al verbonden, dus overslaan.'}` : 'Druk op "Volgende kabel".'}</span>
        <span>aangelegd: <b>{taken.length}</b> van de {MST_POS.length - 1} kabels · totale lengte <b className="r">{total}</b>{done ? ' · klaar' : ''}</span>
      </div>
      <div className="seg">
        <button onClick={() => setK((v) => Math.min(v + 1, sorted.length))} disabled={k >= sorted.length}>Volgende kabel</button>
        <button onClick={() => setK(sorted.length)}>Alles</button>
        <button onClick={() => setK(0)}>Opnieuw</button>
      </div>
    </Frame>
  );
}

// ---------- stroomnetwerken ----------

const FL_POS: Record<string, [number, number]> = { s: [25, 110], a: [125, 40], b: [125, 180], c: [225, 40], d: [225, 180], t: [315, 110] };
const FL_EDGES: [string, string, number][] = [['s', 'a', 9], ['s', 'b', 8], ['a', 'c', 6], ['a', 'd', 4], ['b', 'd', 7], ['c', 't', 8], ['d', 'c', 3], ['d', 't', 9]];
type FlFrame = { flow: Record<string, number>; path: string[]; push: number; total: number; cut: string[] | null };

function flowFrames(): FlFrame[] {
  const rest: Record<string, Record<string, number>> = {};
  for (const n of Object.keys(FL_POS)) rest[n] = {};
  for (const [u, v, c] of FL_EDGES) { rest[u][v] = c; rest[v][u] = rest[v][u] ?? 0; }
  const flow: Record<string, number> = Object.fromEntries(FL_EDGES.map(([u, v]) => [u + v, 0]));
  const frames: FlFrame[] = [{ flow: { ...flow }, path: [], push: 0, total: 0, cut: null }];
  let total = 0;
  for (let guard = 0; guard < 50; guard++) {
    const prev: Record<string, string | null> = { s: null };
    const q = ['s'];
    while (q.length && !('t' in prev)) {
      const u = q.shift()!;
      for (const [v, c] of Object.entries(rest[u])) if (c > 0 && !(v in prev)) { prev[v] = u; q.push(v); }
    }
    if (!('t' in prev)) {
      return [...frames, { flow: { ...flow }, path: [], push: 0, total, cut: Object.keys(prev) }];
    }
    const path = ['t'];
    let k = Infinity;
    for (let v = 't'; prev[v] !== null; v = prev[v]!) { k = Math.min(k, rest[prev[v]!][v]); path.unshift(prev[v]!); }
    for (let i = 0; i + 1 < path.length; i++) {
      const u = path[i], v = path[i + 1];
      rest[u][v] -= k; rest[v][u] += k;
      if (u + v in flow) flow[u + v] += k; else flow[v + u] -= k;
    }
    total += k;
    frames.push({ flow: { ...flow }, path, push: k, total, cut: null });
  }
  return frames;
}

/** Ford–Fulkerson (met BFS): steeds een pad met ruimte vinden en vol duwen; aan het eind de minimale snede. */
export function FlowNet() {
  const frames = useMemo(flowFrames, []);
  const [k, setK] = useState(0);
  const f = frames[k];
  const onPath = new Set(f.path.slice(0, -1).map((u, i) => u + f.path[i + 1]));
  const cutSet = f.cut ? new Set(f.cut) : null;
  const isCut = (u: string, v: string) => !!cutSet && cutSet.has(u) && !cutSet.has(v);
  return (
    <Frame caption="Bij elke pijl: stroom / capaciteit. Van bron s naar put t. Elke stap zoekt een pad waar nog ruimte is en duwt er zoveel doorheen als het smalste stuk toelaat.">
      <svg className="fig" viewBox="0 0 340 222" role="img" aria-label="Stroomnetwerk" style={{ maxHeight: 320 }}>
        <defs>
          <marker id="fl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke" /></marker>
        </defs>
        {FL_EDGES.map(([u, v, c]) => {
          const [x1, y1] = FL_POS[u], [x2, y2] = FL_POS[v];
          const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
          const fl = f.flow[u + v], hot = onPath.has(u + v), cut = isCut(u, v);
          const col = hot ? 'var(--red)' : cut ? 'var(--red)' : fl > 0 ? 'var(--blue)' : 'var(--ink-3)';
          const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
          const lx = u === 'd' && v === 'c' ? mx + 22 : u === 'a' && v === 'd' ? mx - 18 : mx;
          return (
            <g key={u + v}>
              <line x1={x1 + ux * 17} y1={y1 + uy * 17} x2={x2 - ux * 19} y2={y2 - uy * 19} stroke={col} strokeWidth={hot ? 4 : fl === c ? 3 : 2} strokeDasharray={cut ? '6 4' : undefined} markerEnd="url(#fl-arrow)" />
              <rect x={lx - 17} y={my - 10} width={34} height={20} rx={5} fill="var(--paper-2)" />
              <text x={lx} y={my + 5} textAnchor="middle" style={{ fontSize: 12.5, fontWeight: fl === c ? 800 : 600, fill: hot ? 'var(--red)' : 'var(--ink-2)' }}>{fl}/{c}</text>
            </g>
          );
        })}
        {Object.entries(FL_POS).map(([n, [x, y]]) => {
          const side = cutSet ? cutSet.has(n) : null;
          return <g key={n}><circle cx={x} cy={y} r={16} fill={side === true ? 'var(--blue)' : 'var(--paper)'} stroke="var(--ink)" strokeWidth={2} /><text x={x} y={y + 5} textAnchor="middle" style={{ fontWeight: 800, fontSize: 15, fill: side === true ? '#fff' : 'var(--ink)' }}>{n}</text></g>;
        })}
      </svg>
      <div className="readout" style={{ display: 'grid', gap: 4 }} aria-live="polite">
        <span>{f.cut ? `Geen pad met ruimte meer. Blauw: wat vanuit s nog bereikbaar is. De gestippelde pijlen vormen de minimale snede: samen ${FL_EDGES.filter(([u, v]) => isCut(u, v)).reduce((s, e) => s + e[2], 0)}.` : f.path.length ? `Pad ${f.path.join(' → ')}: het smalste stuk laat ${f.push} door.` : 'Nog niets stroomt. Druk op "Volgend pad".'}</span>
        <span>totale stroom: <b className="r">{f.total}</b></span>
      </div>
      <div className="seg">
        <button onClick={() => setK((v) => Math.min(v + 1, frames.length - 1))} disabled={k >= frames.length - 1}>Volgend pad</button>
        <button onClick={() => setK(0)}>Opnieuw</button>
      </div>
    </Frame>
  );
}
