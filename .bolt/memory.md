# Project memory

## Product intent & audience

- Public-facing SaaS marketing landing page for a retail management platform (POS + multi-store management), built with Vite + React + Tailwind.
- Two distinct audiences/conversion paths: store owners (retail/grocery/convenience, multi-store businesses) and vendors (wholesale sellers). Vendor subscriptions are explicitly separate from store-owner subscriptions and messaging must make that clear.
- Full landing page spec: navbar, hero with dashboard mockup, trust bar, 10 detailed feature sections, How It Works, solutions grid, store-owner pricing (comparison table + calculator), vendor pricing, screenshot carousel, testimonials, why-choose-us, About, 15-question FAQ, final CTA, 5-column footer.

## Brand personality & voice

- Premium, modern, trustworthy, conversion-focused — must not read as a generic admin dashboard.
- Honest content policy: no fabricated customers, stats, founder names, or company history. Testimonials are clearly labeled sample placeholders. Pricing that is not finalized is labeled as suggested/configurable.
- Placeholder brand name "Storely" is centralized in a site config file pending the real name.

## Visual design & UX direction

- Blue-to-purple brand gradient (primary → #3182CE, accent → #9333EA); gradient headings, glass effects, large blue-to-purple gradient final CTA with floating dashboard elements and subtle animated gradients.
- Framer Motion for: hero entrance, scroll reveals, floating cards, card hover effects, carousel transitions, animated counters, gradient movement, navbar transitions. Respect `prefers-reduced-motion`.
- Carousels (screenshots + testimonials): large rounded-corner slides, soft shadows, prev/next arrows, pagination dots, autoplay with pause on hover, swipeable on mobile.
- Responsive: collapsible mobile nav, stacked hero/pricing, no horizontal overflow, adequately sized tap targets.
- Clean React architecture: reusable section components, shared UI primitives (buttons, logo, section headings, scroll-reveal wrapper, animated counter), centralized site config.

## Decisions, constraints & rationale

- Pricing rules (must stay exact): Starter = $29.99/month with exactly 5 stores included; each additional store = $4.99/month. Growth and Enterprise prices are suggested starting points and configurable; Growth highlighted "Most Popular"; comparison table plus interactive calculator (stores + users → estimated monthly cost). Monthly/yearly toggle with monthly default.
- Vendor tiers (Starter/Growth/Pro at $19.99/$49.99/$99.99 suggested) with listing limits (50/250/1,000) and per-tier features; Vendor Growth marked "Recommended"; admin must be able to configure limits/prices later — keep them as config data, not hardcoded.
- No real product screenshots existed at build time, so the carousel uses stock photos and feature sections use in-code UI mockups (admin dashboard + vendor portal builders). Real screenshots should be dropped into `public/` and swapped in (7 required: Dashboard, Add Product, Checkout, Payment modal, Add Staff, Store Management, Store Product page) with the specified titles/descriptions.
- Framer Motion is the only added dependency beyond the base stack; icons via lucide-react; `@/` path alias used throughout.
- FAQ answers must derive strictly from listed functionality and the configurable subscription rules.

## Open questions & assumptions

- Real brand name not yet provided ("Storely" placeholder lives in a single config file).
- Actual app screenshots pending upload to `public/` for carousel replacement.
- Final Growth/Enterprise and vendor pricing, plus admin-configurable limits, are assumed to move to a backend/config later; current values are treated as suggested placeholders.
- Founder story content and real testimonials await client-provided material (editable placeholders in place).
