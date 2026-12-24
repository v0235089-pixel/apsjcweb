import { useEffect, useState, type RefObject } from 'react';

/**
 * Tracks whether a section is near or inside the viewport so heavy WebGL scenes
 * and interval timers automatically pause when scrolled away.
 */
export function useInViewport(
  ref: RefObject<HTMLElement | null>,
  rootMargin = '180px 0px',
): boolean {
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setInView(entries[0].isIntersecting);
        }
      },
      { rootMargin, threshold: 0.01 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return inView;
}
