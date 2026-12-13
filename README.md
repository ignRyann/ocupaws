# OcuPaws — Marketing Website

Responsive marketing website for OcuPaws, built with **React 18 + TypeScript + Tailwind CSS** and Vite. Deployed to GitHub Pages by `.github/workflows`.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
```

| Script | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Type-check and build to `./dist` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | TypeScript type-check (no emit) |
| `npm test` | Run tests once |

---

## Replacing placeholder content

All site copy, navigation links, metrics, images, FAQs, team bios, and contact details live in a single config file:

```
src/content/config.ts
```

Search for `[PLACEHOLDER]` to find every field that requires real content before going live.

Key sections to update:

| Section | What to replace |
|---|---|
| `siteConfig` | Domain, email, phone, address, social URLs |
| `benefits.metrics` | Validated metric values (currently `[X]×`, `[X]%`) |
| `science.tabs` | Mechanism of action, safety and regulatory copy |
| `evidence.studies` | Real study titles, findings, and publication links |
| `forPharma.pillars` | Real market size figures and development stage |
| `team.members` | Real names, roles, bios, and profile images |
| `team.story` | Founding story |
| `news.articles` | Real news articles |

### Replacing images / adding product visuals

Place images in `public/` (served at `/image.png`) or `src/assets/` (imported into components). The hero currently uses an inline SVG illustration; replace it by importing a real image in [src/components/Hero.tsx](src/components/Hero.tsx) and rendering it in place of `<EyeIllustration />`.

---

## Project structure

```
ocupaws/
├── src/
│   ├── components/          # One file per section + ui/ primitives
│   ├── content/
│   │   └── config.ts        # ← All configurable content here
│   ├── hooks/
│   │   └── useScrollReveal.ts
│   ├── test/
│   │   ├── setup.ts
│   │   └── App.test.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
│   └── favicon.svg
├── tailwind.config.js
├── vite.config.ts
└── tsconfig.json
```

---

## Accessibility

- Semantic HTML landmarks (`<header>`, `<main>`, `<nav>`, `<footer>`, `<section>`)
- Skip-to-content link
- `aria-label`, `aria-current`, `aria-expanded`, `aria-invalid`, `aria-required` on interactive elements
- Keyboard-accessible mobile menu and accordions
- Focus-visible outlines
- WCAG AA colour contrast on all text elements

---

## Deployment

Pushing to `main` builds the site and publishes it to GitHub Pages (see `.github/workflows`).

---

## Disclaimer

OcuPaws is a product in development. Information on this site is for general informational purposes only. Always consult a qualified veterinary professional regarding treatment decisions.
