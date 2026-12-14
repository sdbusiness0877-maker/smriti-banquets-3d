/**
 * src/components/ScrollProgressHUD.tsx
 *
 * Sleek luminous champagne-gold top progress line (0..1 scroll progress)
 * plus a subtle glassy floating chapter pill on desktop showing the current
 * section as the user scrolls.
 *
 * Props:
 *   progress: number 0..1 — current scroll progress.
 *   activeSection: string — id of the active section (drives the chapter pill).
 *   chapterLabel: string — human-readable label for the pill.
 *
 * - Top line is position: fixed, height 3px, GPU-composited width transition.
 *   Uses transform: scaleX for the fill to stay on the compositor thread.
 * - Chapter pill only shows on desktop (md: block), fades in/out with the
 *   active section, glassy champagne styling.
 * - Respects prefers-reduced-motion: line still updates, pill fades instantly.
 */

import { useEffect, useRef, useCallback } from 'react';

interface ScrollProgressHUDProps {
  progress: number;
  activeSection: string;
  chapterLabel: string;
}

export function ScrollProgressHUD({
  progress,
  activeSection,
  chapterLabel,
}: ScrollProgressHUDProps) {
  const lineRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);

  // Keep the previous label so we can fade the pill out before switching text.
  const prevLabelRef = useRef<string>(chapterLabel);

  const updateLine = useCallback((p: number) => {
    if (!lineRef.current) return;
    // GPU-composited fill via scaleX; transform-origin left keeps it pinned.
    const clamped = Math.min(Math.max(p, 0), 1);
    lineRef.current.style.transform = `scaleX(${clamped})`;
    lineRef.current.style.width = `${clamped * 100}%`;
  }, []);

  useEffect(() => {
    updateLine(progress);
  }, [progress, updateLine]);

  // Pill visibility + label swap with a brief fade so text changes aren't jarring.
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const prefersReducedMotion =
      matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pill = pillRef.current;
    if (!pill) return;

    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    if (!isDesktop || prefersReducedMotion) {
      pill.style.opacity = prefersReducedMotion ? '1' : '0';
      pill.style.transform = 'translateX(-50%) translate3d(0, 0, 0)';
      pill.querySelector('.chapter-label')?.setAttribute(
        'data-label',
        chapterLabel
      );
      prevLabelRef.current = chapterLabel;
      return;
    }

    // Fade out, swap label, fade in.
    pill.style.opacity = '0';
    pill.style.transform = 'translateX(-50%) translate3d(0, 6px, 0)';

    const timer = setTimeout(() => {
      const labelEl = pill.querySelector('.chapter-label');
      if (labelEl) {
        (labelEl as HTMLElement).textContent = chapterLabel;
        labelEl.setAttribute('data-label', chapterLabel);
      }
      prevLabelRef.current = chapterLabel;
      pill.style.opacity = '1';
      pill.style.transform = 'translateX(-50%) translate3d(0, -6px, 0)';
    }, prefersReducedMotion ? 0 : 180);

    return () => clearTimeout(timer);
  }, [activeSection, chapterLabel]);

  return (
    <>
      {/* Luminous champagne-gold top progress line. */}
      <div
        ref={lineRef}
        className="scroll-progress-hud"
        style={{ transformOrigin: 'left' }}
        aria-label="Scroll progress"
        aria-valuenow={Math.round(progress * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
        role="progressbar"
      />

      {/* Glassy floating chapter pill — desktop only. */}
      <div
        ref={pillRef}
        className="chapter-pill md:block hidden"
        aria-label={chapterLabel}
        aria-live="polite"
        aria-atomic="true"
      >
        <span className="chapter-dot" aria-hidden="true" />
        <span className="chapter-label" data-label={chapterLabel}>
          {chapterLabel}
        </span>
      </div>
    </>
  );
}
