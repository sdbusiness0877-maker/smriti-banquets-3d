/**
 * src/components/Hero3DOverlay.tsx
 *
 * Dark translucent royal-burgundy hero overlay that lets the 3D gold frames
 * & bokeh shine behind it. Built ONLY from verified facts in venueData.ts.
 *
 * - SmritiLogo variant='dark'
 * - address eyebrow
 * - serif H1
 * - exact venue description (100 to 600 guests, 10,000 sq ft)
 * - primary 'Check your date on WhatsApp' + 'Call +91 97487 78838' buttons
 * - scroll indicator
 * - Glassy badge + ambient gold light halo behind content
 * - Staggered ScrollReveal entrances
 * - >= 44px touch targets, accessible focus states, >= 4.5:1 contrast
 */

import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { SmritiLogo } from './SmritiLogo';
import { venueData } from '../data/venueData';
import { ScrollReveal } from './ScrollReveal';

interface Hero3DOverlayProps {
  className?: string;
}

export function Hero3DOverlay({ className }: Hero3DOverlayProps) {
  const whatsappMessage = encodeURIComponent(
    `Hi Smriti Banquets, I'd like to check availability for my event.\n\nDate:\nOccasion:\nNumber of guests:\n\nPlease reply with availability and a quote.`
  );

  return (
    <section
      id="hero"
      className={`
        relative min-h-screen flex items-center justify-center
        bg-[#240610]/20
        text-warm-ivory
        ${className || ''}
      `}
      aria-label="Hero"
    >
      {/* Subtle ambient gold light halo behind hero content — 3D scene shines through. */}
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.12)_0%,rgba(36,6,16,0)_70%)] pointer-events-none"
        aria-hidden="true"
      />

      <ScrollReveal direction="up" delay={100} threshold={0}>
        <div className="relative z-10 max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <SmritiLogo variant="dark" size="lg" className="mx-auto mb-8" />

          {/* Address pill in its own centered block div. */}
          <div className="mx-auto mb-6">
            <p className="inline-block px-3 py-1 rounded-full bg-royal-burgundy/60 border border-champagne-gold/30 text-champagne-gold text-[11px] md:text-[12px] font-[Plus Jakarta Sans] font-semibold uppercase tracking-wider">
              {venueData.address.split(',')[0]} · {venueData.address.split(',').slice(-3).join(', ')}
            </p>
          </div>

          <h1
            className="font-[Cormorant Garamond] text-4xl md:text-6xl lg:text-7xl text-warm-ivory font-semibold italic leading-tight mb-6 tracking-tight"
          >
            Grand Celebrations in New Town
          </h1>

          <p className="text-lg md:text-xl text-warm-ivory/90 font-[Plus Jakarta Sans] mb-10 leading-relaxed max-w-2xl mx-auto">
            {venueData.description}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={`${venueData.whatsappUrl}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3 rounded-full bg-champagne-gold text-royal-burgundy font-[Plus Jakarta Sans] font-bold text-sm tracking-wide transition-colors hover:bg-white focus-visible:ring-3 focus-visible:ring-champagne-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#240610] active:scale-95"
              aria-label="Check your date on WhatsApp"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>Check your date on WhatsApp</span>
            </a>
            <a
              href={venueData.phoneLinks[0]}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3 rounded-full border border-warm-ivory/60 text-warm-ivory font-[Plus Jakarta Sans] font-semibold text-sm transition-colors hover:bg-warm-ivory/10 focus-visible:ring-3 focus-visible:ring-warm-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-[#240610] active:scale-95"
              aria-label="Call +91 97487 78838"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              <span>Call +91 97487 78838</span>
            </a>
          </div>

          <button
            className="mt-12 inline-flex items-center gap-2 text-champagne-gold font-[Plus Jakarta Sans] font-medium text-sm hover:text-warm-ivory transition-colors focus-visible:ring-2 focus-visible:ring-champagne-gold rounded-full px-4 py-1.5"
            aria-label="Scroll to explore spaces"
            onClick={() => {
              const el = document.getElementById('spaces');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span>Explore spaces</span>
            <ArrowRight className="w-4 h-4 transition-transform hover:ml-1" />
          </button>
        </div>
      </ScrollReveal>
    </section>
  );
}
