import { useEffect, useState } from 'react';

// Routes zijn bewust platte #namen (letters, cijfers, koppeltekens) zodat ze
// overal werken, ook in een ingesloten frame: #leren, #cursus-<id>, #les-<id>,
// #herhalen, #lab, #profiel, #zoeken.

export type Route =
  | { name: 'home' }
  | { name: 'course'; id: string }
  | { name: 'lesson'; id: string }
  | { name: 'review' }
  | { name: 'lab' }
  | { name: 'profile' }
  | { name: 'search' };

export function parseHash(hash: string): Route {
  const h = hash.replace(/^#/, '');
  if (h.startsWith('cursus-')) return { name: 'course', id: h.slice(7) };
  if (h.startsWith('les-')) return { name: 'lesson', id: h.slice(4) };
  if (h === 'herhalen') return { name: 'review' };
  if (h === 'lab') return { name: 'lab' };
  if (h === 'profiel') return { name: 'profile' };
  if (h === 'zoeken') return { name: 'search' };
  return { name: 'home' };
}

export function href(r: Route): string {
  switch (r.name) {
    case 'home': return '#leren';
    case 'course': return `#cursus-${r.id}`;
    case 'lesson': return `#les-${r.id}`;
    case 'review': return '#herhalen';
    case 'lab': return '#lab';
    case 'profile': return '#profiel';
    case 'search': return '#zoeken';
  }
}

export function go(r: Route) {
  const h = href(r);
  if (location.hash !== h) location.hash = h;
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parseHash(location.hash));
  useEffect(() => {
    const on = () => {
      setRoute(parseHash(location.hash));
      window.scrollTo({ top: 0 });
    };
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  return route;
}
