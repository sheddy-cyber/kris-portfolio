<template>
  <header class="site-nav" :class="{ scrolled: scrolled || menuOpen, hidden: hidden && !menuOpen }">
    <div class="nav-inner container">
      <a href="#top" class="brand" @click="menuOpen = false">Kris Shedrach</a>

      <nav class="nav-links" aria-label="Primary">
        <a
          v-for="link in links"
          :key="link.id"
          :href="`#${link.id}`"
          :class="{ active: activeId === link.id }"
          :aria-current="activeId === link.id ? 'true' : undefined"
        >{{ link.label }}</a>
      </nav>

      <div class="nav-actions">
        <button
          type="button"
          class="icon-btn"
          :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
          :title="theme === 'dark' ? 'Light mode' : 'Dark mode'"
          @click="toggleTheme"
        >
          <svg v-if="theme === 'dark'" viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="4.5" stroke="currentColor" stroke-width="1.7" />
            <path d="M12 2v2.5M12 19.5V22M22 12h-2.5M4.5 12H2M19.07 4.93l-1.77 1.77M6.7 17.3l-1.77 1.77M19.07 19.07l-1.77-1.77M6.7 6.7L4.93 4.93" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
          </svg>
          <svg v-else viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true">
            <path d="M20.5 14.2A8.5 8.5 0 019.8 3.5a8.5 8.5 0 1010.7 10.7z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" />
          </svg>
        </button>

        <a
          :href="contactInfo.github"
          target="_blank"
          rel="noopener noreferrer"
          class="icon-btn nav-github"
          aria-label="GitHub profile"
          title="GitHub"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
        </a>

        <button
          class="icon-btn menu-toggle"
          type="button"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          aria-label="Menu"
          @click="menuOpen = !menuOpen"
        >
          <span class="bar" :class="{ open: menuOpen }"></span>
          <span class="bar" :class="{ open: menuOpen }"></span>
        </button>
      </div>
    </div>

    <Transition name="drawer">
      <nav v-if="menuOpen" id="mobile-menu" class="mobile-menu" aria-label="Mobile" data-lenis-prevent>
        <div class="container menu-inner">
          <ol class="menu-links">
            <li v-for="(link, i) in links" :key="link.id" :style="{ '--i': i }">
              <a :href="`#${link.id}`" :class="{ active: activeId === link.id }" @click="menuOpen = false">
                <span class="menu-num">0{{ i + 1 }}</span>{{ link.label }}
              </a>
            </li>
          </ol>

          <div class="menu-foot">
            <button type="button" class="btn btn-primary menu-cta" @click="startContact">Get in touch</button>
            <div class="menu-row">
              <a :href="contactInfo.github" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a :href="contactInfo.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a :href="contactInfo.cvUrl" :download="contactInfo.cvName" target="_blank">Download CV</a>
            </div>
          </div>
        </div>
      </nav>
    </Transition>
  </header>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { useTheme } from '../composables/useTheme'
import { openContact } from '../composables/useContact'
import { lockScroll } from '../composables/useLenis'
import { contactInfo } from '../data/portfolio'

const { theme, toggleTheme } = useTheme()

const links = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'writing', label: 'Writing' },
  { id: 'contact', label: 'Contact' },
]

const scrolled = ref(false)
const hidden = ref(false)
const menuOpen = ref(false)
const activeId = ref('')

let lastY = 0

function onScroll() {
  const y = window.scrollY
  scrolled.value = y > 8

  // Slide away when scrolling down, come back as soon as the visitor scrolls up
  const delta = y - lastY
  if (y < 120) hidden.value = false
  else if (delta > 6) hidden.value = true
  else if (delta < -6) hidden.value = false
  if (Math.abs(delta) > 6 || y < 120) lastY = y

  const probe = window.innerHeight * 0.4
  let current = ''
  for (const link of links) {
    const el = document.getElementById(link.id)
    if (el && el.getBoundingClientRect().top <= probe) current = link.id
  }
  activeId.value = current
}

