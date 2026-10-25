# OcuPaws — Marketing Website

Production-ready, responsive marketing website for OcuPaws, built with **React 18 + TypeScript + Tailwind CSS**, served via **nginx** in a multi-stage Docker image, and managed with a **Makefile**.

---

## Quick start

```bash
# Install dependencies
make install       # or: npm install

# Start development server (http://localhost:5173)
make dev

# Run tests
make test

# Production build
make build
```

---

## Make targets

| Target | Description |
|---|---|
| `make dev` | Start Vite dev server |
| `make build` | Production build to `./dist` |
| `make preview` | Preview the production build locally |
| `make lint` | Run ESLint |
| `make typecheck` | TypeScript type-check (no emit) |
| `make check` | Run all static checks |
| `make test` | Run tests once |
| `make test-watch` | Watch-mode tests |
| `make test-coverage` | Tests with coverage report |
| `make clean` | Remove `dist/` and `coverage/` |
| `make docker-build` | Build the production Docker image |
| `make docker-run` | Run the container on port 3000 |
| `make docker-push` | Tag and push to `REGISTRY` |
| `make up` | `docker compose up` (production) |
| `make down` | `docker compose down` |
| `make docker-dev` | Dev server in Docker (hot-reload) |
| `make deploy` | check → test → docker-push |
| `make ci` | Full CI: install → check → test → build → docker-build |
| `make info` | Print image/registry variables |

Override variables on the command line:

```bash
make docker-push REGISTRY=ghcr.io/your-org TAG=1.2.3
make up PORT=8080
```

---

## Docker

### Production (nginx)

```bash
# Build image
make docker-build

# Run on port 3000
make docker-run

# Or use docker compose
make up
```

The production image is a multi-stage build:
1. **builder** — `node:20-alpine` installs deps and runs `npm run build`
2. **production** — `nginx:1.27-alpine` serves the static assets with gzip, security headers, and a SPA fallback

### Dev server in Docker

```bash
# Hot-reload Vite dev server inside a container
make docker-dev    # available on http://localhost:5173
```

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
├── Dockerfile               # Multi-stage: node builder → nginx prod
├── docker-compose.yml       # Production compose
├── docker-compose.dev.yml   # Dev override (hot-reload)
├── nginx.conf               # nginx config with gzip, caching, SPA fallback
├── Makefile                 # All make targets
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

### Fly.io

```bash
fly launch          # first time
make deploy-fly     # subsequent deploys
```

### Render / Railway / bare VPS

Build the image, push to a registry, then point your provider at it:

```bash
make deploy REGISTRY=ghcr.io/your-org TAG=1.0.0
```

---

## Disclaimer

OcuPaws is a product in development. Information on this site is for general informational purposes only. Always consult a qualified veterinary professional regarding treatment decisions.
