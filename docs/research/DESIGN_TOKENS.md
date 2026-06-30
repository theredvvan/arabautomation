# Vence — Design Tokens

## Colors
- `--background`: #000000 (black)
- `--foreground`: #ffffff (white)
- `--muted`: ~#8a8a8a (secondary text: eyebrows, roles, descriptions, footer — often white at ~55-60% opacity)
- `--surface` (pill/tag bg): rgb(34,34,37) = #222225
- `--card` (testimonial card bg): ~#141416 (dark elevated)
- `--border`: rgba(255,255,255,0.10)
- Hero gradient: flowing mesh of purple `#8b7fd4`, lavender `#a89bd9`, periwinkle blue `#6b78c4`, coral/pink `#d98fa8` — recreate as animated CSS gradient.
- Button primary: white bg, black text. Button secondary: rgba(255,255,255,0.1) bg, white text.

## Fonts
- **Sentient** (serif) — display/headings/quotes. NOT on Google Fonts → load from Fontshare (`https://api.fontshare.com/v2/css?f[]=sentient@400,500&display=swap`). Weights 400.
- **Inter** (sans) — body, nav, section headings, labels, buttons. next/font/google. Weights 400/500.

## Type scale (desktop)
| Use | Font | Size | Weight | Line-height | Letter-spacing |
|---|---|---|---|---|---|
| Hero H1 | Sentient | 64px | 400 | 64px | -2.56px (-0.04em) |
| Approach / Statement / Testimonial-quote | Sentient | ~40-48px (quote ~28px) | 400 | ~1.0 | -0.04em |
| CTA heading | Sentient | 48px | 400 | 48px | -1.92px |
| Section heading (Selected Work / Process / Testimonials / FAQ) | Inter | 32px | 400 | 38.4px | -0.64px (-0.02em) |
| Process number (01..) | Sentient | ~36px | 400 | — | — |
| Card/step title | Inter | 20px | 500 | 24px | — |
| Body / desc | Inter | 16px | 400 | 19.2px | — |
| Hero subtitle | Inter | 20px | 500 | 24px | — |
| Eyebrow label | Inter | ~14px | 500 | — | ~1.5px uppercase |
| Tag pill / year / role | Inter | 14.4px | 400 | — | — |
| Button label | Inter | ~16px | 500 | — | — |

## Spacing / layout
- Content container: max-width ~1376px, side padding ~68px desktop (≈24px mobile).
- Tag pill: bg #222225, radius 9px, padding 5px 9px.
- Button: padding 12px 18px, radius 9px.
- Card/image radius: ~12-16px.
- Grid gap (work): 32px.

## Assets (downloaded to public/images/)
- approach-portrait.webp (B&W man, 687×1032)
- avatar-alex.webp (40×40)
- work-architecture.jpg, work-windows.jpg, work-corona.jpg, work-zara.jpg, work-brent.jpg, work-jacquemus.jpg (each ~672×~)
- process-research.jpg, process-strategy.jpg, process-design.jpg (656×300)
- faq.jpg (672×340, B&W woman)
