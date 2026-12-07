/**
 * Portfolio projects, categorized into Client Work and Personal Projects.
 * Preserves current thumbnails and detailed case study information.
 */

export const projects = [
  // ── CLIENT WORK ────────────────────────────────────────────────────────────
  {
    id: 'rugan',
    category: 'client',
    type: 'web',
    roleLabel: 'Nonprofit Organization',
    name: 'RUGAN',
    fullName: 'The Rural Girl Child Advancement Network (RUGAN)',
    thumbnail: '/projects/rugan.webp',
    // Squeeze the full screenshot into the 16:10 frames instead of cropping it
    thumbnailFit: 'fill',
    liveUrl: 'https://www.rugan.org/',
    year: '2026',
    summary:
      'Website and admin CMS for a Nigerian NGO that supports education for rural girls. Supporters can donate through Paystack, volunteer, partner with the NGO and read its blog.',
    techIcons: ['react', 'vite', 'tailwind', 'nodejs', 'express', 'mongodb', 'paystack', 'cloudinary', 'motion'],
    desc: 'RUGAN is a Nigerian NGO that supports education for rural girls. I built their full-stack website between March and June 2026: 12+ public pages, including Programmes, Impact, Blog, Volunteer, Partnership and Donation, plus a custom admin CMS the team uses to run the site.',
    architecture:
      'The frontend is React 19 with Vite and Tailwind, deployed on Vercel. It talks to an Express API backed by MongoDB. Admins log in with JWT to a custom CMS and analytics dashboard, where they manage blog posts, users and newsletter broadcasts; images go to Cloudinary. Donations run through Paystack. The volunteer, partnership, contact and newsletter forms are validated with React Hook Form and Zod, saved to Google Sheets, and answered with branded emails sent through Nodemailer and Brevo.',
    metrics: [
      { val: '12+', label: 'Public pages' },
      { val: '4', label: 'Validated forms' },
      { val: '1', label: 'Custom admin CMS' },
    ],
    challenges: [
      {
        title: 'A CMS the team can run from a phone',
        desc: 'Built a custom admin CMS and analytics dashboard behind JWT login. Staff publish blog posts, manage users and send newsletter broadcasts, with images stored on Cloudinary. It works on mobile, so updates don’t wait for someone to get to a laptop.',
      },
      {
        title: 'Donations and forms that reach the right people',
        desc: 'Payments run through Paystack. Every form checks its input with React Hook Form and Zod before it is sent, saves the submission to Google Sheets so the team can work from a spreadsheet, and sends a branded confirmation email through Nodemailer and Brevo.',
      },
      {
        title: 'A secure, fast backend',
        desc: 'The Express API uses Helmet, rate limiting and input sanitisation (express-mongo-sanitize on the server, DOMPurify for rich text), along with response compression, caching and central error handling.',
      },
      {
        title: 'Blog posts that look right when shared',
        desc: 'Added a generated sitemap, server-side meta tags for each page, and Substack-style share cards so articles show a proper preview on social media. Verified the site with Google Search Console. Lenis smooth scrolling and Framer Motion animations finish the front end.',
      },
    ],
    stack: [
      'React 19',
      'Vite',
      'Tailwind CSS',
      'Framer Motion',
      'Lenis',
      'React Hook Form',
      'Zod',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'Paystack',
      'Cloudinary',
      'Google Sheets',
      'Nodemailer',
      'Brevo',
      'Helmet',
      'Vercel',
    ],
  },
  {
    id: 'herolink',
    category: 'client',
    type: 'web',
    roleLabel: 'Training & Hardware Business',
    name: 'Hero Link Systems',
    fullName: 'Hero Link Systems Limited',
    thumbnail: '/projects/herolinksystems.webp',
    // Squeeze the full screenshot into the 16:10 frames instead of cropping it
    thumbnailFit: 'fill',
    liveUrl: 'https://herolinksystems.com/',
    githubUrl: 'https://github.com/sheddy-cyber/modem-nextjs',
    year: '2026',
    summary:
      'Website for a computer training school, accessories shop and repair centre in Ibeju-Lekki, Lagos, with a 110+ item product catalogue that staff update themselves.',
    techIcons: ['nextjs', 'typescript', 'tailwind', 'nodemailer', 'netlify'],
    desc: 'Hero Link Systems runs computer training, sells accessories and does repairs in Ibeju-Lekki, Lagos. Between December 2025 and March 2026 I rebuilt their website, which had been plain HTML, CSS and JavaScript, in Next.js 14 and TypeScript.',
    architecture:
      'The site is built with Next.js 14 and TypeScript, styled with Tailwind, and hosted on Netlify. It works well on phones, scrolls smoothly with Lenis, animates sections as they come into view, and loads faster thanks to optimised images and fonts. The accessories page is managed in Sanity, a headless CMS. Enquiries go to a server-side form handler that sends email through Nodemailer over Zoho Mail SMTP.',
    metrics: [
      { val: '110+', label: 'Accessories in the catalogue' },
      { val: 'Next.js 14', label: 'Rebuilt from plain HTML' },
      { val: 'Sanity', label: 'CMS for non-technical staff' },
    ],
    challenges: [
      {
        title: 'A catalogue customers can shop from',
        desc: 'Built a filterable catalogue of more than 110 accessories, with category filters, a lightbox image viewer, and WhatsApp and phone buttons so customers can ask about an item directly.',
      },
      {
        title: 'Products staff can update without a developer',
        desc: 'Connected the accessories page to Sanity, so staff with no technical background can add and edit products and images without touching any code.',
      },
      {
        title: 'An enquiry form that can’t be abused',
        desc: 'The form backend checks and cleans every input, limits how often each IP address can submit, and sends mail through Nodemailer over Zoho Mail SMTP. The site also sets a Content Security Policy and other security headers.',
      },
      {
        title: 'Getting found in local search',
        desc: 'Added Open Graph tags, Schema.org structured data, and an auto-generated sitemap and robots.txt. I also set up a Google Business Profile for the business and linked it to the website, which improved its visibility in local search.',
      },
    ],
    stack: [
      'Next.js 14',
      'TypeScript',
      'Tailwind CSS',
      'Lenis',
      'Lucide React',
      'Sanity CMS',
      'Nodemailer',
      'Zoho Mail SMTP',
      'Schema.org JSON-LD',
      'Google Business Profile',
      'Netlify',
    ],
  },
  {
    id: 'kyrios',
    category: 'client',
    type: 'web',
    roleLabel: 'Church Community',
    name: 'Kyrios Family Church',
    fullName: 'Kyrios Family Church',
    thumbnail: '/projects/kyrios.png',
    liveUrl: 'https://krisshedrachportfolio.netlify.app',
    githubUrl: 'https://github.com/sheddy-cyber/kyrios-family-church',
    year: '2026',
    summary:
      'Church website where members and first-time guests can watch or listen to sermons, check service times, plan a Sunday visit and give online.',
    techIcons: ['react', 'typescript', 'tailwind', 'media', 'whatsapp', 'netlify'],
    desc: 'Modern, responsive community web platform for Kyrios Family Church featuring sermon media streaming, event management, visitor onboarding, and online giving workflows.',
    architecture:
      'Engineered with React, TypeScript, and modern CSS/Tailwind CSS with responsive multimedia delivery pipelines. Features sermon audio/video archives with multi-filter tagging, real-time announcements marquee, interactive visit planner, direct WhatsApp concierge integration, and secure online giving workflows.',
    metrics: [
      { val: '100%', label: 'Mobile Responsive' },
      { val: '<1.0s', label: 'Page Load' },
      { val: '99.9%', label: 'Uptime SLA' },
    ],
    challenges: [
      {
        title: 'Multimedia Sermon & Media Streaming',
        desc: 'Engineered dynamic video and audio sermon archives with topical filtration, optimized for high-fidelity playback across mobile networks.',
      },
      {
        title: 'Real-Time Announcements & Event Calendar',
        desc: 'Built an interactive marquee ticker and event management system for weekly services, conferences, and building projects.',
      },
      {
        title: 'Seamless Giving & Visitor Concierge',
        desc: 'Integrated streamlined digital giving workflows alongside instant WhatsApp concierge routing for first-time visitors and community engagement.',
      },
    ],
    stack: ['React.js', 'TypeScript', 'Tailwind CSS', 'Multimedia Player', 'WhatsApp API', 'SEO & OpenGraph', 'Netlify'],
  },

  // ── PERSONAL PROJECTS ──────────────────────────────────────────────────────
  {
    id: 'vibeskool',
    category: 'personal',
    type: 'web',
    roleLabel: 'Learning Platform',
    name: 'VibeSkool',
    fullName: 'VibeSkool',
    thumbnail: '/projects/vibeskool.png',
    liveUrl: 'https://vibeskool.vercel.app',
    githubUrl: 'https://github.com/sheddy-cyber/vibeskool',
    year: '2026',
    summary:
      'An online coding classroom where beginners write and run Python and JavaScript right inside the browser, with guided lessons and nothing to install.',
    techIcons: ['react', 'vite', 'monaco', 'canvas', 'nodejs', 'express', 'supabase', 'google'],
    desc: 'Collaborative engineering classroom and coding platform teaching Minimum Effective Knowledge (MEK) for software development and AI-assisted programming with zero-config in-browser execution and live telemetry.',
    architecture:
      'Engineered as a high-performance React 18 + Vite SPA with CSS Modules and a custom design system. Features Monaco Editor with an in-browser Python/JS VM, an interactive 60 FPS HTML5 Canvas physics wave simulation, self-hosted subsetted .woff2 typography, and a modular Node.js/Express REST backend backed by Supabase PostgreSQL with Google OAuth 2.0 and JWT auth.',
    metrics: [
      { val: '0 Config', label: 'In-Browser VM' },
      { val: '60 FPS', label: 'Canvas Physics' },
      { val: '100%', label: 'Cross-Platform' },
    ],
    challenges: [
      {
        title: 'Cross-Platform Font Parity on Mobile Devices',
        desc: 'Extracted and subsetted Microsoft Segoe UI into lightweight modern .woff2 files (~88–94 KB) using pyftsubset with fallback src: local("Segoe UI"), url(...) rules, ensuring 0ms local font loading on Windows while delivering pixel-perfect typography on iOS and Android.',
      },
      {
        title: 'Mobile Responsiveness for High-Density Telemetry Tables',
        desc: 'Architected a horizontal momentum scroll container (-webkit-overflow-scrolling: touch) with non-wrapping cell rules (white-space: nowrap) on status badges and action buttons, guaranteeing clear 5-column live telemetry without badge clipping down to 360px viewports.',
      },
      {
        title: 'Third-Party Auth Security & COOP/COEP Policies',
        desc: 'Overcame Google Identity Services (GSI) Cross-Origin Opener Policy popup communication blocks by refactoring authentication to exchange Google ID tokens through a dedicated backend verification endpoint with Google Auth Library and signed stateless JWT session tokens.',
      },
      {
        title: '60 FPS Interactive Canvas Without Main-Thread Stutter',
        desc: 'Implemented touch-action: pan-y to preserve native vertical page scrolling while tracking horizontal deflection, combining requestAnimationFrame delta-time throttling and off-screen canvas pre-renders for sustained 60 FPS on mobile.',
      },
    ],
    stack: ['React 18', 'Vite', 'Monaco Editor', 'HTML5 Canvas', 'Node.js', 'Express.js', 'PostgreSQL (Supabase)', 'Google OAuth 2.0', 'JWT', 'CSS Modules'],
  },
  {
    id: 'record-am',
    category: 'personal',
    type: 'mobile',
    roleLabel: 'Mobile Bookkeeping App',
    name: 'Record Am',
    fullName: 'Record Am',
    thumbnail: '/projects/record-am.png',
    liveUrl: 'https://record-am.vercel.app/',
    year: '2026',
    summary:
      'A mobile app built for retail shops to record daily sales, track stock levels, follow up on customer credit via WhatsApp, and balance cash, even without internet.',
    techIcons: ['react-native', 'expo', 'supabase', 'postgresql', 'zustand', 'tailwind'],
    desc: 'Offline-first mobile bookkeeping and Point-of-Sale (POS) application for merchants to record sales, track inventory movements, manage customer/supplier debts, perform daily cash reconciliations, and generate P&L analytics.',
    architecture:
      'Engineered with React Native 0.81 & Expo SDK 54 using Expo Router for typed navigation. Powered by Supabase (PostgreSQL, Auth, RPCs, Row-Level Security) with Zustand state management. Features an offline-first transaction queue syncing automatically on network reconnect, @shopify/flash-list for 60fps inventory rendering, NativeWind styling, and native hardware integrations for biometrics and receipt printing.',
    metrics: [
      { val: '0ms', label: 'Offline Latency' },
      { val: '100%', label: 'Supabase RLS Isolation' },
      { val: '60 FPS', label: 'FlashList Scrolling' },
    ],
    challenges: [
      {
        title: 'Offline-First Transaction Queue & NetInfo Background Sync',
        desc: 'Engineered an offline-first local queue with Zustand that logs cart checkouts, inventory restocks, and debt installments with zero network latency, automatically resolving and syncing mutations to Supabase upon network reconnection.',
      },
      {
        title: 'Cash Drawer Reconciliation & Real-Time P&L Telemetry',
        desc: 'Built end-of-day cash reconciliation with automated surplus/shortage discrepancy detection and on-device calculations for gross profit, net profit, COGS, and revenue trends.',
      },
      {
        title: 'Enterprise RBAC, Supabase RLS & Biometric Security',
        desc: 'Implemented granular Role-Based Access Control (Owner, Manager, Cashier, Auditor) with business ID onboarding, strict PostgreSQL Row-Level Security (RLS) multi-tenant policies, and biometric app lock gates (Fingerprint, Face ID, PIN) via expo-local-authentication.',
      },
      {
        title: 'Native Hardware APIs, Thermal Receipts & WhatsApp Dispatch',
        desc: 'Integrated expo-print, expo-sharing, and expo-notifications to generate instant 58mm/80mm thermal-style PDF receipts, send one-tap WhatsApp payment reminders, and trigger automated low-stock push alerts.',
      },
    ],
    stack: ['React Native 0.81', 'Expo SDK 54', 'Expo Router', 'Supabase (PostgreSQL)', 'Row-Level Security (RLS)', 'Zustand', 'NativeWind', '@shopify/flash-list', 'expo-local-auth', 'expo-print / sharing', 'expo-notifications'],
  },
  {
    id: 'grab',
    category: 'personal',
    type: 'mobile',
    roleLabel: 'Android Utility',
    name: 'grab',
    fullName: 'grab, a social video downloader',
    thumbnail: '/projects/grab.png',
    liveUrl: 'https://grabsocialvideos.vercel.app/',
    githubUrl: 'https://github.com/sheddy-cyber/grab',
    year: '2026',
    summary:
      'An Android app that lets you save videos from YouTube, X, Instagram, and Facebook directly to your phone gallery using the normal Android share menu.',
    techIcons: ['android', 'kotlin', 'python', 'flask', 'ffmpeg', 'nodejs', 'bash'],
    desc: 'Full-stack mobile application and backend extraction microservice engineered to extract, proxy, and download social video streams (YouTube, Instagram, X, Facebook) directly to native mobile galleries.',
    architecture:
      'Engineered with a native Android (Kotlin) mobile application interface connected to a Python/Flask & Gunicorn microservice. Integrates yt-dlp, FFmpeg muxing, and a lightweight 64MB Node.js cryptographic PO-token provider to bypass datacenter IP bans. Features generator-based chunked HTTP streaming within strict 512MB RAM constraints, automatic H.264 codec normalization, and multi-tier self-healing Cobalt API fallbacks.',
    metrics: [
      { val: '<512MB', label: 'RAM Footprint' },
      { val: '100%', label: 'H.264 Playability' },
      { val: '0s Delay', label: 'PO Token Gen' },
    ],
    challenges: [
      {
        title: 'Memory-Safe Generator Chunked Streaming',
        desc: 'Engineered a generator-based disk-to-client streaming pipeline (stream_and_cleanup()) with reconstructed Content-Disposition and Date headers, streaming 200MB+ DASH multiplexed MP4s without exceeding 512MB cloud RAM limits or corrupting camera roll chronological sorting.',
      },
      {
        title: 'Autonomous Bot-Detection Bypass & Warmup',
        desc: 'Built a staggered background Node.js service capped at 64MB RAM with JIT warmup synchronization in shell, generating cryptographic Proof of Origin (PO) tokens on the fly to bypass YouTube datacenter IP bans with zero latency.',
      },
      {
        title: 'Strict H.264 Codec Normalization',
        desc: 'Overrode default greedy stream selectors with custom format sorting (vcodec:h264), filtering out fragmented HEVC/AV1 streams to guarantee 100% video playback across older Android devices and WhatsApp sharing.',
      },
      {
        title: 'Resilient Self-Healing Fallback Routing',
        desc: 'Architected a multi-tiered extractor pipeline that queries fast Cobalt API endpoints first, dynamically failing over to the modified internal yt-dlp/FFmpeg engine upon Cloudflare blocks or rate limits.',
      },
    ],
    stack: ['Android (Kotlin)', 'Python (Flask)', 'yt-dlp', 'FFmpeg', 'Node.js (PO Tokens)', 'Gunicorn', 'Bash Scripting', 'Chunked HTTP Streaming'],
  },
  {
    id: 'watchtower',
    category: 'personal',
    type: 'web',
    roleLabel: 'Digital Newspaper',
    name: 'The Watchtower News',
    fullName: 'The Watchtower News',
    thumbnail: '/projects/watchtower.png',
    liveUrl: 'https://thewatchtowernews.vercel.app/',
    githubUrl: 'https://github.com/sheddy-cyber/The-Watchtower-News',
    year: '2025',
    summary:
      'An online news publication with categorized desks for World, Tech, Business, Health, and Sports, alongside reader accounts, bookmarks, search, and daily puzzles.',
    techIcons: ['react', 'vite', 'nodejs', 'express', 'postgresql', 'prisma', 'nodemailer'],
    desc: 'Full-stack editorial journalism platform featuring multi-desk news feeds, real-time trending ticker, user authentication, reader bookmarks, interactive daily puzzles, and full-text search.',
    architecture:
      'Engineered with React 18 + Vite frontend and a robust Node.js + Express backend. Backed by PostgreSQL with Prisma ORM, JWT access & refresh token rotation with bcrypt password hashing, Nodemailer transactional email delivery, and production security controls (Helmet, CORS, IP rate limiting, CSRF protection, and input sanitisation).',
    metrics: [
      { val: '100%', label: 'Lighthouse SEO' },
      { val: '<450ms', label: 'API Response' },
      { val: 'A+ Rated', label: 'Security Grade' },
    ],
    challenges: [
      {
        title: 'Dual-Token JWT Auth & bcrypt Encryption',
        desc: 'Engineered secure user authentication utilizing short-lived JWT access tokens paired with HttpOnly refresh token rotation and salted bcrypt password hashing.',
      },
      {
        title: 'Comprehensive Backend Hardening & Sanitisation',
        desc: 'Implemented defensive middleware pipelines with Helmet HTTP security headers, strict CORS, express-rate-limit request throttling, CSRF mitigation, and rigorous input sanitisation.',
      },
      {
        title: 'Relational Data Modeling with Prisma ORM',
        desc: 'Designed high-throughput PostgreSQL schemas with Prisma ORM for efficient article queries, bookmarks, and desk categorisation (World, Tech, Business, Health, Sports).',
      },
    ],
    stack: ['React 18', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'Prisma ORM', 'JWT (Access/Refresh)', 'bcrypt', 'Nodemailer', 'Helmet & Security'],
  },
  {
    id: 'the24log',
    category: 'personal',
    type: 'web',
    roleLabel: 'Time & Habit App',
    name: 'The 24 Log',
    fullName: 'The 24 Log',
    thumbnail: '/projects/the24log.png',
    liveUrl: 'https://the24log.vercel.app',
    githubUrl: 'https://github.com/sheddy-cyber/The24Log',
    year: '2025',
    summary:
      'A daily planner for logging what you did in each of the 24 hours of your day. Your data stays on your device and the app works offline.',
    techIcons: ['javascript', 'html5', 'css3', 'pwa'],
    desc: 'Privacy-first daily time-accounting ledger and Progressive Web Application (PWA) built on a zero-dependency reactive architecture with discrete 24-hour block logging.',
    architecture:
      'Engineered with Vanilla ES6+ JavaScript, Semantic HTML5, and CSS3 on a zero-dependency architecture. Powered by a unidirectional reactive state machine with transactional localStorage synchronization, dynamic multi-personality typography engine, 3D tactile extrusion system, and a Service Worker cache invalidation pipeline for full offline data sovereignty.',
    metrics: [
      { val: '0 Deps', label: 'Zero Dependencies' },
      { val: '100%', label: 'Offline Sovereignty' },
      { val: '<0.3s', label: 'Instant Launch' },
    ],
    challenges: [
      {
        title: 'Zero-Dependency Reactive State Architecture',
        desc: 'Developed a lightweight unidirectional state architecture where user actions dispatch to centralized state mutators, trigger transactional localStorage synchronization, and perform efficient DOM reconciliations with zero external libraries.',
      },
      {
        title: 'Mobile-First Multi-Tiered Responsive Grid',
        desc: 'Engineered an adaptive CSS Grid layout with explicit breakpoint overrides that restructures the inline logging timeline into a comfortable 3-tier mobile stack with side-by-side tagging and action controls, eliminating horizontal overflow across all viewports.',
      },
      {
        title: 'Tactile 3D Extrusion & Dual-Theme Contrast',
        desc: 'Designed a mathematical lighting and box-shadow depth-ridge extrusion system using high-luminance active base tones (terracotta, emerald, slate) to preserve physical tactile feedback across both light canvas and dark modes.',
      },
      {
        title: 'Dynamic Typography & Voice Switcher',
        desc: 'Parameterized typographic scale tokens in CSS custom properties and dynamic root dataset attributes, enabling seamless multi-font class switching (Serif, Sans, Script) without layout shifts or repaints.',
      },
      {
        title: 'PWA Lifecycle & Cache Invalidation Pipeline',
        desc: 'Implemented an automated cache versioning protocol in the build pipeline that synchronizes cache identifiers across the Service Worker, markup, and dist output to ensure instant asset updates.',
      },
    ],
    stack: ['Vanilla JS (ES6+)', 'Semantic HTML5', 'Modern CSS3', 'Service Worker (PWA)', 'State Machine', 'localStorage Engine', 'Dynamic Typography', '3D Tactile Design'],
  },
]

export const clientProjects = projects.filter((p) => p.category === 'client')
export const personalProjects = projects.filter((p) => p.category === 'personal')
