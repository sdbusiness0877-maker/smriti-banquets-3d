/**
 * src/components/Footer.tsx
 *
 * Royal burgundy footer matching the screenshot structure:
 *   SmritiLogo · description · social/map links
 *   VISIT · TALK TO US · EXPLORE columns
 *   copyright + Concept Demo Preview note by SD WEB CREATION
 *
 * Plus a fixed mobile bottom Call + WhatsApp action bar (md:hidden).
 *
 * - >= 44px touch targets, accessible focus states, >= 4.5:1 contrast
 */

import { useCallback } from 'react';
import {
  Phone as PhoneIcon,
  MapPin,
  Instagram,
  Send,
  MessageCircle,
} from 'lucide-react';
import { SmritiLogo } from './SmritiLogo';
import { venueData } from '../data/venueData';
import { ScrollReveal } from './ScrollReveal';

interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  const openWhatsApp = useCallback(() => {
    window.open(venueData.whatsappUrl, '_blank');
  }, []);

  const exploreGroups = [
    ['Weddings', 'The Lawn', 'Parties & Events'],
    ['Gallery', 'Contact', 'Rice ceremony'],
    ['Near Eco Park', 'Questions & answers', 'Privacy'],
  ];

  return (
    <>
      <footer
        id="footer"
        className={`
          relative border-t border-white/10 bg-[#240610]/14 text-warm-ivory
          ${className || ''}
        `}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <ScrollReveal direction="up" delay={130} threshold={0.12}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
              {/* Brand column */}
              <div className="md:col-span-4 lg:col-span-5">
                <SmritiLogo variant="dark" size="lg" className="mb-6" />
                <p className="font-[Plus Jakarta Sans] text-warm-ivory/70 text-sm leading-relaxed mb-6 max-w-xs">
                  {venueData.description}
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href={venueData.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-warm-ivory/30 flex items-center justify-center text-warm-ivory/80 hover:text-warm-ivory hover:border-warm-ivory transition-colors focus-visible:ring-2 focus-visible:ring-champagne-gold"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-5 h-5" aria-hidden="true" />
                  </a>
                  <a
                    href={venueData.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={openWhatsApp}
                    className="w-10 h-10 rounded-full border border-warm-ivory/30 flex items-center justify-center text-warm-ivory/80 hover:text-warm-ivory hover:border-warm-ivory transition-colors focus-visible:ring-2 focus-visible:ring-champagne-gold"
                    aria-label="WhatsApp"
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  </a>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venueData.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-warm-ivory/30 flex items-center justify-center text-warm-ivory/80 hover:text-warm-ivory hover:border-warm-ivory transition-colors focus-visible:ring-2 focus-visible:ring-champagne-gold"
                    aria-label="Open in Google Maps"
                  >
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* VISIT column */}
              <div className="md:col-span-2 lg:col-span-2">
                <h4 className="text-champagne-gold font-[Plus Jakarta Sans] text-xs uppercase tracking-widest font-semibold mb-5">
                  Visit
                </h4>
                <address className="font-style-normal space-y-3">
                  <p className="font-[Plus Jakarta Sans] text-warm-ivory text-sm leading-relaxed">
                    {venueData.address.split(',').slice(0, 3).join(', ')}
                  </p>
                  <p className="font-[Plus Jakarta Sans] text-warm-ivory text-sm leading-relaxed">
                    {venueData.address.split(',').slice(3).join(', ')}
                  </p>
                  <p className="font-[Plus Jakarta Sans] text-warm-ivory text-sm">
                    {venueData.hours}
                  </p>
                </address>
              </div>

              {/* TALK TO US column */}
              <div className="md:col-span-3 lg:col-span-3">
                <h4 className="text-champagne-gold font-[Plus Jakarta Sans] text-xs uppercase tracking-widest font-semibold mb-5">
                  Talk to us
                </h4>
                <ul className="space-y-3">
                  <li>
                    <a
                      href={venueData.phoneLinks[0]}
                      className="flex items-center gap-3 font-[Plus Jakarta Sans] text-warm-ivory text-sm hover:text-champagne-gold transition-colors min-h-[44px] focus-visible:ring-2 focus-visible:ring-champagne-gold rounded-lg px-3 py-2"
                    >
                      <PhoneIcon className="w-4 h-4" aria-hidden="true" />
                      <span>Call +91 97487 78838</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={venueData.phoneLinks[1]}
                      className="flex items-center gap-3 font-[Plus Jakarta Sans] text-warm-ivory text-sm hover:text-champagne-gold transition-colors min-h-[44px] focus-visible:ring-2 focus-visible:ring-champagne-gold rounded-lg px-3 py-2"
                    >
                      <PhoneIcon className="w-4 h-4" aria-hidden="true" />
                      <span>Call +91 98301 24838</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={venueData.emailLink}
                      className="flex items-center gap-3 font-[Plus Jakarta Sans] text-warm-ivory text-sm hover:text-champagne-gold transition-colors min-h-[44px] focus-visible:ring-2 focus-visible:ring-champagne-gold rounded-lg px-3 py-2"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>{venueData.email}</span>
                    </a>
                  </li>
                </ul>
              </div>

              {/* EXPLORE column */}
              <div className="md:col-span-3 lg:col-span-2">
                <h4 className="text-champagne-gold font-[Plus Jakarta Sans] text-xs uppercase tracking-widest font-semibold mb-5">
                  Explore
                </h4>
                <ul className="grid grid-cols-2 gap-2">
                  {exploreGroups.flat().map((tag, i) => (
                    <li key={i}>
                      <a
                        href="#"
                        className="glass-royal rounded-lg border border-white/10 px-3 py-2.5 text-[11px] md:text-xs font-[Plus Jakarta Sans] text-warm-ivory/80 hover:bg-white/10 hover:text-warm-ivory transition-colors min-h-[40px] focus-visible:ring-2 focus-visible:ring-champagne-gold"
                      >
                        {tag}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>

          {/* Copyright — separate staggered reveal. */}
          <ScrollReveal direction="up" delay={260} threshold={0.12}>
            <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-[10px] md:text-xs text-warm-ivory/40 font-[Plus Jakarta Sans] leading-relaxed">
                Smriti Banquets · 7th Floor, Ecosuite Business Tower, Plot II
                D/22, Action Area IID, New Town, Kolkata, West Bengal 700156 ·
                Open 24 hours, every day.
              </p>
              <p className="text-[10px] md:text-xs text-warm-ivory/40 font-[Plus Jakarta Sans]">
                Concept Demo Preview · Crafted by{' '}
                <span className="font-semibold text-champagne-gold">
                  SD WEB CREATION
                </span>
                · Contact links connect directly to Smriti Banquets; no form data
                is stored or processed on this static demo.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </footer>

      {/* Fixed mobile bottom action bar (md:hidden) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#240610]/95 backdrop-blur-md border-t border-white/10">
        <div className="flex items-center justify-center gap-2 px-4 py-3">
          <a
            href={venueData.phoneLinks[0]}
            className="flex-1 flex items-center justify-center gap-2 min-h-[48px] rounded-full bg-champagne-gold text-royal-burgundy font-[Plus Jakarta Sans] font-bold text-sm transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#240610]"
          >
            <PhoneIcon className="w-5 h-5" aria-hidden="true" />
            Call
          </a>
          <a
            href={venueData.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 min-h-[48px] rounded-full border border-warm-ivory/60 text-warm-ivory font-[Plus Jakarta Sans] font-bold text-sm transition-colors hover:bg-warm-ivory/10 focus-visible:ring-2 focus-visible:ring-warm-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-[#240610]"
            aria-label="WhatsApp Smriti Banquets"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
