<template>
  <div class="site-shell">
    <NavBar />

    <main ref="mainRef">
      <HeroSection />
      <WorksSection @select-project="selectedProject = $event" />
      <ServicesSection />
      <AboutSection />
      <EducationSection />
      <SideSection />
      <WritingSection />
      <ContactSection />
    </main>

    <CaseStudyModal :project="selectedProject" @close="selectedProject = null" />
    <ContactModal />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import WorksSection from './components/WorksSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import AboutSection from './components/AboutSection.vue'
import EducationSection from './components/EducationSection.vue'
import SideSection from './components/SideSection.vue'
import WritingSection from './components/WritingSection.vue'
import ContactSection from './components/ContactSection.vue'
import CaseStudyModal from './components/CaseStudyModal.vue'
import ContactModal from './components/ContactModal.vue'
import { initLenis, destroyLenis } from './composables/useLenis'

const mainRef = ref(null)
const selectedProject = ref(null)

let io = null
let mo = null

// Revealed elements get a data attribute, not a class: Vue rewrites the class
// list whenever a component's class binding changes (an accordion opening),
// which would wipe out a class added here and hide the element again.
function observeReveals() {
  document.querySelectorAll('.reveal:not([data-revealed]):not([data-observed])').forEach((el) => {
    el.setAttribute('data-observed', '')
    io.observe(el)
  })
}

onMounted(() => {
  initLenis()

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced || typeof IntersectionObserver === 'undefined') {
    document.querySelectorAll('.reveal').forEach((el) => el.setAttribute('data-revealed', ''))
    return
  }

  io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-revealed', '')
          io.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
  )

  observeReveals()

  // Re-scan when sections re-render (e.g. project filter changes)
  mo = new MutationObserver(observeReveals)
  mo.observe(mainRef.value, { childList: true, subtree: true })
})

onUnmounted(() => {
  io?.disconnect()
  mo?.disconnect()
  destroyLenis()
})
</script>

<style scoped>
.site-shell {
  min-height: 100vh;
}

</style>
