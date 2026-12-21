import { useState } from 'react';
import { Seg, useWidth, Frame } from './kit';

// ---------- waarheidstabel ----------

type Op = 'en' | 'of' | 'als' | 'asa';
const OPS: Record<Op, { label: string; sym: string; f: (p: boolean, q: boolean) => boolean; zin: (p: string, q: string) => string }> = {
  en: { label: 'en', sym: '∧', f: (p, q) => p && q, zin: (p, q) => `${p} én ${q}` },
  of: { label: 'of', sym: '∨', f: (p, q) => p || q, zin: (p, q) => `${p} of ${q} (of allebei)` },
  als: { label: 'als … dan', sym: '⇒', f: (p, q) => !p || q, zin: () => 'als P, dan Q' },
  asa: { label: 'precies als', sym: '⇔', f: (p, q) => p === q, zin: () => 'P precies als Q' },
};

/** Twee schakelaars en een waarheidstabel: welke rij is nu aan de beurt? */
export function Truth({ op0 = 'als', ops = ['en', 'of', 'als', 'asa'], p = 'het regent', q = 'de straat is nat' }: { op0?: Op; ops?: Op[]; p?: string; q?: string }) {
  const [op, setOp] = useState<Op>(op0);
  const [P, setP] = useState(true);
  const [Q, setQ] = useState(true);
  const o = OPS[op];
  const val = o.f(P, Q);
  const rows: [boolean, boolean][] = [[true, true], [true, false], [false, true], [false, false]];
  const W = (b: boolean) => (b ? 'waar' : 'onwaar');
  return (
    <Frame caption={op === 'als' ? 'Een belofte "als P, dan Q" is alleen gebroken als P waar is en Q niet. Regent het niet, dan is de belofte niet geschonden.' : 'Zet de schakelaars om en kijk welke rij van de tabel oplicht.'}>
      <div className="truth">
        <div className="truth-switches">
          <button className={'tswitch' + (P ? ' on' : '')} aria-pressed={P} onClick={() => setP((v) => !v)}><b>P</b> {p}: <span>{W(P)}</span></button>
          <button className={'tswitch' + (Q ? ' on' : '')} aria-pressed={Q} onClick={() => setQ((v) => !v)}><b>Q</b> {q}: <span>{W(Q)}</span></button>
        </div>
        <table className="ttable">
          <thead><tr><th>P</th><th>Q</th><th>P {o.sym} Q</th></tr></thead>
          <tbody>
            {rows.map(([a, b], i) => (
              <tr key={i} className={a === P && b === Q ? 'cur' : ''}>
                <td>{a ? 'w' : 'o'}</td><td>{b ? 'w' : 'o'}</td><td className={o.f(a, b) ? 'ok' : 'no'}>{o.f(a, b) ? 'w' : 'o'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="readout" style={{ fontSize: 16 }}>
        <span>"{o.zin(p, q)}" is <b className={val ? 'r' : ''}>{W(val)}</b>{op === 'als' && !P ? ' (P is onwaar, dus er is niets beloofd)' : ''}</span>
      </div>
      {ops.length > 1 && <Seg options={ops.map((v) => ({ v, label: OPS[v].label }))} value={op} onChange={setOp} />}
    </Frame>
  );
}

// ---------- in één lijn tekenen (Euler) ----------

type G = { nodes: { id: string; x: number; y: number }[]; edges: [number, number][]; aspect: number };
const GRAPHS: Record<string, G & { label: string }> = {
  huisje: {
    label: 'Huis van Sinterklaas',
    aspect: 0.95,
    nodes: [{ id: '1', x: 0.18, y: 0.95 }, { id: '2', x: 0.82, y: 0.95 }, { id: '3', x: 0.18, y: 0.45 }, { id: '4', x: 0.82, y: 0.45 }, { id: '5', x: 0.5, y: 0.06 }],
    edges: [[0, 1], [0, 2], [1, 3], [2, 3], [0, 3], [1, 2], [2, 4], [3, 4]],
  },
  koningsberg: {
    label: 'Koningsbergen',
    aspect: 0.75,
    nodes: [{ id: 'N', x: 0.4, y: 0.08 }, { id: 'Z', x: 0.4, y: 0.92 }, { id: 'I', x: 0.3, y: 0.5 }, { id: 'O', x: 0.86, y: 0.5 }],
    edges: [[0, 2], [0, 2], [1, 2], [1, 2], [0, 3], [1, 3], [2, 3]],
  },
  vierkant: {
    label: 'Vierkant met kruis',
    aspect: 0.9,
    nodes: [{ id: '1', x: 0.15, y: 0.1 }, { id: '2', x: 0.85, y: 0.1 }, { id: '3', x: 0.85, y: 0.9 }, { id: '4', x: 0.15, y: 0.9 }],
    edges: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3]],
  },
};

/** Teken een figuur zonder de pen op te tillen: tik de punten aan in de volgorde van je pad. */
export function Euler({ graph0 = 'huisje', graphs = ['huisje', 'koningsberg', 'vierkant'], degrees0 = false }: { graph0?: string; graphs?: string[]; degrees0?: boolean }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [gk, setGk] = useState(graph0);
  const [path, setPath] = useState<number[]>([]); // knopen
  const [used, setUsed] = useState<number[]>([]); // gebruikte lijnen
  const [deg, setDeg] = useState(degrees0);
  const g = GRAPHS[gk] ?? GRAPHS.huisje;
  const h = Math.round(Math.min(360, w * g.aspect));
  const pad = 28;
  const X = (x: number) => pad + x * (w - 2 * pad), Y = (y: number) => pad + y * (h - 2 * pad);
  const degree = g.nodes.map((_, i) => g.edges.filter(([a, b]) => a === i || b === i).length);
  const odd = degree.filter((d) => d % 2 === 1).length;
  const cur = path.length ? path[path.length - 1] : -1;
  const free = (i: number) => g.edges.findIndex(([a, b], k) => !used.includes(k) && ((a === cur && b === i) || (b === cur && a === i)));
  const stuck = cur >= 0 && !g.edges.some(([a, b], k) => !used.includes(k) && (a === cur || b === cur));
  const done = used.length === g.edges.length;
  const tap = (i: number) => {
    if (cur < 0) { setPath([i]); return; }
    const k = free(i);
    if (k < 0) return;
    setPath((p) => [...p, i]);
    setUsed((u) => [...u, k]);
  };
  const reset = () => { setPath([]); setUsed([]); };
  // dubbele lijnen tussen hetzelfde paar krommen we uit elkaar
  const bend = (k: number) => {
    const [a, b] = g.edges[k];
    const same = g.edges.map((e, j) => [e, j] as const).filter(([e]) => (e[0] === a && e[1] === b) || (e[0] === b && e[1] === a)).map(([, j]) => j);
    if (same.length < 2) return 0;
    return (same.indexOf(k) - (same.length - 1) / 2) * 46;
  };
  const edgePath = (k: number) => {
    const [a, b] = g.edges[k];
    const x1 = X(g.nodes[a].x), y1 = Y(g.nodes[a].y), x2 = X(g.nodes[b].x), y2 = Y(g.nodes[b].y);
    const off = bend(k);
    if (!off) return `M${x1} ${y1}L${x2} ${y2}`;
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, L = Math.hypot(x2 - x1, y2 - y1) || 1;
    const nx = -(y2 - y1) / L, ny = (x2 - x1) / L;
    return `M${x1} ${y1}Q${mx + nx * off} ${my + ny * off} ${x2} ${y2}`;
  };
  const msg = cur < 0 ? 'Tik een punt aan om te beginnen.' : done ? `Gelukt: alle ${g.edges.length} lijnen in één keer!` : stuck ? 'Vast: vanaf hier is geen lijn meer vrij. Probeer opnieuw, of begin ergens anders.' : `${used.length} van de ${g.edges.length} lijnen getekend. Tik een buurpunt aan.`;
  return (
    <Frame caption={deg ? `Bij elk punt staat hoeveel lijnen er samenkomen. Oneven punten: ${odd}.` : 'Elke lijn precies één keer, zonder de pen op te tillen.'}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`Graaf ${g.label}`}>
          {g.edges.map((_, k) => <path key={k} d={edgePath(k)} fill="none" stroke={used.includes(k) ? 'var(--red)' : 'var(--ink-3)'} strokeWidth={used.includes(k) ? 5 : 2.5} strokeLinecap="round" />)}
          {g.nodes.map((n, i) => {
            const isCur = i === cur, reach = cur >= 0 && free(i) >= 0;
            return (
              <g key={i} role="button" tabIndex={0} aria-label={`Punt ${n.id}${deg ? `, ${degree[i]} lijnen` : ''}`} onClick={() => tap(i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(i); } }} style={{ cursor: 'pointer' }}>
                <circle cx={X(n.x)} cy={Y(n.y)} r={24} fill="transparent" />
                <circle cx={X(n.x)} cy={Y(n.y)} r={isCur ? 13 : 10} fill={isCur ? 'var(--red)' : reach ? 'var(--blue)' : 'var(--paper)'} stroke={deg && degree[i] % 2 ? 'var(--red)' : 'var(--ink)'} strokeWidth={deg && degree[i] % 2 ? 3 : 2} />
                {deg && <text x={X(n.x) + 16} y={Y(n.y) - 12} style={{ fontWeight: 800, fill: degree[i] % 2 ? 'var(--red)' : 'var(--ink)' }}>{degree[i]}</text>}
              </g>
            );
          })}
        </svg>
      </div>
      <div className="readout" style={{ minHeight: 44 }}><span>{msg}</span></div>
      <div className="seg">
        {graphs.length > 1 && graphs.map((k) => <button key={k} aria-pressed={k === gk} onClick={() => { setGk(k); reset(); }}>{GRAPHS[k]?.label ?? k}</button>)}
        <button aria-pressed={deg} onClick={() => setDeg((d) => !d)}>Toon graden</button>
        <button onClick={reset}>Opnieuw</button>
      </div>
    </Frame>
  );
}

