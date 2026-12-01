# Muhammad Shoeb Al Masum — Professional Portfolio

A lightweight, responsive Astro portfolio designed for a senior telecom technology and solution architecture professional.

## Stack
- Astro (static site generation)
- Custom responsive CSS (no UI framework required)
- Astro Sitemap integration
- GitHub Actions deployment to Cloudflare Pages

## Local development

Requirements: Node.js 20.3+ (Node.js 22 recommended) and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Astro (usually http://localhost:4321).

Build and preview:

```bash
npm run check
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deploy to Cloudflare Pages using GitHub Actions

1. Create a GitHub repository and push this project to the `main` branch.
2. In Cloudflare, create a Pages project named `shoebmasum-portfolio` (or choose another name).
   - Choose **Direct Upload** if prompted to create the project without connecting a Git provider.
   - The GitHub Action will publish the `dist/` directory to that Pages project.
3. Create a Cloudflare API token with permission to deploy to Cloudflare Pages.
4. In GitHub repository → Settings → Secrets and variables → Actions:
   - Add secret `CLOUDFLARE_API_TOKEN`
   - Add secret `CLOUDFLARE_ACCOUNT_ID`
   - Add repository variable `CF_PAGES_PROJECT` with your exact Cloudflare Pages project name.
5. Push changes to `main`. GitHub Actions will install dependencies, build Astro and deploy `dist/` to Cloudflare Pages.

You can also connect GitHub directly in Cloudflare Pages and let Cloudflare build on each push. If you use Cloudflare's native Git integration, configure:
- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`
- Node version: 22

Do not configure both GitHub Actions deployment and Cloudflare native Git deployment for the same production project unless you intentionally want two deployment mechanisms.

## Custom domain

This project is configured for `https://shoebmasum.me`.

In Cloudflare Pages:
1. Open the Pages project.
2. Go to **Custom domains**.
3. Add `shoebmasum.me`.
4. Add `www.shoebmasum.me` if you want the www variant.
5. Choose one canonical hostname and configure a redirect for the other.

The domain spelling used in this project is `shoebmasum.me` (without "al"), based on the latest domain name supplied by the site owner. Confirm this is the intended registered domain before publishing.

## Content and privacy review before public launch

This site intentionally uses public-safe, high-level descriptions. It does not include internal architecture diagrams, confidential system names, vendor identities, partner identities, RFQ documents, commercial terms, private interfaces, security configurations or internal operational data.

Before publishing, the owner should verify:
- That the domain spelling is correct.
- That all employment titles and dates match official records.
- That quantitative statements (5 business units, 15+ platforms, approximately 10 platforms, 15+ systems/components) are approved for public disclosure.
- That project descriptions do not disclose employer-confidential information.
- That any personal contact details added later are intended for public display.

## Editing content

- Homepage: `src/pages/index.astro`
- About: `src/pages/about.astro`
- Expertise: `src/pages/expertise.astro`
- Career: `src/pages/career.astro`
- Case studies: `src/pages/work/`
- Global design: `src/styles/global.css`
- Site-wide navigation/footer: `src/layouts/BaseLayout.astro`

## Notes

This is a static portfolio. It has no login, database, tracking scripts or contact-form backend. The contact section links to LinkedIn. Add an email address only if you explicitly want it publicly visible.
