---
name: deployment
description: Production build, GitHub, hosting and SEO checklist for the portfolio. Use before pushing or deploying.
---

# Deployment

- Never commit, push, create a remote repo, or deploy without explicit owner approval.
- Target repo: https://github.com/santhu-ops/santhosh-portfolio, branch `main`. Confirm `git remote -v` points only there.
- Build: install `npm ci`, build `npm run build`, output `dist`. No env vars. No SPA rewrites (single page, hash navigation). `vercel.json` only pins the framework settings.
- Hosting: Vercel Hobby is for non-commercial personal use; this site exists to win freelance work, so check current terms. Free alternatives to verify: Cloudflare Pages, GitHub Pages, Netlify. Never enter billing details or buy a domain.
- After the production URL is confirmed: set `site.siteUrl`, add canonical, `og:url`, absolute `og:image`, `sitemap.xml`, and a Sitemap line in `robots.txt`.
- Post-deploy: open the live URL, re-run Lighthouse, test mailto, every external link, and the Lab deep links (`/#lab/planner`).
- Full steps: `docs/DEPLOYMENT.md`.
