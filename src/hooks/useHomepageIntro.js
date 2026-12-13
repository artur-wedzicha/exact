import { useEffect, useState } from 'react';

const HOMEPAGE_INTRO_STORAGE_KEY = 'exact-homepage-intro-played';

const useHomepageIntro = (enabled) => {
  const [isVisible, setIsVisible] = useState(enabled);
  const [isContentReady, setIsContentReady] = useState(!enabled);

  useEffect(() => {
    if (!enabled) {
      setIsVisible(false);
      setIsContentReady(true);
      return undefined;
    }

    if (typeof window === 'undefined') {
      return undefined;
    }

    const alreadyPlayed =
      window.sessionStorage.getItem(HOMEPAGE_INTRO_STORAGE_KEY) === 'true';
    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (alreadyPlayed || prefersReducedMotion) {
      setIsVisible(false);
      setIsContentReady(true);
      return undefined;
    }

    setIsVisible(true);
    setIsContentReady(false);

    const contentTimer = window.setTimeout(() => {
      setIsContentReady(true);
    }, 520);

    const overlayTimer = window.setTimeout(() => {
      setIsVisible(false);
      window.sessionStorage.setItem(HOMEPAGE_INTRO_STORAGE_KEY, 'true');
    }, 2200);

    return () => {
      window.clearTimeout(contentTimer);
      window.clearTimeout(overlayTimer);
    };
  }, [enabled]);

  return {
    isVisible,
    isContentReady,
  };
};

export default useHomepageIntro;
