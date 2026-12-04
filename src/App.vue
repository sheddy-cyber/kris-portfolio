<template>
  <div class="site-shell">
    <NavBar />

    <main ref="mainRef">
      <HeroSection />
      <WorksSection @select-project="selectedProject = $event" />
      <ServicesSection @inquire="selectedService = $event" />
      <AboutSection />
      <WritingSection />
      <ContactSection :initialService="selectedService" />
    </main>

    <CaseStudyModal
      :project="selectedProject"
      @close="selectedProject = null"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import WorksSection from './components/WorksSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import AboutSection from './components/AboutSection.vue'
import WritingSection from './components/WritingSection.vue'
import ContactSection from './components/ContactSection.vue'
import CaseStudyModal from './components/CaseStudyModal.vue'

const mainRef = ref(null)
const selectedProject = ref(null)
const selectedService = ref('')

let intersectionObserver = null
let mutationObserver = null
let scrollRaf = null

function revealAboveOrInView() {
  const vh = window.innerHeight || 900
  document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
    const rect = el.getBoundingClientRect()
    if (rect.top <= vh + 140) {
      el.classList.add('is-visible')
      intersectionObserver?.unobserve(el)
    } else {
      intersectionObserver?.observe(el)
    }
  })
}

function onScrollCheck() {
  if (scrollRaf) return
  scrollRaf = requestAnimationFrame(() => {
    scrollRaf = null
    revealAboveOrInView()
  })
}

onMounted(() => {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced || typeof IntersectionObserver === 'undefined') {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'))
    return
  }

  intersectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          intersectionObserver?.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.01, rootMargin: '120px 0px 120px 0px' }
  )

  revealAboveOrInView()
  window.addEventListener('scroll', onScrollCheck, { passive: true })

  if (mainRef.value && typeof MutationObserver !== 'undefined') {
    mutationObserver = new MutationObserver(() => {
      revealAboveOrInView()
    })
    mutationObserver.observe(mainRef.value, { childList: true, subtree: true })
  }
})

onUnmounted(() => {
  intersectionObserver?.disconnect()
  mutationObserver?.disconnect()
  window.removeEventListener('scroll', onScrollCheck)
  if (scrollRaf) cancelAnimationFrame(scrollRaf)
})
</script>

<style scoped>
.site-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
