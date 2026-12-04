<template>
  <section id="about" class="about-section">
    <div class="container">
      <!-- Intro + Experience -->
      <div class="about-grid">
        <div class="about-sticky reveal">
          <p class="eyebrow">About</p>
          <h2 class="section-title">Design sense meets everyday engineering.</h2>
          <p class="about-bio">
            I started out designing flyers and layouts before moving into teaching
            computer science and building websites and apps full time. That mix
            still shapes how I work today: keep the visuals calm, keep the flow
            obvious, and make sure the product works cleanly on real phones and
            everyday internet connections.
          </p>
          <div class="about-cta-row">
            <a
              :href="contactInfo.cvUrl"
              :download="contactInfo.cvName"
              target="_blank"
              class="cv-pill"
            >
              <span>Download Resume</span>
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
                <path d="M8 2.5v8m0 0L4.8 7.3M8 10.5l3.2-3.2M3 13.5h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        <div class="timeline-list">
          <article
            v-for="item in experience"
            :key="item.organization + item.period"
            class="timeline-row reveal"
          >
            <div class="tl-meta">
              <span class="tl-period">{{ item.period }}</span>
              <span class="tl-org">{{ item.organization }}</span>
            </div>
            <div class="tl-body">
              <h3 class="tl-role">{{ item.role }}</h3>
              <p class="tl-desc">{{ item.desc }}</p>
              <div class="tl-icons" aria-label="Technologies used">
                <TechIcon
                  v-for="icon in item.icons"
                  :key="icon"
                  :iconKey="icon"
                  size="sm"
                />
              </div>
            </div>
          </article>
        </div>
      </div>

      <!-- Tools Strip -->
      <div class="tools-block reveal">
        <div class="tools-head">
          <h3>Tools &amp; languages I reach for</h3>
          <p>The technologies behind the websites and mobile apps in my portfolio.</p>
        </div>
        <div class="tools-grid">
          <div v-for="tool in coreTools" :key="tool" class="tool-tile">
            <TechIcon :iconKey="tool" size="lg" showLabel />
          </div>
        </div>
      </div>

      <!-- Testimonials -->
      <div class="testimonials-block">
        <p class="eyebrow reveal">Kind words</p>
        <div class="testimonials-grid">
          <figure
            v-for="t in testimonials"
            :key="t.author"
            class="quote-card reveal"
          >
            <blockquote class="quote-text">“{{ t.quote }}”</blockquote>
            <figcaption class="quote-author">
              <span class="author-badge" aria-hidden="true">{{ t.initials }}</span>
              <div>
                <div class="author-name">{{ t.author }}</div>
                <div class="author-role">{{ t.role }}</div>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { contactInfo, coreTools, experience, testimonials } from '../data/portfolio'
import TechIcon from './TechIcon.vue'
</script>

<style scoped>
.about-section {
  background: var(--bg-white);
  color: var(--ink-primary);
  padding: 96px 0 112px;
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;
  padding-bottom: 84px;
  border-bottom: 1px solid var(--hairline-light);
}

.about-sticky .eyebrow {
  color: var(--blue);
  margin-bottom: 10px;
}

.about-sticky .section-title {
  margin-bottom: 18px;
}

.about-bio {
  font-size: 16px;
  line-height: 1.65;
  color: var(--ink-secondary);
  margin-bottom: 24px;
  max-width: 48ch;
}

.cv-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  background: var(--bg-stone);
  color: var(--ink-primary);
  font-size: 14px;
  font-weight: 500;
  padding: 11px 20px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--hairline-light);
  transition: background-color 0.18s ease, transform 0.18s ease;
}

.cv-pill:hover {
  background: #e9e9ee;
  transform: translateY(-1px);
}

.timeline-list {
  display: flex;
  flex-direction: column;
}

.timeline-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  padding: 26px 0;
  border-top: 1px solid var(--hairline-light);
}

.timeline-row:last-child {
  border-bottom: 1px solid var(--hairline-light);
}

.tl-meta {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.tl-period {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-primary);
}

.tl-org {
  font-size: 13px;
  color: var(--ink-secondary);
}

.tl-role {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.02em;
  margin-bottom: 8px;
}

.tl-desc {
  font-size: 15px;
  line-height: 1.6;
  color: var(--ink-secondary);
  margin-bottom: 14px;
}

.tl-icons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

/* Tools Strip */
.tools-block {
  padding: 68px 0;
  border-bottom: 1px solid var(--hairline-light);
}

.tools-head {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 28px;
}

.tools-head h3 {
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.025em;
}

.tools-head p {
  font-size: 15px;
  color: var(--ink-secondary);
}

.tools-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(156px, 1fr));
  gap: 12px;
}

.tool-tile {
  background: var(--bg-stone);
  border: 1px solid var(--hairline-light);
  border-radius: 14px;
  padding: 10px 12px;
  display: flex;
  align-items: center;
}

/* Testimonials */
.testimonials-block {
  padding-top: 68px;
}

.testimonials-block .eyebrow {
  color: var(--blue);
  margin-bottom: 20px;
}

.testimonials-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

.quote-card {
  background: var(--bg-stone);
  border: 1px solid var(--hairline-light);
  border-radius: var(--radius-lg);
  padding: 32px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
}

.quote-text {
  font-size: 16px;
  line-height: 1.65;
  color: var(--ink-primary);
  letter-spacing: -0.01em;
}

.quote-author {
  display: flex;
  align-items: center;
  gap: 12px;
}

.author-badge {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--ink-primary);
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.author-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--ink-primary);
}

.author-role {
  font-size: 13px;
  color: var(--ink-secondary);
}

@media (min-width: 768px) {
  .timeline-row {
    grid-template-columns: 200px 1fr;
    gap: 28px;
  }

  .testimonials-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
  }

  .quote-card {
    padding: 36px;
  }
}

@media (min-width: 960px) {
  .about-grid {
    grid-template-columns: 0.85fr 1.15fr;
    gap: 64px;
    align-items: start;
  }

  .about-sticky {
    position: sticky;
    top: 96px;
  }
}

@media (max-width: 640px) {
  .about-section {
    padding: 72px 0 84px;
  }
}
</style>
