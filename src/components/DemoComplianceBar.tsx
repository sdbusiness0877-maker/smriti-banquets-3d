/**
 * src/components/DemoComplianceBar.tsx
 *
 * Compact, non-intrusive Concept Demo Preview banner.
 * Crafted by SD WEB CREATION — per BUILD_SPEC.md / WEBSITE_APP_PROTOCOL_V3.md.
 */

export function DemoComplianceBar() {
  return (
    <div
      role="status"
      aria-label="Demo notice"
      className="relative z-40 px-4 py-1.5 text-[11px] md:text-[12px] font-[Plus Jakarta Sans] text-warm-ivory/80 bg-[#140308] border-b border-champagne-gold/20 uppercase tracking-widest text-center leading-5"
    >
      <span className="inline-block">
        Concept Demo Preview · Crafted by{' '}
        <span className="font-semibold">SD WEB CREATION</span>{' — '}
        Contact links connect directly to Smriti Banquets; no form data is
        stored or processed on this static demo.
      </span>
    </div>
  );
}
