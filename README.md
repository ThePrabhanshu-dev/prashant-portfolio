# Prashant Kumar Rai — Portfolio

Premium, fully responsive portfolio website for **Prashant Kumar Rai**, a **Power BI Developer | Microsoft Fabric | SQL Server** based in Noida, Delhi NCR, India.

Built with Next.js (App Router, static export), TypeScript, Tailwind CSS v4, Framer Motion, Lucide and Simple Icons. The site is **fully static**, deploys free to GitHub Pages, and contains no runtime secrets or backend dependencies.

### Design language

A **midnight data-lab** identity — deep midnight blue surfaces, electric cyan / sky-blue accents, soft glow rings and a faint engineering grid. Glassy translucent panels, animated gradient text, 3D tilt on cards, magnetic buttons, a custom cursor and scroll-triggered reveals. Dark is the default; a light variant ships with the theme toggle.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#080b14` | Page background (midnight) |
| `--surface` | `#0e1424` | Card / panel surfaces |
| `--lime` | `#22d3ee` | Primary accent (CTA, highlights, charts) |
| `--lime-ink` | `#04121c` | Text on accent fills |
| `--sky` / `--violet` | `#38bdf8` / `#8b5cf6` | Secondary accents, gradients |
| `--fg` / `--fg-dim` | `#f4f7ff` / `#c4cee8` | Primary / secondary text |

Typography: **Sora** (display), **Inter** (body), **JetBrains Mono** (code / labels).

---

## Live links

| | |
|---|---|
| **Live site** | https://theprabhanshu-dev.github.io/prashant-portfolio/ |
| **Repository** | https://github.com/ThePrabhanshu-dev/prashant-portfolio |
| **Email** | [prashant.2.eng@gmail.com](mailto:prashant.2.eng@gmail.com) |
| **Phone** | +91 89601 88722 |
| **Resume** | [`/public/resume.pdf`](public/resume.pdf) |

---

## Sections

1. **Hero** — headline, typing role rotator, availability badge, CTAs (view work, download resume), live stat row.
2. **About** — professional summary with a capability breakdown.
3. **Skills** — grouped skill cards with proficiency levels (Power BI, Service & Gateways, SQL & Data, Fabric & Analytics).
4. **Experience** — animated career timeline (Webtel Electrosoft, Market 99 Delhi, SEB Administration).
5. **Projects** — 3D project cards with Key Insight chips, tech stacks and links.
6. **Live Dashboards** — the four published Power BI reports with preview visuals and "Open in Power BI" links.
7. **Services** — BI consulting / development / optimisation cards.
8. **Certifications** — Codebasics Power BI & SQL, Machine Learning for Data Science & AI.
9. **Education** — B.Tech (VBSPU, 2020), Intermediate, High School.
10. **Contact** — validated form that opens the visitor's mail client, plus phone / WhatsApp / email / LinkedIn actions.

---

## Editing content

All personal information, projects, dashboards, skills and links live in a single file:

```
src/lib/site-data.ts
```

No component hardcodes personal data. Update the values there and the whole site updates.

### Published dashboards

The four "Live Dashboards" cards point at published Power BI reports:

| # | Report | Project mapping |
|---|---|---|
| 1 | Financial Performance & Cash Flow Reporting | Financial Performance & Cash Flow Reporting |
| 2 | Retail Sales, Margin & Product Classification | Retail Sales & Margin Analytics |
| 3 | Inventory & Operational Performance Reporting | Inventory & Operational Performance |
| 4 | Healthcare Enrolment & Participation Analytics | Healthcare Enrolment Analytics |

Power BI share links normally require the viewer to sign in, so the site links out instead of embedding iframes.

---

## Tech stack

- **Next.js 16** (App Router, Turbopack) + **React 19**
- **TypeScript** (strict)
- **Tailwind CSS v4** (via `@tailwindcss/turbopack`)
- **Framer Motion** for animation
- **Lucide** + **Simple Icons** for iconography
- **Static export** (`output: "export"`) → GitHub Pages

No secrets, tokens or API keys are stored in the repository.

---

## Local development

```bash
npm install
npm run dev        # http://localhost:3000/prashant-portfolio
```

### Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run lint` | ESLint (`eslint src`) |
| `npm run build` | Production build → static export in `out/` |
| `npm run preview` | Serve the exported `out/` locally |
| `npm run generate:og` | Regenerate the Open Graph image |
| `npm run generate:icons` | Regenerate `favicon` / `apple-icon` |

---

## Deployment

GitHub Actions (`.github/workflows/deploy.yml`) builds and publishes to GitHub Pages on every push to `main`. The project uses `basePath: "/prashant-portfolio"` in `next.config.ts` — change it (and `src/lib/site-url.ts`) if the repository name changes.

---

## Accessibility & performance

- Semantic landmarks, skip link, visible focus rings, ARIA labels on interactive elements.
- `prefers-reduced-motion` respected.
- Animations are transform/opacity based to stay on the compositor.
- Static export → CDN-served, instant loads, no client-side data fetching.

---

## Credits

- [Next.js](https://nextjs.org) · [Tailwind CSS](https://tailwindcss.com) · [Framer Motion](https://www.framer.com/motion/) · [Lucide](https://lucide.dev) · [Simple Icons](https://simpleicons.org)
- Fonts: Sora, Inter, JetBrains Mono (Google Fonts)

---

© Prashant Kumar Rai. All rights reserved.
