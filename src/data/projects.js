/**
 * Portfolio Works — Categorized into Client Work and Personal Projects.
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
    fullName: 'RUGAN NGO Platform',
    thumbnail: '/projects/rugan.png',
    liveUrl: 'https://www.rugan.org/',
    githubUrl: 'https://github.com/rugan-nigeria/rugan',
    year: '2026',
    summary:
      'Official website and donation platform for The Rural Girl Child Advancement Network, making it easy for supporters to donate via Paystack, sign up to volunteer, and read field stories.',
    techIcons: ['react', 'typescript', 'tailwind', 'nodejs', 'express', 'paystack', 'cloudinary', 'brevo'],
    // Preserved case study fields
    desc: 'Responsive web platform and content management system for The Rural Girl Child Advancement Network, featuring Paystack donation processing, community blog, and volunteer management.',
    architecture:
      'Engineered with React, TypeScript, and Tailwind CSS frontend paired with a Node.js/Express backend. Integrated Paystack payment gateway with server-side webhook verification, Brevo automated email dispatch, Cloudinary CDN asset pipelines, and Zod runtime schema validation.',
    metrics: [
      { val: '100%', label: 'Mobile Responsive' },
      { val: '<1.2s', label: 'Page Load' },
      { val: '99.9%', label: 'Uptime SLA' },
    ],
    challenges: [
      {
        title: 'Paystack Integration & Donation Monitoring',
        desc: 'Integrated Paystack checkout API with secure server-side webhook verification and built administrative workflows to track incoming donations, transaction statuses, and donor records in real time.',
      },
      {
        title: 'Automated Confirmation & Notification Emails',
        desc: 'Integrated Brevo and transactional email dispatch to automatically deliver instant branded confirmation emails for donations, newsletter signups, and volunteer registrations.',
      },
      {
        title: 'Dynamic Media & Content Publishing',
        desc: 'Built an intuitive CMS for field staff to publish impact stories and photo galleries with Cloudinary media transformations.',
      },
    ],
    stack: ['React.js', 'TypeScript', 'Tailwind CSS', 'Paystack API', 'Node.js', 'Express.js', 'Brevo', 'Cloudinary', 'Zod', 'JWT'],
  },
  {
    id: 'herolink',
    category: 'client',
    type: 'web',
    roleLabel: 'Training & Hardware Business',
    name: 'Hero Link Systems',
    fullName: 'Hero Link Systems Limited',
    thumbnail: '/projects/herolinksystems.png',
    liveUrl: 'https://herolinksystems.netlify.app/',
    githubUrl: 'https://github.com/sheddy-cyber/modem-nextjs',
    year: '2025',
    summary:
      'Company website for a Lagos computer training school, hardware shop, and repair center, designed to show courses clearly and bring in student and customer enquiries.',
    techIcons: ['nextjs', 'typescript', 'tailwind', 'nodemailer', 'netlify'],
    desc: 'Commercial web platform for Hero Link Systems Limited showcasing computer training certifications, IT hardware/accessory sales, and technical repair services.',
    architecture:
      'Converted from legacy vanilla stack into a high-performance Next.js 14 App Router application with TypeScript and Tailwind CSS. Features Schema.org JSON-LD structured data (EducationalOrganization & Store), automated sitemaps/robots generation, zero-CLS Google Fonts, Nodemailer enquiry dispatch, and automatic WebP/AVIF image optimization.',
    metrics: [
      { val: '100/100', label: 'Lighthouse SEO' },
      { val: '0 CLS', label: 'Font Stability' },
      { val: '<500ms', label: 'FCP Speed' },
    ],
    challenges: [
      {
        title: 'Legacy Modernization to Next.js 14 App Router',
        desc: 'Refactored a legacy multi-page vanilla HTML/CSS/JS site into modular TypeScript components and a clean Tailwind CSS design system.',
      },
      {
        title: 'Comprehensive Schema.org JSON-LD & Dynamic SEO',
        desc: 'Engineered dual Schema.org structured metadata for EducationalOrganization and Store, paired with auto-generated app/sitemap.ts and app/robots.ts for search indexing.',
      },
      {
        title: 'Nodemailer Gmail Dispatch & Asset Optimization',
        desc: 'Implemented server-side enquiry delivery via Nodemailer with Gmail App Passwords, alongside next/image automated WebP/AVIF conversions for fast load times.',
      },
    ],
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Lucide React', 'Nodemailer', 'Schema.org JSON-LD', 'Netlify'],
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
      'Warm community website where members and first-time guests can watch or listen to sermons, check service schedules, plan a Sunday visit, and give online.',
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
      'An online coding classroom where beginners write and run Python and JavaScript right inside the browser, with guided lessons and zero setup.',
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
    githubUrl: 'https://github.com/sheddy-cyber/record-am',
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
    fullName: 'grab — Social Video Extractor',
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
      'A quiet daily planner for accounting for all 24 hours of your day. Keeps your records privately on your own device and works completely offline.',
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
