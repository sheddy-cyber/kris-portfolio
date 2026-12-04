export const services = [
  {
    id: 'websites',
    title: 'Websites & Web Apps',
    summary:
      'Clean, fast websites and custom web tools built to look sharp on phones, tablets, and laptops while making it easy for visitors to understand your work.',
    points: [
      'Company, nonprofit, and community websites',
      'Interactive web apps and member dashboards',
      'Search-friendly pages that load quickly on mobile data',
    ],
    optionValue: 'Websites & Web Apps',
  },
  {
    id: 'mobile',
    title: 'Mobile Apps',
    summary:
      'iPhone and Android apps designed for everyday reliability, smooth scrolling, and saving work even when the internet connection drops.',
    points: [
      'iOS and Android apps from a single shared codebase',
      'Offline-first tools for shops and field teams',
      'Receipts, notifications, and fingerprint sign-in',
    ],
    optionValue: 'Mobile Apps',
  },
  {
    id: 'systems',
    title: 'Payments, Accounts & Data',
    summary:
      'The behind-the-scenes setup that keeps your product dependable: customer sign-ins, online donations or checkout, automated emails, and tidy databases.',
    points: [
      'Paystack payments and webhook confirmation',
      'Automatic welcome, receipt, and alert emails',
      'Protected user accounts and organized databases',
    ],
    optionValue: 'Payments, Accounts & Data',
  },
  {
    id: 'upgrades',
    title: 'Website Reviews & Upgrades',
    summary:
      'Already have a website that feels slow, outdated, or broken on mobile? I review what is slowing it down, fix rough edges, and bring it up to standard.',
    points: [
      'Full review of speed, mobile layout, and usability',
      'Updates for custom sites, Shopify, WordPress, or Webflow',
      'Fresh design updates without losing what works',
    ],
    optionValue: 'Website Reviews & Upgrades',
  },
]

export const experience = [
  {
    period: 'Jul 2025 — Present',
    organization: 'PYTHRON',
    role: 'Founder & App Developer',
    desc: 'Building independent products that solve practical problems across retail, education, media, and daily productivity, from an offline bookkeeping app for shop owners to an online coding classroom and Android utilities.',
    icons: ['react', 'nextjs', 'react-native', 'nodejs', 'python', 'postgresql', 'typescript'],
  },
  {
    period: 'Mar 2026 — Jun 2026',
    organization: 'RUGAN',
    role: 'Full-Stack Web Developer',
    desc: 'Turned designer Figma files into the live RUGAN website and built everything behind the scenes, including a story blog, automated email confirmations, and Paystack donation tracking.',
    icons: ['react', 'tailwind', 'nodejs', 'paystack', 'cloudinary', 'figma'],
  },
  {
    period: '2024 — 2025',
    organization: 'CEDEC International Schools',
    role: 'Computer Science Teacher',
    desc: 'Taught programming, databases, networking, and everyday computing skills. Built practical lesson guides and mentored students on real projects.',
    icons: ['python', 'javascript', 'html5', 'css3', 'postgresql'],
  },
  {
    period: '2018 — 2020',
    organization: 'Modem Computer Technology',
    role: 'Graphic Designer',
    desc: 'Created brand identities, flyers, brochures, presentations, and print-ready layouts, building the visual eye and layout discipline I still bring to software today.',
    icons: ['figma'],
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
  'nodejs',
  'python',
  'kotlin',
  'postgresql',
  'supabase',
  'mongodb',
  'paystack',
  'figma',
]

export const contactInfo = {
  email: 'christophershedrach61@gmail.com',
  github: 'https://github.com/sheddy-cyber',
  githubHandle: 'github.com/sheddy-cyber',
  linkedin: 'https://linkedin.com/in/krisshedrach',
  linkedinHandle: 'linkedin.com/in/krisshedrach',
  twitter: 'https://twitter.com/krisshedrach',
  twitterHandle: '@krisshedrach',
  cvUrl: '/Idike Shedrach - Full Stack Dev.pdf',
  cvName: 'Idike Shedrach - Full Stack Dev.pdf',
  location: 'Lagos, Nigeria',
  timezone: 'West Africa Time (UTC+1)',
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_uhkcyme',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_3y9dw18',
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'pnw-i82JKms0pbXu4',
  },
}
