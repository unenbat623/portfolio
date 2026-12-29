# Batbaatar Unenbat — Portfolio

Professional full-stack developer portfolio in English and Mongolian. Existing Next.js 15 / React / TypeScript / Tailwind codebase, with a focus on verified delivery, selected projects, and recruiter-friendly résumé downloads.

## Run locally

```sh
npm ci
npm run dev
npm run typecheck
npm run build
python -m http.server 4173 --directory out
```

Normal production build exports static assets into `out/` and serves from `/` (preview at http://localhost:4173/). The primary public host is [Cloudflare Workers](https://unenbat-portfolio.batbaatarunenbat20.workers.dev/), configured by `wrangler.jsonc`. This local preview does not change hosting. The portfolio does not need a database, account or paid API. If the optional EmailJS variables from `.env.example` are not configured, the contact form prepares an email draft and lets the visitor open their own mail client. It never claims a message was sent in that mode. If the provider fails, the original message is retained and the same draft fallback is offered.

## Free public hosting (optional GitHub Pages)

The public repository can also be hosted as a static Next.js export, independent of the primary Cloudflare Worker. GitHub Pages remains an optional alternative.

```sh
npm ci
npm run build:pages
```

The export uses base path `/portfolio` (including assets and résumé links) and writes `out/`. To preview the exported site at the same base path locally:

```sh
mkdir -p /tmp/portfolio-preview
cp -a out /tmp/portfolio-preview/portfolio
python -m http.server 4173 --directory /tmp/portfolio-preview
# Open http://localhost:4173/portfolio/
```

To publish the free alternate copy **after the changes are merged to main**:

1. Open the repository **Settings → Pages** at https://github.com/unenbat623/portfolio/settings/pages.
2. Under **Build and deployment**, choose **GitHub Actions** as Source.
3. Open the repository Actions tab, choose **Publish portfolio to GitHub Pages**, and click **Run workflow** on the main branch.
4. After the deployment job succeeds, verify https://unenbat623.github.io/portfolio/.

The workflow is manual and does not activate Pages settings or any paid services. Vercel hosting and billing are not changed. EmailJS secrets are not required for this static deployment; contact uses the email-draft fallback.

## Content

- `lib/content.ts` — EN/MN content, evidence-qualified status, professional history and curated project cards.
- `public/resume.pdf`, `public/resume-mn.pdf` — English and Mongolian one-page résumé.
- `docs/resume-en.md`, `docs/resume-mn.md` — editable résumé text.
- `public/img/projects/` — public project previews and original, labelled architecture illustrations (not client screenshots).
- `lib/site.ts` — canonical website and sitemap URL for the chosen build target.

Only repositories verified public are linked. Broken or unverified deployed URLs are omitted rather than presented as live demos. Private client records/source and confidential screenshots are not included. Project status reflects the December 2026 evidence snapshot (production delivery, local tests, public implementation, or prototype), not live uptime or future guarantees.

## Browser smoke tests (optional)

With a local Next.js server or the static preview running, run:

```sh
python -m pip install playwright
python -m playwright install chromium
python scripts/smoke.py http://localhost:3000/
# or
python scripts/smoke.py http://localhost:4173/portfolio/
```

The smoke check tests desktop/mobile layouts, resume downloads, language persistence, project filtering, expanded cards, asset loading and the no-provider contact draft fallback. No actual email is sent.
