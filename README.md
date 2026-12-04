# Shoeb Masum — Telecom Technology & Transformation Architect

A static Astro portfolio and technical insights platform for `shoebmasum.me`.

## Stack

- Astro 6 (static site generation)
- TypeScript
- Markdown content collection for articles
- Cloudflare Workers static assets via Wrangler
- No CMS, database, server runtime or third-party UI framework

## 1. Run locally

Install Node.js 22.12.0 or later and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Astro.

## 2. Build and validate

```bash
npm run check
npm run build
```

The production website is generated in `dist/`.

## 3. Cloudflare preview deployment

**Important:** `wrangler.jsonc` intentionally uses the separate Worker name `shoebmasum-portfolio-preview`. Do not change this to your production Worker name during initial testing.

```bash
npx wrangler login
npm run deploy
```

This deploys the static build to the preview Worker. Confirm the preview site before changing production configuration.

For GitHub-connected Cloudflare Workers Builds, use:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Preview branch: `develop` (or your chosen development branch)
- Production branch: `main`, only after approval

Cloudflare dashboard settings may use different branch controls depending on the Workers Builds setup. Keep the preview project separate from the production project.

## 4. Update your profile

Edit these files; they are the central source of truth:

- `src/config/profile.ts` — name, title, introduction, contact and social links
- `src/config/career.ts` — career chapters and chronology
- `src/config/expertise.ts` — expertise areas
- `src/config/homepage.ts` — homepage sections and default layout
- `src/config/themes.ts` — available visual themes
- `src/data/caseStudies.ts` — portfolio case studies

**Accuracy note:** Career dates, job titles, project ownership and measurable outcomes are intentionally not invented. Review and replace every `VERIFY` or `TO BE ADDED` note before public launch.

## 5. Publish an insight

Create a Markdown file under `src/content/insights/`, for example:

`src/content/insights/my-new-article.md`

```yaml
---
title: "Your article title"
description: "A concise summary of the article."
pubDate: 2026-12-05
category: "Telecom Architecture"
tags:
  - BSS
  - Charging
draft: true
featured: false
---
```

Write the article below the frontmatter.

- `draft: true` keeps the article out of the public site.
- Change it to `draft: false` when ready to publish.
- Commit to your preview branch and review the preview.
- Merge to `main` only after approval.

## 6. Layouts and themes

- Homepage layouts: Executive, Technical Expert, Editorial.
- Visitor-selectable themes: Executive Navy, Corporate Light, Modern Dark, Warm Minimal.
- The selected theme is stored in the visitor's browser using local storage.
- Change the default homepage layout in `src/config/homepage.ts`.
- Change theme palettes in `src/config/themes.ts`.

## 7. Before launch checklist

- [ ] Verify every employment title and date.
- [ ] Replace all draft/placeholder achievements with approved facts.
- [ ] Add a professional headshot in `public/images/` and update the profile config if desired.
- [ ] Add only approved, public-safe architecture diagrams.
- [ ] Verify contact email and LinkedIn URL.
- [ ] Review all case studies for employer/vendor confidentiality.
- [ ] Test mobile layout and all links.
- [ ] Test `sitemap.xml`, `rss.xml` and `robots.txt`.
- [ ] Confirm preview Worker is separate from the live production Worker.
- [ ] Do not change DNS, Google email records or the production Worker as part of the preview deployment.

## Project structure

```text
src/
  components/
  config/
  content/insights/
  data/
  layouts/
  pages/
  styles/
public/
wrangler.jsonc
astro.config.mjs
```
