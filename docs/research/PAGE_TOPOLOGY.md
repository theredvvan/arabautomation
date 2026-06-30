# Vence — Page Topology

Single-page Framer template. Black background (#000), Lenis smooth scroll, custom white dot cursor.
Desktop content width ≈ 1376px (symmetric ~68px side padding at 1512px viewport).

## Section order (top → bottom)
1. **Hero** — animated canvas mesh gradient (purple/lavender/blue/coral) full-bleed. Serif headline "We make brands impossible to ignore" (blur-in word reveal), Inter subtitle, two buttons (Start a project →, View work). Nav overlaid.
2. **Our Approach** — 2-column. Left: serif heading "We don't follow trends. We create them." + 2 Inter paragraphs + author (avatar + Alex Bennet / Creative Director). Right: B&W portrait image (cover, ~688×505).
3. **Clients & Partners** — eyebrow "CLIENTS & PARTNERS" centered + horizontal auto-marquee of 6 monochrome brand logos (Norse Star, GlobalBank, Fourpoints, Codecraft_, + 2 icon marks).
4. **Selected Work** — heading "Selected Work" (Inter 32px). 2-col grid (672px cards, 32px gap, 3 rows). Each card: image 672×504 (cover, rounded) + meta row (year pill, category pill) + title (20px/500) + description (16px).
5. **Statement** — large centered serif line "Standout work follows a method, not a mood. We start with the research, sharpen the strategy, then design something impossible to ignore." Scroll-driven word reveal (gray → white).
6. **Process** — heading "Process". 3 stacked rows, each 2-col: left media image (656×300, rounded) + right content (big serif number 01/02/03 | Inter title, gray description, 3 tag pills).
7. **Testimonials** — eyebrow "WHAT CLIENTS SAY" + heading "Testimonials". Horizontal auto-marquee of 6 dark quote cards (quote-mark icon, serif quote, name, gray role). Fades in on scroll.
8. **FAQ** — heading "FAQ". 2-col: left B&W image (672×340, cover, rounded), right accordion of 5 items (chevron, expand/collapse).
9. **CTA** — centered serif heading "Let's create something timeless together." (48px) + Inter subtitle + white button "Let's work together →".
10. **Footer** — left "© 2026  All rights reserved." right "Made by Agop Studio". Thin top divider.

## Persistent overlays
- **Nav** (fixed top): at scroll 0 = transparent inline ("Vence" serif left, "Work About Contact" Inter right). After scrolling = centered dark rounded **pill** ("Vence | Work About Contact"). Mobile (<810px) = "Vence" + hamburger → fullscreen overlay menu (Work 01 / About 02 / Contact 03 + socials X, Instagram, YouTube).
- **Custom cursor**: small white dot following pointer (default cursor hidden).

## Dividers
Thin 1px rgba(255,255,255,0.1) horizontal rule separates major sections (Process, Testimonials, FAQ, Footer have a top rule).
