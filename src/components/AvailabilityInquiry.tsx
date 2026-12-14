/**
 * src/components/AvailabilityInquiry.tsx
 *
 * 'Tell us your date. We'll tell you if it's free.' section with a
 * client-side WhatsApp message builder.
 *
 * - Date, Occasion, Guest Count (100-600)
 * - Opens pre-filled wa.me/919748778838 link
 * - Zero data stored; nothing leaves the browser until the user taps send
 * - Glassy card with luminous gold borders & subtle glow highlights
 * - ScrollReveal entrance
 * - >= 44px touch targets, accessible focus states, >= 4.5:1 contrast
 */

import { useState, useCallback } from 'react';
import { Calendar, MessageCircle } from 'lucide-react';
import { venueData } from '../data/venueData';
import { ScrollReveal } from './ScrollReveal';

interface AvailabilityInquiryProps {
  className?: string;
}

export function AvailabilityInquiry({ className }: AvailabilityInquiryProps) {
  const [date, setDate] = useState('');
  const [occasion, setOccasion] = useState('');
  const [guests, setGuests] = useState('');
  const [lastOpened, setLastOpened] = useState(false);

  const buildMessage = useCallback(() => {
    const lines = [
      'Hi Smriti Banquets, I would like to check availability for my event.',
      '',
      `Date: ${date || 'Not specified'}`,
      `Occasion: ${occasion || 'Not specified'}`,
      `Number of guests: ${guests || 'Not specified'}`,
      '',
      'Please reply with availability and a quote.',
    ];
    return lines.join('\n');
  }, [date, occasion, guests]);

  const handleSend = useCallback(() => {
    const text = encodeURIComponent(buildMessage());
    const url = `${venueData.whatsappUrl}?text=${text}`;
    window.open(url, '_blank');
    setLastOpened(true);
    setTimeout(() => setLastOpened(false), 2000);
  }, [buildMessage, venueData.whatsappUrl]);

  const isValid = date.length > 0 && occasion.length > 0 && guests.length > 0;
  const guestNum = Number(guests);
  const guestInRange =
    guests.length > 0 && !Number.isNaN(guestNum) && guestNum >= 100 && guestNum <= 600;

  return (
    <section
      id="availability"
      className={`
        relative min-h-[90vh] px-4 sm:px-6 lg:px-8 pt-20 pb-24
        bg-warm-ivory text-royal-burgundy
        ${className || ''}
      `}
    >
      <ScrollReveal direction="up" delay={120} threshold={0.12}>
        <div className="max-w-2xl mx-auto">
          <div className="rounded-2xl border border-champagne-gold/30 bg-[#240610]/85 backdrop-blur-md p-6 md:p-10 shadow-lg text-warm-ivory relative overflow-hidden">
            {/* Subtle ambient gold glow highlight at top edge. */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-champagne-gold/40" />

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-champagne-gold text-royal-burgundy flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-[Cormorant Garamond] text-2xl md:text-3xl text-warm-ivory font-semibold italic">
                Check availability
              </h2>
            </div>

            <p className="font-[Plus Jakarta Sans] text-warm-ivory/90 text-lg md:text-xl mb-4 leading-relaxed font-semibold italic">
              'Tell us your date. We'll tell you if it's free.'
            </p>
            <p className="font-[Plus Jakarta Sans] text-warm-ivory/70 text-sm md:text-base mb-8 leading-relaxed">
              Most dates in the wedding season go months ahead. Send us your date
              and roughly how many guests, and we'll reply with availability and a
              quote, usually the same day.
            </p>
            <p className="font-[Plus Jakarta Sans] text-warm-ivory/70 text-sm md:text-base mb-8 leading-relaxed">
              'Just tell us the date, the occasion and how many guests. One
              message is enough.'
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="space-y-5"
            >
              <div>
                <label
                  htmlFor="inquiry-date"
                  className="block mb-2 font-[Plus Jakarta Sans] font-medium text-warm-ivory text-sm"
                >
                  Event date
                </label>
                <input
                  id="inquiry-date"
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border border-white/30 bg-[#240610]/40 text-warm-ivory px-4 py-2.5 font-[Plus Jakarta Sans] text-sm focus:outline-none focus:ring-2 focus:ring-champagne-gold placeholder:text-warm-ivory/40"
                  placeholder="Select a date"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-occasion"
                  className="block mb-2 font-[Plus Jakarta Sans] font-medium text-warm-ivory text-sm"
                >
                  Occasion
                </label>
                <input
                  id="inquiry-occasion"
                  type="text"
                  required
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border border-white/30 bg-[#240610]/40 text-warm-ivory px-4 py-2.5 font-[Plus Jakarta Sans] text-sm focus:outline-none focus:ring-2 focus:ring-champagne-gold placeholder:text-warm-ivory/40"
                  placeholder="e.g. Wedding, Reception, Rice ceremony"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-guests"
                  className="block mb-2 font-[Plus Jakarta Sans] font-medium text-warm-ivory text-sm"
                >
                  Guest count
                </label>
                <input
                  id="inquiry-guests"
                  type="number"
                  min={100}
                  max={600}
                  required
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border border-white/30 bg-[#240610]/40 text-warm-ivory px-4 py-2.5 font-[Plus Jakarta Sans] text-sm focus:outline-none focus:ring-2 focus:ring-champagne-gold placeholder:text-warm-ivory/40"
                  placeholder="100 to 600"
                />
                {!guests &&
                  guests.length === 0 ? null : (
                  <p className={`
                    mt-1 text-xs font-[Plus Jakarta Sans]
                    ${guestNum && (guestNum < 100 || guestNum > 600)
                      ? 'text-rose-400'
                      : guestInRange
                      ? 'text-champagne-gold'
                      : 'text-warm-ivory/50'}
                  `}>
                    {guestNum && (guestNum < 100 || guestNum > 600)
                      ? 'Please enter between 100 and 600 guests.'
                      : guestInRange
                      ? 'Within venue capacity (100–600 guests).'
                      : ''}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={!isValid || !guestInRange}
                className={`min-h-[48px] w-full rounded-xl px-6 py-3 font-[Plus Jakarta Sans] font-bold text-sm tracking-wide transition-colors focus-visible:ring-3 focus-visible:ring-champagne-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#240610] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed ${
                  isValid && guestInRange
                    ? 'bg-champagne-gold text-royal-burgundy hover:bg-white'
                    : 'bg-[#240610]/50 border border-white/20 text-warm-ivory/50'
                }`}
              >
                <Calendar className="w-5 h-5 mr-2" aria-hidden="true" />
                Open pre-filled WhatsApp message
              </button>
            </form>

            <p className="mt-8 text-[11px] md:text-xs text-warm-ivory/50 font-[Plus Jakarta Sans] leading-relaxed">
              Built locally in your browser — no form data is stored or processed
              on this static demo. Tapping send opens WhatsApp with your message
              pre-filled; Smriti Banquets will reply directly.
            </p>

            {lastOpened && (
              <p className="mt-4 text-xs text-champagne-gold font-[Plus Jakarta Sans] font-medium">
                WhatsApp message opened ✓
              </p>
            )}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
