# Teaching Portfolio

A responsive academic portfolio built with React, TypeScript, Vite, CSS, GSAP and Motion.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages
1. Create a GitHub repository and push this project.
2. If the repository is `username.github.io`, keep `base: '/'` in `vite.config.ts`.
3. If it is a project repository such as `teaching-portfolio`, set `base: '/teaching-portfolio/'`.
4. In GitHub, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
5. Add the workflow below at `.github/workflows/deploy.yml` and push to `main`.

The included workflow builds the site and publishes `dist/` automatically.

## Content editing
The main portfolio text and the 10 activity cards are currently sample structures. Replace them with your own writing, observation notes, lesson plans and actual classroom materials before submission. Add PDFs and images to `public/documents/` and `public/images/`, then link them from `src/data/portfolio.ts`.

## Stack
- React + TypeScript
- Vite
- GSAP for the hero entrance and scroll reveals
- Motion for interactive UI transitions
- CSS for responsive layout, typography and visual effects
