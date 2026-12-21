import { useEffect } from 'react';
import { courseById, courses, prefetchCourse } from '../content';
import { useStore } from '../lib/store';
import { mastery } from '../lib/srs';
import { Plate } from '../components/Plate';
import { IconBack, IconCheck, IconArrow } from '../components/Icons';
import { Level, CourseCard } from './Home';
import { Md } from '../components/Md';

export function CoursePage({ id }: { id: string }) {
  const c = courseById(id);
  const s = useStore((x) => x);
  useEffect(() => prefetchCourse(id), [id]);
  if (!c) {
    return <div className="wrap empty"><h2>Cursus niet gevonden</h2><p className="muted">Deze cursus bestaat niet (meer).</p><a className="btn" href="#leren">Naar het overzicht</a></div>;
  }
  const done = c.lessons.filter((l) => s.lessons[l.id]?.done);
  const next = c.lessons.find((l) => !s.lessons[l.id]?.done);
  const minutes = c.lessons.reduce((a, l) => a + (l.minutes ?? 10), 0);
  const exercises = c.lessons.reduce((a, l) => a + l.exercises, 0);
  const m = mastery(s, c.lessons.map((l) => l.id));
  const pre = (c.prereq ?? []).map(courseById).filter(Boolean);
  return (
    <div className="wrap">
      <div className="topbar" style={{ paddingBottom: 0 }}>
        <a className="iconbtn" href="#leren" aria-label="Terug naar overzicht" style={{ marginLeft: -10 }}><IconBack /></a>
      </div>
      <section className="course-hero">
        <div>
          <div className="kicker"><span>{c.track === 'wiskunde' ? 'Wiskunde' : 'Code'}</span><span style={{ color: 'var(--ink-3)' }}>·</span><span style={{ color: 'var(--ink-2)' }}><Level level={c.level} /></span></div>
          <h1>{c.title}</h1>
          <p className="desc"><Md src={c.description} inline /></p>
          <div className="facts">
            <span><b>{c.lessons.length}</b>lessen</span>
            <span><b>{exercises}</b>oefeningen</span>
            <span><b>≈ {minutes}</b>minuten</span>
            {c.lessons.length > 0 && <span><b>{Math.round(m * 100)}%</b>beheersing</span>}
          </div>
          <div className="actions">
            {next ? <a className="btn red" href={`#les-${next.id}`}>{done.length ? `Ga verder met les ${c.lessons.indexOf(next) + 1}` : 'Begin met les 1'} <IconArrow /></a>
              : c.lessons.length ? <a className="btn" href={`#les-${c.lessons[0].id}`}>Opnieuw doorlopen</a> : null}
          </div>
        </div>
        <Plate art={c.art} />
      </section>

      {pre.length > 0 && (
        <p className="muted small" style={{ marginBottom: 10 }}>Handig om eerst te doen: {pre.map((p, i) => <span key={p!.id}>{i ? ', ' : ''}<a href={`#cursus-${p!.id}`}>{p!.title}</a></span>)}</p>
      )}

      <h2 style={{ margin: '18px 0 8px' }}>Lessen</h2>
      <ol className="path">
        {c.lessons.map((l, i) => {
          const st = s.lessons[l.id];
          const cls = st?.done ? 'done' : l.id === next?.id ? 'next' : '';
          return (
            <li key={l.id} className={cls}>
              <span className="node">{st?.done ? <IconCheck /> : i + 1}</span>
              <a href={`#les-${l.id}`}>
                <div className="lt">{l.title}</div>
                <div className="ls"><Md src={l.summary} inline /></div>
                <div className="lm">{l.stepCount} stappen · ≈ {l.minutes ?? 10} min{st?.done ? ` · beste score ${Math.round(st.best * 100)}%` : ''}</div>
              </a>
            </li>
          );
        })}
        {(c.planned ?? []).map((p, i) => (
          <li key={'p' + i} className="soon">
            <span className="node">{c.lessons.length + i + 1}</span>
            <div className="row">
              <div className="lt">{p.title}</div>
              <div className="ls"><Md src={p.summary} inline /></div>
              <div className="lm">In ontwikkeling</div>
            </div>
          </li>
        ))}
      </ol>
      {c.lessons.length === 0 && <p className="muted" style={{ marginTop: 16 }}>Deze cursus wordt nog geschreven. Hierboven zie je het geplande lesplan.</p>}
      <Related id={c.id} track={c.track} />
    </div>
  );
}

function Related({ id, track }: { id: string; track: string }) {
  const rel = courses.filter((c) => c.id !== id && c.track === track && c.lessons.length > 0).slice(0, 3);
  if (!rel.length) return null;
  return (
    <section style={{ marginTop: 40 }}>
      <h2 style={{ marginBottom: 14 }}>Ook interessant</h2>
      <div className="grid">{rel.map((c) => <CourseCard key={c.id} c={c} />)}</div>
    </section>
  );
}
