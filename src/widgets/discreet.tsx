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
