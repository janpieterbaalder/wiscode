import { useMemo, useState } from 'react';
import { allLessons, courses } from '../content';
import { Plate } from '../components/Plate';
import { TopBar } from './Home';
import { Md } from '../components/Md';

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export function Search() {
  const [q, setQ] = useState('');
  const results = useMemo(() => {
    const n = norm(q.trim());
    if (!n) return { cs: [], ls: [] };
    const terms = n.split(/\s+/);
    const hit = (text: string) => { const t = norm(text); return terms.every((x) => t.includes(x)); };
    return {
      cs: courses.filter((c) => hit(`${c.title} ${c.tagline} ${c.description}`)),
      ls: allLessons.filter(({ lesson, course }) => hit(`${lesson.title} ${lesson.summary} ${course.title} ${lesson.steps.map((s) => s.title ?? '').join(' ')}`)).slice(0, 40),
    };
  }, [q]);
  return (
    <>
      <TopBar />
      <div className="wrap">
        <div className="page-head"><h1>Zoeken</h1></div>
        <input className="input" style={{ fontFamily: 'var(--text)', fontSize: 18, height: 56 }} autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Zoek op onderwerp: kettingregel, RSA, recursie…" aria-label="Zoekterm" id="search" />
        <div style={{ marginTop: 18 }}>
          {results.cs.length > 0 && <h3 style={{ margin: '10px 0' }}>Cursussen</h3>}
          <div className="list">{results.cs.map((c) => <a key={c.id} href={`#cursus-${c.id}`}><Plate art={c.art} /><div><div className="t">{c.title}</div><div className="s">{c.tagline}</div></div></a>)}</div>
          {results.ls.length > 0 && <h3 style={{ margin: '20px 0 10px' }}>Lessen</h3>}
          <div className="list">{results.ls.map(({ lesson, course }) => <a key={lesson.id} href={`#les-${lesson.id}`}><Plate art={course.art} /><div><div className="t">{lesson.title}</div><div className="s">{course.title} · <Md src={lesson.summary} inline /></div></div></a>)}</div>
          {q.trim() && !results.cs.length && !results.ls.length && <p className="muted">Niets gevonden voor “{q}”.</p>}
          {!q.trim() && (
            <div className="seg" style={{ paddingLeft: 0 }}>
              {['afgeleide', 'matrix', 'priem', 'Bayes', 'recursie', 'Euler', 'sorteren', 'neuron', 'binair'].map((t) => <button key={t} onClick={() => setQ(t)}>{t}</button>)}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
