# Mohammed Ghaith — Portfolio

Personal portfolio and technology platform for Mohammed Ghaith: Infrastructure, Cloud & AI FDE Engineering.

**Design direction:** Control Plane — dark by default with a light theme, signal orange `#F16728` from the MG logo, Inter Tight + Inter, and a hero panel with the portrait in front of an isometric block, above the platform layers. Project cards carry simplified sketches, never real topologies.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4 with design tokens in `src/app/globals.css`, shadcn/ui-style components |
| Motion | Motion (`motion/react`), off under `prefers-reduced-motion` |
| Content | Typed content in `src/content/site.ts` (single source of truth) |
| Contact | `/api/contact` route: zod validation, honeypot, rate limit, HTML escaping, delivery via Resend |
| Tests | Vitest (content guardrails, validation) and Playwright (desktop + mobile smoke) |
| CI | GitHub Actions: lint, typecheck, unit, build, e2e, Docker build |
| Hosting | Vercel first; `output: "standalone"` + `Dockerfile` for self-hosting, GCP, Azure or Kubernetes |

## Getting started

```bash
npm ci
cp .env.example .env.local   # fill in what you have
npm run dev                  # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run lint` / `npm run typecheck` | ESLint and TypeScript checks |
| `npm test` | Vitest unit tests |
| `npm run build` then `npm run test:e2e` | Production build, then Playwright against it |

If Playwright can't download its browser, set `PW_CHROME_PATH` to a local Chrome.

## Environment

See `.env.example`. Everything is optional: without a CV URL the hero shows "Request my CV", without a booking URL the booking buttons are hidden, and without Resend keys the form answers that it isn't connected yet.

## Content rules

- Every metric and employer mention in `src/content/site.ts` was approved by Mohammed on 2026-12-07.
- Case studies use anonymized client labels. Employer names appear only in the career history.
- AI work is never marked delivered. `tests/unit/content.test.ts` enforces this, the anonymization and the absence of dollar amounts.

## Deploy

**Vercel:** import the repo, set the environment variables, deploy. Point the custom domain through Cloudflare DNS when it is chosen.

**Docker:**

```bash
docker build -t mgportfolio --build-arg NEXT_PUBLIC_SITE_URL=https://example.com .
docker run -p 3000:3000 --env-file .env.local mgportfolio
```

## Roadmap

- Phase 2: case-study pages (MDX), interactive architecture diagrams (React Flow), articles, booking integration, certifications page, project filtering.
- Phase 3: AI Engineering Lab, a portfolio assistant grounded only in `src/content`, RAG and agent demos.
