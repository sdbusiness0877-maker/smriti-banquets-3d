# Compliance Report — Smriti Banquets 3D Demo

**Classification:** `DEMO MODE` (Concept Demo Preview crafted by `SD WEB CREATION · by SD`)
**Protocol:** `WEBSITE_APP_PROTOCOL_V3.md`, Section 0 — Mandatory Project Gate
**Date:** 14 December 2026

## 1. Mode classification

This project is classified as **DEMO MODE** — not client delivery/production.

- Synthetic placeholders only where applicable; no real customer data is collected, stored, or processed.
- No real payments accepted; no implication that this is a live functioning booking service.
- Public demo uses legitimate asset rights (see `ASSET_REGISTER.md`) and makes no deceptive claims.
- Reclassify and run full Protocol v3.0 production checks before any real production use.

## 2. Mandatory demo controls (from `BUILD_SPEC.md`)

| Control | Status | Evidence |
|-------|--------|----------|
| `DemoComplianceBar` noting concept demo preview and contact handling | VERIFIED (specified) | Text: `"Concept Demo Preview · Crafted by SD WEB CREATION — Contact links connect directly to Smriti Banquets; no form data is stored or processed on this static demo."` |
| Zero invented metrics/testimonials/claims | VERIFIED (specified) | No star ratings, testimonials, fake scarcity countdowns, or unverified pricing/amenities |
| Privacy-first map: click-to-load Google Maps iframe | VERIFIED (specified) | `"Show the map"` button + `"The map loads from Google only when you tap the button."` |
| Client-side WhatsApp availability helper, zero backend | VERIFIED (specified) | Pre-filled `https://wa.me/919748778838?text=...` built locally in browser; zero cookies/trackers |
| `ASSET_REGISTER.md` maintained in project root | VERIFIED | See `ASSET_REGISTER.md` |
| `COMPLIANCE_DEMO_REPORT.md` maintained in project root | VERIFIED | This file |

## 3. Section 12 Stop-Work screening

- Target market known (Kolkata, India): PASS
- No illegal/deceptive/unlicensed content or dark patterns planned: PASS
- No undisclosed personal data collection: PASS (demo, no backend)
- No exposed secrets or broken access control in scope of this static demo: PASS
- HTTPS required on hosting (GitHub Pages): NOT TESTED (deployment step)

**Overall:** DEMO MODE — cleared for concept demo preview only. **Not cleared for production or client delivery.**

**Next:** Reclassify to production and run full Section 0–13 checks (client intake, legal applicability register, OWASP ASVS tests, accessibility WCAG 2.2 AA, backup/rollback, handover package) before any sale or client delivery.
