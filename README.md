# Kris Shedrach — Portfolio

Personal portfolio website for **Kris Shedrach**, a web and mobile app developer based in Lagos, Nigeria.

Built with **Vue 3**, **Vite**, **Lenis**, and **Motion**.

## Sections

- **Hero**: intro, links, and a vector portrait (`src/assets/kris-portrait.svg`) whose tones follow the theme.
- **Work**: one row per project. On desktop a preview screen stays pinned beside the rows and switches to the project in the middle of the screen. Each project opens a case study.
- **Services**: six services. "Ask about this" opens the contact form in a modal with that service selected.
- **About**: bio, experience, tools, and testimonials.
- **Education and certification**, **On the side** (Web3 and the chess wager dApp), **Writing**, and **Contact**.

## Features

- Light mode from 07:00 to 19:00 on the visitor's clock and dark mode otherwise. The toggle overrides this until the next 07:00 or 19:00 switch, and an open page switches by itself at those times.
- The nav hides while scrolling down and returns on scroll up.
- Lenis smooth scrolling, Motion scroll effects, and reduced-motion fallbacks.

## Editing content

All copy lives in `src/data/`: `projects.js`, `portfolio.js` (services, experience, tools, education, side project, contact), and `articles.js`.
Set `upcoming: true` on an article to show it as "coming soon".

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Hosting

The site is hosted on Vercel (project `kris-portfolio`), connected to this GitHub repo, so every push to `main` deploys to production. The EmailJS keys are set as Vercel environment variables (`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`). `vercel.json` redirects `www.krisshedrach.dev` to `krisshedrach.dev`.
