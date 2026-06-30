# Vence Clone — Component Map

Each section was extracted from https://vence.framer.website/ at 1512px desktop and built to `src/components/`.
See `../PAGE_TOPOLOGY.md`, `../DESIGN_TOKENS.md`, `../BEHAVIORS.md` for the full extraction record.

| Section | Component | Interaction model | Notes |
|---|---|---|---|
| Nav | `Navbar.tsx` | scroll-driven | transparent inline → centered dark pill on scroll; mobile hamburger overlay (Work/About/Contact 01-03 + socials) |
| Hero | `HeroSection.tsx` | load animation | animated CSS mesh gradient; per-word blur-in headline reveal |
| Our Approach | `ApproachSection.tsx` | reveal-on-scroll | 2-col, serif heading + 2 paragraphs + author, B&W portrait right |
| Clients & Partners | `ClientsSection.tsx` | auto-marquee | 6 recreated monochrome wordmark logos, infinite scroll |
| Selected Work | `WorkSection.tsx` | reveal + hover | 2-col grid of 6 cards (img cover, year/category pills, title, desc), hover image zoom |
| Statement | `StatementSection.tsx` | scroll-driven | serif line, words fade gray→white tied to scroll progress |
| Process | `ProcessSection.tsx` | reveal-on-scroll | 3 stacked steps: media image left, number/title/desc/tags right |
| Testimonials | `TestimonialsSection.tsx` | auto-marquee | 6 dark quote cards (quote icon, serif quote, name, role) |
| FAQ | `FaqSection.tsx` | click accordion | B&W image left, 5 single-open accordion items right |
| CTA | `CtaSection.tsx` | reveal-on-scroll | centered serif heading + subtitle + button |
| Footer | `Footer.tsx` | static | copyright + credit |

Shared: `SmoothScroll.tsx` (Lenis), `CustomCursor.tsx` (white dot), `Reveal.tsx` (IntersectionObserver fade-up), `icons.tsx` (UI + logos), `lib/content.ts` (all verbatim copy + asset paths).

## Known deltas vs original
- Hero gradient is a CSS animated mesh approximation of the original's WebGL `<canvas>` (close hue/feel, not pixel-identical frame).
- Client/partner logos are recreated wordmarks (originals were inline Framer `<symbol>` vectors that the extraction sandbox blocked); shapes/labels match the strip.
- Responsive breakpoint uses Tailwind `md` (768px) / `min-[811px]` for nav vs Framer's 810px — visually equivalent.
