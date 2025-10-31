Sitemap (high level)

Home
→ Destinations (interactive map + category pages)
→ Tours / Packages (filters + comparison)
→ Single Tour (itinerary, gallery, map, price, FAQs, Book Now)
→ Booking (multi-step flow: traveler details → extras → payment → confirmation)
→ Testimonials / Stories (user stories + photos + video reels)
→ Blog / News (SEO-optimized guides)
→ About (company story, team, sustainability, safety)
→ Contact (form, phone, WhatsApp, office map)
→ Login / My Bookings (user account, booking management)
Footer: Newsletter, social links, legal (privacy, T&Cs), payment badges, languages

Page-by-page — features & content blueprint
Home

Full-width hero: background video or slideshow (landscapes, wildlife, people on trek). Prominent CTAs: “Explore Tours” and “Book Now”.

Quick tour search bar (location, duration, price).

Featured tours carousel (3–6 bestsellers).

Destinations teaser (map + top 6).

Testimonials carousel (photo + 30–60 word excerpt).

Newsletter signup (lead magnet: “10 packing tips for Kenyan safaris”).

Social feed preview (Instagram grid / TikTok reels).

Trust bar: secure payment icons, partner logos, awards, contact phone.

Destinations

Filters / list/grid and interactive map.

Each destination page: hero image, short intro, cultural highlights, best-suited tours, top attractions, travel tips, gallery, embedded video, related blog posts.

Tours / Packages (index)

Filters: duration, price range, activity type (safari, hiking, cultural), group size, difficulty.

Sort: featured, price, rating, newest.

Each listing card: thumbnail, short blurb, duration, price-from, rating, “Compare” checkbox, “Book Now”.

Single Tour page

Hero image/video, price block, duration, group size, next departure dates.

Tabs/sections: Overview, Itinerary (day-by-day), Inclusions/Exclusions, Map, Gallery, Reviews, FAQs, Booking widget.

Strong “Book Now” CTA pinned on mobile.

Tour comparison modal option.

Tour Comparison tool

Allow up to 3–4 tours to compare: duration, price, highlights, difficulty, included meals, cancellation policy — side-by-side.

Booking System (multi-step)

Select dates / departure

Traveler details (names, contact, nationality)

Add-ons (transfers, extra nights, equipment)

Review & promo code

Payment (card / PayPal / M-Pesa) + summary + confirmation page + downloadable invoice + email/SMS receipts

Create account or guest checkout.

Booking emails: confirmation, reminder, pre-trip checklist.

Testimonials / Stories

Photo-forward pages, video reels, star ratings, itinerary linked to tours they took. Allow users to submit reviews (after booking) — include moderation and photo upload.

Blog / News

Categories: Destination Guides, Tour Tips, Customer Stories, Special Offers.

SEO-first templates: title, meta description, structured data, internal links.

Contact

Contact form (inquiry type dropdown), WhatsApp direct button, phone numbers, office address + interactive map (Google Maps embed), hours.

Extras

Advanced search bar (site-wide predictive search).

Language selector (English + Swahili).

Accessibility controls (text size, contrast).

Offline printable itineraries / PDF generator per booking.

UX / Wireframe notes (desktop + mobile)

Desktop: big hero (100% width), two-column tour detail layout (content + booking sticky card).

Mobile: single-column flow, sticky bottom CTA (“Book Now”), collapsible itinerary, floating WhatsApp CTA.

Convert at every step: micro-CTAs (Save, Compare, Ask a question, Whatsapp icon).

Visual system
Color palette (earthy + warm)

Ochre / golden: #C98A2E

Deep green: #1F6B4A

Sandy beige: #E9D9C3

Warm orange accent: #E0642B

Dark text: #1C1C1C

Soft background: #FBF8F5

Typography (Google Fonts suggestions)

Headings: Montserrat (strong modern) — consider use of Amatic SC or Playfair Display for occasional cultural accent in hero headlines.

Body: Merriweather or Inter for readability.

UI: Buttons and nav in Montserrat Semi-Bold; accent caps for CTA.

