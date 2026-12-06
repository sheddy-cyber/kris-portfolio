<template>
  <section id="education" class="section alt">
    <div class="container">
      <div class="section-head reveal">
        <h2 class="section-title">Education and certification</h2>
      </div>

      <ol class="edu-list">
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
import { education } from '../data/portfolio'
</script>

<style scoped>
.edu-list {
  list-style: none;
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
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

@media (min-width: 860px) {
  .edu-list {
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
  }
}
</style>
