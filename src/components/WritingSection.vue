<template>
  <section id="writing" class="writing-section">
    <div class="container">
      <div class="writing-head reveal">
        <p class="eyebrow">Writing</p>
        <h2 class="section-title">Notes from the build.</h2>
        <p class="section-lead writing-lead">
          Behind-the-scenes stories about real problems I ran into and how I worked through them.
        </p>
      </div>

      <div class="articles-list">
        <article
          v-for="art in articles"
          :key="art.id"
          class="article-feature reveal"
        >
          <div class="art-meta">
            <span class="art-platform">
              <span class="pf-glyph" v-html="getPlatformIcon(art.platform)" aria-hidden="true"></span>
              <span>{{ art.platform }}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>{{ art.date }}</span>
            <span aria-hidden="true">·</span>
            <span>{{ art.readTime }}</span>
          </div>

          <h3 class="art-title">
            <a :href="art.url" target="_blank" rel="noopener noreferrer">
              {{ art.title }}
            </a>
          </h3>

          <p class="art-summary">{{ art.summary }}</p>

          <ul v-if="art.takeaways?.length" class="art-takeaways">
            <li v-for="point in art.takeaways" :key="point">{{ point }}</li>
          </ul>

          <div class="art-footer">
            <div class="art-icons" aria-label="Technologies covered">
              <TechIcon
                v-for="iconKey in getArticleIcons(art.tags)"
                :key="iconKey"
                :iconKey="iconKey"
                size="sm"
              />
            </div>

            <a
              :href="art.url"
              target="_blank"
              rel="noopener noreferrer"
              class="art-read-btn"
            >
              <span>Read on {{ art.platform }}</span>
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
                <path d="M5 11L11 5M11 5H6M11 5v5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { articles, PLATFORMS } from '../data/articles'
import { resolveTechIconKey } from '../data/techIcons'
import TechIcon from './TechIcon.vue'

function getPlatformIcon(platform) {
  return PLATFORMS[platform]?.icon || ''
}

function getArticleIcons(tags = []) {
  const keys = []
  tags.forEach((tag) => {
    const key = resolveTechIconKey(tag)
    if (key && !keys.includes(key)) {
      keys.push(key)
    }
  })
  return keys
}
</script>

<style scoped>
.writing-section {
  background: var(--bg-stone);
  color: var(--ink-primary);
  padding: 96px 0 112px;
}

.writing-head {
  max-width: 620px;
  margin-bottom: 44px;
}

.writing-head .eyebrow {
  color: var(--blue);
  margin-bottom: 10px;
}

.writing-head .section-title {
  margin-bottom: 14px;
}

.writing-lead {
  color: var(--ink-secondary);
}

.articles-list {
  display: grid;
  gap: 24px;
}

.article-feature {
  background: var(--bg-white);
  border: 1px solid var(--hairline-light);
  border-radius: var(--radius-lg);
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.art-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--ink-secondary);
}

.art-platform {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  color: var(--ink-primary);
}

.pf-glyph {
  display: inline-flex;
  align-items: center;
}

.art-title {
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif;
  font-size: clamp(1.375rem, 2.5vw, 1.875rem);
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.18;
}

.art-title a {
  text-decoration: none;
  transition: color 0.18s ease;
}

.art-title a:hover {
  color: var(--blue);
}

.art-summary {
  font-size: 16px;
  line-height: 1.65;
  color: var(--ink-secondary);
  max-width: 72ch;
}

.art-takeaways {
  list-style: none;
  display: grid;
  gap: 10px;
  background: var(--bg-stone);
  border-radius: 16px;
  padding: 20px 22px;
}

.art-takeaways li {
  position: relative;
  padding-left: 16px;
  font-size: 14px;
  line-height: 1.55;
  color: var(--ink-primary);
}

.art-takeaways li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 8px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--blue);
}

.art-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--hairline-light);
}

.art-icons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.art-read-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  text-decoration: none;
  background: var(--ink-primary);
  color: #ffffff;
  font-size: 14px;
  font-weight: 500;
  padding: 11px 20px;
  border-radius: var(--radius-pill);
  transition: background-color 0.18s ease, transform 0.18s ease;
}

.art-read-btn:hover {
  background: var(--blue);
  transform: translateY(-1px);
}

@media (min-width: 768px) {
  .article-feature {
    padding: 40px;
  }
}

@media (max-width: 640px) {
  .writing-section {
    padding: 72px 0 84px;
  }
}
</style>
