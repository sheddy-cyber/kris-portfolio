<template>
  <section id="services" class="section alt">
    <div class="container">
      <div class="section-head reveal">
        <h2 class="section-title">Services</h2>
        <p class="section-lead">
          What I can build for you. If your project is not listed here, ask anyway.
        </p>
      </div>

      <ul class="service-list">
        <li v-for="svc in services" :key="svc.id" class="service reveal">
          <h3 class="svc-title">{{ svc.title }}</h3>
          <div class="svc-body">
            <p class="svc-summary">{{ svc.summary }}</p>
            <ul class="svc-points">
              <li v-for="pt in svc.points" :key="pt">{{ pt }}</li>
            </ul>
            <button type="button" class="text-link" @click="openContact(svc.optionValue)">
              Ask about this
              <svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true">
                <path d="M6 3.5L10.5 8 6 12.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { services } from '../data/portfolio'
import { openContact } from '../composables/useContact'
</script>

<style scoped>
.service-list {
  list-style: none;
  border-top: 1px solid var(--line);
}

.service {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  padding: 32px 0;
  border-bottom: 1px solid var(--line);
}

.svc-title {
  font-size: 24px;
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.2;
}

.svc-summary {
  font-size: 17px;
  line-height: 1.55;
  color: var(--text-2);
  max-width: 60ch;
  margin-bottom: 16px;
}

.svc-points {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}

.svc-points li {
  font-size: 14px;
  padding: 6px 12px;
  border-radius: var(--radius-pill);
  background: var(--surface);
  border: 1px solid var(--line-soft);
}

@media (min-width: 860px) {
  .service {
    grid-template-columns: 0.75fr 1.25fr;
    gap: 48px;
    padding: 40px 0;
  }
}
</style>