// ---------- kleuren van grafen ----------

const COLORS = ['var(--blue)', 'var(--red)', 'var(--ok)', 'var(--warn)'];
const COLOR_NAMES = ['blauw', 'rood', 'groen', 'geel'];
const COLOR_GRAPHS: Record<string, { label: string; aspect: number; nodes: { x: number; y: number; t?: string }[]; edges: [number, number][] }> = {
  boom: {
    label: 'boom', aspect: 0.8,
    nodes: [{ x: 0.5, y: 0 }, { x: 0.25, y: 0.33 }, { x: 0.75, y: 0.33 }, { x: 0.08, y: 0.67 }, { x: 0.36, y: 0.67 }, { x: 0.62, y: 0.67 }, { x: 0.92, y: 0.67 }, { x: 0.25, y: 1 }, { x: 0.5, y: 1 }],
    edges: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [4, 7], [4, 8]],
  },
  kring: {
    label: 'kring van vijf', aspect: 0.85,
    nodes: [0, 1, 2, 3, 4].map((k) => ({ x: 0.5 + 0.48 * Math.sin((2 * Math.PI * k) / 5), y: 0.52 - 0.5 * Math.cos((2 * Math.PI * k) / 5) })),
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]],
  },
  benelux: {
    label: 'landkaart', aspect: 0.95,
    nodes: [{ x: 0.45, y: 0, t: 'NL' }, { x: 0.08, y: 0.4, t: 'BE' }, { x: 0.92, y: 0.4, t: 'DE' }, { x: 0.5, y: 0.6, t: 'LU' }, { x: 0.5, y: 1, t: 'FR' }],
    edges: [[0, 1], [0, 2], [1, 2], [1, 3], [1, 4], [3, 2], [3, 4], [2, 4]],
  },
};

