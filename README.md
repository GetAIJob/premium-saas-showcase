# Lumen — Premium SaaS Landing Page

A flagship portfolio piece built by [GrowthSite](https://risesitelab.com/).
Dark luxury aesthetic, glassmorphism surfaces, smooth motion, fast performance.

**Live:** https://lumen.risesitelab.com

## Stack

- **Astro 7** — static HTML first, no UI framework
- **Tailwind CSS v4** — CSS-first `@theme` config
- **Vanilla scripts** — hero mock feed, walkthrough tabs, pricing toggle and estimator, mobile sheet, demo forms
- **Content collections** — blog posts in `src/content/blog`
- **TypeScript** — strict mode, checked with `astro check`

## Pages

- `/` — hero with live product mock, trust strip, walkthrough, how it works, customers, pricing, CTA, About this build
- `/docs`, `/api`, `/blog` (+ 2 articles), `/status`, `/security` — illustrative product pages
- `/about`, `/changelog`, `/privacy`, `/terms`
- `/sign-in`, `/sign-up` — demo forms (nothing is sent; `noindex`)

## Architecture

```
src/
├── components/
│   ├── hero/       Hero.astro, AgentMock.astro
│   ├── features/   Walkthrough.astro, StepVisual.astro
│   ├── pricing/    PricingSection.astro (billing toggle, actions estimator)
│   ├── page/       PageShell.astro (breadcrumbs, H1, CTA band)
│   └── ...         nav, trust, flow, proof, cta, footer, about
├── content/blog/   Markdown posts (schema in content.config.ts)
├── data/           site.ts (copy, prices, mock data), seo.ts (metadata, sitemap), blog.ts
├── layouts/        Base.astro
├── pages/
└── styles/         global.css (tokens, beam motif, self-hosted Inter)
```

A new blog post needs a Markdown file, an entry in `seo.ts` (`postSeoKeys`) and an OG image.

## Design tokens (Plasma palette)

- `--color-bg-base: #050816` deep navy
- `--color-accent-indigo: #6366F1`
- `--color-accent-blue: #3B82F6`
- `--color-accent-cyan: #22D3EE`
- Brand gradient: `linear-gradient(135deg, #6366F1, #3B82F6, #22D3EE)`

## Local development

Node version: see `.nvmrc`.

```bash
npm install
npm run dev      # http://localhost:4321
npx astro check
npm run build    # produces dist/
```

## Deployment

Cloudflare Pages direct upload (a `git push` does not deploy):

```bash
npm run build
npx wrangler pages deploy dist/ --project-name lumen-saas --branch main
```

## Performance

Local Lighthouse mobile (December 2026): 100 performance on every indexable page, CLS 0.
No external JavaScript files; page scripts are inlined.

## License

Proprietary © 2026 GrowthSite.
