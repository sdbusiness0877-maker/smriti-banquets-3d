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
 * - 3D tilt cards with luminous specular sheen on hover
 * - Staggered ScrollReveal per photo card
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

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1..1
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1..1
      const rotateX = -y * 6;
      const rotateY = x * 6;
      e.currentTarget.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    },
    []
  );

  const handlePointerLeave = useCallback((e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = '';
  }, []);

  return (
    <section
      id="gallery-3d"
      className={`
        relative min-h-[90vh] px-4 sm:px-6 lg:px-8 pt-20 pb-24
        bg-warm-ivory text-royal-burgundy
        ${className || ''}
      `}
    >
      <div className="max-w-6xl mx-auto">
        <ScrollReveal direction="up" delay={100} threshold={0.12}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <h2 className="font-[Cormorant Garamond] text-3xl md:text-4xl text-royal-burgundy font-semibold italic mb-2">
                Photo gallery
              </h2>
              <p className="text-royal-burgundy/70 font-[Plus Jakarta Sans] text-sm">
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
                      ? 'glass-gold-card bg-champagne-gold/90 text-royal-burgundy'
                      : 'bg-white/60 border border-champagne-gold/30 text-royal-burgundy/70 hover:bg-champagne-gold/80 hover:text-royal-burgundy focus-visible:ring-offset-royal-burgundy'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={140} threshold={0.12}>
          <div
            ref={containerRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            role="list"
            aria-label="Venue photos"
          >
            {filtered.map((photo, i) => (
              <button
                key={i}
                onClick={() => openLightbox(PHOTO_CATEGORIES.indexOf(photo))}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                className="relative group rounded-2xl overflow-hidden border border-champagne-gold/30 bg-white/70 shadow-lg hover:shadow-xl transition-all duration-300 focus-visible:ring-3 focus-visible:ring-champagne-gold focus-visible:ring-offset-2 focus-visible:ring-offset-warm-ivory aspect-[4/3]"
                aria-label={`Open ${photo.alt} in lightbox`}
                type="button"
              >
                <ImageIcon className="absolute inset-0 w-full h-full text-champagne-gold/40 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" aria-hidden="true" />
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  aria-hidden="true"
                />
                {/* Luminous specular sheen overlay on hover. */}
                <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 bg-royal-burgundy/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center">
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
