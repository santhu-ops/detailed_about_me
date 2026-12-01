---
name: repository-research
description: How to discover, vet and reference open-source repositories, templates, components and assets, including license checks. Use when evaluating templates, borrowing ideas, or adding third-party code or assets.
---

# Repository and asset research

1. Search with several queries. Clone candidates shallowly into an isolated scratch directory; never run their scripts.
2. A license counts only if a LICENSE file exists (a README claim is not enough). Reject proprietary / unclear licenses.
3. Prefer using repositories as references for layout and interaction ideas. Copy code only when the license permits it, and keep the notice. Never merge complete templates.
4. Assets (illustrations, icons, logos, fonts): read the actual license text. Custom licenses (for example unDraw) have restrictions on redistribution and AI training; original SVGs are preferred. Never hotlink.
5. Run `npm audit` for new dependencies; never `npm audit fix --force`.
6. Record every reference in `docs/DESIGN_REFERENCES.md` and every asset in `docs/ASSET_CREDITS.md`. State plainly what could not be verified.
