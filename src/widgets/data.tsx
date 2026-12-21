import { useState, type CSSProperties, type ReactNode } from 'react';
import { Frame, Seg, Slider } from './kit';

// Figuren voor de cursus Werken met data in Python.
// Alles draait om één verzonnen bestand: een week verkoop van een ijskraam.

type Row = { dag: string; smaak: string; bolletjes: number };
const SALES: Row[] = [
  ['ma', 'vanille', 12], ['ma', 'chocolade', 9], ['di', 'vanille', 15], ['di', 'aardbei', 7], ['wo', 'chocolade', 11],
  ['wo', 'vanille', 10], ['do', 'aardbei', 6], ['do', 'chocolade', 14], ['vr', 'vanille', 20], ['vr', 'aardbei', 13],
].map(([dag, smaak, bolletjes]) => ({ dag: dag as string, smaak: smaak as string, bolletjes: bolletjes as number }));
const SMAKEN = ['vanille', 'chocolade', 'aardbei'];
const DAGEN = ['ma', 'di', 'wo', 'do', 'vr'];

const nl = (v: number, d = 2) => String(+v.toFixed(d)).replace('.', ',');
const eur = (v: number) => v.toFixed(2).replace('.', ',');
const mono: CSSProperties = { fontFamily: 'var(--mono)', fontSize: 14, lineHeight: 1.6 };
const box: CSSProperties = { ...mono, background: 'var(--paper-2)', borderRadius: 10, padding: '10px 12px', margin: 0, overflowX: 'auto' };
const hl: CSSProperties = { background: 'var(--red-soft)', borderRadius: 4 };
const faded: CSSProperties = { opacity: 0.35, textDecoration: 'line-through' };

/** Aan/uit-knoppen (meerdere tegelijk), minstens 44 px hoog. */
function Toggles<T extends string>({ options, on, onChange }: { options: { v: T; label: ReactNode }[]; on: T[]; onChange: (v: T[]) => void }) {
  return (
    <div className="seg" role="group">
      {options.map((o) => (
        <button key={o.v} style={{ height: 44 }} aria-pressed={on.includes(o.v)} onClick={() => onChange(on.includes(o.v) ? on.filter((x) => x !== o.v) : [...on, o.v])}>
          {on.includes(o.v) ? '✓ ' : ''}{o.label}
        </button>
      ))}
    </div>
  );
}

const pyStr = (s: string) => `'${s}'`;
const pyList = (xs: string[]) => `[${xs.map(pyStr).join(', ')}]`;

// ---------- CSV ----------

