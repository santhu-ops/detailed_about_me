# Deployment

Nothing has been committed, pushed, or deployed. Do these steps only when you approve.

## 1. Pre-flight
- [ ] Review `docs/CONTENT_APPROVALS.md`.
- [ ] Open the LinkedIn, GitHub and Fiverr links manually (LinkedIn blocks automated checks).
- [ ] `npm ci && npm run test && npm run lint && npm run typecheck && npm run build && npm run preview`

## 2. GitHub
```bash
cd santhosh-portfolio
git remote add origin https://github.com/santhu-ops/santhosh-portfolio.git   # create the empty repo on GitHub first
git add -A && git commit -m "Portfolio v2"
git push -u origin main
```
`review/` (screenshots) is gitignored.

## 3. Hosting
Settings for any static host: install `npm ci`, build `npm run build`, output `dist`, no environment variables, no rewrites (single page, hash navigation). `vercel.json` already pins these for Vercel.

**Eligibility:** Vercel's Hobby plan is for personal, non-commercial use. A site whose purpose is to win paid freelance work is likely commercial use, so confirm Vercel's current terms before using Hobby; otherwise a paid plan would be required (I did not check current pricing). Free alternatives to verify against their current terms: Cloudflare Pages, GitHub Pages, Netlify. Do not enter billing details or buy a domain without deciding first.

## 4. After the production URL exists
1. Set `siteUrl` in `src/config/site.config.ts`.
2. In `index.html` add `<link rel="canonical">`, `og:url`, and an absolute `og:image` (create a 1200x630 PNG).
3. Add `public/sitemap.xml` and a `Sitemap:` line in `public/robots.txt`.
4. Re-run Lighthouse on the live URL; test the mailto, external links, and `/#lab/planner`, `/#lab/dashboard`, `/#lab/ai`.