/** Tik punten aan om ze een kleur te geven; buren mogen niet dezelfde kleur hebben. */
export function Coloring({ graph0 = 'boom', graphs = ['boom', 'kring', 'benelux'] }: { graph0?: string; graphs?: string[] }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [gk, setGk] = useState(graph0);
  const g = COLOR_GRAPHS[gk] ?? COLOR_GRAPHS.boom;
  const [col, setCol] = useState<number[]>(() => g.nodes.map(() => -1));
  const h = Math.round(Math.min(340, w * g.aspect));
  const pad = 30;
  const X = (x: number) => pad + x * (w - 2 * pad), Y = (y: number) => pad + y * (h - 2 * pad);
  const cur = col.length === g.nodes.length ? col : g.nodes.map(() => -1);
  const clash = g.edges.filter(([a, b]) => cur[a] >= 0 && cur[a] === cur[b]);
  const used = new Set(cur.filter((c) => c >= 0)).size;
  const allDone = cur.every((c) => c >= 0);
  const tap = (i: number) => setCol(cur.map((c, j) => (j === i ? (c + 2) % 5 - 1 : c)));
  const pick = (k: string) => { setGk(k); setCol(COLOR_GRAPHS[k].nodes.map(() => -1)); };
  const msg = clash.length ? `${clash.length} ${clash.length === 1 ? 'lijn verbindt' : 'lijnen verbinden'} twee punten met dezelfde kleur.` : allDone ? `Gelukt: een goede kleuring met ${used} ${used === 1 ? 'kleur' : 'kleuren'}.` : 'Tik een punt aan om de kleur te wisselen.';
  return (
    <Frame caption="Tik een punt aan: het wisselt tussen blauw, rood, groen, geel en geen kleur. Punten met een lijn ertussen mogen niet dezelfde kleur hebben.">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`Graaf ${g.label}, ${used} kleuren gebruikt`}>
          {g.edges.map(([a, b], k) => {
            const bad = cur[a] >= 0 && cur[a] === cur[b];
            return <line key={k} x1={X(g.nodes[a].x)} y1={Y(g.nodes[a].y)} x2={X(g.nodes[b].x)} y2={Y(g.nodes[b].y)} stroke={bad ? 'var(--ink)' : 'var(--ink-3)'} strokeWidth={bad ? 5 : 2.5} strokeDasharray={bad ? '6 5' : undefined} strokeLinecap="round" />;
          })}
          {g.nodes.map((n, i) => (
            <g key={i} role="button" tabIndex={0} aria-label={`Punt ${n.t ?? i + 1}: ${cur[i] >= 0 ? COLOR_NAMES[cur[i]] : 'geen kleur'}`} onClick={() => tap(i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(i); } }} style={{ cursor: 'pointer' }}>
              <circle cx={X(n.x)} cy={Y(n.y)} r={24} fill="transparent" />
              <circle cx={X(n.x)} cy={Y(n.y)} r={n.t ? 19 : 14} fill={cur[i] >= 0 ? COLORS[cur[i]] : 'var(--paper)'} stroke="var(--ink)" strokeWidth={2} />
              {n.t && <text x={X(n.x)} y={Y(n.y) + 4} textAnchor="middle" style={{ fontWeight: 800, fontSize: 12, fill: cur[i] >= 0 ? 'var(--paper)' : 'var(--ink)' }}>{n.t}</text>}
            </g>
          ))}
        </svg>
      </div>
      <div className="readout" style={{ minHeight: 44 }}><span>{msg}</span><span>kleuren gebruikt: <b>{used}</b></span></div>
      <div className="seg">
        {graphs.length > 1 && graphs.map((k) => <button key={k} aria-pressed={k === gk} onClick={() => pick(k)}>{COLOR_GRAPHS[k]?.label ?? k}</button>)}
        <button onClick={() => setCol(g.nodes.map(() => -1))}>Wissen</button>
      </div>
    </Frame>
  );
}

