import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

let activeLenis: Lenis | null = null;

export function getLenis(): Lenis | null {
  return activeLenis;
}

export function useLenis() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.8,
      lerp: 0.09,
    });

    lenisRef.current = lenis;
    activeLenis = lenis;

    let rafId = 0;
    let isDestroyed = false;

    function raf(time: number) {
      if (isDestroyed) return;
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      isDestroyed = true;
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      if (activeLenis === lenis) {
        activeLenis = null;
      }
    };
  }, []);

  return lenisRef;
}
