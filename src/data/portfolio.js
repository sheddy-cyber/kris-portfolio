export const services = [
  {
    id: 'websites',
    title: 'Websites and web apps',
    summary:
      'Websites for businesses and organisations of every kind, plus custom web tools when a plain website is not enough. Built to load quickly on mobile data and to be easy to read on any screen.',
    points: ['Organisation and business websites', 'Member portals and booking tools', 'SEO basics set up from day one'],
    optionValue: 'Websites & Web Apps',
  },
  {
    id: 'dashboards',
    title: 'Admin dashboards and CMS',
    summary:
      'A private admin area where your team can publish posts, upload media, manage users and see donations or orders come in, without asking a developer every time.',
    points: ['Blog, news and media publishing', 'User roles and secure sign-in', 'Tables, filters, charts and CSV export'],
    optionValue: 'Admin Dashboards & CMS',
  },
  {
    id: 'mobile',
    title: 'Mobile apps',
    summary:
      'Android and iPhone apps from one codebase. I have built offline-first apps that keep working when the network drops and sync once it comes back.',
    points: ['React Native and Expo', 'Offline storage and background sync', 'Push notifications, receipts and biometric lock'],
    optionValue: 'Mobile Apps',
  },
  {
    id: 'systems',
    title: 'Payments, APIs and databases',
    summary:
      'The server side of your product: accounts, Paystack payments confirmed by webhook, automatic emails and a database that is organised and backed up.',
    points: ['Node.js and Express APIs', 'Paystack checkout and donations', 'PostgreSQL, Supabase and MongoDB'],
    optionValue: 'Payments, APIs & Databases',
  },
  {
    id: 'design',
    title: 'UI design and prototypes',
    summary:
      'I worked as a graphic designer before I wrote code. I can design your screens in Figma first, so you can click through a prototype and give feedback before anything is built.',
    points: ['Wireframes and full screen designs', 'Clickable Figma prototypes', 'Small reusable component kits'],
    optionValue: 'UI Design & Prototyping',
  },
  {
    id: 'upgrades',
    title: 'Website reviews and fixes',
    summary:
      'If your current site is slow, looks broken on phones or is hard to update, I will review it, tell you what is wrong in plain language and fix it.',
    points: ['Speed and mobile layout review', 'WordPress, Shopify, Webflow or custom code', 'Redesigns that keep your existing content'],
    optionValue: 'Website Reviews & Upgrades',
  },
]

export const experience = [
  {
    period: '2026 – Present',
    organization: 'IFIXDIGITAL Academy',
    role: 'Web Design Tutor',
    desc: 'I teach beginners how to build for the web: HTML, CSS and JavaScript, then React, Node.js and SQL. Students finish the course with sites they built themselves.',
    icons: ['html5', 'css3', 'javascript', 'react', 'nodejs', 'sql'],
  },
  {
    period: 'Jul 2025 – Present',
    organization: 'PYTHRON',
    role: 'Founder and App Developer',
    desc: 'My own studio for products I design and build myself, including an offline bookkeeping app for shop owners, an in-browser coding classroom and an Android video downloader.',
    icons: ['react', 'nextjs', 'react-native', 'nodejs', 'python', 'postgresql', 'typescript'],
  },
  {
    period: 'Mar 2026 – Jun 2026',
    organization: 'RUGAN',
    role: 'Full-Stack Web Developer',
    desc: 'Built the RUGAN website from the designer\'s Figma files, plus the backend: a story blog, confirmation emails, and Paystack donations with tracking.',
    icons: ['react', 'tailwind', 'nodejs', 'paystack', 'cloudinary', 'figma'],
  },
  {
    period: '2024 – 2025',
    organization: 'CEDEC International Schools',
    role: 'Computer Science Teacher',
    desc: 'Taught programming with Scratch, Python and JavaScript, along with databases, networking and general computer skills. Wrote lesson guides and helped students build small projects of their own.',
    icons: ['scratch', 'python', 'javascript', 'html5', 'css3', 'postgresql'],
  },
  {
    period: '2018 – 2020',
    organization: 'Modem Computer Technology',
    role: 'Graphic Designer',
    desc: 'Designed logos, banners, flyers, brochures, presentations and print layouts for clients in CorelDRAW, Photoshop and PowerPoint. It is where I learned spacing, type and hierarchy.',
    icons: ['coreldraw', 'photoshop', 'powerpoint'],
  },
]

