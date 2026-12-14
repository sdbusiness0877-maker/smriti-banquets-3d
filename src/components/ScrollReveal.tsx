/**
 * src/components/ScrollReveal.tsx
 *
 * Lightweight single IntersectionObserver wrapper that adds a
 * `.reveal-base` / `.reveal-visible` scroll-entrance class to its children.
 *
 * - direction: 'up' | 'left' | 'right' | 'scale' — entrance translate axis.
 * - delay: ms — staggered entrance via CSS --delay (applied per-child index).
 * - Respects prefers-reduced-motion: elements render visible immediately,
 *   no observer, no animation.
 * - Cleanup: disconnects observer on unmount.
 *
 * Usage:
 *   <ScrollReveal direction="up" delay={120}>
 *     <Child />
 *   </ScrollReveal>
 * Each direct child receives an incrementing delay (index * delay).
 */

import { useEffect, useRef, type ReactNode } from 'react';

type Direction = 'up' | 'left' | 'right' | 'scale';

interface ScrollRevealProps {
  children: ReactNode;
  direction?: Direction;
  delay?: number; // stagger step in ms between consecutive children
  threshold?: number;
  once?: boolean;
}

export function ScrollReveal({
  children,
  direction = 'up',
  delay = 100,
  threshold = 0.02,
  once = true,
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof matchMedia !== 'undefined' &&
      matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Collect direct element children (skip text/comment nodes).
    const childElements: HTMLElement[] = Array.from(
      container.children
    ).filter((node): node is HTMLElement => node.nodeType === 1);

    if (prefersReducedMotion) {
      // Instant, static reveal — no animation, no observer.
      childElements.forEach((el) => {
        el.classList.add('reveal-visible');
        el.classList.remove('reveal-base');
        el.style.opacity = '1';
        el.style.transform = 'none';
        el.style.transition = 'none';
      });
      return;
    }

    childElements.forEach((el, index) => {
      el.classList.add('reveal-base');
      el.setAttribute('data-direction', direction);
      const childDelay = index * delay;
      el.style.setProperty('--delay', `${childDelay}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.add('reveal-visible');
            if (once) {
              observer.unobserve(el);
            }
          } else if (!once) {
            entry.target.classList.remove('reveal-visible');
          }
        });
      },
      { threshold: Math.min(threshold, 0.05), rootMargin: '0px 0px -2% 0px' }
    );

    childElements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [direction, delay, threshold, once]);

  return (
    <div ref={containerRef} className="scroll-reveal-container">
      {children}
    </div>
  );
}
