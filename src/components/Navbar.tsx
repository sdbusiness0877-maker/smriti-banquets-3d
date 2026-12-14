/**
 * src/components/Navbar.tsx
 *
 * Sticky glassmorphic royal-burgundy header:
 * - SmritiLogo brand
 * - Nav links: #spaces #gallery-3d #directions #faq #availability
 * - Call + WhatsApp CTAs
 * - Accessible mobile drawer (>= 44px tap targets)
 */

import { useState, useCallback, useRef, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { SmritiLogo } from './SmritiLogo';

const NAV_LINKS = [
  { href: '#spaces', label: 'Spaces' },
  { href: '#gallery-3d', label: '3D Tour' },
  { href: '#directions', label: 'Directions' },
  { href: '#faq', label: 'FAQ' },
  { href: '#availability', label: 'Check Date' },
];

interface NavbarProps {
  className?: string;
}

export function Navbar({ className }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close]);

  return (
    <nav
      className={`
        sticky top-0 z-50 mx-auto w-full
        bg-royal-burgundy/80 backdrop-blur-md border-b border-white/10
        ${className || ''}
      `}
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
          <a
            href="#"
            className="flex items-center gap-2 shrink-0"
            aria-label="Smriti Banquets home"
          >
            <SmritiLogo variant="dark" size="sm" className="shrink-0" />
          </a>

          <div className="hidden md:flex items-center gap-6 md:gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-warm-ivory transition-colors hover:text-champagne-gold focus-visible:ring-2 focus-visible:ring-champagne-gold focus-visible:ring-offset-2 focus-visible:ring-offset-royal-burgundy rounded px-2 py-1.5"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+919748778838"
              className="ml-2 flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-champagne-gold text-royal-burgundy font-semibold text-sm transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-royal-burgundy"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              Call
            </a>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://wa.me/919748778838"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/20 text-warm-ivory font-semibold text-sm transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white"
              aria-label="WhatsApp Smriti Banquets"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              WhatsApp
            </a>
            <button
              ref={menuRef}
              onClick={() => setOpen((prev) => !prev)}
              className="md:hidden flex items-center justify-center w-11 h-11 rounded-lg text-warm-ivory hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-champagne-gold"
              aria-expanded={open}
              aria-controls="mobile-drawer"
              aria-label="Toggle menu"
            >
              {open ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <>
          <div
            id="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-drawer-title"
            className={`
              fixed inset-0 z-40 bg-royal-burgundy/98 backdrop-blur-lg
              transform transition-transform duration-300 ease-out
              translate-y-0
            `}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <h2 id="mobile-drawer-title" className="text-warm-ivory font-serif font-semibold text-xl tracking-tight">
                Menu
              </h2>
              <button
                onClick={close}
                className="w-11 h-11 rounded-lg flex items-center justify-center text-warm-ivory hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-champagne-gold"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="px-6 py-6 space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  className="block w-full py-4 px-3 text-warm-ivory text-lg font-medium rounded-xl transition-colors hover:bg-white/10 hover:text-champagne-gold focus-visible:ring-2 focus-visible:ring-champagne-gold"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <a
                  href="tel:+919748778838"
                  onClick={close}
                  className="block w-full py-4 px-3 text-warm-ivory text-lg font-medium rounded-xl flex items-center gap-3 transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-champagne-gold"
                >
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  Call +91 97487 78838
                </a>
                <a
                  href="https://wa.me/919748778838"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="block w-full py-4 px-3 text-warm-ivory text-lg font-medium rounded-xl flex items-center gap-3 transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-champagne-gold"
                  aria-label="WhatsApp Smriti Banquets"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
          <div
            className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm"
            onClick={close}
            aria-hidden="true"
          />
        </>
      )}
    </nav>
  );
}
