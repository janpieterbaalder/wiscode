import { useState } from 'react';
import { useStore, setState, streak, dayKey, addDays, resetAll, importState, getState } from '../lib/store';
import { courses } from '../content';
import { mastery } from '../lib/srs';
import { Seg } from '../widgets/kit';
import { TopBar } from './Home';

export function Profile() {
  const s = useStore((x) => x);
  const [confirm, setConfirm] = useState(false);
  const [io, setIo] = useState('');
  const [msg, setMsg] = useState('');
  const today = dayKey();
  const weeks = 18;
  // raster: kolommen zijn weken (ma–zo), laatste kolom bevat vandaag
  const dow = (new Date().getDay() + 6) % 7; // 0 = maandag
  const startKey = addDays(today, -(weeks - 1) * 7 - dow);
  const cells = Array.from({ length: weeks * 7 }, (_, i) => addDays(startKey, i));
  const lvl = (xp: number) => (xp <= 0 ? '' : xp < 30 ? 'l1' : xp < 80 ? 'l2' : 'l3');
  const doneLessons = Object.values(s.lessons).filter((l) => l.done);
  const avg = doneLessons.length ? doneLessons.reduce((a, l) => a + l.best, 0) / doneLessons.length : 0;
  const activeDays = Object.keys(s.days).length;
  const started = courses.filter((c) => c.lessons.some((l) => s.lessons[l.id]));
  const flash = (m: string) => { setMsg(m); setTimeout(() => setMsg(''), 2200); };

  return (
    <>
      <TopBar />
      <div className="wrap">
        <div className="page-head"><h1>Profiel</h1><p>Je voortgang, je ritme en je instellingen.</p></div>
        <div className="stats-row" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 140px), 1fr))' }}>
          <div className="stat red"><div className="n">{streak(s)}</div><div className="l">dagen op rij</div></div>
          <div className="stat"><div className="n">{s.xp}</div><div className="l">XP totaal</div></div>
          <div className="stat"><div className="n">{doneLessons.length}</div><div className="l">lessen voltooid</div></div>
          <div className="stat"><div className="n">{Math.round(avg * 100)}%</div><div className="l">gem. beste score</div></div>
          <div className="stat"><div className="n">{activeDays}</div><div className="l">actieve dagen</div></div>
        </div>

        <div className="two">
          <section className="panel">
            <h3 style={{ marginBottom: 12 }}>Ritme — laatste {weeks} weken</h3>
            <div className="heat" aria-label="Activiteit per dag">
              {cells.map((d) => <i key={d} className={lvl(d > today ? 0 : s.days[d] ?? 0) + (d === today ? ' today' : '')} title={`${d}: ${s.days[d] ?? 0} XP`} style={d > today ? { opacity: 0.25 } : undefined} />)}
            </div>
            <p className="muted tiny" style={{ marginTop: 10 }}>Elke kolom is een week, van maandag tot zondag. Hoe roder, hoe meer XP die dag.</p>
          </section>
          <section className="panel">
            <h3 style={{ marginBottom: 12 }}>Per cursus</h3>
            {started.length === 0 ? <p className="muted">Nog geen cursus begonnen.</p> : (
              <div className="bars">
                {started.map((c) => {
                  const d = c.lessons.filter((l) => s.lessons[l.id]?.done).length;
                  return (
                    <div className="row" key={c.id}>
                      <a href={`#cursus-${c.id}`} style={{ textDecoration: 'none', fontWeight: 600 }}>{c.title}</a>
                      <div className="track" title={`beheersing ${Math.round(mastery(s, c.lessons.map((l) => l.id)) * 100)}%`}><i style={{ width: `${(d / c.lessons.length) * 100}%` }} /></div>
                      <b>{d}/{c.lessons.length}</b>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        <section className="panel" style={{ marginTop: 16 }}>
          <h3 style={{ marginBottom: 6 }}>Instellingen</h3>
          <div className="field"><label>Thema</label>
            <Seg options={[{ v: 'auto', label: 'Automatisch' }, { v: 'light', label: 'Licht' }, { v: 'dark', label: 'Donker' }]} value={s.settings.theme} onChange={(v) => setState((x) => ({ ...x, settings: { ...x.settings, theme: v } }))} />
          </div>
          <div className="field" style={{ marginTop: 14 }}>
            <label htmlFor="io">Voortgang overzetten naar een ander apparaat</label>
            <textarea id="io" className="input" style={{ height: 90, paddingTop: 10, fontSize: 13 }} value={io} onChange={(e) => setIo(e.target.value)} placeholder="Plak hier een geëxporteerde voortgang, of kopieer de jouwe." />
            <div className="seg" style={{ paddingLeft: 0 }}>
              <button onClick={async () => { const j = JSON.stringify(getState()); setIo(j); try { await navigator.clipboard.writeText(j); flash('Gekopieerd naar het klembord'); } catch { flash('Staat in het tekstvak — kopieer het handmatig'); } }}>Kopieer mijn voortgang</button>
              <button onClick={() => flash(importState(io) ? 'Voortgang geladen' : 'Dat is geen geldige Wiscode-voortgang')} disabled={!io.trim()}>Laad geplakte voortgang</button>
            </div>
          </div>
          <div className="field" style={{ marginTop: 14 }}>
            <label>Alles wissen</label>
            {!confirm ? <div><button className="btn ghost small" onClick={() => setConfirm(true)}>Voortgang wissen…</button></div> : (
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                <span className="small">Weet je het zeker? Dit kan niet ongedaan worden.</span>
                <button className="btn warn small" onClick={() => { resetAll(); setConfirm(false); flash('Voortgang gewist'); }}>Ja, wis alles</button>
                <button className="btn ghost small" onClick={() => setConfirm(false)}>Annuleren</button>
              </div>
            )}
          </div>
        </section>
        {msg && <div className="toast" role="status">{msg}</div>}
      </div>
    </>
  );
}
