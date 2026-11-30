# Siteloom — Digital Studio

The official site for Siteloom, a web engineering, cloud infrastructure, and digital growth studio co-founded by M. Atif Imran and Rafay Ahmad. The site keeps its cinematic, streaming-inspired dark/red visual system while presenting the studio's founders, delivery process, capabilities, and three featured client projects.

> Siteloom is an independent studio. The streaming-inspired presentation is an original design and is not affiliated with any streaming service.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Build and preview

```bash
npm run build
npm run preview
```

The static site is written to `dist/` and can be deployed to Vercel, Netlify, GitHub Pages, or another static host.

## Update site content

Studio content is centralized in [`src/data/portfolio.ts`](src/data/portfolio.ts):

- `profile` contains studio branding, contact details, and the hero portrait.
- `founders` contains the co-founders' roles, focus areas, and social links.
- `projects` contains the featured client work and live site URLs.
- `skillCategories` contains the studio capabilities.
- `seasons` and `introSlides` describe the five-stage delivery process.

## Images

The image pipeline reads `pic1.jpeg` and `pic.png` from the repository root. The PNG should have a transparent background and match the framing of the source photo. Run:

```bash
npm run images
```

This rebuilds the responsive dual-founder portrait, individual founder card portraits, and `public/assets/og-image.jpg`. The social preview copy is defined in `scripts/build-images.mjs`.

## Stack

React 18, TypeScript, Vite 6, Tailwind CSS 4, Framer Motion, Lenis, and Sharp.

## Accessibility and performance

- Reduced-motion preferences are respected by the motion and scrolling effects.
- Touch devices use native horizontal scrolling and tap interactions.
- Overlays close with Escape; the process intro supports Space and the arrow keys.
- Portraits use responsive WebP assets and overlays are code-split.
