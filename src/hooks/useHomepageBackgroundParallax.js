import { useEffect, useState } from 'react';

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
const MIN_PARALLAX_WIDTH = 1280;

const useHomepageBackgroundParallax = (
  enabled
) => {
  const [state, setState] = useState({
    pointerRatioX: 0,
    pointerRatioY: 0,
    scrollProgress: 0,
  });

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      setState({
        pointerRatioX: 0,
        pointerRatioY: 0,
        scrollProgress: 0,
      });
      return undefined;
    }

    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isBelowParallaxWidth = window.innerWidth < MIN_PARALLAX_WIDTH;

    if (prefersReducedMotion || isBelowParallaxWidth) {
      setState({
        pointerRatioX: 0,
        pointerRatioY: 0,
        scrollProgress: 0,
      });
      return undefined;
    }

    let pointerRatioX = 0;
    let pointerRatioY = 0;

    const updateState = () => {
      setState({
        pointerRatioX,
        pointerRatioY,
        scrollProgress: clamp(window.scrollY / 600, 0, 1),
      });
    };

    const handlePointerMove = (event) => {
      const viewportWidth = window.innerWidth || 1;
      const viewportHeight = window.innerHeight || 1;

      pointerRatioX = ((event.clientX / viewportWidth) - 0.5) * 2;
      pointerRatioY = ((event.clientY / viewportHeight) - 0.5) * 2;

      updateState();
    };

    const handleScroll = () => {
      updateState();
    };

    window.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    });
    window.addEventListener('scroll', handleScroll, { passive: true });

    updateState();

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [enabled]);

  return state;
};

export default useHomepageBackgroundParallax;
