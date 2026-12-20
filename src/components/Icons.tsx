import type { SVGProps } from 'react';

const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round', viewBox: '0 0 24 24' } as const;
type P = SVGProps<SVGSVGElement>;

export const IconLearn = (p: P) => (<svg {...base} {...p}><path d="M3 5.5 12 2l9 3.5-9 3.5z" /><path d="M7 8v6c0 1.7 2.2 3 5 3s5-1.3 5-3V8" /><path d="M21 5.5V12" /></svg>);
export const IconReview = (p: P) => (<svg {...base} {...p}><path d="M20 12a8 8 0 1 1-2.3-5.6" /><path d="M20 4v4h-4" /><path d="M12 8v4l2.5 2" /></svg>);
export const IconLab = (p: P) => (<svg {...base} {...p}><path d="m8 7-5 5 5 5" /><path d="m16 7 5 5-5 5" /><path d="m13.5 4-3 16" /></svg>);
export const IconUser = (p: P) => (<svg {...base} {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" /></svg>);
export const IconSearch = (p: P) => (<svg {...base} {...p}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>);
export const IconClose = (p: P) => (<svg {...base} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>);
export const IconBack = (p: P) => (<svg {...base} {...p}><path d="M15 5l-7 7 7 7" /></svg>);
export const IconCheck = (p: P) => (<svg {...base} {...p}><path d="m5 12.5 4.5 4.5L19 7" /></svg>);
export const IconCheckCircle = (p: P) => (<svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="m8 12.5 3 3 5-6" /></svg>);
export const IconAlert = (p: P) => (<svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5M12 16.5v.01" /></svg>);
export const IconFlame = (p: P) => (<svg {...base} {...p}><path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z" /></svg>);
export const IconBolt = (p: P) => (<svg {...base} {...p}><path d="M13 2 4.5 13.5H12L11 22l8.5-11.5H12z" /></svg>);
export const IconPlay = (p: P) => (<svg {...base} {...p}><path d="M7 4.5v15l12-7.5z" /></svg>);
export const IconUp = (p: P) => (<svg {...base} {...p}><path d="m6 15 6-6 6 6" /></svg>);
export const IconDown = (p: P) => (<svg {...base} {...p}><path d="m6 9 6 6 6-6" /></svg>);
export const IconArrow = (p: P) => (<svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const IconLock = (p: P) => (<svg {...base} {...p}><rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></svg>);
export const IconBulb = (p: P) => (<svg {...base} {...p}><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" /></svg>);
export const IconReset = (p: P) => (<svg {...base} {...p}><path d="M4 12a8 8 0 1 0 2.3-5.6" /><path d="M4 4v4h4" /></svg>);
export const IconSpark = (p: P) => (<svg {...base} {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" /></svg>);

export function Logo({ size = 28 }: { size?: number }) {
  // Een integraalteken dat een accolade wordt: wiskunde ∩ code.
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="var(--ink)" />
      <path d="M19.5 6.5c-2.6-.6-4 .6-4.3 3.2l-.9 9.6c-.3 2.8-1.7 4.3-4.6 3.7" fill="none" stroke="var(--paper)" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="22.5" cy="22.5" r="2.6" fill="var(--red)" />
    </svg>
  );
}
