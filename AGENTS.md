<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Mohamed Aarab — Real Estate Automation Site

A static, prerendered Next.js marketing site for Mohamed Aarab's n8n / WhatsApp & Telegram bot / CRM automation business. All copy lives in `src/lib/content.ts` and is auto-escaped by React. No API routes, server actions, forms, auth, or database.

## Tech Stack
- **Framework:** Next.js 16 (App Router, React 19, TypeScript strict)
- **UI:** shadcn/ui (Radix primitives, Tailwind CSS v4, `cn()` utility)
- **Icons:** Lucide React + custom SVGs in `src/components/icons.tsx`
- **Fonts:** Inter + Sentient, self-hosted via `next/font`
- **Styling:** Tailwind CSS v4 with oklch design tokens
- **Deployment:** Vercel

## Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run lint` — ESLint check
- `npm run typecheck` — TypeScript check
- `npm run check` — Run lint + typecheck + build

## Code Style
- TypeScript strict mode, no `any`
- Named exports, PascalCase components, camelCase utils
- Tailwind utility classes, no inline styles
- 2-space indentation
- Responsive: mobile-first

## Security
- Security response headers (CSP, HSTS, frame-ancestors, nosniff, etc.) are set in `next.config.ts` via `headers()`. The CSP is scoped to same-origin assets only — if you add a third-party script, style, image, font, or API, update the CSP to match.
- No `dangerouslySetInnerHTML` / `eval`. Keep it that way.

## Project Structure
```
src/
  app/              # Next.js routes + global styles
    fonts/          # Self-hosted font files (next/font/local)
  components/       # React components
    ui/             # shadcn/ui primitives
    icons.tsx       # SVG icons as React components
  lib/
    content.ts      # All site copy/content
    utils.ts        # cn() utility (shadcn)
  types/            # TypeScript interfaces
  hooks/            # Custom React hooks
public/
  images/           # Site images
  videos/           # Hero video
  seo/              # Favicons, OG images
```
