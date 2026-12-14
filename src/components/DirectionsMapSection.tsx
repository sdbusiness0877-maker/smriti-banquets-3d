/**
 * src/components/DirectionsMapSection.tsx
 *
 * Warm ivory (#FAF5EC) editorial directions section with subtle translucent
 * burgundy depth so the 3D ambiance peeks softly at section edges.
 *
 * - Exact address from venueData
 * - 5 landmarks & drive times
 * - 'Close to' towns
 * - 'Open in Google Maps' link
 * - Privacy-first 'Show the map' button:
 *   "The map loads from Google only when you tap the button."
 *   Mounts the Google Maps iframe only after tap.
 * - .glass-ivory-card frosted-ivory glass cards, >= 4.5:1 text contrast
 * - Staggered ScrollReveal
 * - >= 44px touch targets, accessible focus states
 */

import { useState, useCallback } from 'react';
import { MapPin, Landmark, Link, Smartphone } from 'lucide-react';
import { venueData } from '../data/venueData';
import { ScrollReveal } from './ScrollReveal';

interface DirectionsMapSectionProps {
  className?: string;
}

export function DirectionsMapSection({ className }: DirectionsMapSectionProps) {
  const [mapShown, setMapShown] = useState(false);

  const mapUrl = useCallback(() => {
    const q = encodeURIComponent(venueData.address);
    return `https://www.google.com/maps/search/?api=1&query=${q}`;
  }, []);

  return (
    <section
      id="directions"
      className={`
        relative min-h-[90vh] px-4 sm:px-6 lg:px-8 pt-20 pb-24
        bg-[#240610]/10 text-warm-ivory
        ${className || ''}
      `}
    >
      {/* Subtle translucent burgundy depth at section edges so 3D ambiance peeks through. */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(36,6,16,0.08)_0%,rgba(250,245,236,0)_60%)] pointer-events-none" aria-hidden="true" />

      <div className="max-w-4xl mx-auto">
        <ScrollReveal direction="up" delay={100} threshold={0.12}>
          <div className="text-center mb-14">
            <h2 className="font-[Cormorant Garamond] text-3xl md:text-4xl text-warm-ivory font-semibold italic mb-3">
              Directions
            </h2>
            <p className="text-warm-ivory/80 font-[Plus Jakarta Sans] text-sm tracking-wide uppercase">
              Find us at Ecosuite Business Tower
            </p>
          </div>

          {/* Address card */}
          <div className="glass-ivory-card rounded-2xl p-6 md:p-8 mb-12 relative">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-champagne-gold text-royal-burgundy flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-[Plus Jakarta Sans] font-medium text-royal-burgundy/90 text-sm mb-1">
                  Venue address
                </p>
                <p className="font-[Cormorant Garamond] text-lg md:text-xl italic text-royal-burgundy leading-relaxed">
                  {venueData.address}
                </p>
              </div>
            </div>
          </div>

          <a
            href={mapUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-champagne-gold text-champagne-gold font-[Plus Jakarta Sans] font-semibold text-sm transition-colors hover:bg-champagne-gold hover:text-royal-burgundy focus-visible:ring-3 focus-visible:ring-champagne-gold"
          >
            <Link className="w-4 h-4" aria-hidden="true" />
            Open in Google Maps
          </a>

          {/* Landmarks & drive times — each row reveals individually. */}
          <div className="mt-16 mb-10">
            <h3 className="font-[Cormorant Garamond] text-2xl md:text-3xl text-warm-ivory font-semibold italic mb-6">
              Landmarks &amp; drive times
            </h3>
            <ScrollReveal direction="up" delay={110} threshold={0.12}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4" role="list" aria-label="Landmarks and distances">
                {venueData.landmarks.map((landmark, i) => (
                  <div
                    key={i}
                    role="listitem"
                    className="glass-ivory-card rounded-xl p-4 flex items-center gap-3"
                  >
                    <div className="w-9 h-9 rounded-full bg-white border border-champagne-gold/30 flex items-center justify-center text-champagne-gold shrink-0">
                      <Landmark className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-[Plus Jakarta Sans] font-medium text-royal-burgundy/90 text-sm">
                        {landmark.name}
                      </p>
                      <p className="text-royal-burgundy/60 font-[Plus Jakarta Sans] text-xs">
                        {landmark.distance}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Close to towns */}
          <div className="glass-ivory-card rounded-2xl p-6 md:p-8 mb-14">
            <h3 className="font-[Cormorant Garamond] text-2xl md:text-3xl text-royal-burgundy font-semibold italic mb-5">
              Close to
            </h3>
            <p className="font-[Plus Jakarta Sans] text-royal-burgundy/70 text-sm leading-relaxed">
              {venueData.closeTo.join(', ')}.
            </p>
          </div>
        </ScrollReveal>

        {/* Privacy-first map button */}
        <ScrollReveal direction="up" delay={300} threshold={0.12}>
          <div className="glass-ivory-card rounded-2xl p-6 md:p-8 shadow-sm">
            <h3 className="font-[Cormorant Garamond] text-xl md:text-2xl text-royal-burgundy font-semibold italic mb-4">
              Interactive map
            </h3>
            <p className="text-royal-burgundy/70 font-[Plus Jakarta Sans] text-sm mb-4 leading-relaxed">
              We do not load any Google Maps tracking until you choose to see the
              map.
            </p>
            <button
              onClick={() => setMapShown(true)}
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-full border border-champagne-gold/50 bg-white text-royal-burgundy font-[Plus Jakarta Sans] font-semibold text-sm transition-colors hover:bg-champagne-gold hover:text-royal-burgundy focus-visible:ring-3 focus-visible:ring-champagne-gold focus-visible:ring-offset-2 focus-visible:ring-offset-warm-ivory"
              aria-label="Show the map"
            >
              <Smartphone className="w-4 h-4" aria-hidden="true" />
              Show the map
            </button>
            <p className="mt-3 text-[11px] md:text-xs text-royal-burgundy/60 font-[Plus Jakarta Sans]">
              The map loads from Google only when you tap the button.
            </p>

            {mapShown && (
              <div
                className="mt-6 rounded-xl overflow-hidden border border-champagne-gold/30 shadow-inner aspect-video"
                aria-label="Google Maps embed"
              >
                <iframe
                  title="Smriti Banquets location on Google Maps"
                  src={`${mapUrl()}&output=embed`}
                  className="w-full h-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
