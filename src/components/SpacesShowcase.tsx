/**
 * src/components/SpacesShowcase.tsx
 *
 * Translucent burgundy glass cards highlighting the verified venue facts.
 * ONLY facts from venueData.ts — zero invented claims.
 *
 * Cards:
 *   1. 7th Floor Banquet Hall
 *   2. Open Rooftop Lawn (10,000 sq ft combined)
 *   3. Capacity (100-600 guests)
 *   4. Hours (Open 24 hours, every day)
 *   5. Explore occasions
 *
 * - >= 44px touch targets, accessible focus states, >= 4.5:1 contrast
 */

import {
  Home,
  Wind,
  Users,
  Clock,
  Menu,
  ChevronRight,
} from 'lucide-react';
import { venueData } from '../data/venueData';
import { SmritiLogo } from './SmritiLogo';

interface SpaceCard {
  title: string;
  label: string;
  body: string;
  icon: React.ElementType;
}

const SPACE_CARDS: SpaceCard[] = [
  {
    title: '7th Floor Banquet Hall',
    label: 'Ecosuite Business Tower',
    body:
      'Crystal chandeliers and a swirl carpet set the stage for receptions and parties on the 7th floor.',
    icon: Home,
  },
  {
    title: 'Open Rooftop Lawn',
    label: 'Open-air canopy & dining setup',
    body:
      venueData.space.replace(
      ' (7th Floor Banquet Hall + Open Rooftop Lawn)',
      ''
    ) + ' combined hall + lawn.',
    icon: Wind,
  },
  {
    title: 'Capacity',
    label: venueData.capacity,
    body: 'Weddings, receptions and parties for every guest list.',
    icon: Users,
  },
  {
    title: 'Hours',
    label: venueData.hours,
    body: 'The venue is open around the clock, every day of the week.',
    icon: Clock,
  },
  {
    title: 'Explore occasions',
    label: 'Weddings · Receptions · The Lawn · Rice ceremony · Parties & Events',
    body: 'Celebrate every milestone near City Centre 2, New Town.',
    icon: Menu,
  },
];

interface SpacesShowcaseProps {
  className?: string;
}

export function SpacesShowcase({ className }: SpacesShowcaseProps) {
  return (
    <section
      id="spaces"
      className={`
        relative min-h-[90vh] px-4 sm:px-6 lg:px-8 pt-32 pb-20
        bg-royal-burgundy text-warm-ivory
        ${className || ''}
      `}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <SmritiLogo variant="dark" size="lg" className="mx-auto mb-6" />
          <h2 className="font-[Cormorant Garamond] text-3xl md:text-4xl text-warm-ivory font-semibold italic mb-3">
            Spaces &amp; capacity
          </h2>
          <p className="text-warm-ivory/80 font-[Plus Jakarta Sans] max-w-xl mx-auto leading-relaxed">
            {venueData.description}
          </p>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          role="list"
          aria-label="Venue spaces"
        >
          {SPACE_CARDS.map((card, i) => (
            <article
              key={i}
              className="relative group rounded-2xl p-6 md:p-8 border border-white/10 bg-[#240610]/35 backdrop-blur-md hover:bg-[#240610]/50 transition-colors duration-300 focus-within:ring-2 focus-within:ring-champagne-gold focus-within:ring-offset-2 focus-within:ring-offset-royal-burgundy"
            >
              <div className="w-12 h-12 rounded-xl bg-champagne-gold/10 flex items-center justify-center text-champagne-gold group-hover:bg-champagne-gold group-hover:text-royal-burgundy transition-colors mb-6">
                <card.icon className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-[Cormorant Garamond] text-xl md:text-2xl text-warm-ivory font-semibold italic mb-2">
                {card.title}
              </h3>
              <p className="text-champagne-gold font-[Plus Jakarta Sans] text-sm font-medium mb-3">
                {card.label}
              </p>
              <p className="text-warm-ivory/80 font-[Plus Jakarta Sans] text-sm leading-relaxed mb-6">
                {card.body}
              </p>
              <a
                href="#gallery-3d"
                className="inline-flex items-center gap-1.5 text-champagne-gold font-[Plus Jakarta Sans] font-semibold text-sm transition-colors hover:text-warm-ivory min-h-[44px]"
              >
                See in 3D tour
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
