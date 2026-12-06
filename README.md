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

- Light mode by default, with a dark mode toggle that is remembered in `localStorage`.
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
