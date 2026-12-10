/**
 * Technical Articles & Engineering Publications Store
 * 
 * To add a new article:
 * 1. Add an object to the `articles` array below.
 * 2. Specify the title, platform ('Dev.to' | 'Medium' | 'Hashnode' | 'Substack' | 'LinkedIn' | 'Custom'),
 *    url (link to your live post), date, readTime, tags, and a short summary (2-3 sentences).
 * 3. While a post is still being written, set `upcoming: true` (url optional) to show it as "coming soon".
 */

export const PLATFORMS = {
  'Dev.to': {
    name: 'Dev.to',
    color: '#0a0a0a',
    accent: '#3b82f6',
    icon: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M7.42 10.05c-.18-.16-.46-.23-.84-.23H6l.02 2.44.04 2.45.56-.02c.41 0 .63-.07.83-.26.24-.24.26-.36.26-2.2 0-1.91-.02-1.96-.29-2.18zM0 4.94v14.12h24V4.94H0zM8.56 15.3c-.44.58-1.06.77-2.53.77H4.71V8.53h1.4c1.67 0 2.16.18 2.6.9.27.43.29.6.32 2.57.05 2.23-.02 2.73-.47 3.3zm5.09-5.47h-2.47v1.77h1.52v1.28l-.72.04-.75.03v1.77l1.22.03 1.2.04v1.28h-1.6c-1.53 0-1.6-.01-1.87-.3l-.3-.28v-3.16c0-3.02.01-3.18.25-3.48.23-.31.25-.31 1.88-.31h1.64v1.3zm4.68 5.45c-.17.43-.64.79-1 .79-.18 0-.45-.15-.67-.39-.32-.32-.45-.63-.82-2.08l-.9-3.39-.45-1.67h.76c.4 0 .75.02.75.05 0 .06 1.16 4.54 1.26 4.83.04.15.32-.7.73-2.3l.66-2.52.74-.04c.4-.02.73 0 .73.04 0 .14-1.67 6.38-1.8 6.68z"/></svg>`
  },
  'Medium': {
    name: 'Medium',
    color: '#00ab6c',
    accent: '#10b981',
    icon: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/></svg>`
  },
  'Hashnode': {
    name: 'Hashnode',
    color: '#2962ff',
    accent: '#3b82f6',
    icon: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M22.351 8.019l-6.37-6.37a5.163 5.163 0 00-7.302 0L2.308 8.02a5.163 5.163 0 000 7.301l6.371 6.37a5.163 5.163 0 007.302 0l6.37-6.37a5.164 5.164 0 000-7.302zm-10.35 6.64a2.658 2.658 0 110-5.317 2.658 2.658 0 010 5.317z"/></svg>`
  },
  'Substack': {
    name: 'Substack',
    color: '#ff6719',
    accent: '#f97316',
    icon: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z"/></svg>`
  },
  'LinkedIn': {
    name: 'LinkedIn',
    color: '#0077b5',
    accent: '#0284c7',
    icon: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`
  }
}

export const articles = [
  {
    id: 'terminal-cli-shell',
    title: "The Terminal, the CLI, and the Shell - What's the Difference?",
    platform: 'Dev.to',
    url: 'https://dev.to/krisshedrach/the-terminal-the-cli-and-the-shell-whats-the-difference-5am',
    date: 'Dec 2026',
    readTime: '8 min read',
    tags: ['CLI', 'Terminal', 'Shell', 'PowerShell', 'Beginners'],
    summary:
      'Three terms developers often treat as one: the terminal is the window, the shell reads your commands, and a CLI is a text-based way to use a program. With PowerShell examples, it also covers interactive sessions like Python and SSH, how PATH lets the shell find programs, and what Get-Command shows about the commands you run.',
  },
  {
    id: 'android-social-video-downloader',
    title: 'Building an Android Social-Media-Video-Downloader App Was Much Harder Than I Expected',
    platform: 'Dev.to',
    url: 'https://dev.to/krisshedrach/building-an-android-social-media-video-downloader-app-was-much-harder-than-i-expected-13a0',
    date: 'Sep 2026',
    readTime: '7 min read',
    tags: ['Android', 'Kotlin', 'Python', 'yt-dlp', 'FFmpeg', 'Open Source'],
    summary:
      'How I built grab, an open-source Android app for saving social media videos, and the backend problems behind it: getting past YouTube bot checks, merging separate audio and video streams into phone-friendly files, and keeping it all running on a 512MB server.',
  }
]
