<template>
  <section id="education" class="section alt">
    <div class="container">
      <div class="section-head edu-head reveal">
        <h2 class="section-title">Education and certification</h2>
        <SnapDots class="edu-dots" :target="listEl" :count="education.length" />
      </div>

      <ol ref="listEl" class="edu-list snap-track">
        <li
          v-for="(item, i) in education"
          :key="item.title"
          class="edu reveal"
          :style="{ '--d': `${i * 0.08}s` }"
        >
          <p class="edu-period">
            {{ item.period }}
            <span v-if="item.status === 'upcoming'" class="tag">Planned</span>
          </p>
          <h3 class="edu-title">{{ item.title }}</h3>
          <p class="edu-inst">{{ item.institution }}</p>
          <p class="edu-kind">{{ item.kind }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { education } from '../data/portfolio'
import SnapDots from './SnapDots.vue'

const listEl = ref(null)
</script>

<style scoped>
.edu-list {
  list-style: none;
}

.edu-dots {
  display: none;
}

.edu {
  display: flex;
  flex-direction: column;
  padding: 28px;
  border-radius: var(--radius-md);
  background: var(--surface);
  border: 1px solid var(--line-soft);
}

.edu-period {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  color: var(--text-2);
  font-variant-numeric: tabular-nums;
  margin-bottom: 40px;
}

.tag {
  font-size: 12px;
  font-weight: 500;
  color: var(--text);
  padding: 3px 9px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--line);
}

.edu-title {
  font-size: 21px;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.25;
  margin-bottom: 8px;
}

.edu-inst {
  font-size: 16px;
  color: var(--text-2);
  margin-bottom: 20px;
}

.edu-kind {
  margin-top: auto;
  font-size: 13px;
  color: var(--text-3);
}

/* Phones and tablets: swipe through the cards */
@media (max-width: 859px) {
  .edu-head {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
  }

  .edu-dots {
    display: flex;
    flex-shrink: 0;
    margin-bottom: 8px;
  }

  .edu {
    width: min(calc(100vw - 2 * var(--gutter) - 48px), 340px);
    padding: 22px;
    border-radius: 20px;
  }

  .edu-period {
    margin-bottom: 28px;
  }

  .edu-title {
    font-size: 19px;
  }
}

@media (min-width: 860px) {
  .edu-list {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    overflow: visible;
    margin: 0;
    padding: 0;
  }
}
</style>
