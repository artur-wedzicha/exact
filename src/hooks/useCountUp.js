import { useEffect, useMemo, useRef, useState } from 'react';

const parseValue = (value) => {
  const stringValue = String(value ?? '');
  const match = stringValue.match(/^(\D*)(\d+)(.*)$/);

  if (!match) {
    return {
      prefix: '',
      target: null,
      suffix: '',
      original: stringValue,
    };
  }

  return {
    prefix: match[1] || '',
    target: Number(match[2]),
    suffix: match[3] || '',
    original: stringValue,
  };
};

const useCountUp = (value, { duration = 1200, threshold = 0.35 } = {}) => {
  const elementRef = useRef(null);
  const frameRef = useRef(null);
  const hasAnimatedRef = useRef(false);
  const { prefix, target, suffix, original } = useMemo(
    () => parseValue(value),
    [value]
  );
  const [displayValue, setDisplayValue] = useState(() =>
    target === null ? original : `${prefix}0${suffix}`
  );

  useEffect(() => {
    if (target === null) {
      setDisplayValue(original);
      return undefined;
    }

    const node = elementRef.current;

    if (!node) {
      return undefined;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const finish = () => {
      setDisplayValue(`${prefix}${target}${suffix}`);
      hasAnimatedRef.current = true;
    };

    const startAnimation = () => {
      if (hasAnimatedRef.current) {
        return;
      }

      if (prefersReducedMotion) {
        finish();
        return;
      }

      const startedAt = performance.now();

      const tick = (timestamp) => {
        const progress = Math.min((timestamp - startedAt) / duration, 1);
        const nextValue = Math.round(target * progress);

        setDisplayValue(`${prefix}${nextValue}${suffix}`);

        if (progress < 1) {
          frameRef.current = window.requestAnimationFrame(tick);
          return;
        }

        finish();
      };

      frameRef.current = window.requestAnimationFrame(tick);
    };

    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined'
    ) {
      startAnimation();
      return () => {
        if (frameRef.current) {
          cancelAnimationFrame(frameRef.current);
        }
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }

        startAnimation();
        observer.disconnect();
      },
      { threshold }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [duration, original, prefix, suffix, target, threshold]);

  return { ref: elementRef, displayValue };
};

export default useCountUp;
