<template>
  <section id="writing" class="section alt">
    <div class="container">
      <div class="section-head reveal">
        <h2 class="section-title">Writing</h2>
        <p class="section-lead">Technical articles I've published.</p>
      </div>

      <ul class="article-list">
        <li v-for="art in published" :key="art.id" class="reveal">
          <a :href="art.url" target="_blank" rel="noopener noreferrer" class="article">
            <p class="art-meta">
              <span class="art-platform">
                <span class="pf-glyph" v-html="PLATFORMS[art.platform]?.icon" aria-hidden="true"></span>
                {{ art.platform }}
              </span>
              <span>{{ art.date }}</span>
              <span v-if="art.readTime">{{ art.readTime }}</span>
            </p>
            <div class="art-main">
              <h3 class="art-title">{{ art.title }}</h3>
              <p class="art-summary">{{ art.summary }}</p>
            </div>
            <span class="art-cta">
              Read article
              <svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true">
                <path d="M5 11L11 5M11 5H6M11 5v5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { articles, PLATFORMS } from '../data/articles'

const published = articles.filter((a) => !a.upcoming && a.url)
</script>

<style scoped>
.article-list {
  list-style: none;
  border-top: 1px solid var(--line);
}

.article {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  padding: 32px 0;
  border-bottom: 1px solid var(--line);
  text-decoration: none;
  color: inherit;
}

.art-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 14px;
  font-size: 14px;
  color: var(--text-2);
}

.art-platform {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--text);
}

.pf-glyph :deep(svg) {
  width: 15px;
  height: 15px;
}

.art-title {
  font-size: clamp(1.25rem, 2vw, 1.5rem);
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.25;
  margin-bottom: 10px;
  transition: color 0.2s ease;
}

.article:hover .art-title {
  color: var(--accent);
}

.art-summary {
  font-size: 16px;
  line-height: 1.6;
  color: var(--text-2);
  max-width: 64ch;
}

.art-cta {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 15px;
  color: var(--accent);
}

@media (min-width: 860px) {
  .article {
    grid-template-columns: 0.75fr 1.25fr;
    column-gap: 48px;
    padding: 40px 0;
  }

  .art-meta {
    flex-direction: column;
    align-items: flex-start;
    grid-row: span 2;
  }

  .art-cta {
    grid-column: 2;
  }
}
</style>