// ---------- afbeeldingen ----------

type MapPreset = 'injectief' | 'surjectief' | 'bijectief' | 'geen';
const MAPS: Record<MapPreset, { a: number; b: number; f: number[] }> = {
  injectief: { a: 3, b: 4, f: [0, 2, 3] },
  surjectief: { a: 4, b: 3, f: [0, 1, 1, 2] },
  bijectief: { a: 4, b: 4, f: [1, 0, 3, 2] },
  geen: { a: 3, b: 3, f: [0, 0, 1] },
};
const BL = ['a', 'b', 'c', 'd', 'e'];

/** Pijlen van A naar B. Tik een element van A aan en daarna een element van B om de pijl te verleggen. */
export function Mapping({ preset0 = 'injectief' }: { preset0?: MapPreset }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [preset, setPreset] = useState<MapPreset>(preset0);
  const [f, setF] = useState(MAPS[preset0].f);
  const [sel, setSel] = useState<number | null>(null);
  const { a: na, b: nb } = MAPS[preset];
  const n = Math.max(na, nb);
  const h = 50 + n * 52;
  const xa = w * 0.25, xb = w * 0.75;
  const ya = (i: number, k: number) => 40 + (i + 0.5) * ((h - 60) / k);
  const hits = Array.from({ length: nb }, (_, j) => f.filter((v) => v === j).length);
  const dup = hits.findIndex((c) => c > 1);
  const miss = hits.findIndex((c) => c === 0);
  const inj = dup < 0, sur = miss < 0;
  const choose = (p: MapPreset) => { setPreset(p); setF(MAPS[p].f); setSel(null); };
  const tapB = (j: number) => { if (sel === null) return; setF(f.map((v, i) => (i === sel ? j : v))); setSel(null); };
  const verdict = inj && sur ? 'bijectief' : inj ? 'injectief, niet surjectief' : sur ? 'surjectief, niet injectief' : 'injectief noch surjectief';
  return (
    <Frame caption="Elk element van A heeft precies één pijl naar B. Tik een element van A aan (links) en daarna een element van B (rechts) om de pijl te verleggen.">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`Afbeelding van A naar B: ${verdict}`}>
          <defs><marker id="map-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink-2)" /></marker></defs>
          <ellipse cx={xa} cy={h / 2 + 10} rx={44} ry={(h - 40) / 2} fill="var(--blue-soft)" />
          <ellipse cx={xb} cy={h / 2 + 10} rx={44} ry={(h - 40) / 2} fill="var(--red-soft)" />
          <text x={xa} y={18} textAnchor="middle" style={{ fontWeight: 700, fill: 'var(--blue)' }}>A</text>
          <text x={xb} y={18} textAnchor="middle" style={{ fontWeight: 700, fill: 'var(--red)' }}>B</text>
          {f.map((j, i) => {
            const x1 = xa + 18, y1 = ya(i, na), x2 = xb - 20, y2 = ya(j, nb);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={sel === i ? 'var(--ink)' : 'var(--ink-2)'} strokeWidth={sel === i ? 3 : 1.8} markerEnd="url(#map-arrow)" />;
          })}
          {Array.from({ length: na }, (_, i) => (
            <g key={'a' + i} role="button" tabIndex={0} aria-label={`element ${i + 1} van A`} onClick={() => setSel(sel === i ? null : i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(sel === i ? null : i); } }} style={{ cursor: 'pointer' }}>
              <circle cx={xa} cy={ya(i, na)} r={22} fill="transparent" />
              <circle cx={xa} cy={ya(i, na)} r={16} fill={sel === i ? 'var(--blue)' : 'var(--paper)'} stroke="var(--blue)" strokeWidth={2} />
              <text x={xa} y={ya(i, na) + 5} textAnchor="middle" style={{ fontWeight: 700, fontSize: 14, fill: sel === i ? 'var(--paper)' : 'var(--ink)' }}>{i + 1}</text>
            </g>
          ))}
          {Array.from({ length: nb }, (_, j) => (
            <g key={'b' + j} role="button" tabIndex={0} aria-label={`element ${BL[j]} van B, ${hits[j]} pijlen`} onClick={() => tapB(j)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tapB(j); } }} style={{ cursor: sel === null ? 'default' : 'pointer' }}>
              <circle cx={xb} cy={ya(j, nb)} r={22} fill="transparent" />
              <circle cx={xb} cy={ya(j, nb)} r={16} fill="var(--paper)" stroke={hits[j] === 0 || hits[j] > 1 ? 'var(--ink)' : 'var(--red)'} strokeWidth={hits[j] === 0 || hits[j] > 1 ? 3 : 2} strokeDasharray={hits[j] === 0 ? '4 3' : undefined} />
              <text x={xb} y={ya(j, nb) + 5} textAnchor="middle" style={{ fontWeight: 700, fontSize: 14, fill: 'var(--ink)' }}>{BL[j]}</text>
            </g>
          ))}
        </svg>
      </div>
      <div className="readout" style={{ flexDirection: 'column', gap: 4 }}>
        <span>injectief: <b className={inj ? 'bl' : 'r'}>{inj ? 'ja' : 'nee'}</b>{!inj && ` (${BL[dup]} krijgt ${hits[dup]} pijlen)`}</span>
        <span>surjectief: <b className={sur ? 'bl' : 'r'}>{sur ? 'ja' : 'nee'}</b>{!sur && ` (${BL[miss]} krijgt geen pijl)`}</span>
        <span>dus: <b>{verdict}</b></span>
      </div>
      <div className="seg">
        {(['injectief', 'surjectief', 'bijectief', 'geen'] as MapPreset[]).map((p) => <button key={p} aria-pressed={p === preset} onClick={() => choose(p)}>{p === 'geen' ? 'voorbeeld 4' : `voorbeeld ${['injectief', 'surjectief', 'bijectief'].indexOf(p) + 1}`}</button>)}
      </div>
    </Frame>
  );
}