export const testimonials = [
  {
    quote:
      'Shedrach played a pivotal role in the successful development of our website, bringing a rare combination of technical expertise, strategic thinking, and execution excellence to the project. As a social impact organization, we required a platform that was not only visually engaging but also robust, secure, and capable of supporting our long-term goals. Shedrach delivered on all fronts.',
    author: 'Cynthia Ugwu',
    role: 'Co-founder & COO, RUGAN',
    initials: 'CU',
  },
  {
    quote:
      'Shedrach built our official business website from the ground up, clearly showcasing our computer training programs, accessory sales, and repair services. He is hardworking, easy to communicate with, and delivered a clean, fast website that our customers find very easy to use. I highly recommend him to anyone looking for a reliable web developer.',
    author: 'Chidiebere Success',
    role: 'Manager, Modem Computer Technology',
    initials: 'CS',
  },
]

export const coreTools = [
  'react',
  'nextjs',
  'vue',
  'react-native',
  'expo',
  'typescript',
  'javascript',
  'tailwind',
  'motion',
  'nodejs',
  'express',
  'python',
  'django',
  'drf',
  'kotlin',
  'postgresql',
  'supabase',
  'mongodb',
  'paystack',
  'figma',
]

export const education = [
  {
    kind: 'Degree',
    title: 'B.Sc. Computer and Robotics Education',
    institution: 'University of Nigeria, Nsukka (UNN)',
    period: '2020 – 2024',
    status: 'completed',
  },
  {
    kind: 'Certification',
    title: 'Aptech Certified Web Developer',
    institution: 'Full-Stack Web Development, Aptech, Ajah',
    period: '2025 – 2026',
    status: 'completed',
  },
  {
    kind: 'Certification',
    title: 'AI and Automation',
    institution: 'TS Academy',
    period: 'In view',
    status: 'upcoming',
  },
]

export const sideProject = {
  name: 'Chess Wager',
  summary:
    'Two players each put a stake into a Solidity escrow contract and play a game of chess in the browser. When the game ends, both players sign the result and the contract pays the winner. If someone stops playing, timeout rules decide. Moves are synced through Supabase so the board updates live and games can be replayed, but only the contract handles money.',
  githubUrl: 'https://github.com/sheddy-cyber/chess-wager',
  status: 'Work in progress, running on the Base Sepolia testnet',
  stack: ['solidity', 'base', 'typescript', 'react', 'vite', 'supabase'],
  details: [
    ['Contract', 'Solidity, deployed with Hardhat Ignition'],
    ['Results', 'Signed by both players (EIP-712)'],
    ['Frontend', 'React, wagmi, viem, chess.js'],
    ['Live moves', 'Supabase'],
  ],
}

export const contactInfo = {
  email: 'christophershedrach61@gmail.com',
  github: 'https://github.com/sheddy-cyber',
  githubHandle: 'github.com/sheddy-cyber',
  linkedin: 'https://linkedin.com/in/krisshedrach',
  linkedinHandle: 'linkedin.com/in/krisshedrach',
  twitter: 'https://twitter.com/krisshedrach',
  twitterHandle: '@krisshedrach',
  cvUrl: '/Kris Software Developer CV.pdf',
  cvName: 'Kris Software Developer CV.pdf',
  location: 'Lagos, Nigeria',
  timezone: 'West Africa Time (UTC+1)',
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_uhkcyme',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_3y9dw18',
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'pnw-i82JKms0pbXu4',
  },
}
