/**
 * src/components/SpatialGallery3D.tsx
 *
 * Interactive 3D perspective card-tilt gallery displaying ALL 8 real photos
 * from venueData.photos with category filters and an accessible Lightbox
 * modal (Next / Prev / Escape).
 *
 * ONLY verified facts from venueData.ts — zero invented captions.
 *
 * - Glassy filter pills
 * - Scroll-driven 3D card choreography (perspective rotateX/rotateY/translate3d/scale)
 *   computed from each card's normalized viewport offset (-1..1) on scroll + RAF,
 *   GPU-composited, working on mobile touch scroll AND desktop.
 * - Moving specular gold highlight sheen that travels across each card as it scrolls.
 * - Gracefully disabled under prefers-reduced-motion.
 * - Staggered ScrollReveal per photo card.
 * - Click-to-open Lightbox & category filters kept working cleanly.
 */

import {
  useState,
  useCallback,
  useRef,
  useEffect,
} from 'react';
import {
  Image as ImageIcon,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { venueData, type VenuePhoto } from '../data/venueData';
import { ScrollReveal } from './ScrollReveal';

type Category = 'All' | 'Banquet Hall' | 'Rooftop Lawn' | 'Stages & Events';

interface CategorizedPhoto extends VenuePhoto {
  category: Category;
}

// Map each of the 8 photos to a category, using ONLY the verified alt text.
const PHOTO_CATEGORIES: CategorizedPhoto[] = [
  { ...venueData.photos[0], category: 'Banquet Hall' },
  { ...venueData.photos[1], category: 'Banquet Hall' },
  { ...venueData.photos[2], category: 'Stages & Events' },
  { ...venueData.photos[3], category: 'Stages & Events' },
  { ...venueData.photos[4], category: 'Banquet Hall' },
  { ...venueData.photos[5], category: 'Rooftop Lawn' },
  { ...venueData.photos[6], category: 'Rooftop Lawn' },
  { ...venueData.photos[7], category: 'Stages & Events' },
];

const CATEGORIES: Category[] = [
  'All',
  'Banquet Hall',
  'Rooftop Lawn',
  'Stages & Events',
];

interface SpatialGallery3DProps {
  className?: string;
}

export function SpatialGallery3D({ className }: SpatialGallery3DProps) {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filtered = PHOTO_CATEGORIES.filter(
    (p) => activeCategory === 'All' || p.category === activeCategory
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  // One ref per rendered photo card so the scroll hook can measure each one.
  const cardRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const rafRef = useRef<number>(0);

  const registerCard = useCallback(
    (index: number, el: HTMLButtonElement | null) => {
      if (el) cardRefs.current.set(index, el);
      else cardRefs.current.delete(index);
    },
    []
  );

  const openLightbox = useCallback((index: number) => {
    previousFocus.current = document.activeElement as HTMLElement | null;
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    document.body.style.overflow = '';
    if (previousFocus.current) {
      previousFocus.current.focus();
      previousFocus.current = null;
    }
  }, []);

  const goTo = useCallback(
    (index: number) => {
      setLightboxIndex((i) => (i + index + filtered.length) % filtered.length);
    },
    [filtered.length]
  );

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goTo(-1);
      if (e.key === 'ArrowRight') goTo(1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lightboxOpen, closeLightbox, goTo]);

  /* ------------------------------------------------------------------ */
  /* Scroll-driven 3D card choreography                                 */
  /* ------------------------------------------------------------------ */

  const updateCardTransforms = useCallback(() => {
    const prefersReducedMotion =
      typeof matchMedia !== 'undefined' &&
      matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      cardRefs.current.forEach((el) => {
        el.style.transform = '';
        const sheen = el.querySelector<HTMLElement>('.scroll-sheen');
        if (sheen) sheen.style.opacity = '0';
      });
      return;
    }
    const viewportH = window.innerHeight;
    const viewportCenter = viewportH / 2;
    let index = 0;
    cardRefs.current.forEach((el) => {
      const rect = el.getBoundingClientRect();
      // Skip cards not in the DOM / not rendered.
      if (rect.width === 0 && rect.height === 0) return;
      const cardCenter = rect.top + rect.height / 2;
      // Normalized offset: -1 = card just entering bottom, 0 = centered, 1 = exiting top.
      let offset = (viewportCenter - cardCenter) / (viewportH / 2 + rect.height / 2);
      offset = Math.min(Math.max(offset, -1), 1);

      const dir = index % 2 === 0 ? 1 : -1;
      index += 1;
      const rotateX = offset * 14;
      const rotateY = dir * offset * 10;
      const translateY = offset * -30;
      const scale = 1 - Math.abs(offset) * 0.08;

      el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;

      // Moving specular gold highlight sheen that travels across the photo as you scroll.
      const sheen = el.querySelector<HTMLElement>('.scroll-sheen');
      if (sheen) {
        const sheenShift = offset * 70;
        sheen.style.transform = `translate3d(${sheenShift.toFixed(1)}%, 0, 0) rotate(12deg)`;
        sheen.style.opacity = `${(0.18 + (1 - Math.abs(offset)) * 0.35).toFixed(2)}`;
      }
    });
  }, []);

  useEffect(() => {
    const prefersReducedMotion =
      typeof matchMedia !== 'undefined' &&
      matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let ticking = false;
    const scheduleUpdate = () => {
      if (ticking) return;
      ticking = true;
      rafRef.current = requestAnimationFrame(() => {
        updateCardTransforms();
        ticking = false;
      });
    };

    updateCardTransforms();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      cardRefs.current.forEach((el) => {
        el.style.transform = '';
      });
    };
  }, [updateCardTransforms, activeCategory]);

  return (
    <section
      id="gallery-3d"
      className={`
        relative min-h-[90vh] px-4 sm:px-6 lg:px-8 pt-20 pb-24
        bg-[#240610]/8 text-warm-ivory
        ${className || ''}
      `}
    >
      <div className="max-w-6xl mx-auto">
        <ScrollReveal direction="up" delay={100} threshold={0.12}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <h2 className="font-[Cormorant Garamond] text-3xl md:text-4xl text-warm-ivory font-semibold italic mb-2">
                Photo gallery
              </h2>
              <p className="text-warm-ivory/80 font-[Plus Jakarta Sans] text-sm">
                All {PHOTO_CATEGORIES.length} real venue spaces — tap any card
                to inspect in the lightbox.
              </p>
            </div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Photo categories">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-[Plus Jakarta Sans] font-medium transition-colors min-h-[44px] focus-visible:ring-2 focus-visible:ring-champagne-gold focus-visible:ring-offset-2 ${
                    activeCategory === cat
                      ? 'bg-champagne-gold text-royal-burgundy shadow-md font-semibold'
                      : 'glass-royal text-warm-ivory/90 hover:text-champagne-gold focus-visible:ring-offset-royal-burgundy'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={160} threshold={0.12}>
          <div
            ref={containerRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            role="list"
            aria-label="Venue photos"
          >
            {filtered.map((photo, i) => (
              <button
                key={photo.src}
                ref={(el) => registerCard(i, el)}
                onClick={() => openLightbox(PHOTO_CATEGORIES.indexOf(photo))}
                className="relative group rounded-2xl overflow-hidden border border-champagne-gold/40 bg-[#240610]/40 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-shadow duration-300 will-change-transform focus-visible:ring-3 focus-visible:ring-champagne-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#240610]/40 aspect-[4/3]"
                aria-label={`Open ${photo.alt} in lightbox`}
                type="button"
              >
                <ImageIcon className="absolute inset-0 w-full h-full text-champagne-gold/35 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" aria-hidden="true" />
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  aria-hidden="true"
                />
                {/* Moving specular gold highlight sheen driven by scroll offset. */}
                <div className="scroll-sheen absolute inset-y-0 -inset-x-1/2 z-10 bg-gradient-to-r from-transparent via-champagne-gold/35 to-transparent opacity-0 pointer-events-none mix-blend-soft-light" />
                <div className="absolute inset-0 bg-royal-burgundy/55 opacity-0 group-hover:opacity-90 transition-opacity flex flex-col items-center justify-center">
                  <span className="text-warm-ivory font-[Plus Jakarta Sans] font-semibold text-sm mb-1 tracking-wide uppercase">
                    {photo.category}
                  </span>
                  <span className="text-warm-ivory font-[Cormorant Garamond] text-lg italic">
                    {photo.alt}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </ScrollReveal>
      </div>

      {/* Accessible Lightbox modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#240610]/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Photo lightbox"
          onClick={closeLightbox}
        >
          <div className="absolute top-6 left-6 z-10">
            <button
              onClick={closeLightbox}
              className="w-10 h-10 rounded-full bg-white/10 text-warm-ivory flex items-center justify-center hover:bg-white/20 transition-colors focus-visible:ring-2 focus-visible:ring-champagne-gold"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative h-[85vh] w-full flex items-center justify-center p-6">
            <button
              onClick={() => goTo(-1)}
              className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 text-warm-ivory flex items-center justify-center hover:bg-white/20 transition-colors focus-visible:ring-2 focus-visible:ring-champagne-gold"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <img
              src={filtered[lightboxIndex]?.src || ''}
              alt={filtered[lightboxIndex]?.alt || ''}
              className="max-h-[85vh] max-w-[85vw] object-contain rounded-xl border border-white/20 shadow-2xl"
              loading="lazy"
            />
            <button
              onClick={() => goTo(1)}
              className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 text-warm-ivory flex items-center justify-center hover:bg-white/20 transition-colors focus-visible:ring-2 focus-visible:ring-champagne-gold"
              aria-label="Next photo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
            <span className="text-champagne-gold font-[Plus Jakarta Sans] text-sm tracking-wide uppercase">
              {filtered[lightboxIndex]?.category}
            </span>
            <p className="text-warm-ivory font-[Cormorant Garamond] text-sm italic">
              {filtered[lightboxIndex]?.alt}
            </p>
            <p className="text-white/50 text-[10px] font-[Plus Jakarta Sans] uppercase tracking-widest mt-1">
              Photo {lightboxIndex + 1} of {filtered.length}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