function startContact() {
  menuOpen.value = false
  openContact()
}

function onKey(e) {
  if (e.key === 'Escape') menuOpen.value = false
}

// The menu covers the page, so the page behind it should not scroll
watch(menuOpen, (open) => lockScroll(open))

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
})
</script>

<style scoped>
.site-nav {
  position: fixed;
  inset: 0 0 auto;
  z-index: 100;
  height: var(--nav-h);
  border-bottom: 1px solid transparent;
  transition: background-color 0.3s ease, border-color 0.3s ease, transform 0.4s var(--ease-out);
}

.site-nav.hidden {
  transform: translateY(-100%);
}

/* Keyboard users tabbing into the nav always see it */
.site-nav.hidden:focus-within {
  transform: none;
}

.site-nav.scrolled {
  background: var(--nav-bg);
  backdrop-filter: saturate(180%) blur(20px);
  -webkit-backdrop-filter: saturate(180%) blur(20px);
  border-bottom-color: var(--line-soft);
}

.nav-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.brand {
  font-family: var(--font-sign);
  font-size: 32px;
  line-height: 1;
  letter-spacing: 0;
  text-decoration: none;
  white-space: nowrap;
  padding-top: 6px;
}

.nav-links {
  display: none;
  gap: 32px;
}

.nav-links a {
  font-size: 14px;
  color: var(--text-2);
  text-decoration: none;
  transition: color 0.2s ease;
}

.nav-links a:hover,
.nav-links a.active {
  color: var(--text);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}

.icon-btn {
  width: 38px;
  height: 38px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: var(--text);
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.icon-btn:hover {
  background: var(--surface-2);
}

.menu-toggle {
  flex-direction: column;
  gap: 6px;
}

.bar {
  width: 17px;
  height: 1.5px;
  background: currentColor;
  transition: transform 0.3s var(--ease-out);
}

.bar:first-child.open {
  transform: translateY(3.75px) rotate(45deg);
}

.bar:last-child.open {
  transform: translateY(-3.75px) rotate(-45deg);
}

.mobile-menu {
  position: absolute;
  top: var(--nav-h);
  left: 0;
  right: 0;
  height: calc(100dvh - var(--nav-h));
  background: var(--bg);
  overflow-y: auto;
}

.menu-inner {
  min-height: 100%;
  display: flex;
  flex-direction: column;
  padding-top: 16px;
  padding-bottom: max(24px, env(safe-area-inset-bottom));
}

.menu-links {
  list-style: none;
}

.menu-links li {
  animation: menuIn 0.5s var(--ease-out) both;
  animation-delay: calc(0.04s + var(--i) * 0.045s);
}

.menu-links a {
  display: flex;
  align-items: baseline;
  gap: 14px;
  padding: 14px 0;
  font-size: 34px;
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.1;
  text-decoration: none;
  border-bottom: 1px solid var(--line-soft);
}

.menu-links a.active {
  color: var(--accent);
}

.menu-num {
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0;
  color: var(--text-3);
  font-variant-numeric: tabular-nums;
}

.menu-foot {
  margin-top: auto;
  padding-top: 32px;
  animation: menuIn 0.5s var(--ease-out) 0.28s both;
}

.menu-cta {
  width: 100%;
  height: 52px;
  font-size: 16px;
}

.menu-row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 18px;
}

.menu-row a {
  font-size: 15px;
  color: var(--text-2);
  text-decoration: none;
  padding: 8px 0;
}

@keyframes menuIn {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
}

.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.25s ease;
}

.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}

@media (max-width: 819px) {
  .nav-github {
    display: none;
  }

  .icon-btn {
    width: 42px;
    height: 42px;
  }

  .nav-actions {
    gap: 0;
    margin-right: -8px;
  }
}

@media (max-width: 639px) {
  .brand {
    font-size: 28px;
  }
}

@media (min-width: 820px) {
  .nav-links {
    display: flex;
  }

  .menu-toggle {
    display: none;
  }
}
</style>
