<template>
  <header class="site-nav" :class="{ 'is-dark': isDarkSurface, 'menu-open': mobileMenuOpen }">
    <div class="nav-inner container">
      <a href="#top" class="brand" @click="closeMenu">
        <span class="brand-dot" aria-hidden="true"></span>
        <span>Kris Shedrach</span>
      </a>

      <nav class="nav-links" aria-label="Primary navigation">
        <a href="#work">Work</a>
        <a href="#services">Services</a>
        <a href="#about">About</a>
        <a href="#writing">Writing</a>
        <a href="#contact">Contact</a>
      </nav>

      <div class="nav-actions">
        <a href="#contact" class="nav-cta">Let's talk</a>
        <button
          class="menu-toggle"
          type="button"
          :aria-expanded="mobileMenuOpen"
          aria-label="Toggle navigation menu"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <span class="bar" :class="{ top: true, open: mobileMenuOpen }"></span>
          <span class="bar" :class="{ bottom: true, open: mobileMenuOpen }"></span>
        </button>
      </div>
    </div>

    <Transition name="sheet">
      <div v-if="mobileMenuOpen" class="mobile-drawer">
        <div class="container drawer-links">
          <a href="#work" @click="closeMenu">Work</a>
          <a href="#services" @click="closeMenu">Services</a>
          <a href="#about" @click="closeMenu">About</a>
          <a href="#writing" @click="closeMenu">Writing</a>
          <a href="#contact" @click="closeMenu">Contact</a>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isDarkSurface = ref(true)
const mobileMenuOpen = ref(false)

function closeMenu() {
  mobileMenuOpen.value = false
}

function updateSurface() {
  const darkSections = document.querySelectorAll('[data-nav-surface="dark"]')
  const probeY = 28
  let overDark = false
  darkSections.forEach((el) => {
    const rect = el.getBoundingClientRect()
    if (rect.top <= probeY && rect.bottom > probeY) {
      overDark = true
    }
  })
  isDarkSurface.value = overDark
}

onMounted(() => {
  updateSurface()
  window.addEventListener('scroll', updateSurface, { passive: true })
  window.addEventListener('resize', updateSurface, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateSurface)
  window.removeEventListener('resize', updateSurface)
})
</script>

<style scoped>
.site-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: var(--nav-h);
  background: rgba(255, 255, 255, 0.78);
  backdrop-filter: saturate(180%) blur(20px);
  -webkit-backdrop-filter: saturate(180%) blur(20px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  color: var(--ink-primary);
  transition: background-color 0.28s ease, color 0.28s ease, border-color 0.28s ease;
}

.site-nav.is-dark {
  background: rgba(0, 0, 0, 0.72);
  border-bottom-color: rgba(255, 255, 255, 0.1);
  color: var(--ink-on-dark);
}

.nav-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  text-decoration: none;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.02em;
  white-space: nowrap;
}

.brand-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--blue);
  transition: background-color 0.28s ease;
}

.is-dark .brand-dot {
  background: var(--blue-dark);
}

.nav-links {
  display: none;
  align-items: center;
  gap: 28px;
}

.nav-links a {
  text-decoration: none;
  font-size: 13px;
  font-weight: 400;
  letter-spacing: -0.01em;
  opacity: 0.78;
  transition: opacity 0.18s ease;
}

.nav-links a:hover {
  opacity: 1;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.nav-cta {
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: -0.01em;
  padding: 7px 15px;
  border-radius: var(--radius-pill);
  background: var(--blue);
  color: #ffffff;
  transition: background-color 0.18s ease, transform 0.18s ease;
  white-space: nowrap;
}

.nav-cta:hover {
  background: var(--blue-hover);
}

.menu-toggle {
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 36px;
  height: 36px;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
}

.bar {
  width: 18px;
  height: 1.5px;
  background: currentColor;
  border-radius: 2px;
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.bar.top.open {
  transform: translateY(3.25px) rotate(45deg);
}

.bar.bottom.open {
  transform: translateY(-3.25px) rotate(-45deg);
}

.mobile-drawer {
  position: absolute;
  top: var(--nav-h);
  left: 0;
  right: 0;
  background: #ffffff;
  border-bottom: 1px solid var(--hairline-light);
  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.12);
  padding: 16px 0 28px;
}

.is-dark .mobile-drawer {
  background: #000000;
  border-bottom-color: var(--hairline-dark);
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.65);
}

.drawer-links {
  display: flex;
  flex-direction: column;
}

.drawer-links a {
  text-decoration: none;
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.025em;
  padding: 12px 0;
  border-bottom: 1px solid var(--hairline-light);
}

.is-dark .drawer-links a {
  border-bottom-color: var(--hairline-dark);
}

.drawer-links a:last-child {
  border-bottom: none;
}

.sheet-enter-active,
.sheet-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.sheet-enter-from,
.sheet-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (min-width: 768px) {
  .nav-links {
    display: flex;
  }
  .menu-toggle {
    display: none;
  }
}
</style>
