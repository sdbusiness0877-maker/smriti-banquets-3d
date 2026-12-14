# Smriti Banquets — 3D Interactive Scroll Website (Concept Demo Preview)

## 1. Mandatory Compliance Classification (WEBSITE_APP_PROTOCOL_V3.md)
- **Mode:** `DEMO MODE` (Client Demo Preview crafted by `SD WEB CREATION · by SD`).
- **Compliance Rules:**
  - Include a subtle, clean `DemoComplianceBar` clearly noting: `"Concept Demo Preview · Crafted by SD WEB CREATION — Contact links connect directly to Smriti Banquets; no form data is stored or processed on this static demo."`
  - **ZERO invented metrics/testimonials/claims:** Do NOT invent star ratings, client testimonials, fake countdowns, fake "only 2 dates left" scarcity, or unverified pricing/amenities.
  - **Privacy-first Map:** Keep the exact privacy-friendly pattern from `smritibanquets.com/contact.html`: show a `"Show the map"` button with caption `"The map loads from Google only when you tap the button."` before loading any Google Maps iframe.
  - **Client-side Inquiry Helper:** The availability check section builds a clean pre-filled WhatsApp message (`https://wa.me/919748778838?text=...`) locally in the browser — zero backend collection, zero cookies/trackers.
  - Maintain `ASSET_REGISTER.md` and `COMPLIANCE_DEMO_REPORT.md` in project root.

## 2. Exact Brand, Logo & Copy (Extracted ONLY from User Screenshots)
- **Brand Name:** Smriti Banquets
- **Logo Visual (`SmritiLogo.tsx`):** Crisp custom SVG + serif typography matching the screenshot header/footer: `"Smriti"` in rich crimson (`#D62828` / `#C81E1E`) with two warm marigold-orange 5-petal flowers (`#F59E0B` / `#EA580C`) replacing the dots on the two `i` letters, and `"Banquets"` stacked neatly below in matching crimson serif.
- **Core Description:**
  "A banquet hall and open rooftop lawn on the 7th floor, near City Centre 2, New Town (Rajarhat), Kolkata. Weddings, receptions and parties for 100 to 600 guests."
- **Combined Space Highlight (from `rooftop-evening.jpg`):** `10,000 sq ft` (7th Floor Banquet Hall + Open Rooftop Lawn) · `100 to 600 guests` · `Open 24 hours, every day`.
- **Address:**
  `7th Floor, Ecosuite Business Tower, Plot II D/22, Action Area IID, near City Centre 2, New Town, Kolkata, West Bengal 700156`
- **Contact:**
  - Phone 1: `+91 97487 78838` (`tel:+919748778838`)
  - Phone 2: `+91 98301 24838` (`tel:+919830124838`)
  - WhatsApp: `https://wa.me/919748778838`
  - Email: `smritibanquets@gmail.com` (`mailto:smritibanquets@gmail.com`)
  - Instagram: `@smritibanquets` (`https://www.instagram.com/smritibanquets/`)
  - Hours: `Open 24 hours, every day.`
- **Landmarks & Distances (verbatim from screenshots):**
  - `City Centre 2 mall` — Nearby
  - `New Town Cricket Ground` — Next door
  - `Biswa Bangla Sarani` — One street away
  - `Kolkata airport` — About 25-30 min by car
  - `Salt Lake Sector V` — About 20 min by car
- **Close to:** `New Town, Rajarhat, Salt Lake, Kestopur, Baguiati, Lake Town, Chinar Park, Dum Dum.`
- **Occasions / Explore Links (from screenshots):**
  - Weddings · The Lawn · Parties & Events · Gallery · Contact · Rice ceremony · Near Eco Park · Questions & answers · Privacy
- **Questions (from screenshots):**
  1. `Where is Smriti Banquets?`
  2. `How far is Smriti Banquets from Kolkata airport?`
  3. `Is there parking?`
  4. `Is the venue easy to reach for elderly guests?`
  5. `Can we visit before booking?`
  (Answer factually using ONLY the address, 7th floor Ecosuite Business Tower location, landmark times, and `"Call +91 97487 78838 or WhatsApp to confirm tower parking, lift access walkthroughs, or schedule a visit (open 24 hours, every day)"` — never invent unverified claims!)
