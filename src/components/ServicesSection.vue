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
        <li
          v-for="(svc, i) in services"
          :key="svc.id"
          class="service reveal"
          :class="{ open: !isPhone || openIdx === i }"
        >
          <h3 class="svc-title">
            <!-- Phones: each service opens and closes like a native list row -->
            <button
              v-if="isPhone"
              type="button"
              class="svc-toggle"
              :aria-expanded="openIdx === i"
              :aria-controls="`svc-${svc.id}`"
              @click="openIdx = openIdx === i ? -1 : i"
            >
              <span class="svc-num">0{{ i + 1 }}</span>
              <span class="svc-name">{{ svc.title }}</span>
              <span class="svc-plus" aria-hidden="true"></span>
            </button>
            <template v-else>{{ svc.title }}</template>
          </h3>
          <div v-show="!isPhone || openIdx === i" :id="`svc-${svc.id}`" class="svc-body">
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
import { ref } from 'vue'
import { services } from '../data/portfolio'
import { openContact } from '../composables/useContact'
import { useMedia } from '../composables/useMedia'

const isPhone = useMedia()
const openIdx = ref(0)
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

/* Phones: collapsible rows */
@media (max-width: 859px) {
  .service {
    gap: 0;
    padding: 0;
  }

  .svc-title {
    font-size: 19px;
    letter-spacing: -0.02em;
  }

  .svc-toggle {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 20px 0;
    border: none;
    background: none;
    color: inherit;
    font: inherit;
    letter-spacing: inherit;
    text-align: left;
    cursor: pointer;
  }

  .svc-num {
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0;
    color: var(--text-3);
    font-variant-numeric: tabular-nums;
  }

  .svc-name {
    flex: 1;
  }

  .svc-plus {
    position: relative;
    width: 28px;
    height: 28px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--surface);
    border: 1px solid var(--line-soft);
  }

  .svc-plus::before,
  .svc-plus::after {
    content: '';
    position: absolute;
    inset: 50% auto auto 50%;
    width: 11px;
    height: 1.6px;
    margin: -0.8px 0 0 -5.5px;
    border-radius: 1px;
    background: currentColor;
    transition: transform 0.35s var(--ease-out);
  }

  .svc-plus::after {
    transform: rotate(90deg);
  }

  .service.open .svc-plus::after {
    transform: rotate(0deg);
  }

  .svc-body {
    padding: 0 0 24px 33px;
    animation: svcOpen 0.4s var(--ease-out);
  }

  .svc-summary {
    font-size: 16px;
  }

  .svc-points li {
    font-size: 13px;
  }

  @keyframes svcOpen {
    from {
      opacity: 0;
      transform: translateY(-6px);
    }
  }
}

@media (min-width: 860px) {
  .service {
    grid-template-columns: 0.75fr 1.25fr;
    gap: 48px;
    padding: 40px 0;
  }
}
</style>
