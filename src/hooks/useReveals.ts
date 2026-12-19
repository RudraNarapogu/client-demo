import { useEffect } from 'react';

/**
 * Scrolltide House Style Viewport Reveals Pattern (reveals.md)
 * Watches elements marked with [data-reveal] inside container and adds .is-in on intersection.
 */
export function useReveals(ref?: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    // Add 'js' class to <html> as required by reveals.md
    document.documentElement.classList.add('js');

    const root = ref?.current || document;

    if (!('IntersectionObserver' in window)) {
      root.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target); // Once shown, stays visible
        }
      },
      { rootMargin: '0px 0px -10% 0px' }
    );

    const watch = () => {
      root.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => observer.observe(el));
    };

    watch();

    const mutationObserver = new MutationObserver(watch);
    mutationObserver.observe(root === document ? document.body : root, {
      childList: true,
      subtree: true,
    });

    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, [ref]);
}
