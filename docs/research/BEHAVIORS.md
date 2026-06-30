# Vence — Behaviors

## Global
- **Lenis smooth scroll** (`html.lenis`). Install `lenis`, init in a client provider. Eases native scroll.
- **Custom cursor**: default cursor hidden (`cursor: none`), a small white dot (~12px) follows pointer with slight lag. Hide on touch devices.
- **Framer "appear" effect**: most blocks fade + translateY(20-40px) → 0 when scrolled into view (IntersectionObserver, once). Apply a reusable `Reveal` wrapper.

## Nav (fixed, top)
- INTERACTION MODEL: scroll-driven style swap.
- State A (scrollY ≈ 0): full-width, transparent. "Vence" (Sentient ~26px) left, links "Work About Contact" (Inter) right. White text.
- State B (scrolled, > ~80px): collapses to a centered **pill** — dark translucent bg (`rgba(20,20,22,0.7)` + backdrop-blur), rounded-full, "Vence | divider | Work About Contact". Smooth transition (~0.3s ease).
- Mobile (<810px): "Vence" + hamburger (2 lines). Tap → fullscreen black overlay with links Work(01)/About(02)/Contact(03) + socials X, Instagram, YouTube.

## Hero
- Headline: per-word blur-in + fade (`filter: blur(10px)→0`, opacity 0→1, slight y) staggered on load. ~0.6s, stagger ~0.08s.
- Background: animated canvas mesh gradient → recreate with slow-moving CSS radial/conic gradient layers (~20s loop).
- Buttons hover: subtle bg lightening.

## Statement (Standout work…)
- INTERACTION MODEL: scroll-driven word reveal. Words start dim (`rgba(255,255,255,0.2)`) and turn solid white as the line scrolls through the viewport center (scroll-linked, word-by-word). Implement with scroll progress mapping over word spans.

## Selected Work cards
- Hover: image scale ~1.03 + slight brightness, ~0.4s ease. Cursor dot may enlarge.

## Clients & Partners
- Horizontal auto-marquee, continuous loop (~30s linear), seamless (duplicated track). Logos monochrome white, ~opacity 0.7.

## Testimonials
- Horizontal auto-marquee of cards (~40s linear), seamless duplicated track. Whole row fades in on scroll (opacity 0→1).

## FAQ
- Accordion: click row toggles answer (height/opacity expand ~0.3s). Chevron rotates 180°. Single or multi open — single-open is typical.

## CTA / Footer
- Standard reveal-on-scroll. Button hover subtle.
