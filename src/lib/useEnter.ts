import { useEffect, useRef } from 'react';

/** Enter = de hoofdknop onderin (controleer / verder). Zet bij elke render `ref.current` op de actie van dat moment. */
export function useEnter() {
  const primary = useRef<() => void>(() => {});
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || e.shiftKey || e.isComposing) return;
      const t = e.target as HTMLElement;
      if (t.closest('.cm-editor') || t.tagName === 'TEXTAREA' || t.tagName === 'BUTTON') return;
      e.preventDefault();
      primary.current();
    };
    addEventListener('keydown', on);
    return () => removeEventListener('keydown', on);
  }, []);
  return primary;
}
