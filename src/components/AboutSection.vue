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
          <li
            v-for="(item, i) in experience"
            :key="item.organization + item.period"
            class="exp reveal"
            :class="{ open: !isPhone || openExp === i }"
          >
            <!-- Phones: a timeline where each role opens on tap -->
            <button
              v-if="isPhone"
              type="button"
              class="exp-toggle"
              :aria-expanded="openExp === i"
              @click="openExp = openExp === i ? -1 : i"
            >
              <span class="exp-period">{{ item.period }}</span>
              <span class="exp-role">{{ item.role }}</span>
              <span class="exp-org">{{ item.organization }}</span>
              <span class="exp-chev" aria-hidden="true"></span>
            </button>
            <p v-else class="exp-period">{{ item.period }}</p>
            <div v-show="!isPhone || openExp === i" class="exp-body">
              <h4 v-if="!isPhone" class="exp-role">{{ item.role }}, <span>{{ item.organization }}</span></h4>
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
        <div class="quotes-head">
          <SnapDots class="quote-dots" :target="quotesEl" :count="testimonials.length" />
        </div>
        <div ref="quotesEl" class="quotes snap-track">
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
import { ref } from 'vue'
import { contactInfo, coreTools, experience, testimonials } from '../data/portfolio'
import { useMedia } from '../composables/useMedia'
import TechIcon from './TechIcon.vue'
import SnapDots from './SnapDots.vue'

const isPhone = useMedia()
const openExp = ref(0)
const quotesEl = ref(null)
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
  padding-top: 20px;
}

.quotes-head {
  display: none;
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

}

/* ---------- Phones ---------- */
@media (max-width: 859px) {
  .block {
    margin-top: 64px;
  }

  .bio p {
    font-size: 17px;
  }

  /* Experience as a timeline */
  .exp-list {
    position: relative;
    padding-top: 8px;
  }

  .exp-list::before {
    content: '';
    position: absolute;
    left: 5px;
    top: 30px;
    bottom: 30px;
    width: 1.5px;
    background: var(--line);
  }

  .exp {
    position: relative;
    display: block;
    padding: 0 0 0 28px;
    border-bottom: none;
  }

  .exp::before {
    content: '';
    position: absolute;
    left: 0;
    top: 22px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--bg);
    border: 2px solid var(--line);
    transition: border-color 0.3s ease, background-color 0.3s ease;
  }

  .exp.open::before {
    border-color: var(--accent);
    background: var(--accent);
  }

  .exp-toggle {
    position: relative;
    width: 100%;
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 2px 12px;
    padding: 16px 0;
    border: none;
    background: none;
    color: inherit;
    font: inherit;
    letter-spacing: inherit;
    text-align: left;
    cursor: pointer;
  }

  .exp-toggle .exp-period {
    grid-column: 1;
    font-size: 13px;
  }

  .exp-toggle .exp-role {
    grid-column: 1;
    font-size: 18px;
    margin: 0;
  }

  .exp-org {
    grid-column: 1;
    font-size: 15px;
    color: var(--text-2);
  }

  .exp-chev {
    grid-column: 2;
    grid-row: 1 / span 3;
    align-self: center;
    width: 9px;
    height: 9px;
    border-right: 1.8px solid var(--text-3);
    border-bottom: 1.8px solid var(--text-3);
    transform: translateY(-3px) rotate(45deg);
    transition: transform 0.35s var(--ease-out);
  }

  .exp.open .exp-chev {
    transform: translateY(2px) rotate(225deg);
  }

  .exp-body {
    padding-bottom: 20px;
    animation: expOpen 0.4s var(--ease-out);
  }

  .exp-desc {
    font-size: 15px;
    margin-bottom: 12px;
  }

  @keyframes expOpen {
    from {
      opacity: 0;
      transform: translateY(-6px);
    }
  }

  /* Tools as an app-icon grid */
  .tools-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 20px 8px;
    padding-top: 24px;
  }

  .tools-grid li {
    padding: 0;
    border-bottom: none;
    display: flex;
    justify-content: center;
  }

  .tools-grid :deep(.tech-chip) {
    flex-direction: column;
    gap: 7px;
    width: 100%;
  }

  .tools-grid :deep(.tech-chip-glyph) {
    width: 54px;
    height: 54px;
    padding: 12px;
    border-radius: 15px;
  }

  .tools-grid :deep(.tech-chip-label) {
    width: 100%;
    font-size: 11.5px;
    line-height: 1.25;
    text-align: center;
    white-space: normal;
    color: var(--text-2);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  /* Testimonials as swipeable cards */
  .quotes-head {
    display: flex;
    justify-content: flex-end;
    margin-top: -38px;
    margin-bottom: 18px;
  }

  .quotes {
    padding-top: 0;
    align-items: stretch;
  }

  .quote {
    width: min(calc(100vw - 2 * var(--gutter) - 28px), 420px);
    display: flex;
    flex-direction: column;
    padding: 22px;
    border-radius: 20px;
    background: var(--bg-alt);
  }

  .quote blockquote {
    font-size: 16px;
  }

  .quote figcaption {
    margin-top: auto;
  }
}

@media (min-width: 860px) {
  .quotes {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 48px;
    overflow: visible;
    margin: 0;
    padding: 32px 0 0;
  }
}
</style>