Imagery / media

Large landscape photography, candid traveler portraits, short vertical reels for TikTok/IG. Use full-bleed hero imagery and subtle parallax on scroll. Optimize images (WebP) and lazy-load.

UI components

Primary CTAs: rounded, prominent, ochre background + white text.

Secondary CTAs: outline in deep green.

Cards: shadowed with soft beige background.

Badge styles: rating stars, trip length chips, price tag ribbons.

Modal/panel for tour comparison with sticky action bar.

Booking & payments — flow, integrations & security
Booking flow (detailed)

Step 1: Availability calendar (real-time or manual inventory).

Step 2: Traveler info + optional extras.

Step 3: Review & terms acceptance (cancellation policy) + promo code.

Step 4: Payment — show multiple payment options.

Step 5: Confirmation + printable itinerary + emails + SMS (optional).

Payment gateways to integrate

M-Pesa (Safaricom Daraja API) — must support Lipa Na M-Pesa.

PayPal — international payments.

Card payments (Visa/Mastercard) via regional processors (Flutterwave or Paystack) or a local acquiring bank solution that supports Kenyan merchants.

Consider mobile-money friendly flows (USSD or M-Pesa STK Push).

Implementation note: make sure the chosen provider supports payouts to the company bank account in Kenya and complies with local KYC.

Security & compliance

SSL (HTTPS) across site — mandatory.

PCI-DSS compliance for card handling — use hosted checkout / tokenized payments to reduce scope.

Secure storage of personal data (encrypt at rest), privacy policy compliant with local regulations.

Rate-limited APIs, CSRF protection, XSS sanitization.

Regular backups, monitoring and vulnerability scanning.

Data model (high-level)

Users: id, name, email, phone, nationality, password_hash

Tours: id, title, slug, duration_days, price_from, itinerary (structured), inclusions, exclusions, images[], category, map_coords, max_group_size, next_departures[]

Bookings: id, user_id, tour_id, date, travelers[], total_price, payment_status, payment_ref, extras[]

Destinations: id, name, description, gallery[], region, featured_tours[]

Reviews: id, user_id, tour_id, rating, text, photos[], approved

SEO & discoverability
On-page SEO basics

Unique meta title (≤60 chars) & meta description (≤155 chars) per page.

Heading structure: H1 per page (tour title), H2 for itinerary sections.

Clean, human-readable URLs (/tours/maasai-mara-5-day).

Image ALT text and descriptive filenames.

JSON-LD structured data: TouristTrip, Product (for price), Review, BreadcrumbList.

XML sitemap + robots.txt; submit to Google Search Console.

Keyword & content approach (examples)

Short-tail: “Kenya safari tours”, “East Africa adventure tours”

Long-tail: “7 day Maasai Mara safari from Nairobi”, “eco-friendly Amboseli trekking tour”

Local SEO: Google Business Profile, include office address, local phone, opening hours.

Technical SEO

Fast TTFB, CDN (Cloudflare), optimized images (WebP), preconnect for fonts, server-side rendering or statically generated pages for tour content.

Canonical tags for duplicate content (e.g., printer-friendly itineraries).

Accessibility & performance

WCAG AA compliance: color contrast checks, keyboard navigation, alt text for images, skip-to-content link.

Lighthouse score targets: Performance ≥ 90, Accessibility ≥ 90.

Image optimization, critical CSS, defer nonessential JS.

Analytics & tracking

Google Analytics 4 + Google Tag Manager.

Conversion events: booking start, booking complete, newsletter signup, click-to-call/WhatsApp.

Heatmaps (Hotjar / FullStory) for CRO testing.

UTM tracking on marketing links.

Content plan — 12-month editorial calendar (high-level)

Monthly rhythm: 2 blog posts + 4 short social reels.

Sample first 6 months:

“Top 10 Kenya Safari Tips for First-Timers”

“Maasai Mara: Best Time to Visit & What to Expect”

“Packing Checklist for a Kenyan Adventure”

“Meet the Guides: Story from Afrikaan’s Lead Guide”

