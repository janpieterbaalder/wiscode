import { lazy, Suspense, Component, type ComponentType, type ReactNode } from 'react';
import type { WidgetSpec } from '../types';
import { WIDGETS, type Group } from './registry';

// Register: type → component. Elke groep wordt pas geladen als een les hem nodig heeft.
type Loader = () => Promise<Record<string, unknown>>;
const groups: Record<Group, Loader> = {
  basis: () => import('./basis'),
  discreet: () => import('./discreet'),
  calculus: () => import('./calculus'),
  linalg: () => import('./linalg'),
  complex: () => import('./complex'),
  numbers: () => import('./numbers'),
  prob: () => import('./prob'),
  algo: () => import('./algo'),
  computer: () => import('./computer'),
  ml: () => import('./ml'),
  meetkunde: () => import('./meetkunde'),
  geld: () => import('./geld'),
  cijfers: () => import('./cijfers'),
  muziek: () => import('./muziek'),
  data: () => import('./data'),
  oneindig: () => import('./oneindig'),
  spel: () => import('./spel'),
  topo: () => import('./topo'),
  info: () => import('./info'),
  meer: () => import('./meer'),
  opt: () => import('./opt'),
  dv: () => import('./dv'),
  groep: () => import('./groep'),
  reeel: () => import('./reeel'),
  soft: () => import('./soft'),
  sim: () => import('./sim'),
  beeld: () => import('./beeld'),
  net: () => import('./net'),
  struct: () => import('./struct'),
  func: () => import('./func'),
  taal: () => import('./taal'),
  pnp: () => import('./pnp'),
  taalmodel: () => import('./taalmodel'),
  quantum: () => import('./quantum'),
};



const cache = new Map<string, ComponentType<Record<string, unknown>>>();
function get(type: string) {
  const hit = cache.get(type);
  if (hit) return hit;
  const entry = WIDGETS[type];
  if (!entry) return null;
  const C = lazy(async () => {
    const mod = await groups[entry[0]]();
    return { default: mod[entry[1]] as ComponentType<Record<string, unknown>> };
  });
  cache.set(type, C);
  return C;
}

class Boundary extends Component<{ children: ReactNode }, { err: string | null }> {
  state = { err: null as string | null };
  static getDerivedStateFromError(e: Error) { return { err: e.message }; }
  render() {
    if (this.state.err) return <div className="widget"><p className="muted small">Deze visualisatie kon niet laden: {this.state.err}</p></div>;
    return this.props.children;
  }
}

export function Widget({ spec }: { spec: WidgetSpec }) {
  const C = get(spec.type);
  if (!C) return <div className="widget"><p className="muted small">Onbekende visualisatie: {spec.type}</p></div>;
  return (
    <Boundary>
      <Suspense fallback={<div className="widget" style={{ minHeight: 260, display: 'grid', placeItems: 'center' }}><span className="muted small">Visualisatie laden…</span></div>}>
        <C {...(spec.props ?? {})} />
      </Suspense>
    </Boundary>
  );
}