- **Check Availability Copy (from screenshots):**
  - `"Tell us your date. We'll tell you if it's free."`
  - `"Most dates in the wedding season go months ahead. Send us your date and roughly how many guests, and we'll reply with availability and a quote, usually the same day."`
  - `"Just tell us the date, the occasion and how many guests. One message is enough."`

## 3. All 8 User-Provided Venue Photos (`public/images/`) — MUST ALL BE USED IN 3D SCROLLING & GALLERY
1. `./images/entrance-night.jpg` — Ecosuite Tower floral entrance at night
2. `./images/hall-interior.jpg` — 7th-floor banquet hall interior with crystal chandeliers & swirl carpet
3. `./images/mandap-red-gold.jpg` — Royal crimson & gold wedding mandap stage
4. `./images/floral-arch-stage.jpg` — Golden jaali & pastel floral stage backdrop
5. `./images/hall-aisle.jpg` — Banquet hall floral aisle & seating perspective
6. `./images/rooftop-evening.jpg` — Twilight hall + open rooftop lawn (10,000 sq ft)
7. `./images/rooftop-day-lawn.jpg` — Open-air rooftop lawn canopy & dining setup
8. `./images/birthday-decor.jpg` — Celebrations & themed balloon party setup

## 4. Visual Direction & Lag-Free 3D Architecture
- **Color System (from screenshots):**
  - Deep Royal Burgundy: `#240610` / `#3B0B19`
  - Warm Ivory Cream: `#FAF5EC` / `#F3EADA`
  - Champagne Antique Gold: `#D4AF37` / `#C9A24D`
  - Brand Crimson Red: `#C81E1E`
  - Crisp Accessible Contrast (`>= 4.5:1` on both dark burgundy and ivory sections)
- **Typography:**
  - Display: `'Cormorant Garamond'` / `'Playfair Display'` (editorial luxury serif matching screenshot headings)
  - Body: `'Plus Jakarta Sans'` / `'Karla'` (clean modern readability)
- **Lag-Free 3D Scroll Engine (`src/three/BanquetScene3D.ts`):**
  - Fixed full-viewport WebGL canvas (`pointer-events: none` behind content, `dpr` capped at `Math.min(window.devicePixelRatio, 1.5)`, `antialias: true`, `powerPreference: 'high-performance'`).
  - **Scroll-Driven 3D Gallery Promenade:** As scroll progress goes `0 -> 1`, the camera smoothly glides (`lerp`) along a graceful S-curve corridor lined with **3D bevelled champagne-gold floating architectural frames** holding all 8 real venue photos (`THREE.TextureLoader` with `SRGBColorSpace` and `anisotropy = 4`), framed by stylized 3D golden jaali arch ribs and lightweight `Points` warm chandelier/marigold dust particles (`<= 280` points, soft radial canvas sprite).
  - Subtle pointer/touch parallax (`lerp`), automatic `document.visibilitychange` RAF pause, `prefers-reduced-motion` support (renders a static sculptural hero composition without motion), and `safeRenderer.ts` `webglcontextlost` graceful fallback to a layered CSS 3D photo backdrop.
  - **Interactive 3D Spatial Gallery Section:** Plus a dedicated interactive 3D card-tilt & depth-carousel section where visitors can click/tap any of the 8 photos to inspect spaces (`7th Floor Banquet Hall`, `Royal Mandap Stage`, `Open Rooftop Lawn`, `Celebrations & Rice Ceremony`) with crisp modal lightbox.
- **Sticky Mobile Quick-Action Bar:** Matching the screenshot's bottom sticky bar (`Call` + `WhatsApp`) cleanly on mobile, plus accessible desktop header (`Spaces`, `3D Tour`, `Directions`, `FAQ`, `Check Date`).

## 5. Build & Performance Targets
- `pnpm` project with `base: './'` in `vite.config.ts` for clean GitHub Pages subpath hosting (`https://sdbusiness0877-maker.github.io/smriti-banquets-3d/`).
- No external unpinned runtime assets except Google Fonts (with graceful system serif/sans fallback) and click-to-load Google Maps iframe.
- `tsc --noEmit && vite build` must exit `0` cleanly.
