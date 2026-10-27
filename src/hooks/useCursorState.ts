import { useEffect, useRef, useState } from 'react';

export type CursorState = 'default' | 'link' | 'drag' | 'text' | 'hidden';

let globalSetState: ((s: CursorState) => void) | null = null;

export function setCursorState(state: CursorState) {
  globalSetState?.(state);
}

export function useCursorState() {
  const [state, setState] = useState<CursorState>('default');
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const posRef = useRef({ x: -200, y: -200 });

  useEffect(() => {
    globalSetState = setState;

    const onMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      setPos({ x: e.clientX, y: e.clientY });
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, [role="button"]')) {
        setState('link');
      } else if (target.closest('[data-cursor="drag"]')) {
        setState('drag');
      } else if (target.closest('p, h1, h2, h3, h4, h5, h6')) {
        setState('text');
      } else {
        setState('default');
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseover', onMouseOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      globalSetState = null;
    };
  }, []);

  return { state, pos };
}
