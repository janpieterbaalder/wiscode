import { useEffect, useState } from 'react';
import { courses, tracks, lessonById, LEVELS, LEVEL_LABEL, allLessons, prefetchCourse, type CourseMeta } from '../content';
import { useStore, streak, dayKey } from '../lib/store';
import { Plate } from '../components/Plate';
import { Hero } from '../components/Hero';
import { IconFlame, IconBolt, IconSearch, IconArrow, Logo } from '../components/Icons';
import type { Course, TrackId } from '../types';
import { countDue } from '../lib/srs';

export function TopBar() {
  const s = useStore((x) => x);
  const st = streak(s);
  return (
    <div className="wrap topbar">
      <a className="logo" href="#leren"><Logo /><b>Wiscode</b></a>
      <div className="chips">
        <a className={'chip' + (s.days[dayKey()] ? ' hot' : '')} href="#profiel" title="Reeks: dagen op rij geleerd"><IconFlame />{st}</a>
        <a className="chip" href="#profiel" title="Ervaringspunten"><IconBolt />{s.xp}</a>
        <a className="iconbtn" href="#zoeken" aria-label="Zoeken"><IconSearch /></a>
      </div>
    </div>
  );
}

export function Level({ level }: { level: Course['level'] }) {
  const n = LEVELS[level];
  return <span className="level" title={LEVEL_LABEL[level]}>{[1, 2, 3, 4].map((i) => <i key={i} className={i <= n ? 'on' : ''} />)}<span style={{ marginLeft: 4 }}>{LEVEL_LABEL[level]}</span></span>;
}

export function CourseCard({ c }: { c: CourseMeta }) {
  const lessons = useStore((s) => s.lessons);
  const done = c.lessons.filter((l) => lessons[l.id]?.done).length;
  const soon = c.lessons.length === 0;
  const total = c.lessons.length + (c.planned?.length ?? 0);
  return (
    <a className={'card' + (soon ? ' soon' : '')} href={`#cursus-${c.id}`}>
      <Plate art={c.art} />
      <div className="body">
        <div className="meta"><Level level={c.level} /><span>·</span><span>{soon ? 'In ontwikkeling' : `${c.lessons.length} lessen${c.planned?.length ? ` + ${c.planned.length} gepland` : ''}`}</span></div>
        <h3>{c.title}</h3>
        <div className="tag">{c.tagline}</div>
        {!soon && (
          <div className="foot">
            <div className="pbar"><i style={{ width: `${(done / Math.max(1, total)) * 100}%` }} /></div>
            <span>{done}/{c.lessons.length}</span>
          </div>
        )}
      </div>
    </a>
  );
}

function Continue() {
  const last = useStore((s) => s.last);
  const lessons = useStore((s) => s.lessons);
  let target = last ? lessonById(last.lesson) : undefined;
  // als de laatste les klaar is: de eerstvolgende onvoltooide les in die cursus
  if (target && lessons[target.lesson.id]?.done) {
    const next = target.course.lessons.find((l) => !lessons[l.id]?.done);
    target = next ? lessonById(next.id) : undefined;
  }
  const cid = target?.course.id;
  useEffect(() => prefetchCourse(cid), [cid]);
  if (!target) return null;
  const c = target.course;
  const done = c.lessons.filter((l) => lessons[l.id]?.done).length;
  return (
    <a className="continue" href={`#les-${target.lesson.id}`}>
      <Plate art={c.art} />
      <div>
        <div className="k">Ga verder · {c.title}</div>
        <div className="t">{target.lesson.title}</div>
        <div className="bar"><i style={{ width: `${(done / c.lessons.length) * 100}%` }} /></div>
      </div>
    </a>
  );
}

export function Home() {
  const s = useStore((x) => x);
  const [filter, setFilter] = useState<'alles' | TrackId>('alles');
  const started = Object.keys(s.lessons).length > 0;
  const due = countDue(s);
  const lessonCount = allLessons.length;
  const exerciseCount = allLessons.reduce((a, l) => a + l.lesson.exercises, 0);
  const shown = tracks.filter((t) => filter === 'alles' || t.id === filter);
  return (
    <>
      <TopBar />
      <div className="wrap">
        {!started ? (
          <section className="hero">
            <div>
              <h1>Wiskunde en code, van eerste principe tot diep inzicht.</h1>
              <p className="lead">Interactieve lessen waarin je zelf schuift, sleept, rekent en programmeert. Van tellen en breuken tot afgeleiden, RSA en neurale netwerken — in kleine stappen, met directe feedback bij elke stap.</p>
              <div className="actions">
                <a className="btn red" href="#les-re-getallen">Begin bij nul <IconArrow /></a>
                <a className="btn ghost" href="#les-py-waarden">Of meteen met Python</a>
              </div>
              <p className="muted small" style={{ marginTop: 18 }}>{lessonCount} lessen · {exerciseCount} oefeningen · {courses.length} cursussen</p>
            </div>
            <Hero />
          </section>
        ) : (
          <div style={{ paddingTop: 12 }}>
            <Continue />
            <div className="stats-row">
              <div className="stat red"><div className="n">{streak(s)}</div><div className="l">dagen op rij</div></div>
              <div className="stat"><div className="n">{Object.values(s.lessons).filter((l) => l.done).length}</div><div className="l">lessen voltooid</div></div>
              <a className="stat" href="#herhalen" style={{ textDecoration: 'none' }}><div className="n">{due}</div><div className="l">te herhalen</div></a>
            </div>
          </div>
        )}

        <div className="section-head">
          <div>
            <h2>Cursussen</h2>
          </div>
          <div className="track-tabs" role="group" aria-label="Filter">
            {(['alles', 'wiskunde', 'code'] as const).map((f) => <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f === 'alles' ? 'Alles' : f === 'wiskunde' ? 'Wiskunde' : 'Code'}</button>)}
          </div>
        </div>

        {shown.map((t) => {
          const cs = courses.filter((c) => c.track === t.id);
          const ready = cs.filter((c) => c.lessons.length > 0);
          const soon = cs.filter((c) => c.lessons.length === 0);
          return (
            <section key={t.id} style={{ marginBottom: 34 }}>
              <h3 style={{ fontSize: 22, marginBottom: 4 }}>{t.title}</h3>
              <p className="muted" style={{ maxWidth: '46em' }}>{t.intro}</p>
              <div className="grid">{ready.map((c) => <CourseCard key={c.id} c={c} />)}</div>
              {soon.length > 0 && (
                <>
                  <p className="muted small" style={{ margin: '22px 0 10px', fontWeight: 600 }}>In ontwikkeling</p>
                  <div className="grid">{soon.map((c) => <CourseCard key={c.id} c={c} />)}</div>
                </>
              )}
            </section>
          );
        })}

        {started && (
          <section style={{ marginTop: 10 }}>
            <Hero terms={24} />
          </section>
        )}
        <p className="foot-note">Wiscode — leren door te doen. Je voortgang blijft op dit apparaat; exporteer hem via Profiel.</p>
      </div>
    </>
  );
}
