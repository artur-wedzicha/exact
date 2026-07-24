import * as React from 'react';
import useRevealOnView from '@/hooks/useRevealOnView';

const RevealSection = ({
  children,
  delay = 0,
  className = '',
  threshold,
  rootMargin,
}) => {
  const { ref, isVisible } = useRevealOnView({
    delay,
    threshold,
    rootMargin,
  });

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform,filter] duration-700 will-change-[opacity,transform] ${
        isVisible
          ? 'translate-y-0 opacity-100 blur-0'
          : 'translate-y-10 opacity-0 blur-[2px]'
      } ${className}`.trim()}
      style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
    >
      {children}
    </div>
  );
};

export default RevealSection;
