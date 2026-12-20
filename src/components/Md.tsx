import { memo, useLayoutEffect, useRef } from 'react';
import { md } from '../lib/md';

const MIN_SCALE = 0.7;

/** Schaal te brede display-formules terug tot ze passen (tot MIN_SCALE); daarna scrollen ze. */
function fitMath(root: HTMLElement) {
  for (const d of root.querySelectorAll<HTMLElement>('.katex-display')) {
    const k = d.firstElementChild as HTMLElement | null;
    if (!k) continue;
    k.style.fontSize = '';
    const avail = d.clientWidth;
    const need = d.scrollWidth;
    if (avail > 0 && need > avail + 1) {
      const base = parseFloat(getComputedStyle(k).fontSize) / parseFloat(getComputedStyle(d).fontSize) || 1;
      k.style.fontSize = `${(base * Math.max(MIN_SCALE, (avail / need) * 0.98)).toFixed(3)}em`;
    }
  }
}

function MdImpl({ src, inline = false, className }: { src: string; inline?: boolean; className?: string }) {
  const html = md(src, inline);
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !html.includes('katex-display')) return;
    fitMath(el);
    let alive = true;
    document.fonts?.ready.then(() => { if (alive) fitMath(el); });
    if (typeof ResizeObserver === 'undefined') return;
    let w = el.clientWidth;
    const ro = new ResizeObserver(() => {
      if (el.clientWidth !== w) { w = el.clientWidth; fitMath(el); }
    });
    ro.observe(el);
    return () => { alive = false; ro.disconnect(); };
  }, [html]);
  return inline
    ? <span className={className} dangerouslySetInnerHTML={{ __html: html }} />
    : <div ref={ref} className={className ?? 'prose'} dangerouslySetInnerHTML={{ __html: html }} />;
}
export const Md = memo(MdImpl);
