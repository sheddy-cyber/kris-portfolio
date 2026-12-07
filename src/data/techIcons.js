/**
 * Crisp inline SVG icons for languages, frameworks, databases, and tools.
 * Kept self-contained so icons never fail to load offline or across networks.
 */

export const TECH_ICONS = {
  motion: {
    label: 'Motion (Framer Motion)',
    bg: '#fffbe0',
    bgDark: 'rgba(255, 244, 43, 0.16)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <path d="M3 18.5L9.2 5.5h3.4L6.4 18.5H3z" fill="#e6c800"/>
      <path d="M10.4 18.5L16.6 5.5H20l-6.2 13h-3.4z" fill="#e6c800"/>
      <circle cx="19.2" cy="16.3" r="2.2" fill="#e6c800"/>
    </svg>`,
  },
  solidity: {
    label: 'Solidity',
    bg: '#f2f2f5',
    bgDark: 'rgba(255, 255, 255, 0.12)',
    invertOnDark: true,
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <path d="M15.6 2.5L12 9H4.8l3.6-6.5h7.2z" fill="#363636" fill-opacity=".45"/>
      <path d="M12 9h7.2l-3.6-6.5H8.4L12 9z" fill="#363636" fill-opacity=".6"/>
      <path d="M8.4 21.5L12 15h7.2l-3.6 6.5H8.4z" fill="#363636" fill-opacity=".45"/>
      <path d="M12 15H4.8l3.6 6.5h7.2L12 15z" fill="#363636" fill-opacity=".6"/>
      <path d="M8.4 2.5L4.8 9 8.4 15.5 12 9 8.4 2.5zM15.6 8.5L12 15l3.6 6.5 3.6-6.5-3.6-6.5z" fill="#363636" fill-opacity=".8"/>
    </svg>`,
  },
  base: {
    label: 'Base (L2)',
    bg: '#eef3ff',
    bgDark: 'rgba(0, 82, 255, 0.2)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9.5" fill="#0052ff"/>
      <rect x="2" y="11.05" width="10.5" height="1.9" fill="#ffffff"/>
    </svg>`,
  },
  react: {
    label: 'React',
    bg: '#eff9ff',
    bgDark: 'rgba(97, 218, 251, 0.14)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="2.1" fill="#087ea4"/>
      <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="#087ea4" stroke-width="1.35"/>
      <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(60 12 12)" stroke="#087ea4" stroke-width="1.35"/>
      <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(120 12 12)" stroke="#087ea4" stroke-width="1.35"/>
    </svg>`,
  },
  'react-native': {
    label: 'React Native',
    bg: '#eff9ff',
    bgDark: 'rgba(97, 218, 251, 0.14)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="2.1" fill="#087ea4"/>
      <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="#087ea4" stroke-width="1.35"/>
      <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(60 12 12)" stroke="#087ea4" stroke-width="1.35"/>
      <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(120 12 12)" stroke="#087ea4" stroke-width="1.35"/>
    </svg>`,
  },
  nextjs: {
    label: 'Next.js',
    invertOnDark: true,
    bg: '#f2f2f5',
    bgDark: 'rgba(255, 255, 255, 0.12)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9.5" fill="#1d1d1f"/>
      <path d="M9 15.8V8.4l7.6 9.5M15 8.4v4.6" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
  vue: {
    label: 'Vue.js',
    bg: '#eefbf3',
    bgDark: 'rgba(66, 184, 131, 0.16)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <path d="M3 5h4.2L12 13.4 16.8 5H21L12 20.5 3 5z" fill="#41b883"/>
      <path d="M7.2 5H10l2 3.5L14 5h2.8L12 13.4 7.2 5z" fill="#34495e"/>
    </svg>`,
  },
  typescript: {
    label: 'TypeScript',
    bg: '#eef5ff',
    bgDark: 'rgba(49, 120, 198, 0.2)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#3178c6"/>
      <path d="M6.8 11.5h5.2M9.4 11.5v6.2" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M17.2 12.6c-.4-.5-1.1-.8-1.9-.8-1.1 0-1.9.6-1.9 1.5 0 2 3.9 1.2 3.9 3.1 0 1-.9 1.6-2.1 1.6-1 0-1.8-.4-2.3-1" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`,
  },
  javascript: {
    label: 'JavaScript',
    bg: '#fef9e7',
    bgDark: 'rgba(247, 223, 30, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#f7df1e"/>
      <path d="M11 11.2v4.6c0 1.3-.7 2-1.9 2-.7 0-1.3-.3-1.7-.8M17.5 12.2c-.4-.5-1-.8-1.7-.8-1 0-1.7.5-1.7 1.3 0 1.8 3.6 1.1 3.6 3 0 1-.8 1.6-2 1.6-.9 0-1.7-.4-2.1-1" stroke="#1d1d1f" stroke-width="1.65" stroke-linecap="round"/>
    </svg>`,
  },
  tailwind: {
    label: 'Tailwind CSS',
    bg: '#ecfeff',
    bgDark: 'rgba(6, 182, 212, 0.16)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-.13 1.87-.63 2.6-1.5.58-.69 1.24-1.08 2-.98.66.09 1.07.56 1.52 1.07C13.86 9.42 14.7 10.35 16.5 10.35c2.67 0 4.33-1.33 5-4-1 .13-1.87.63-2.6 1.5-.58.69-1.24 1.08-2 .98-.66-.09-1.07-.56-1.52-1.07C14.64 6.93 13.8 6 12 6zM7.5 13.65c-2.67 0-4.33 1.33-5 4 1-.13 1.87-.63 2.6-1.5.58-.69 1.24-1.08 2-.98.66.09 1.07.56 1.52 1.07.74.83 1.58 1.76 3.38 1.76 2.67 0 4.33-1.33 5-4-1 .13-1.87.63-2.6 1.5-.58.69-1.24 1.08-2 .98-.66-.09-1.07-.56-1.52-1.07-.74-.83-1.58-1.76-3.38-1.76z" fill="#06b6d4"/>
    </svg>`,
  },
  html5: {
    label: 'HTML5',
    bg: '#fff2ec',
    bgDark: 'rgba(227, 79, 38, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <path d="M4 3h16l-1.5 15.8L12 21l-6.5-2.2L4 3z" fill="#e34f26"/>
      <path d="M12 4.5v14.9l5.2-1.8L18.4 4.5H12z" fill="#ef652a"/>
      <path d="M7.5 7.5h9l-.3 2.2H9.9l.2 2.2h5.8l-.5 5.1-3.4 1-3.4-1-.2-2.4h2.2l.1 1 1.3.4 1.3-.4.2-1.8H7.8l-.3-6.3z" fill="#ffffff"/>
    </svg>`,
  },
  css3: {
    label: 'CSS3',
    bg: '#edf4ff',
    bgDark: 'rgba(21, 114, 182, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <path d="M4 3h16l-1.5 15.8L12 21l-6.5-2.2L4 3z" fill="#1572b6"/>
      <path d="M12 4.5v14.9l5.2-1.8L18.4 4.5H12z" fill="#33a9dc"/>
      <path d="M7.5 7.5h9l-.2 2.2h-6l.1 2h5.7l-.5 5.3-3.6 1-3.6-1-.2-2.3h2.1l.1 1 1.6.4 1.6-.4.2-2H8l-.2-2.2h6l.1-1.9H7.5z" fill="#ffffff"/>
    </svg>`,
  },
  nodejs: {
    label: 'Node.js',
    bg: '#eff9ef',
    bgDark: 'rgba(95, 160, 78, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <path d="M12 2.5l8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5L12 2.5z" fill="#5fa04e"/>
      <path d="M9.6 15.2V9.3l4.8 5.9V9.3" stroke="#ffffff" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
  express: {
    label: 'Express',
    invertOnDark: true,
    bg: '#f2f2f5',
    bgDark: 'rgba(255, 255, 255, 0.12)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#1d1d1f"/>
      <path d="M6.2 12.3h5.4a2.7 2.7 0 1 0-.75 2.05" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M13.6 9.7l4.3 5.4M17.9 9.7l-4.3 5.4" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`,
  },
  python: {
    label: 'Python',
    bg: '#eff5fc',
    bgDark: 'rgba(55, 118, 171, 0.2)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <path d="M11.9 3C8.5 3 8.8 4.5 8.8 4.5v2.2h3.2v.7H6.8S4.2 7.1 4.2 10.6c0 3.5 2.2 3.4 2.2 3.4h1.3v-1.7s-.1-2.2 2.2-2.2h3.7s2.1 0 2.1-2.1V5.1S16 3 11.9 3zm-1.8 1.2a.7.7 0 110 1.4.7.7 0 010-1.4z" fill="#3776ab"/>
      <path d="M12.1 21c3.4 0 3.1-1.5 3.1-1.5v-2.2H12v-.7h5.2s2.6.3 2.6-3.2c0-3.5-2.2-3.4-2.2-3.4h-1.3v1.7s.1 2.2-2.2 2.2h-3.7s-2.1 0-2.1 2.1v2.9S8 21 12.1 21zm1.8-1.2a.7.7 0 110-1.4.7.7 0 010 1.4z" fill="#ffd43b"/>
    </svg>`,
  },
  flask: {
    label: 'Flask',
    invertOnDark: true,
    bg: '#f3f3f6',
    bgDark: 'rgba(255, 255, 255, 0.14)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <path d="M9.5 4h5M10.5 4v5.2L6 17.5A2 2 0 007.8 20h8.4a2 2 0 001.8-2.5l-4.5-8.3V4" stroke="#1d1d1f" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M7.6 15h8.8" stroke="#0071e3" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`,
  },
  kotlin: {
    label: 'Kotlin',
    bg: '#f5f0ff',
    bgDark: 'rgba(127, 82, 255, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <defs>
        <linearGradient id="ktGrad" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#e44857"/>
          <stop offset="50%" stop-color="#c711e1"/>
          <stop offset="100%" stop-color="#7f52ff"/>
        </linearGradient>
      </defs>
      <path d="M3.5 3.5h17l-8.5 8.5 8.5 8.5h-17v-17z" fill="url(#ktGrad)"/>
    </svg>`,
  },
  android: {
    label: 'Android',
    bg: '#ecfdf3',
    bgDark: 'rgba(61, 220, 132, 0.16)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <path d="M5.5 16.5a6.5 6.5 0 0113 0H5.5z" fill="#3ddc84"/>
      <path d="M8.5 8.3l-1.4-2.3M15.5 8.3l1.4-2.3" stroke="#3ddc84" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="9.6" cy="13.2" r="1" fill="#ffffff"/>
      <circle cx="14.4" cy="13.2" r="1" fill="#ffffff"/>
    </svg>`,
  },
  expo: {
    label: 'Expo',
    invertOnDark: true,
    bg: '#f2f2f5',
    bgDark: 'rgba(255, 255, 255, 0.14)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <path d="M4.2 18.2c.6.8 1.5.5 2-.3l5-8.2c.4-.6 1.2-.6 1.6 0l5 8.2c.5.8 1.4 1.1 2 .3.6-.7.2-1.7-.3-2.6l-5.7-9.6c-.7-1.1-1.2-1.5-1.8-1.5s-1.1.4-1.8 1.5L4.5 15.6c-.5.9-.9 1.9-.3 2.6z" fill="#1d1d1f"/>
    </svg>`,
  },
  django: {
    label: 'Django',
    bg: '#ebf5ef',
    bgDark: 'rgba(68, 183, 139, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#092e20"/>
      <rect x="10.1" y="5.2" width="1.8" height="12.3" rx=".4" fill="#ffffff"/>
      <ellipse cx="8" cy="13.6" rx="2.9" ry="3.4" stroke="#ffffff" stroke-width="1.7"/>
      <rect x="13.9" y="5.2" width="1.8" height="1.8" rx=".4" fill="#ffffff"/>
      <path d="M14.8 8.6v7.6c0 1.9-.8 2.9-2.6 3.3" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,
  },
  drf: {
    label: 'Django REST Framework',
    bg: '#fbeeee',
    bgDark: 'rgba(220, 60, 60, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#a30000"/>
      <path d="M9.6 6.8c-1.6 0-2.1.6-2.1 1.9v1.6c0 .9-.5 1.5-1.4 1.7.9.2 1.4.8 1.4 1.7v1.6c0 1.3.5 1.9 2.1 1.9M14.4 6.8c1.6 0 2.1.6 2.1 1.9v1.6c0 .9.5 1.5 1.4 1.7-.9.2-1.4.8-1.4 1.7v1.6c0 1.3-.5 1.9-2.1 1.9" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="12" cy="12" r="1.2" fill="#ffffff"/>
    </svg>`,
  },
  postgresql: {
    label: 'PostgreSQL',
    bg: '#eef4ff',
    bgDark: 'rgba(65, 105, 225, 0.2)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <ellipse cx="12" cy="7" rx="7" ry="3" fill="#336791"/>
      <path d="M5 7v5c0 1.66 3.13 3 7 3s7-1.34 7-3V7" stroke="#336791" stroke-width="1.6" fill="#4f83ad" fill-opacity="0.25"/>
      <path d="M5 12v5c0 1.66 3.13 3 7 3s7-1.34 7-3v-5" stroke="#336791" stroke-width="1.6"/>
    </svg>`,
  },
  supabase: {
    label: 'Supabase',
    bg: '#ecfdf5',
    bgDark: 'rgba(62, 207, 142, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <path d="M13.2 20.6c-.5.7-1.6.3-1.6-.6v-6.7h6.9c1.2 0 1.9 1.4 1.1 2.3l-6.4 5z" fill="#3ecf8e"/>
      <path d="M10.8 3.4c.5-.7 1.6-.3 1.6.6v6.7H5.5c-1.2 0-1.9-1.4-1.1-2.3l6.4-5z" fill="#249361"/>
    </svg>`,
  },
  prisma: {
    label: 'Prisma',
    invertOnDark: true,
    bg: '#f0f4f8',
    bgDark: 'rgba(90, 103, 216, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <path d="M12.2 3.2L4.8 15.8l4.7 4.9 9.7-3.4-7-14.1z" stroke="#0c344b" stroke-width="1.65" stroke-linejoin="round" fill="rgba(12,52,75,0.08)"/>
      <path d="M12.2 3.2L9.5 20.7" stroke="#0c344b" stroke-width="1.5"/>
    </svg>`,
  },
  mongodb: {
    label: 'MongoDB',
    bg: '#eefbf1',
    bgDark: 'rgba(71, 162, 72, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <path d="M12 3s4.8 4.4 4.8 10.2c0 3.7-2.2 5.9-4.2 6.8l-.6 1.5-.6-1.5c-2-.9-4.2-3.1-4.2-6.8C7.2 7.4 12 3 12 3z" fill="#47a248"/>
      <path d="M12 5.5v14.2" stroke="#ffffff" stroke-width="1.1" stroke-linecap="round"/>
    </svg>`,
  },
  vite: {
    label: 'Vite',
    bg: '#f3f1ff',
    bgDark: 'rgba(100, 108, 255, 0.2)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <path d="M20.5 5.4L12.4 20c-.2.4-.7.4-.9 0L3.5 5.4c-.3-.5.2-1 .7-.9L12 6l7.8-1.5c.5-.1 1 .4.7.9z" fill="#646cff"/>
      <path d="M15.2 3.6L9.7 13l2.6-.5-.7 4.4 5-6.6-2.8.5 1.4-7.2z" fill="#ffd62e"/>
    </svg>`,
  },
  ffmpeg: {
    label: 'FFmpeg',
    bg: '#eefaf0',
    bgDark: 'rgba(0, 120, 8, 0.2)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <path d="M4.5 5.5h5l-5 5h6l-6 6h7l7-7h-6l6-6H4.5z" stroke="#007808" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
  paystack: {
    label: 'Paystack',
    bg: '#ecfbff',
    bgDark: 'rgba(0, 195, 247, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <rect x="4" y="5" width="16" height="2.4" rx="1.2" fill="#00c3f7"/>
      <rect x="4" y="9.4" width="16" height="2.4" rx="1.2" fill="#00c3f7"/>
      <rect x="4" y="13.8" width="11" height="2.4" rx="1.2" fill="#00c3f7"/>
      <rect x="4" y="18.2" width="7" height="2.4" rx="1.2" fill="#011b33"/>
    </svg>`,
  },
  cloudinary: {
    label: 'Cloudinary',
    bg: '#eef3ff',
    bgDark: 'rgba(52, 72, 197, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <path d="M7 17.5h10.2a3.8 3.8 0 00.5-7.55A5.2 5.2 0 007.4 8.7 4 4 0 007 17.5z" fill="#3448c5"/>
      <path d="M12 15v-4.2m0 0l-1.8 1.8M12 10.8l1.8 1.8" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
  brevo: {
    label: 'Brevo',
    bg: '#eefbf4',
    bgDark: 'rgba(11, 153, 110, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" fill="#0b996e"/>
      <path d="M9.5 7.5h3.2a2.2 2.2 0 010 4.4H9.5V7.5zm0 4.4h3.7a2.4 2.4 0 010 4.8H9.5v-4.8z" stroke="#ffffff" stroke-width="1.5" stroke-linejoin="round"/>
    </svg>`,
  },
  nodemailer: {
    label: 'Email / SMTP',
    bg: '#eefcf4',
    bgDark: 'rgba(15, 157, 88, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" stroke="#0f9d58" stroke-width="1.65"/>
      <path d="M4.5 7l7.5 5.5L19.5 7" stroke="#0f9d58" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
  netlify: {
    label: 'Netlify',
    bg: '#eafcfb',
    bgDark: 'rgba(0, 199, 183, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <path d="M12 3.2l8.8 8.8-8.8 8.8L3.2 12 12 3.2z" fill="#00c7b7"/>
      <path d="M8.5 12h7M12 8.5v7" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`,
  },
  whatsapp: {
    label: 'WhatsApp',
    bg: '#ebfdf1',
    bgDark: 'rgba(37, 211, 102, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <path d="M12 3.5a8.4 8.4 0 00-7.2 12.7L3.8 20.2l4.1-1A8.4 8.4 0 1012 3.5z" fill="#25d366"/>
      <path d="M9.6 8.8c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.2.2 2 3.1 4.9 4.2 2.4.9 2.9.7 3.4.7.5-.1 1.7-.7 1.9-1.3.2-.7.2-1.2.1-1.3-.1-.1-.3-.2-.7-.4l-1.7-.8c-.2-.1-.4-.1-.6.2-.2.3-.7.8-.8 1-.2.2-.3.2-.6 0-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.4.1-.6l.5-.6c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.7-1.6z" fill="#ffffff"/>
    </svg>`,
  },
  google: {
    label: 'Google Sign-In',
    bg: '#f4f6fa',
    bgDark: 'rgba(66, 133, 244, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <path d="M20.6 12.2c0-.6-.1-1.2-.2-1.8H12v3.5h4.8a4.1 4.1 0 01-1.8 2.7v2.2h2.9c1.7-1.6 2.7-3.9 2.7-6.6z" fill="#4285f4"/>
      <path d="M12 21c2.4 0 4.5-.8 6-2.2l-2.9-2.2c-.8.5-1.9.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8H3.9V16A9 9 0 0012 21z" fill="#34a853"/>
      <path d="M6.9 13.7a5.4 5.4 0 010-3.4V8H3.9a9 9 0 000 8l3-2.3z" fill="#fbbc05"/>
      <path d="M12 6.5c1.3 0 2.5.5 3.4 1.3l2.6-2.6A9 9 0 003.9 8l3 2.3c.7-2.2 2.7-3.8 5.1-3.8z" fill="#ea4335"/>
    </svg>`,
  },
  pwa: {
    label: 'Offline App (PWA)',
    bg: '#f4f0ff',
    bgDark: 'rgba(90, 15, 200, 0.2)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <rect x="4" y="4" width="16" height="16" rx="4" fill="#5a0fc8"/>
      <path d="M13 6.8L8.8 13h3.3l-1.1 4.2 4.2-6.2h-3.3L13 6.8z" fill="#ffffff"/>
    </svg>`,
  },
  bash: {
    label: 'Shell Scripting',
    bg: '#f2f2f5',
    bgDark: 'rgba(255, 255, 255, 0.12)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <rect x="3" y="4.5" width="18" height="15" rx="3" fill="#293138"/>
      <path d="M7.5 9.5L10.5 12l-3 2.5M12.5 14.5h4" stroke="#4ade80" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
  figma: {
    label: 'Figma',
    bg: '#fff3f0',
    bgDark: 'rgba(242, 78, 30, 0.16)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <path d="M9 4.5a2.5 2.5 0 000 5h3v-5H9z" fill="#f24e1e"/>
      <path d="M12 4.5v5h3a2.5 2.5 0 000-5h-3z" fill="#ff7262"/>
      <path d="M9 9.5a2.5 2.5 0 000 5h3v-5H9z" fill="#a259ff"/>
      <circle cx="14.5" cy="12" r="2.5" fill="#1abcfe"/>
      <path d="M9 14.5a2.5 2.5 0 102.5 2.5v-2.5H9z" fill="#0acf83"/>
    </svg>`,
  },
  photoshop: {
    label: 'Photoshop',
    bg: '#eaf4fc',
    bgDark: 'rgba(49, 168, 255, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#001e36"/>
      <path d="M7 16.5V7.6h2.6a2.6 2.6 0 0 1 0 5.2H7" stroke="#31a8ff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M17.2 11.2c-.4-.5-1-.8-1.7-.8-.9 0-1.5.5-1.5 1.1 0 1.6 3.4 1 3.4 3.1 0 .8-.7 1.4-1.8 1.4-.8 0-1.5-.3-1.9-.9" stroke="#31a8ff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
  coreldraw: {
    label: 'CorelDRAW',
    bg: '#edf8ee',
    bgDark: 'rgba(68, 181, 73, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#2f9e44"/>
      <path d="M15.6 8.4a5 5 0 1 0 0 7.2" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M15.2 12l2.6-2.6 1.2 1.2-2.6 2.6-1.6.4.4-1.6z" fill="#ffffff"/>
    </svg>`,
  },
  powerpoint: {
    label: 'PowerPoint',
    bg: '#fcefea',
    bgDark: 'rgba(209, 71, 38, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#c43e1c"/>
      <path d="M9 17V7.5h3.4a3 3 0 0 1 0 6H9" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
  scratch: {
    label: 'Scratch',
    bg: '#fff6e5',
    bgDark: 'rgba(255, 171, 25, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <path d="M4 8.2c0-.9.7-1.6 1.6-1.6h2.6l1 1.2h3.2l1-1.2h5c.9 0 1.6.7 1.6 1.6v3.3c0 .9-.7 1.6-1.6 1.6h-5l-1 1.2H9.2l-1-1.2H5.6c-.9 0-1.6-.7-1.6-1.6V8.2z" fill="#ffab19"/>
      <path d="M4 14.4c0-.6.5-1.1 1.1-1.1h2.9l1 1.2h3.2l1-1.2h5.7c.6 0 1.1.5 1.1 1.1v2.8c0 .9-.7 1.6-1.6 1.6h-5l-1 1.2H9.2l-1-1.2H5.6c-.9 0-1.6-.7-1.6-1.6v-2.8z" fill="#855cd6"/>
    </svg>`,
  },
  sql: {
    label: 'SQL',
    bg: '#eef4ff',
    bgDark: 'rgba(65, 105, 225, 0.2)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <ellipse cx="12" cy="6.5" rx="6.5" ry="2.5" fill="#4169e1"/>
      <path d="M5.5 6.5v11c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5v-11" stroke="#4169e1" stroke-width="1.6"/>
      <path d="M5.5 10.2c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5M5.5 13.9c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5" stroke="#4169e1" stroke-width="1.4"/>
    </svg>`,
  },
  media: {
    label: 'Audio & Video Streaming',
    bg: '#fff0f3',
    bgDark: 'rgba(225, 29, 72, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" fill="#e11d48"/>
      <path d="M10.2 8.8l5.3 3.2-5.3 3.2V8.8z" fill="#ffffff"/>
    </svg>`,
  },
  canvas: {
    label: 'Interactive Canvas',
    bg: '#eef4ff',
    bgDark: 'rgba(0, 113, 227, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <rect x="3.5" y="4.5" width="17" height="15" rx="3" stroke="#0071e3" stroke-width="1.6"/>
      <path d="M6 14.5c2-4 4-4 6 0s4 4 6 0" stroke="#0071e3" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,
  },
  zustand: {
    label: 'Zustand',
    bg: '#f8f4ee',
    bgDark: 'rgba(180, 130, 80, 0.2)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <circle cx="8" cy="8" r="2.2" fill="#6d4c41"/>
      <circle cx="16" cy="8" r="2.2" fill="#6d4c41"/>
      <circle cx="12" cy="13" r="5.5" fill="#8d6e63"/>
      <circle cx="10.2" cy="12.2" r=".8" fill="#ffffff"/>
      <circle cx="13.8" cy="12.2" r=".8" fill="#ffffff"/>
      <ellipse cx="12" cy="14.5" rx="1.6" ry="1.1" fill="#d7ccc8"/>
    </svg>`,
  },
  monaco: {
    label: 'In-Browser Code Editor',
    bg: '#eef5ff',
    bgDark: 'rgba(0, 122, 204, 0.18)',
    svg: `<svg viewBox="0 0 24 24" fill="none">
      <rect x="3.5" y="4.5" width="17" height="15" rx="3" fill="#007acc"/>
      <path d="M9.5 9.5L6.8 12l2.7 2.5M14.5 9.5l2.7 2.5-2.7 2.5M12.8 8.8l-1.6 6.4" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
}

/**
 * Resolve a stack string (from existing case studies) to a known icon key if available.
 */
export function resolveTechIconKey(rawLabel) {
  const s = rawLabel.toLowerCase()
  if (s.includes('hook form') || s.includes('lucide') || s.includes('helmet')) return null
  if (s.includes('react native')) return 'react-native'
  if (s.includes('react')) return 'react'
  if (s.includes('next')) return 'nextjs'
  if (s.includes('vue')) return 'vue'
  if (s.includes('typescript')) return 'typescript'
  if (s.includes('vanilla js') || s.includes('javascript')) return 'javascript'
  if (s.includes('tailwind') || s.includes('nativewind')) return 'tailwind'
  if (s.includes('html5 canvas')) return 'canvas'
  if (s.includes('html')) return 'html5'
  if (s.includes('css')) return 'css3'
  if (s.includes('node.js')) return 'nodejs'
  if (s.includes('express')) return 'express'
  if (s.includes('django rest')) return 'drf'
  if (s.includes('django')) return 'django'
  if (s.includes('flask')) return 'flask'
  if (s.includes('python')) return 'python'
  if (s.includes('kotlin')) return 'kotlin'
  if (s.includes('android')) return 'android'
  if (s.includes('expo')) return 'expo'
  if (s.includes('supabase')) return 'supabase'
  if (s.includes('postgres')) return 'postgresql'
  if (s.includes('prisma')) return 'prisma'
  if (s.includes('mongo')) return 'mongodb'
  if (s.includes('vite')) return 'vite'
  if (s.includes('ffmpeg')) return 'ffmpeg'
  if (s.includes('paystack')) return 'paystack'
  if (s.includes('cloudinary')) return 'cloudinary'
  if (s.includes('brevo')) return 'brevo'
  if (s.includes('nodemailer')) return 'nodemailer'
  if (s.includes('netlify')) return 'netlify'
  if (s.includes('whatsapp')) return 'whatsapp'
  if (s.includes('google') && (s.includes('oauth') || s.includes('sign'))) return 'google'
  if (s.includes('pwa') || s.includes('service worker')) return 'pwa'
  if (s.includes('bash')) return 'bash'
  if (s.includes('figma')) return 'figma'
  if (s.includes('multimedia')) return 'media'
  if (s.includes('zustand')) return 'zustand'
  if (s.includes('monaco')) return 'monaco'
  if (s.includes('motion')) return 'motion'
  if (s.includes('solidity')) return 'solidity'
  return null
}
