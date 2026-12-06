<template>
  <section id="about" class="section">
    <div class="container">
      <div class="about-intro">
        <h2 class="section-title reveal">About</h2>
        <div class="bio reveal" style="--d: 0.08s">
          <p>
            I started as a graphic designer in 2018, making flyers, brochures and brand layouts.
            After that I studied Computer and Robotics Education at UNN, taught computer science
            at CEDEC International Schools, and moved into building websites and apps full time.
          </p>
          <p>
            Today I build websites for organisations, work on my own products under PYTHRON, and
            teach web design at IFIXDIGITAL Academy. Because of the design background, I usually
            sketch a layout before I write any code.
          </p>
          <a :href="contactInfo.cvUrl" :download="contactInfo.cvName" target="_blank" class="btn btn-outline btn-sm">
            Download CV
          </a>
        </div>
      </div>

      <!-- Experience -->
      <div class="block">
        <h3 class="block-title reveal">Experience</h3>
        <ol class="exp-list">
          <li v-for="item in experience" :key="item.organization + item.period" class="exp reveal">
            <p class="exp-period">{{ item.period }}</p>
            <div class="exp-body">
              <h4 class="exp-role">{{ item.role }}, <span>{{ item.organization }}</span></h4>
              <p class="exp-desc">{{ item.desc }}</p>
              <div class="exp-icons" aria-label="Tools used">
                <TechIcon v-for="icon in item.icons" :key="icon" :iconKey="icon" size="sm" />
              </div>
            </div>
          </li>
        </ol>
      </div>

      <!-- Tools -->
      <div class="block">
        <h3 class="block-title reveal">Tools I use most</h3>
        <ul class="tools-grid reveal">
          <li v-for="tool in coreTools" :key="tool">
            <TechIcon :iconKey="tool" size="md" showLabel />
          </li>
        </ul>
      </div>

      <!-- Testimonials -->
      <div class="block">
        <h3 class="block-title reveal">What clients say</h3>
        <div class="quotes">
          <figure v-for="(t, i) in testimonials" :key="t.author" class="quote reveal" :style="{ '--d': `${i * 0.08}s` }">
            <blockquote>“{{ t.quote }}”</blockquote>
            <figcaption>
              <strong>{{ t.author }}</strong>
              <span>{{ t.role }}</span>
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
.about-intro {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
}

.bio p {
  font-size: clamp(1.125rem, 1.6vw, 1.3125rem);
  line-height: 1.55;
  color: var(--text-2);
  max-width: 56ch;
  margin-bottom: 18px;
}

.bio p:first-child {
  color: var(--text);
}

.bio .btn {
  margin-top: 8px;
}

.block {
  margin-top: 96px;
}

.block-title {
  font-size: 24px;
  font-weight: 600;
  letter-spacing: -0.03em;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--line);
}

/* Experience */
.exp-list {
  list-style: none;
}

.exp {
  display: grid;
  grid-template-columns: 1fr;
  gap: 6px;
  padding: 28px 0;
  border-bottom: 1px solid var(--line-soft);
}

.exp-period {
  font-size: 15px;
  color: var(--text-2);
  font-variant-numeric: tabular-nums;
}

.exp-role {
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.02em;
  margin-bottom: 8px;
}

.exp-role span {
  font-weight: 400;
  color: var(--text-2);
}

.exp-desc {
  font-size: 16px;
  line-height: 1.6;
  color: var(--text-2);
  max-width: 62ch;
  margin-bottom: 14px;
}

.exp-icons {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

/* Tools */
.tools-grid {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 16px;
}

.tools-grid li {
  padding: 14px 0;
  border-bottom: 1px solid var(--line-soft);
}

/* Testimonials */
.quotes {
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  padding-top: 32px;
}

.quote blockquote {
  font-size: 18px;
  line-height: 1.6;
  margin-bottom: 18px;
}

.quote figcaption {
  display: flex;
  flex-direction: column;
  font-size: 15px;
}

.quote figcaption span {
  color: var(--text-2);
}

@media (min-width: 700px) {
  .tools-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 860px) {
  .about-intro {
    grid-template-columns: 0.75fr 1.25fr;
    gap: 48px;
  }

  .exp {
    grid-template-columns: 0.75fr 1.25fr;
    gap: 48px;
  }

  .tools-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0 24px;
  }

  .quotes {
    grid-template-columns: 1fr 1fr;
    gap: 48px;
  }
}

@media (max-width: 640px) {
  .block {
    margin-top: 72px;
  }
}
</style>