“How to Travel Sustainably in Kenya”

“Real Traveler Story: 7 Days in Amboseli”

Each post: target long-tail keyword, internal links to tours, CTA to related tours.

Sample CTAs & microcopy

I’ve drafted compact copy snippets ready for the site — hero headline, subheadline, and a short tour intro. (Placed below in separate content blocks so you can copy/paste.)

Afrikaan Heartland Adventures
Experience Kenya — up close, authentic, unforgettable.
Join small-group safaris, cultural journeys, and off-the-beaten-track treks crafted by local guides.
Book Your Adventure Now — Explore Tours — Join Our Travel Tribe

Primary CTAs:

Book Your Adventure Now

Explore Tours

Compare Tours

Join Our Travel Tribe

Microcopy examples:

“Secure your spot — flexible cancellation.”

“Need help? Chat with us on WhatsApp.”

“Price from KES [price] — Group discounts available.”

“Instant confirmation + downloadable itinerary.”

Maasai Mara 5-Day Classic Safari
Witness the Great Migration and close encounters with the Big Five on this 5-day immersive safari. Includes expert guide, game drives, park fees, and cottage-style lodging. Perfect for first-time safari goers and wildlife photographers.
Duration: 5 days | Price from: KES [price] | Group size: 2–8
Book Now

Tech stack & implementation options
Option A — WordPress (recommended for faster delivery, non-developer admin)

Themes: Custom theme or Elementor/oxygen for visual editing.

Plugins: WooCommerce (bookings extension), WooCommerce Subscriptions (if needed), WPML or Polylang (language), Yoast/RankMath for SEO, WP Rocket (cache), Imagify (images), M-Pesa plugin (for STK Push), Trustpilot or WP Review.

Pros: Fast to build, many plugins, easy editor for content team.

Cons: Plugin maintenance, potential bloat if not optimized.

Option B — Headless (Next.js + headless CMS e.g. Strapi / Sanity)

Frontend: Next.js with SSR/SSG for speed and SEO.

CMS: Sanity or Strapi for structured content (tours, itineraries).

Payments: Integrate Flutterwave / PayPal / Safaricom Daraja.

Pros: Superior performance, scalable, modern dev workflow.

Cons: Longer build, needs dev resources.

Hosting

WordPress: Managed hosts (WP Engine, Kinsta) or DigitalOcean + Cloudflare.

Headless: Vercel/Netlify for frontend, managed DB for CMS.

QA & launch checklist (brief)

Functionality: booking flow test, payment sandbox/test transactions (cards + M-Pesa).

Content: proofs & proofreading (local spellings, Swahili phrases).

SEO: sitemap submitted, robots, meta checks.

Security: SSL, backups, plugin audits.

Legal: Privacy policy, GDPR/COPPA checks if relevant, cookie banner.

Training: CMS training doc + 1 live training session for content managers.

CRO (conversion) quick wins

Add WhatsApp quick chat on every page.

A/B test hero CTA text and hero media (video vs image).

Use urgency signals on bookings (limited spots, early-bird pricing).

Add trust signals near CTAs (secure payment, satisfied customer counts).

Pricing & timeline (high level estimate)

I didn’t ask for a budget but to help planning here’s a very rough staging idea you can use to budget discussion with vendors:

Phase 1 (Discovery & UX): 1–2 weeks

Phase 2 (Design mockups + assets): 2–3 weeks

Phase 3 (Build & Integrations): 4–6 weeks (WordPress) / 8–12 weeks (headless)

Phase 4 (Testing & Launch): 1–2 weeks

Costs vary widely by region and vendor — provide this plan to vendors for accurate quotes.

Next deliverables I can do right now (pick any — I’ll produce it immediately)

High-fidelity homepage mockup (desktop & mobile) — I can produce a page layout spec.

Full content wireframe & 1-week editorial calendar with SEO keywords for first 6 posts.

Detailed booking data model + Postgres schema and API endpoints for devs.

Technical implementation checklist and vendor brief (RFP-ready).

Convert any of the sample copy into Swahili translations.#   t o u r i n g  
 