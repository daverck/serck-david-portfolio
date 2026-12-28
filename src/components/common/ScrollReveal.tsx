import React, { useEffect, useRef, useState } from 'react';

export type RevealDirection = 'down' | 'left' | 'right' | 'fade';

export interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // Delay in milliseconds (used by legacy IntersectionObserver fallback)
  direction?: RevealDirection;
  distance?: number; // Distance in pixels (default: 28px)
  duration?: number; // Duration in milliseconds (used by legacy IntersectionObserver fallback)
  threshold?: number; // Intersection threshold (default: 0.12)
  rootMargin?: string; // Intersection root margin
  once?: boolean; // Trigger once and remain visible (legacy fallback)
}

function getHiddenTransform(direction: RevealDirection, distance: number): string {
  switch (direction) {
    case 'down':
      return `translateY(-${distance}px)`;
    case 'left':
      return `translateX(-${distance}px)`;
    case 'right':
      return `translateX(${distance}px)`;
    case 'fade':
    default:
      return 'none';
  }
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'fade',
  distance = 28,
  duration = 650,
  threshold = 0.12,
  rootMargin = '0px 0px -40px 0px',
  once = true,
}) => {
  // Default to null (native CSS path / SSR visible); only populated on legacy browsers without CSS view() support
  const [fallbackVisible, setFallbackVisible] = useState<boolean | null>(null);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const supportsScrollDriven =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)');

    // Modern browsers run the reveal purely on the CSS compositor via .scroll-reveal-native
    if (supportsScrollDriven) return;

    const element = elementRef.current;
    if (!element) return;

    setFallbackVisible(false);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setFallbackVisible(true);
            if (once) {
              observer.unobserve(entry.target);
            }
          } else if (!once) {
            setFallbackVisible(false);
          }
        });
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin, once]);

  const hiddenTransform = getHiddenTransform(direction, distance);

  const inlineStyle: React.CSSProperties & { '--sr-from-transform'?: string } = {
    '--sr-from-transform': hiddenTransform,
  };

  if (fallbackVisible !== null) {
    inlineStyle.opacity = fallbackVisible ? 1 : 0;
    inlineStyle.transform = fallbackVisible ? 'none' : hiddenTransform;
    inlineStyle.transitionProperty = 'opacity, transform';
    inlineStyle.transitionDuration = `${duration}ms`;
    inlineStyle.transitionDelay = `${delay}ms`;
    inlineStyle.transitionTimingFunction = 'cubic-bezier(0.16, 1, 0.3, 1)';
  }

  return (
    <div
      ref={elementRef}
      className={`scroll-reveal-native ${className}`.trim()}
      style={inlineStyle}
    >
      {children}
    </div>
  );
};
