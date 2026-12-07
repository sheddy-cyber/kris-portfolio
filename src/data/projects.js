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
    thumbnail: '/projects/kyrios.webp',
    // Squeeze the full screenshot into the 16:10 frames instead of cropping it
    thumbnailFit: 'fill',
    liveUrl: 'https://kyriosfamilychurch.vercel.app/',
    githubUrl: 'https://github.com/sheddy-cyber/kyrios-family-church',
    year: '2026',
    summary:
      'Website for a young family church in Lakowe, Lagos. Members and first-time guests can listen to sermons, see what\u2019s on, plan a Sunday visit and give.',
    techIcons: ['nextjs', 'typescript', 'tailwind', 'media', 'whatsapp'],
    desc: 'Kyrios Family Church is a young church that meets in Golf Estate, Lakowe. I built their website in Next.js 14 and TypeScript, starting in March 2026, and later redesigned it to look like a printed order of service. It has seven main pages: Home, About, Sermons, Events, Visit, Give and Contact, plus a page for each sermon.',
    architecture:
      'The site uses the Next.js 14 App Router with TypeScript and Tailwind, and is hosted on Vercel. The sermons page reads the church\u2019s podcast RSS feed on the server (rss-parser) and refreshes it at most once an hour. Until the feed is set, it shows a sample library, and it never falls back to anyone else\u2019s episodes. Every page has its own title, description and Open Graph tags, and the site generates its sitemap and robots.txt. Lenis handles smooth scrolling, and headings use Instrument Serif and Archivo through next/font.',
    metrics: [
      { val: '7', label: 'Main pages' },
      { val: '1 hr', label: 'Sermon feed refresh' },
      { val: '0', label: 'Website edits to post a sermon' },
    ],
    challenges: [
      {
        title: 'Sermons straight from the podcast',
        desc: 'New messages appear on the site as soon as they are published to the church\u2019s podcast, with no one updating the website. Listeners can play, download and share each message, search the library, and filter by series and speaker. Durations from the feed are converted into minutes.',
      },
      {
        title: 'A board that always knows the next service',
        desc: 'The hero has a letter board that works out the next Sunday service in Lagos time. On Sunday morning it says the doors open soon, during the service it says it is on now, and the rest of the week it counts down the days.',
      },
      {
        title: 'Making a first visit easy',
        desc: 'The Visit page covers service times, what to expect, an FAQ and directions, with an embedded Google Map and a "Get directions" link. A WhatsApp button follows you around the site so guests can message the church before they set off.',
      },
      {
        title: 'Giving towards the new building',
        desc: 'A banner across the site points to the building fund for the church\u2019s land in Lakowe, and the Give page includes a hand-drawn site plan of the plot. Givers choose a fund, an amount and how often, and the church\u2019s bank details have copy buttons.',
      },
    ],
    stack: [
      'Next.js 14 (App Router)',
      'React 18',
      'TypeScript',
      'Tailwind CSS',
      'Lenis',
      'Lucide React',
      'rss-parser',
      'Podcast RSS',
      'next/font',
      'Google Maps embed',
      'WhatsApp',
      'Vercel',
    ],
  },

  // ── PERSONAL PROJECTS ──────────────────────────────────────────────────────
  {
    id: 'vibeskool',
    category: 'personal',
    type: 'web',
    roleLabel: 'Learning Platform',
    name: 'VibeSkool',
    fullName: 'VibeSkool',
    thumbnail: '/projects/vibeskool.webp',
    // Squeeze the full screenshot into the 16:10 frames instead of cropping it
    thumbnailFit: 'fill',
    liveUrl: 'https://vibeskool.vercel.app',
    githubUrl: 'https://github.com/sheddy-cyber/vibeskool',
    year: '2026',
    summary:
      'A learning platform that teaches beginners enough code to direct and fix AI-written software, with a terminal in the browser, live classrooms and an AI tutor.',
    techIcons: ['react', 'vite', 'zustand', 'django', 'drf', 'postgresql', 'supabase'],
    desc: 'VibeSkool teaches beginners just enough code to tell an AI what to build, read what it gives back, and fix it when it breaks. I have been building it on my own since April 2026. It is about 27,000 lines of JavaScript and Python.',
    architecture:
      'The frontend is React 18 with Vite, Zustand and React Router, hosted on Vercel. The API is Django 6 with Django REST Framework, running on Render, with PostgreSQL and file storage on Supabase (with row-level security). Live classroom updates go over WebSockets using Django Channels and Redis. Students sign in with JWT or Google, and email goes out through Gmail and Brevo. Errors are reported to Sentry, and a nightly GitHub Actions job makes an encrypted backup of the database.',
    metrics: [
      { val: '27k', label: 'Lines of JavaScript and Python' },
      { val: 'Django 6', label: 'REST API backend' },
      { val: '$0', label: 'Hosting, all on free plans' },
    ],
    challenges: [
      {
        title: 'A real terminal with nothing to install',
        desc: 'Wrote a terminal that runs entirely in the browser. It has a virtual file system and simulated Git, npm and Node commands, sits next to a CodeMirror 6 editor and a live preview, and each lesson includes guided terminal "missions". Students practise real developer workflows without installing anything.',
      },
      {
        title: 'Classrooms for tutors and students',
        desc: 'Tutors get invite codes, a class stream where students can ask private questions, assignments with line-by-line code review, and alerts for students who are falling behind. Updates arrive live through Django Channels and Redis. Tutors can also write courses and auto-graded coding exercises together, with tests checked against their own solution.',
      },
      {
        title: 'An AI tutor that keeps working',
        desc: 'Hints and tutoring use Google Gemini. If a model is retired, the app switches to another one on its own. When no server-side code runner is set up, exercise code is checked in the student’s browser instead. I also rebuilt the skill checks so they no longer give away the answers.',
      },
      {
        title: 'Running in production on free plans',
        desc: 'Everything runs on free tiers: Vercel for the frontend, Render for the API, and Supabase for the database and files. Sentry catches errors, a nightly GitHub Actions job takes an encrypted database backup, and the backend has unit tests for auth, email, code review, live updates and the exercise runner.',
      },
    ],
    stack: [
      'React 18',
      'Vite',
      'Zustand',
      'React Router',
      'CodeMirror 6',
      'Python',
      'Django 6',
      'Django REST Framework',
      'Django Channels',
      'Redis',
      'PostgreSQL',
      'Supabase',
      'JWT',
      'Google Sign-In',
      'Google Gemini',
      'Brevo',
      'Sentry',
      'GitHub Actions',
      'Vercel',
      'Render',
    ],
  },
  {
    id: 'record-am',
    category: 'personal',
    type: 'mobile',
    roleLabel: 'Mobile Bookkeeping App',
    name: 'Record Am',
    fullName: 'Record Am',
    thumbnail: '/projects/record-am.webp',
    // Squeeze the full screenshot into the 16:10 frames instead of cropping it
    thumbnailFit: 'fill',
    liveUrl: 'https://record-am.vercel.app/',
    year: '2026',
    summary:
      'A record book and point-of-sale app for Nigerian shops. Sell, track stock, know who owes you and close the day with the right cash, even with no network.',
    techIcons: ['react-native', 'expo', 'typescript', 'zustand', 'supabase', 'postgresql'],
    desc: 'Record Am is a business management and point-of-sale app for small businesses in Africa. It covers sales, inventory, purchases, expenses, customer and supplier debts, and end-of-day cash checks. I have been building it on my own since May 2026. It is about 55,000 lines of code and ships to Android as APKs built with EAS.',
    architecture:
      'The app is built with React Native 0.81, Expo SDK 54, TypeScript and Zustand. The backend is Supabase (PostgreSQL), with 39 schema migrations, row-level security that keeps each business’s data separate, and database functions for joining a business, transferring ownership, deleting accounts and closing the day. Records are queued on the phone and sync in the background when the connection returns. Voice input runs as a Supabase Edge Function that uses Groq’s Whisper for speech-to-text and a language model to work out what the user meant.',
    metrics: [
      { val: '55k', label: 'Lines of code' },
      { val: '39', label: 'Database migrations' },
      { val: '4', label: 'Staff roles' },
    ],
    challenges: [
      {
        title: 'Working with no network',
        desc: 'Sales and stock changes are saved on the device first and sync in the background once the phone is back online. The app detects conflicts and has a screen that explains why a record didn’t sync. It also supports several branches, with staff locked to their own branch, and data refreshes live.',
      },
      {
        title: 'Keeping each business’s data private',
        desc: 'Row-level security in Supabase keeps every business’s records separate. Owners, managers, cashiers and auditors get different access, and staff can’t see costs or other confidential figures.',
      },
      {
        title: 'Recording sales by voice',
        desc: 'Users can record sales and stock by speaking. A Supabase Edge Function sends the audio to Groq’s Whisper and a language model to work out the intent. I also wrote an end-of-speech detector that adjusts to background noise instead of using a fixed volume level, plus parsing for spoken numbers.',
      },
      {
        title: 'Reports and the tools shops ask for',
        desc: 'Analytics dashboards, PDF receipts, customer statements with running balances and WhatsApp sharing. Users can scan barcodes, take mixed payments (cash, transfer, POS) and import sales or stock from Excel or CSV with automatic column matching. Core logic has automated tests, and the app has its own design system with light and dark modes.',
      },
    ],
    stack: [
      'React Native 0.81',
      'Expo SDK 54',
      'Expo Router',
      'TypeScript',
      'Zustand',
      'NativeWind',
      '@shopify/flash-list',
      'NetInfo',
      'expo-local-authentication',
      'expo-print / sharing',
      'Supabase',
      'PostgreSQL',
      'Row-Level Security',
      'Supabase Edge Functions',
      'Groq Whisper',
      'EAS Build',
    ],
  },
  {
    id: 'grab',
    category: 'personal',
    type: 'mobile',
    roleLabel: 'Android Utility',
    name: 'grab',
    fullName: 'grab, a social video downloader',
    thumbnail: '/projects/grab.png',
    // Squeeze the full screenshot into the 16:10 frames instead of cropping it
    thumbnailFit: 'fill',
    liveUrl: 'https://grabsocialvideos.vercel.app/',
    githubUrl: 'https://github.com/sheddy-cyber/grab',
    year: '2026',
    summary:
      'A native Android app that saves videos from YouTube, Instagram, Facebook and X straight to your gallery, from inside the app or the Android share menu.',
    techIcons: ['kotlin', 'android', 'python', 'flask', 'ffmpeg', 'nodejs', 'react'],
    desc: 'grab is a native Android app, written in Kotlin, that downloads videos from YouTube, Instagram, Facebook and Twitter/X. You can start a download inside the app or share a link to it from any other app. Videos save straight to the phone’s gallery, and a download history shows live progress and thumbnails. I built and shipped it between June and September 2026; the current version is 1.3.0, and the APK is about 3 MB.',
    architecture:
      'The app talks to a Python backend (Flask and yt-dlp) that runs in Docker on Render’s free tier. The backend finds the direct video link for each platform, falls back to other public download services (Cobalt) when that fails, and uses ffmpeg to merge separate video and audio streams for 1080p quality. To stay inside the 512 MB memory limit it streams files instead of loading them into memory, and its workers and timeouts are tuned for slow mobile connections. A React and Vite landing page distributes the APK, with PostHog tracking downloads.',
    metrics: [
      { val: 'v1.3.0', label: 'Shipped release' },
      { val: '~3 MB', label: 'APK size' },
      { val: '512 MB', label: 'Server memory limit' },
    ],
    challenges: [
      {
        title: 'Getting past anti-bot protection',
        desc: 'YouTube and Instagram try to block automated downloads. I run a YouTube token service (PO tokens) alongside the backend, solve YouTube’s JavaScript checks with Node.js, keep login cookies as secrets instead of in the code, and support an optional proxy.',
      },
      {
        title: 'Reliable background downloads on Android 12 to 14',
        desc: 'Downloads run in a foreground service with grouped progress notifications. I fixed crashes caused by Android’s background-service restrictions, made cancelling stop stalled network requests (via OkHttp), and added automatic retries while a sleeping backend wakes up.',
      },
      {
        title: 'Videos that play everywhere',
        desc: 'The backend prefers H.264, the most widely supported format, so videos play on older phones and can be sent on WhatsApp. File names and metadata are cleaned up so videos appear in the right order in the gallery.',
      },
      {
        title: 'Big files on a small server',
        desc: 'Render’s free tier allows 512 MB of memory. The backend streams each file to the phone instead of holding it in memory, merges 1080p video and audio with ffmpeg, and has its workers and timeouts tuned for slow mobile connections.',
      },
    ],
    stack: [
      'Kotlin',
      'Android',
      'OkHttp',
      'Python',
      'Flask',
      'Gunicorn',
      'yt-dlp',
      'FFmpeg',
      'Cobalt',
      'Node.js',
      'Docker',
      'Render',
      'React',
      'Vite',
      'PostHog',
    ],
  },
  {
    id: 'watchtower',
    category: 'personal',
    type: 'web',
    roleLabel: 'Digital Newspaper',
    name: 'The Watchtower News',
    fullName: 'The Watchtower News',
    thumbnail: '/projects/watchtower.png',
    // Squeeze the full screenshot into the 16:10 frames instead of cropping it
    thumbnailFit: 'fill',
    liveUrl: 'https://thewatchtowernews.vercel.app/',
    githubUrl: 'https://github.com/sheddy-cyber/The-Watchtower-News',
    year: '2026',
    summary:
      'An online newspaper with World, Technology, Business, Health and Sports desks, reader accounts, saved articles, full-text search and a mini crossword.',
    techIcons: ['react', 'vite', 'nodejs', 'express', 'postgresql', 'prisma', 'nodemailer'],
    desc: 'The Watchtower News is a full-stack news site I built for myself. It started in January 2026 as plain HTML, CSS and JavaScript, and I later rebuilt it in React with its own API. Readers can browse five news desks, search every article, create an account, save stories, subscribe to a newsletter and play a mini crossword.',
    architecture:
      'The frontend is React 18 with Vite and React Router, with CSS Modules, light and dark themes, per-page meta tags (react-helmet-async) and PostHog analytics. It calls an Express API that runs as a Vercel serverless function, backed by PostgreSQL through Prisma. Accounts use short-lived JWT access tokens with rotating refresh tokens and bcrypt-hashed passwords. Nodemailer sends the verification, password reset and newsletter confirmation emails. For local development, Docker Compose starts PostgreSQL, the API, the frontend and MailHog to catch outgoing email.',
    metrics: [
      { val: '5', label: 'News desks' },
      { val: '15', label: 'Pages' },
      { val: '18', label: 'API endpoints' },
    ],
    challenges: [
      {
        title: 'Accounts that stay secure',
        desc: 'Access tokens last 15 minutes. Refresh tokens last 7 days, sit in SameSite=Strict cookies and are replaced on every use. Passwords are hashed with bcrypt (12 rounds), and readers confirm their email before they get full access. Forgotten passwords are reset by email.',
      },
      {
        title: 'Search that finds the right story',
        desc: 'Search uses PostgreSQL full-text search, with results ranked by views. The header search remembers recent searches, and a trending list is built from the most-read articles.',
      },
      {
        title: 'A hardened API',
        desc: 'Helmet sets security headers such as CSP and HSTS. CORS only allows the site’s own origin. Rate limits are 100 requests per 15 minutes overall and 10 on login routes. Every write is checked with express-validator, and HTML is cleaned with sanitize-html on the server and DOMPurify in the browser.',
      },
      {
        title: 'Reasons to come back',
        desc: 'Readers can save articles, pick up where they left off from a "recently read" list kept on their device, and play a 5×5 mini crossword that works with the phone keyboard and highlights the active word in both themes. On phones, a bottom navigation bar keeps the main sections one tap away.',
      },
    ],
    stack: [
      'React 18',
      'Vite',
      'React Router',
      'CSS Modules',
      'react-helmet-async',
      'DOMPurify',
      'PostHog',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Prisma ORM',
      'JWT (access + refresh)',
      'bcrypt',
      'Nodemailer',
      'Helmet',
      'express-validator',
      'Docker Compose',
      'Vercel',
    ],
  },
  {
    id: 'the24log',
    category: 'personal',
    type: 'web',
    roleLabel: 'Time & Habit App',
    name: 'The 24 Log',
    fullName: 'The 24 Log',
    thumbnail: '/projects/the24log.webp',
    // Squeeze the full screenshot into the 16:10 frames instead of cropping it
    thumbnailFit: 'fill',
    liveUrl: 'https://the24log.vercel.app',
    githubUrl: 'https://github.com/sheddy-cyber/The24Log',
    year: '2026',
    summary:
      'A private ledger for your day: log what you did in each of the 24 hours, then use history, goals and weekly insights to spot patterns. Everything stays on your device.',
    techIcons: ['javascript', 'html5', 'css3', 'pwa'],
    desc: 'The 24 Log is a time ledger I built for myself. You record the main thing you did in each hour, and the app shows how the day, week and month actually went. It is plain JavaScript, HTML and CSS with no framework and no runtime dependencies, about 5,500 lines in all, and it installs as an app that works offline. Nothing is sent to a server.',
    architecture:
      'The whole app is one JavaScript file and one stylesheet, served as a static site on Vercel. Entries, goals, categories and notes are saved in the browser\u2019s local storage. A service worker caches the app so it opens and works offline, and its cache version is bumped on each release so phones pick up updates. Navigation uses the URL hash and history.pushState, so the phone\u2019s back button works like a normal site. A small Node build script copies the files into the output folder for Vercel.',
    metrics: [
      { val: '0', label: 'Runtime dependencies' },
      { val: '~5.5k', label: 'Lines of JS, CSS and HTML' },
      { val: '0', label: 'Servers your data touches' },
    ],
    challenges: [
      {
        title: 'Logging the day without friction',
        desc: 'The day is a 24-segment strip grouped into night, morning, afternoon and evening. You can log one hour or a whole range at once, copy the previous hour in one tap, clear and undo, and get title and project suggestions from what you logged before. An "unlogged hours" list helps you catch up on gaps, and keyboard shortcuts cover the common actions.',
      },
      {
        title: 'Reminders from a site with no server',
        desc: 'When an hour ends with nothing logged, the app shows a system notification if it is in the background or a bar on the page if it is open. It catches up after the tab has been asleep, stays quiet from midnight to 07:00, and has a test button. A notifications bell also lists open hours, yesterday\u2019s note and your streak.',
      },
      {
        title: 'Insights that explain themselves',
        desc: 'Each category has a colour and a score weight from \u22121 to +2, and the app explains how the daily score is worked out. The weekly view compares hours per category with the same days last week, shows an hour-by-hour heatmap, and writes plain-language observations. Daily and weekly goals can be set as "at least" or "at most".',
      },
      {
        title: 'Private data you can still take with you',
        desc: 'Because everything lives in local storage, the app offers JSON backup and restore and CSV export, so your history isn\u2019t stuck in one browser. You can also choose light, dark or system theme and a heading typeface.',
      },
    ],
    stack: [
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Service Worker',
      'Web App Manifest (PWA)',
      'localStorage',
      'Notifications API',
      'History API',
      'Node.js build script',
      'Vercel',
    ],
  },
]

export const clientProjects = projects.filter((p) => p.category === 'client')
export const personalProjects = projects.filter((p) => p.category === 'personal')
