<template>
  <section id="top" ref="heroRef" class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="hero-kicker fade" style="--d: 0.05s">Kris Shedrach, Lagos</p>
        <h1 class="hero-title fade" style="--d: 0.12s">Web and mobile developer.</h1>
        <p class="hero-lead fade" style="--d: 0.22s">
          I build websites and web apps for businesses and organisations of every kind,
          and I make my own apps for shop owners, students and everyday use.
          I also teach web design at IFIXDIGITAL Academy.
        </p>
        <div class="hero-actions fade" style="--d: 0.32s">
          <a href="#work" class="btn btn-primary">View my work</a>
          <button type="button" class="btn btn-outline" @click="openContact()">Get in touch</button>
          <a :href="contactInfo.cvUrl" :download="contactInfo.cvName" target="_blank" class="text-link">
            Download CV
            <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
              <path d="M8 2.5v8m0 0L4.8 7.3M8 10.5l3.2-3.2M3 13.5h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      <figure class="hero-portrait fade" style="--d: 0.2s">
        <div class="portrait-frame">
          <div class="portrait-svg" role="img" aria-label="Illustrated portrait of Kris Shedrach" v-html="portraitSvg"></div>
        </div>
      </figure>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { scroll } from 'motion'
import portraitSvg from '../assets/kris-portrait.svg?raw'
import { contactInfo } from '../data/portfolio'
import { openContact } from '../composables/useContact'

const heroRef = ref(null)
let stop = null

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  stop = scroll((p) => heroRef.value?.style.setProperty('--p', p.toFixed(4)), {
    target: heroRef.value,
    offset: ['start start', 'end start'],
  })
})

onUnmounted(() => stop?.())
</script>

<style scoped>
.hero {
  --p: 0;
  padding: calc(var(--nav-h) + 72px) 0 96px;
  border-bottom: 1px solid var(--line-soft);
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;
  align-items: center;
}

.fade {
  animation: fadeUp 0.9s var(--ease-out) both;
  animation-delay: var(--d, 0s);
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
}

.hero-kicker {
  font-size: 17px;
  font-weight: 500;
  color: var(--text-2);
  margin-bottom: 12px;
}

.hero-title {
  font-family: var(--font-display);
  font-size: clamp(2.75rem, 6.4vw, 5.25rem);
  font-weight: 600;
  letter-spacing: -0.045em;
  line-height: 1;
  margin-bottom: 24px;
  max-width: 11ch;
}

.hero-lead {
  font-size: clamp(1.0625rem, 1.5vw, 1.25rem);
  line-height: 1.55;
  color: var(--text-2);
  max-width: 44ch;
  margin-bottom: 32px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 16px;
}

.hero-portrait {
  width: 100%;
  max-width: 440px;
  margin-inline: auto;
}

.portrait-frame {
  aspect-ratio: 4 / 5;
  border-radius: var(--radius-lg);
  background: var(--bg-alt);
  overflow: hidden;
  display: flex;
  align-items: flex-end;
}

.portrait-svg {
  width: 100%;
  transform: translateY(calc(6% + var(--p) * 8%)) scale(1.04);
  transform-origin: 50% 100%;
}

.portrait-svg :deep(svg) {
  width: 100%;
  height: auto;
}

.portrait-svg :deep(.tone-0) { fill: var(--tone-0); }
.portrait-svg :deep(.tone-1) { fill: var(--tone-1); }
.portrait-svg :deep(.tone-2) { fill: var(--tone-2); }
.portrait-svg :deep(.tone-3) { fill: var(--tone-3); }
.portrait-svg :deep(.tone-4) { fill: var(--tone-4); }
.portrait-svg :deep(.tone-5) { fill: var(--tone-5); }

@media (min-width: 900px) {
  .hero {
    padding: calc(var(--nav-h) + 96px) 0 112px;
  }

  .hero-grid {
    grid-template-columns: 1.3fr 0.7fr;
    gap: 64px;
  }
}

@media (max-width: 640px) {
  .hero {
    padding: calc(var(--nav-h) + 40px) 0 72px;
  }

  .hero-portrait {
    max-width: 300px;
  }
}
</style>
