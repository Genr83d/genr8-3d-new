# GENR8-3D Website

The website for GENR8-3D, an engineering, fabrication, manufacturing, and software company in Montego Bay, Jamaica.

## Stack

- React 19 + TypeScript, with the React Compiler
- React Router 7 (data router: each page is its own chunk, with view transitions between pages)
- Vite, with every public page prerendered to static HTML at build time
- Plain CSS in `src/styles/` (tokens, base, components, layout, home, pages, motion); Tailwind supplies the reset and a few utilities
- Three.js, for the factory tour only (loaded when a visitor enters the tour)

No animation library: reveals use an IntersectionObserver (`src/lib/reveal.ts`), scroll-linked sections use `useScrollProgress` (`src/lib/hooks.ts`), and everything respects `prefers-reduced-motion`.

## Pages

- `/` Home
- `/services`, `/services/:slug` Services and each service
- `/products`, `/products/:id` Product catalogue (filter with `?line=clocks` etc.) and each product
- `/our-work`, `/our-work/:slug` Projects (filter with `?kind=`) and each project
- `/gallery` Photo gallery
- `/digital-solutions` Digital Solutions (links to https://solutions.genr83d.com/)
- `/about`, `/contact` (quote form, sent through Formspark)
- `/factory-tour` 360° tour of the workshop (see `docs/factory-tour.md`)
- `/search` Site search

Old addresses still work: `/portfolio` goes to `/our-work`, `/clocks` to `/products?line=clocks`, and `/digital`, `/solutions`, and `/services/web-development-hosting` to `/digital-solutions`.

## Local setup

```sh
npm install
npm run dev        # development server
npm run build      # type-check, build, and prerender into dist/
npm run preview    # serve dist/ locally (add --host to open it on a phone)
npm run lint
npm run images     # after adding photos: AVIF copies + image manifest (needs ImageMagick)
npm run check:tour # build, then verify the factory tour
```

`/?intro` replays the first-visit logo intro, which otherwise shows once and never under reduced motion.

## Content

Business facts (address, hours, phone, links) live in `src/data/business.ts`. Services, products, projects, gallery photos, testimonials, and page titles and descriptions each have their own file in `src/data/`. Only publish facts, figures, clients, and photos the company can stand behind.
