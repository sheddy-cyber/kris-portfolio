<template>
  <section id="services" class="services-section">
    <div class="container">
      <div class="services-header reveal">
        <p class="eyebrow">Services</p>
        <h2 class="section-title">How I can help.</h2>
        <p class="section-lead services-lead">
          Whether you are starting from scratch or fixing a site that feels slow,
          I build things that are clear for your customers and easy for you to manage.
        </p>
      </div>

      <div class="services-grid">
        <article
          v-for="(svc, idx) in services"
          :key="svc.id"
          class="service-card reveal"
        >
          <div class="svc-top">
            <span class="svc-icon" aria-hidden="true" v-html="serviceIcons[idx]"></span>
            <span class="svc-index">0{{ idx + 1 }}</span>
          </div>

          <h3 class="svc-title">{{ svc.title }}</h3>
          <p class="svc-summary">{{ svc.summary }}</p>

          <ul class="svc-points">
            <li v-for="pt in svc.points" :key="pt">{{ pt }}</li>
          </ul>

          <a
            href="#contact"
            class="svc-link"
            @click="$emit('inquire', svc.optionValue)"
          >
            <span>Ask about this</span>
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
              <path d="M6 3.5L10.5 8 6 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { services } from '../data/portfolio'

defineEmits(['inquire'])

const serviceIcons = [
  `<svg viewBox="0 0 28 28" fill="none"><rect x="3" y="5" width="22" height="18" rx="3.5" stroke="currentColor" stroke-width="1.6"/><path d="M3 10.5h22" stroke="currentColor" stroke-width="1.6"/><circle cx="7" cy="7.8" r="0.9" fill="currentColor"/><circle cx="10" cy="7.8" r="0.9" fill="currentColor"/></svg>`,
  `<svg viewBox="0 0 28 28" fill="none"><rect x="7.5" y="2.5" width="13" height="23" rx="3" stroke="currentColor" stroke-width="1.6"/><path d="M12 5.5h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="14" cy="21.5" r="1" fill="currentColor"/></svg>`,
  `<svg viewBox="0 0 28 28" fill="none"><rect x="4" y="5" width="20" height="7" rx="2.5" stroke="currentColor" stroke-width="1.6"/><rect x="4" y="16" width="20" height="7" rx="2.5" stroke="currentColor" stroke-width="1.6"/><circle cx="8" cy="8.5" r="1" fill="currentColor"/><circle cx="8" cy="19.5" r="1" fill="currentColor"/></svg>`,
  `<svg viewBox="0 0 28 28" fill="none"><circle cx="13" cy="13" r="8" stroke="currentColor" stroke-width="1.6"/><path d="M19 19l5.5 5.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M10 13.2l2 2 4.2-4.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
]
</script>

<style scoped>
.services-section {
  background: var(--bg-stone);
  color: var(--ink-primary);
  padding: 96px 0 112px;
}

.services-header {
  max-width: 640px;
  margin-bottom: 52px;
}

.services-header .eyebrow {
  color: var(--blue);
  margin-bottom: 10px;
}

.services-header .section-title {
  margin-bottom: 16px;
}

.services-lead {
  color: var(--ink-secondary);
}

.services-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

.service-card {
  background: var(--bg-white);
  border: 1px solid var(--hairline-light);
  border-radius: var(--radius-lg);
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: transform 0.3s var(--ease-out), box-shadow 0.3s var(--ease-out);
}

.service-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-card);
}

.svc-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.svc-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--bg-stone);
  color: var(--ink-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 9px;
}

.svc-icon :deep(svg) {
  width: 100%;
  height: 100%;
}

.svc-index {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-tertiary);
}

.svc-title {
  font-size: 21px;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.2;
}

.svc-summary {
  font-size: 15px;
  line-height: 1.6;
  color: var(--ink-secondary);
}

.svc-points {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding-top: 12px;
  margin-top: auto;
  border-top: 1px solid var(--hairline-light);
}

.svc-points li {
  position: relative;
  padding-left: 16px;
  font-size: 14px;
  line-height: 1.45;
  color: var(--ink-primary);
}

.svc-points li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 7px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--blue);
}

.svc-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  color: var(--blue);
  margin-top: 6px;
  width: fit-content;
}

.svc-link svg {
  transition: transform 0.18s ease;
}

.svc-link:hover svg {
  transform: translateX(3px);
}

@media (min-width: 768px) {
  .services-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
  }

  .service-card {
    padding: 36px;
  }
}

@media (max-width: 640px) {
  .services-section {
    padding: 72px 0 84px;
  }
}
</style>
