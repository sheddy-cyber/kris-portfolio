<template>
  <section id="top" ref="heroRef" class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <!-- Phones: a compact identity row stands in for the large portrait -->
        <div class="hero-id fade" style="--d: 0.05s">
          <span class="id-avatar" aria-hidden="true" v-html="portraitSvg"></span>
          <span class="id-text">
            <strong>Kris Shedrach</strong>
            <span>Lagos, Nigeria</span>
          </span>
        </div>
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
          <a :href="contactInfo.cvUrl" :download="contactInfo.cvName" target="_blank" class="text-link hero-cv">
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
import portraitRaw from '../assets/kris-portrait.svg?raw'
import { contactInfo } from '../data/portfolio'
import { openContact } from '../composables/useContact'

// The tone layers all end on the same outline, so the lighter ones peek out as a
// thin pale fringe (most visible on the dark theme). Tracing that outline once more
// on top, in the frame's own colour, cleans the edge.
const outline = portraitRaw.match(/class="tone-0" d="([^"]+)"/)?.[1]
const portraitSvg = outline
  ? portraitRaw.replace('</svg>', `<path class="portrait-edge" d="${outline}"/></svg>`)
  : portraitRaw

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

.portrait-svg :deep(.tone-0),
.id-avatar :deep(.tone-0) { fill: var(--tone-0); }
.portrait-svg :deep(.tone-1),
.id-avatar :deep(.tone-1) { fill: var(--tone-1); }
.portrait-svg :deep(.tone-2),
.id-avatar :deep(.tone-2) { fill: var(--tone-2); }
.portrait-svg :deep(.tone-3),
.id-avatar :deep(.tone-3) { fill: var(--tone-3); }
.portrait-svg :deep(.tone-4),
.id-avatar :deep(.tone-4) { fill: var(--tone-4); }
.portrait-svg :deep(.tone-5),
.id-avatar :deep(.tone-5) { fill: var(--tone-5); }

.portrait-svg :deep(.portrait-edge),
.id-avatar :deep(.portrait-edge) {
  fill: none;
  stroke: var(--bg-alt);
  stroke-width: 7;
  stroke-linejoin: round;
}

.hero-id {
  display: none;
  align-items: center;
  gap: 12px;
  margin-bottom: 28px;
}

.id-avatar {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  overflow: hidden;
  background: var(--bg-alt);
  flex-shrink: 0;
}

.id-avatar :deep(svg) {
  width: 100%;
  height: 100%;
  transform: scale(1.5) translateY(14%);
}

.id-text {
  display: flex;
  flex-direction: column;
  line-height: 1.3;
}

.id-text strong {
  font-size: 16px;
  font-weight: 600;
}

.id-text span {
  font-size: 14px;
  color: var(--text-2);
}

@media (min-width: 900px) {
  .hero {
    padding: calc(var(--nav-h) + 96px) 0 112px;
  }

  .hero-grid {
    grid-template-columns: 1.3fr 0.7fr;
    gap: 64px;
  }
}

/* Phones and small tablets: one screen, no tall portrait */
@media (max-width: 899px) {
  .hero {
    padding: calc(var(--nav-h) + 32px) 0 56px;
  }

  .hero-id {
    display: flex;
  }

  .hero-kicker,
  .hero-portrait {
    display: none;
  }

  .hero-title {
    font-size: clamp(2.75rem, 12.5vw, 4.5rem);
    margin-bottom: 18px;
  }

  .hero-lead {
    margin-bottom: 28px;
  }

  .hero-actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    max-width: 460px;
  }

  .hero-actions .btn {
    height: 50px;
    padding: 0 12px;
    font-size: 16px;
  }

  .hero-cv {
    grid-column: 1 / -1;
    justify-self: start;
    margin-top: 6px;
    padding: 6px 0;
  }
}
</style>
