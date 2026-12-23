import { useEffect, useState, type ReactNode } from 'react';
import { useRoute, href, type Route } from '../lib/router';
import { useStore } from '../lib/store';
import { countDue, type Card } from '../lib/srs';
import { IconLearn, IconReview, IconLab, IconUser, Logo } from './Icons';
import { Home } from '../pages/Home';
import { CoursePage } from '../pages/CoursePage';
import { LessonPlayer } from '../pages/LessonPlayer';
import { Review, Session } from '../pages/Review';
import { Lab } from '../pages/Lab';
import { Profile } from '../pages/Profile';
import { Search } from '../pages/Search';

function useTheme() {
  const theme = useStore((s) => s.settings.theme);
  useEffect(() => {
    const el = document.documentElement;
    if (theme === 'auto') {
      // Alleen onze eigen keuze weghalen; een thema van de omgeving laten staan.
      if (el.dataset.wiscodeTheme) { delete el.dataset.theme; delete el.dataset.wiscodeTheme; }
    } else {
      el.dataset.theme = theme;
      el.dataset.wiscodeTheme = '1';
    }
  }, [theme]);
}

function Nav({ route }: { route: Route }) {
  const due = useStore(countDue);
  const items: { r: Route; label: string; icon: ReactNode; badge?: number }[] = [
    { r: { name: 'home' }, label: 'Leren', icon: <IconLearn /> },
    { r: { name: 'review' }, label: 'Herhalen', icon: <IconReview />, badge: due },
    { r: { name: 'lab' }, label: 'Lab', icon: <IconLab /> },
    { r: { name: 'profile' }, label: 'Profiel', icon: <IconUser /> },
  ];
  const active = route.name === 'course' || route.name === 'search' ? 'home' : route.name;
  return (
    <nav className="nav" aria-label="Hoofdmenu">
      <a className="brand" href="#leren"><Logo /><b>Wiscode</b></a>
      {items.map((it) => (
        <a key={it.label} href={href(it.r)} aria-current={active === it.r.name ? 'page' : undefined}>
          {it.icon}
          <span>{it.label}</span>
          {!!it.badge && <span className="badge">{it.badge > 99 ? '99+' : it.badge}</span>}
        </a>
      ))}
      <div className="spacer" />
      <div className="rail-foot">Voortgang wordt op dit apparaat bewaard.</div>
    </nav>
  );
}

function Shell({ route, children }: { route: Route; children: ReactNode }) {
  return (
    <div className="app">
      <Nav route={route} />
      <main className="main" id="main">{children}</main>
    </div>
  );
}

/** Een herhaalsessie vult het hele scherm, net als een les: de menubalk zou anders over de knop Controleer liggen. */
function ReviewRoute({ route }: { route: Route }) {
  const [session, setSession] = useState<Card[] | null>(null);
  if (session) return <Session cards={session} onEnd={() => setSession(null)} />;
  return <Shell route={route}><Review onStart={setSession} /></Shell>;
}

export function App() {
  const route = useRoute();
  useTheme();

  if (route.name === 'lesson') return <LessonPlayer key={route.id} id={route.id} />;
  if (route.name === 'review') return <ReviewRoute route={route} />;

  let page: ReactNode;
  switch (route.name) {
    case 'course': page = <CoursePage id={route.id} />; break;
    case 'lab': page = <Lab />; break;
    case 'profile': page = <Profile />; break;
    case 'search': page = <Search />; break;
    default: page = <Home />;
  }
  return <Shell route={route}>{page}</Shell>;
}
