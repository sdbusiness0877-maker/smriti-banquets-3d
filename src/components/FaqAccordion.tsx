/**
 * src/components/FaqAccordion.tsx
 *
 * Accessible accordion for the 5 exact FAQ questions from venueData.faqs.
 * Answers factually using ONLY the address, landmark times, and the approved
 * call-to-action line — never invents unverified claims.
 *
 * - Glassy cards with luminous gold borders & subtle glow highlights
 * - ScrollReveal choreography per FAQ item
 * - Keyboard accessible (Enter / Space)
 * - aria-expanded / aria-controls on each button
 * - >= 44px touch targets, accessible focus states, >= 4.5:1 contrast
 */

import { useState, useCallback } from 'react';
import { ChevronDown, Phone } from 'lucide-react';
import { venueData } from '../data/venueData';
import { ScrollReveal } from './ScrollReveal';

interface FaqAccordionProps {
  className?: string;
}

export function FaqAccordion({ className }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = useCallback((index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  }, []);

  const isOpen = (index: number) => openIndex === index;

  return (
    <section
      id="faq"
      className={`
        relative min-h-[90vh] px-4 sm:px-6 lg:px-8 pt-20 pb-24
        bg-royal-burgundy text-warm-ivory
        ${className || ''}
      `}
    >
      <div className="max-w-3xl mx-auto">
        <ScrollReveal direction="up" delay={100} threshold={0.12}>
          <div className="text-center mb-14">
            <h2 className="font-[Cormorant Garamond] text-3xl md:text-4xl text-warm-ivory font-semibold italic mb-3">
              Questions &amp; answers
            </h2>
            <p className="text-warm-ivory/70 font-[Plus Jakarta Sans] text-sm tracking-wide uppercase">
              Everything you need to know before you visit
            </p>
          </div>
        </ScrollReveal>

        <div
          className="space-y-3"
          role="tablist"
          aria-label="Frequently asked questions"
        >
          {venueData.faqs.map((faq, index) => {
            const expanded = isOpen(index);
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;
            return (
              <ScrollReveal
                key={index}
                direction="up"
                delay={140 + index * 90}
                threshold={0.12}
              >
                <div
                  className="rounded-xl border border-white/10 bg-[#240610]/30 backdrop-blur-sm focus-within:ring-2 focus-within:ring-champagne-gold focus-within:ring-offset-2 focus-within:ring-offset-royal-burgundy"
                >
                  <button
                    id={buttonId}
                    onClick={() => toggle(index)}
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-3 px-5 py-5 md:py-6 text-left min-h-[48px] focus-visible:outline-none transition-colors"
                  >
                    <div className="flex-1">
                      <p className="font-[Plus Jakarta Sans] font-medium text-warm-ivory text-sm md:text-base">
                        {faq.q}
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-champagne-gold transition-transform duration-300 ${
                        expanded ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {expanded && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="border-t border-white/10 px-5 pb-6 md:pb-8"
                    >
                      <p className="font-[Plus Jakarta Sans] text-warm-ivory/80 text-sm md:text-base leading-relaxed">
                        {faq.a}
                      </p>
                      <p className="mt-3 font-[Plus Jakarta Sans] text-sm font-medium text-champagne-gold">
                        Need more help?{' '}
                        <a
                          href="tel:+919748778838"
                          className="underline underline-offset-4 hover:text-warm-ivory transition-colors"
                        >
                          Call +91 97487 78838
                        </a>{' '}
                        or WhatsApp to confirm tower parking, lift access
                        walkthroughs, or schedule a visit (open 24 hours, every
                        day).
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <Phone className="w-4 h-4" aria-hidden="true" />
                        <span className="text-xs text-warm-ivory/60 font-[Plus Jakarta Sans]">
                          +91 97487 78838 · open 24 hours, every day
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