/** Een CSV-bestand als tekst, als lijst van rijen en als tabel. */
export function CsvView({ mode0 = 'tekst' }: { mode0?: 'tekst' | 'rijen' | 'tabel' }) {
  const [mode, setMode] = useState(mode0);
  const [i, setI] = useState(3);
  const lines = ['dag,smaak,bolletjes', ...SALES.map((r) => `${r.dag},${r.smaak},${r.bolletjes}`)];
  const cells = lines.map((l) => l.split(','));
  return (
    <Frame caption="Hetzelfde bestand op drie manieren. Kies een rij met de schuif; rij 0 is de kopregel met de namen van de kolommen.">
      {mode === 'tekst' && (
        <pre style={box} aria-label="CSV-bestand als tekst">
          {lines.map((l, k) => (
            <div key={k} style={k === i ? hl : undefined}>
              {l.split(',').map((c, j) => <span key={j}>{j > 0 && <b style={{ color: 'var(--red)' }}>,</b>}{c}</span>)}
            </div>
          ))}
        </pre>
      )}
      {mode === 'rijen' && (
        <pre style={{ ...box, fontSize: 12.5 }} aria-label="Lijst van rijen">
          <div>rijen = [</div>
          {cells.map((c, k) => (
            <div key={k} style={k === i ? hl : undefined}>{' '}{pyList(c)},<span style={{ color: 'var(--ink-3)' }}> # {k}</span></div>
          ))}
          <div>]</div>
        </pre>
      )}
      {mode === 'tabel' && (
        <div style={{ overflowX: 'auto' }}>
          <table className="ttable tight" style={{ fontSize: 14.5 }}>
            <thead><tr><th>#</th>{cells[0].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {cells.slice(1).map((c, k) => (
                <tr key={k} className={k + 1 === i ? 'cur' : undefined}><td style={{ color: 'var(--ink-3)' }}>{k + 1}</td>{c.map((x, j) => <td key={j}>{x}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="readout">
        <span><code>rijen[{i}]</code> is <b className="bl">{pyList(cells[i])}</b></span>
        <span><code>rijen[{i}][2]</code> is <b className="r">{pyStr(cells[i][2])}</b>{i > 0 && ': tekst, geen getal'}</span>
      </div>
      <Seg options={[{ v: 'tekst' as const, label: 'tekst' }, { v: 'rijen' as const, label: 'lijst van rijen' }, { v: 'tabel' as const, label: 'tabel' }]} value={mode} onChange={setMode} />
      <div className="controls">
        <Slider id="csv-i" label="rij" value={i} min={0} max={10} step={1} onChange={setI} show={String(i)} />
      </div>
    </Frame>
  );
}

// ---------- opschonen ----------

const RAW = ['vanille', ' Vanille', 'VANILLE ', 'chocolade', 'Chocolade', ' chocolade', 'aardbei', 'Aardbei ', '', 'aarbei', 'vanille', ''];
type CleanStep = 'strip' | 'lower' | 'leeg' | 'tikfout';
const STEP_CODE: Record<CleanStep, string> = { strip: '.strip()', lower: '.lower()', leeg: '', tikfout: '' };

/** Een rommelige kolom stap voor stap opschonen. */
export function Clean() {
  const [on, setOn] = useState<CleanStep[]>([]);
  let vals = RAW.map((s) => {
    let v = s;
    if (on.includes('strip')) v = v.trim();
    if (on.includes('lower')) v = v.toLowerCase();
    if (on.includes('tikfout') && v === 'aarbei') v = 'aardbei';
    return v;
  });
  if (on.includes('leeg')) vals = vals.filter((v) => v.trim() !== '');
  const counts = new Map<string, number>();
  for (const v of vals) counts.set(v, (counts.get(v) ?? 0) + 1);
  const show = (v: string) => (v === '' ? <i style={{ color: 'var(--ink-3)' }}>leeg</i> : v.replace(/ /g, '·'));
  const expr = 's' + (['strip', 'lower'] as CleanStep[]).filter((x) => on.includes(x)).map((x) => STEP_CODE[x]).join('');
  return (
    <Frame caption="Een kolom met smaken, zoals mensen hem intypen. Een punt · is een spatie. Zet de stappen aan en kijk hoeveel verschillende waarden er overblijven.">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, padding: '4px 2px 8px' }}>
        {vals.map((v, k) => <span key={k} style={{ ...mono, padding: '2px 8px', borderRadius: 6, background: 'var(--paper-2)', boxShadow: 'inset 0 0 0 1px var(--line)' }}>{show(v)}</span>)}
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table className="ttable tight" style={{ fontSize: 14.5 }}>
          <thead><tr><th>waarde</th><th>aantal</th></tr></thead>
          <tbody>{[...counts].map(([v, n]) => <tr key={v}><td style={{ textAlign: 'left' }}>{show(v)}</td><td>{n}</td></tr>)}</tbody>
        </table>
      </div>
      <div className="readout">
        <span><b className={counts.size === 3 ? 'bl' : 'r'}>{counts.size}</b> verschillende waarden</span>
        <span><b>{vals.length}</b> rijen</span>
        {(on.includes('strip') || on.includes('lower')) && <span>in Python: <code>{expr}</code></span>}
      </div>
      <Toggles options={[{ v: 'strip' as const, label: 'spaties weg' }, { v: 'lower' as const, label: 'kleine letters' }, { v: 'leeg' as const, label: 'lege weg' }, { v: 'tikfout' as const, label: 'tikfout herstellen' }]} on={on} onChange={setOn} />
    </Frame>
  );
}

// ---------- filteren en sorteren ----------

/** Rijen wegfilteren en sorteren. */
export function FilterSort({ min0 = 0 }: { min0?: number }) {
  const [smaak, setSmaak] = useState('alle');
  const [min, setMin] = useState(min0);
  const [sort, setSort] = useState<'geen' | 'op' | 'af'>('geen');
  const keep = (r: Row) => (smaak === 'alle' || r.smaak === smaak) && r.bolletjes >= min;
  const rows = sort === 'geen' ? SALES : [...SALES].sort((a, b) => (sort === 'op' ? a.bolletjes - b.bolletjes : b.bolletjes - a.bolletjes));
  const kept = SALES.filter(keep).length;
  const conds = [smaak !== 'alle' && `r['smaak'] == '${smaak}'`, min > 0 && `r['bolletjes'] >= ${min}`].filter(Boolean) as string[];
  return (
    <Frame caption="Doorgestreepte rijen vallen weg. Sorteren verandert alleen de volgorde, niet welke rijen er zijn.">
      <div style={{ overflowX: 'auto' }}>
        <table className="ttable tight" style={{ fontSize: 14.5 }}>
          <thead><tr><th>dag</th><th>smaak</th><th>bolletjes</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.dag + r.smaak} style={keep(r) ? undefined : faded}><td>{r.dag}</td><td>{r.smaak}</td><td>{r.bolletjes}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="readout">
        <span><b className="r">{kept}</b> van de 10 rijen blijven over</span>
      </div>
      {conds.length > 0 && <pre style={{ ...box, fontSize: 13 }}>{`[r for r in rijen\n if ${conds.join('\n and ')}]`}</pre>}
      {sort !== 'geen' && <pre style={{ ...box, fontSize: 13, marginTop: 6 }}>{`sorted(rijen,\n       key=lambda r: r['bolletjes']${sort === 'af' ? ',\n       reverse=True' : ''})`}</pre>}
      <Seg options={['alle', ...SMAKEN].map((s) => ({ v: s, label: s }))} value={smaak} onChange={setSmaak} />
      <div className="controls">
        <Slider id="fs-min" label="minstens" value={min} min={0} max={20} step={1} onChange={setMin} show={`${min} bolletjes`} />
      </div>
      <Seg options={[{ v: 'geen' as const, label: 'volgorde van het bestand' }, { v: 'op' as const, label: 'oplopend' }, { v: 'af' as const, label: 'aflopend' }]} value={sort} onChange={setSort} />
    </Frame>
  );
}

// ---------- groeperen ----------

type Agg = 'som' | 'aantal' | 'gemiddelde';

/** Rij voor rij een woordenboek vullen: totaal, aantal of gemiddelde per smaak. */
export function GroupBy({ agg0 = 'som' }: { agg0?: Agg }) {
  const [n, setN] = useState(0);
  const [agg, setAgg] = useState<Agg>(agg0);
  const sum = new Map<string, number>(), cnt = new Map<string, number>();
  for (const r of SALES.slice(0, n)) {
    sum.set(r.smaak, (sum.get(r.smaak) ?? 0) + r.bolletjes);
    cnt.set(r.smaak, (cnt.get(r.smaak) ?? 0) + 1);
  }
  const val = (k: string) => (agg === 'som' ? sum.get(k)! : agg === 'aantal' ? cnt.get(k)! : sum.get(k)! / cnt.get(k)!);
  const keys = [...sum.keys()];
  const max = agg === 'som' ? 57 : agg === 'aantal' ? 4 : 20;
  const cur = n > 0 ? SALES[n - 1] : null;
  const prev = cur ? (agg === 'som' ? (sum.get(cur.smaak) ?? 0) - cur.bolletjes : (cnt.get(cur.smaak) ?? 0) - 1) : 0;
  const dict = keys.length ? '{\n' + keys.map((k) => `  '${k}': ${agg === 'gemiddelde' ? nl(val(k)).replace(',', '.') : val(k)},`).join('\n') + '\n}' : '{}';
  return (
    <Frame caption="Elke rij gaat in het bakje van zijn smaak. Het woordenboek onthoudt per smaak één getal.">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, padding: '4px 2px 10px' }}>
        {SALES.map((r, k) => (
          <span key={k} style={{ ...mono, fontSize: 12.5, padding: '2px 6px', borderRadius: 6, background: k === n - 1 ? 'var(--red-soft)' : 'var(--paper-2)', opacity: k < n ? 1 : 0.4 }}>
            {r.dag} {r.smaak} {r.bolletjes}
          </span>
        ))}
      </div>
      <div style={{ display: 'grid', gap: 8 }}>
        {SMAKEN.map((k) => {
          const has = sum.has(k);
          const v = has ? val(k) : 0;
          return (
            <div key={k} style={{ display: 'grid', gridTemplateColumns: '84px 1fr 56px', alignItems: 'center', gap: 8 }}>
              <span style={{ ...mono, color: cur?.smaak === k ? 'var(--red)' : 'var(--ink-2)', fontWeight: 600 }}>{k}</span>
              <div style={{ height: 22, background: 'var(--paper-2)', borderRadius: 4, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${(100 * v) / max}%`, background: cur?.smaak === k ? 'var(--red)' : 'var(--blue)', transition: 'width .25s' }} />
              </div>
              <span style={{ ...mono, textAlign: 'right' }}>{has ? nl(v) : '—'}</span>
            </div>
          );
        })}
      </div>
      <div className="readout">
        {cur && agg !== 'gemiddelde' && <span>rij {n}: <code>{agg === 'som' ? `${prev} + ${cur.bolletjes} = ${sum.get(cur.smaak)}` : `${prev} + 1 = ${cnt.get(cur.smaak)}`}</code> bij {cur.smaak}</span>}
        {cur && agg === 'gemiddelde' && <span>rij {n}: {cur.smaak} wordt <code>{sum.get(cur.smaak)} / {cnt.get(cur.smaak)}</code></span>}
      </div>
      <pre style={{ ...box, fontSize: 13, marginTop: 6 }}>{agg === 'som' ? 'totaal' : agg === 'aantal' ? 'aantal' : 'gemiddelde'} = {dict}</pre>
      <div className="controls">
        <Slider id="gb-n" label="rijen verwerkt" value={n} min={0} max={10} step={1} onChange={setN} show={`${n} van 10`} />
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '6px 4px 0' }}>
        <button className="btn ghost" onClick={() => setN(n >= 10 ? 0 : n + 1)}>{n >= 10 ? 'Opnieuw' : 'Volgende rij'}</button>
      </div>
      <Seg options={[{ v: 'som' as const, label: 'totaal' }, { v: 'aantal' as const, label: 'aantal' }, { v: 'gemiddelde' as const, label: 'gemiddelde' }]} value={agg} onChange={setAgg} />
    </Frame>
  );
}

// ---------- koppelen ----------

const TOT: [string, number][] = [['vanille', 57], ['chocolade', 34], ['aardbei', 26], ['munt', 4]];
const PRIJS: [string, number][] = [['vanille', 1.5], ['chocolade', 1.75], ['aardbei', 1.6], ['pistache', 2]];
type Join = 'beide' | 'links' | 'alles';

/** Twee tabellen koppelen via de smaak. */
export function JoinView({ how0 = 'links' }: { how0?: Join }) {
  const [how, setHow] = useState<Join>(how0);
  const prijs = new Map(PRIJS), tot = new Map(TOT);
  const keys = [...TOT.map(([k]) => k), ...(how === 'alles' ? PRIJS.map(([k]) => k).filter((k) => !tot.has(k)) : [])].filter((k) => how !== 'beide' || prijs.has(k));
  const omzet = keys.reduce((s, k) => s + (tot.get(k) ?? 0) * (prijs.get(k) ?? 0), 0);
  const miss = <span style={{ color: 'var(--red)', fontWeight: 700 }}>—</span>;
  const small = (title: string, rows: [string, number][], fmtV: (v: number) => string, other: Map<string, number>) => (
    <div style={{ flex: '1 1 120px' }}>
      <div style={{ fontSize: 13, color: 'var(--ink-3)', padding: '0 0 4px 4px' }}>{title}</div>
      <table className="ttable tight" style={{ fontSize: 14 }}>
        <tbody>{rows.map(([k, v]) => <tr key={k}><td style={{ textAlign: 'left', color: other.has(k) ? 'var(--ink)' : 'var(--red)' }}>{k}</td><td>{fmtV(v)}</td></tr>)}</tbody>
      </table>
    </div>
  );
  return (
    <Frame caption="Links: bolletjes per smaak, met de munt van zaterdag erbij. Rechts: de prijslijst. Rood: een smaak die in de andere tabel ontbreekt.">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        {small('verkoop', TOT, String, prijs)}
        {small('prijs (€)', PRIJS, eur, tot)}
      </div>
      <div style={{ fontSize: 13, color: 'var(--ink-3)', padding: '12px 0 4px 4px' }}>gekoppeld op smaak</div>
      <div style={{ overflowX: 'auto' }}>
        <table className="ttable tight" style={{ fontSize: 14 }}>
          <thead><tr><th>smaak</th><th>aantal</th><th>prijs</th><th>omzet (€)</th></tr></thead>
          <tbody>
            {keys.map((k) => {
              const t = tot.get(k), p = prijs.get(k);
              return (
                <tr key={k}>
                  <td style={{ textAlign: 'left' }}>{k}</td>
                  <td>{t ?? miss}</td>
                  <td>{p !== undefined ? eur(p) : miss}</td>
                  <td>{t !== undefined && p !== undefined ? eur(t * p) : miss}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="readout">
        <span><b>{keys.length}</b> rijen</span>
        <span>omzet die we kunnen uitrekenen: <b className="bl">€ {eur(omzet)}</b></span>
      </div>
      <Seg options={[{ v: 'beide' as const, label: 'alleen in allebei' }, { v: 'links' as const, label: 'alle verkopen' }, { v: 'alles' as const, label: 'alles' }]} value={how} onChange={setHow} />
    </Frame>
  );
}

// ---------- grafiek in tekst ----------

/** Een staafdiagram van tekens, met een schaal die je kiest. */
export function TextBars({ data0 = 'smaak', scale0 = 3 }: { data0?: 'smaak' | 'dag'; scale0?: number }) {
  const [data, setData] = useState(data0);
  const [k, setK] = useState(scale0);
  const rows: [string, number][] = data === 'smaak'
    ? SMAKEN.map((s) => [s, SALES.filter((r) => r.smaak === s).reduce((a, r) => a + r.bolletjes, 0)])
    : DAGEN.map((d) => [d, SALES.filter((r) => r.dag === d).reduce((a, r) => a + r.bolletjes, 0)]);
  const width = Math.max(...rows.map(([, v]) => Math.round(v / k)));
  const pad = Math.max(...rows.map(([l]) => l.length));
  return (
    <Frame caption="Elke balk is een rij tekens. Jij kiest hoeveel bolletjes één teken waard is.">
      <pre style={box} aria-label="Staafdiagram in tekst">
        {rows.map(([l, v]) => `${l.padEnd(pad)} ${'█'.repeat(Math.round(v / k))} ${v}`).join('\n')}
      </pre>
      <div className="readout">
        <span>één teken = <b>{k}</b> {k === 1 ? 'bolletje' : 'bolletjes'}</span>
        <span>langste balk: <b className={width > 24 ? 'r' : 'bl'}>{width}</b> tekens{width > 24 ? ': te breed voor een telefoon' : ''}</span>
        <span>in Python: <code>'█' * round({rows[0][1]} / {k})</code></span>
      </div>
      <Seg options={[{ v: 'smaak' as const, label: 'per smaak' }, { v: 'dag' as const, label: 'per dag' }]} value={data} onChange={setData} />
      <div className="controls">
        <Slider id="tb-k" label="schaal" value={k} min={1} max={10} step={1} onChange={setK} show={`1 teken = ${k}`} />
      </div>
    </Frame>
  );
}
