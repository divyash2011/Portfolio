# Divyash H — Portfolio

A cinematic, dark-mode personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build for production

```bash
npm run build
npm run start
```

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 — design tokens live in `src/app/globals.css`
- Framer Motion — scroll reveals and micro-interactions (`src/components/ui/Reveal.tsx`)
- Lucide React — icon set (GitHub/LinkedIn use custom SVGs in `src/components/icons.tsx`, since lucide-react no longer ships brand logos)
- @fontsource/inter + @fontsource/instrument-serif — self-hosted fonts (no external Google Fonts request at build or runtime)

## Editing content

All copy — hero text, about paragraph, skills, projects, experience, education, certifications, and contact details — lives in one place:

```
src/lib/data.ts
```

Edit that file and every section updates automatically.

## Placeholders to replace before launch

| Placeholder | Location | What to do |
|---|---|---|
| Profile portrait | About section | Swap `ImagePlaceholder` for a Next.js `<Image>` once you have a photo |
| Resume PDF | `public/resume-placeholder.pdf` | Replace with your real resume, same filename (or update the link in `Hero.tsx`) |
| Project screenshots | Projects section | Swap `ImagePlaceholder` for real screenshots |
| Live demo / GitHub repo links | `src/lib/data.ts` -> `projects[].liveHref` / `githubHref` | Add real URLs; buttons auto-activate once a URL is present |
| Certification issuer/date | `src/lib/data.ts` -> `certifications` | Fill in once confirmed |
| Canonical domain / OG image | `src/app/layout.tsx` (`siteUrl`), `public/og-image.svg` | Replace with your real deployed domain and a proper OG image |
| Favicon | `public/favicon.svg` | Replace with a final mark if desired |

## Notes

- The contact form uses a `mailto:` submit action (no backend required) — it opens the visitor's email client pre-addressed to hdivyash2@gmail.com. Swap in a real form handler (e.g. Formspree, Resend, an API route) if you want submissions without relying on the visitor's mail client.
- The hero video is fetched from the CloudFront URL provided in the original brief. Replace the `<source>` URL in `src/components/Hero.tsx` with your own hosted video if needed.
- Reduced-motion preference is respected globally (`prefers-reduced-motion` in `globals.css`).
