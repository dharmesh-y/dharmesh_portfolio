# Dharmesh Yadav — Portfolio

Static portfolio built with Vite, React, TypeScript and Tailwind CSS (black glassmorphism theme).
No backend, no database, no environment variables.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build / deploy

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build
```

`dist/` is a plain static site. Deploy it to Vercel, Netlify, GitHub Pages or any static host
(project pages use hash URLs such as `/#/projects/hr-agent`, so no rewrite rules are needed).

## Edit content

Everything on the site comes from one file: `src/data/portfolio.ts`
(profile, skills, experience, projects, education).

## Files in `public/`

- `Dharmesh-Yadav-CV.pdf` — used by the Download CV button and the Resume section
- `resume-preview.png` — thumbnail shown on phones where inline PDFs can't render
- Project screenshots (add yours with these exact names, otherwise a placeholder is shown):
  `BIA-Student-Portal.png`, `hr-agent.png`, `Unisellergy1.png`, `RocketSkip.png`,
  `QualiFi.png`, `RocketSites.png`, `seasons_india.png`, `not-live.png`
