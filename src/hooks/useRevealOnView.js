import { useEffect, useRef, useState } from 'react';

const useRevealOnView = ({
  enabled = true,
  delay = 0,
  threshold = 0.08,
  rootMargin = '0px 0px 12% 0px',
} = {}) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(!enabled);

  useEffect(() => {
    if (!enabled) {
      setIsVisible(true);
      return undefined;
    }

    if (typeof window === 'undefined') {
      return undefined;
    }

    const node = ref.current;

    if (!node) {
      return undefined;
    }

    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setIsVisible(true);
      return undefined;
    }

    let timeoutId;

    const reveal = () => {
      timeoutId = window.setTimeout(() => {
        setIsVisible(true);
      }, delay);
    };

    const rect = node.getBoundingClientRect();
    const viewportHeight = window.innerHeight || 0;
    const isAlreadyInView =
      rect.top <= viewportHeight * 0.92 && rect.bottom >= 0;

    if (isAlreadyInView) {
      reveal();
      return () => {
        if (timeoutId) {
          window.clearTimeout(timeoutId);
        }
      };
    }

    if (typeof IntersectionObserver === 'undefined') {
      reveal();
      return () => {
        if (timeoutId) {
          window.clearTimeout(timeoutId);
        }
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }

        reveal();
        observer.disconnect();
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [delay, enabled, rootMargin, threshold]);

  return { ref, isVisible };
};

export default useRevealOnView;
