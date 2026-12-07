<template>
  <section id="work" class="section works-section">
    <div class="container">
      <div class="section-head reveal">
        <h2 class="section-title">Work</h2>
        <p class="section-lead">
          {{ clientProjects.length }} websites built for clients and {{ personalProjects.length }} products of my own.
          Open any project to see how it was built.
        </p>
      </div>

      <div class="work-layout">
        <!-- Project rows -->
        <div class="work-list">
          <template v-for="(project, i) in projects" :key="project.id">
            <p v-if="i === 0 || projects[i - 1].category !== project.category" class="group-label">
              {{ project.category === 'client' ? 'Client work' : 'Personal projects' }}
            </p>

            <article
              :id="`project-${project.id}`"
              :ref="(el) => (itemEls[i] = el)"
              class="work-item"
              :class="{ active: activeIndex === i }"
            >
              <button
                type="button"
                class="item-shot"
                :aria-label="`Open case study for ${project.name}`"
                @click="$emit('select-project', project)"
              >
                <span class="frame">
                  <span class="frame-bar" aria-hidden="true"><i></i><i></i><i></i></span>
                  <img
                    :src="project.thumbnail"
                    :alt="`${project.name} screenshot`"
                    :style="project.thumbnailFit && { objectFit: project.thumbnailFit }"
                    loading="lazy"
                  />
                </span>
              </button>

              <p class="item-meta">
                <span>{{ project.roleLabel }}</span>
                <span aria-hidden="true">·</span>
                <span>{{ project.type === 'mobile' ? 'Mobile app' : 'Website' }}</span>
                <span aria-hidden="true">·</span>
                <span>{{ project.year }}</span>
              </p>
              <h3 class="item-title">
                <button type="button" @click="$emit('select-project', project)">{{ project.name }}</button>
              </h3>
              <p class="item-summary">{{ project.summary }}</p>

              <div class="item-tech" aria-label="Built with">
                <TechIcon v-for="icon in project.techIcons" :key="icon" :iconKey="icon" size="sm" />
              </div>

              <div class="item-actions">
                <button type="button" class="btn btn-dark btn-sm" @click="$emit('select-project', project)">
                  Read case study
                </button>
                <a
                  v-if="project.liveUrl"
                  :href="project.liveUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-link"
                >
                  {{ project.type === 'mobile' ? 'See the app' : 'Visit site' }}
                  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true">
                    <path d="M5 11L11 5M11 5H6M11 5v5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </a>
              </div>
            </article>
          </template>
        </div>

        <!-- Pinned preview (desktop only; rows carry their own image on smaller screens) -->
        <div class="work-stage" aria-hidden="true">
          <div class="stage-inner">
            <button type="button" class="stage-frame" tabindex="-1" @click="$emit('select-project', projects[activeIndex])">
              <span class="stage-bar">
                <i></i><i></i><i></i>
                <span class="stage-url">{{ prettyUrl(projects[activeIndex].liveUrl) }}</span>
              </span>
              <span class="stage-screen">
                <img
                  v-for="(project, i) in projects"
                  :key="project.id"
                  :src="project.thumbnail"
                  alt=""
                  :style="project.thumbnailFit && { objectFit: project.thumbnailFit }"
                  :class="i < activeIndex ? 'above' : i > activeIndex ? 'below' : 'current'"
                />
              </span>
            </button>

            <div class="stage-caption">
              <span class="stage-name">{{ projects[activeIndex].name }}</span>
              <div class="stage-ticks">
                <button
                  v-for="(project, i) in projects"
                  :key="project.id"
                  type="button"
                  tabindex="-1"
                  :class="{ on: i === activeIndex }"
                  :title="project.name"
                  @click="goTo(i)"
                ></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { projects, clientProjects, personalProjects } from '../data/projects'
import { scrollToTarget } from '../composables/useLenis'
import TechIcon from './TechIcon.vue'

defineEmits(['select-project'])

const activeIndex = ref(0)
const itemEls = ref([])

function prettyUrl(url = '') {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}

function goTo(i) {
  const el = itemEls.value[i]
  if (!el) return
  const y = el.getBoundingClientRect().top + window.scrollY - (window.innerHeight - el.offsetHeight) / 2
  scrollToTarget(Math.max(0, Math.round(y)))
}

// The active project is the row closest to the middle of the viewport
let raf = null
function update() {
  raf = null
  const mid = window.innerHeight / 2
  let best = 0
  let bestDist = Infinity
  itemEls.value.forEach((el, i) => {
    if (!el) return
    const r = el.getBoundingClientRect()
    const d = Math.abs(r.top + r.height / 2 - mid)
    if (d < bestDist) {
      bestDist = d
      best = i
    }
  })
  activeIndex.value = best
}

function onScroll() {
  if (!raf) raf = requestAnimationFrame(update)
}

onMounted(() => {
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (raf) cancelAnimationFrame(raf)
})
</script>

<style scoped>
.work-layout {
  display: grid;
  grid-template-columns: 1fr;
}

.group-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-2);
  padding-bottom: 12px;
  border-bottom: 1px solid var(--line);
}

.group-label:not(:first-child) {
  margin-top: 64px;
}

/* ---------- Rows ---------- */
.work-item {
  padding: 32px 0 48px;
  border-bottom: 1px solid var(--line-soft);
}

.work-item:last-child {
  border-bottom: none;
}

.item-shot {
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  margin-bottom: 24px;
}

.frame {
  display: block;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--line);
  background: var(--surface-2);
}

.frame-bar {
  display: flex;
  gap: 5px;
  padding: 8px 10px;
  border-bottom: 1px solid var(--line-soft);
}

.frame-bar i,
.stage-bar i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--surface-3);
}

.frame img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: left top;
}

.item-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 14px;
  color: var(--text-2);
  margin-bottom: 6px;
}

.item-title {
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.1;
  margin-bottom: 12px;
}

.item-title button {
  font: inherit;
  letter-spacing: inherit;
  color: inherit;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  text-align: left;
}

.item-title button:hover {
  color: var(--accent);
}

.item-summary {
  font-size: 17px;
  line-height: 1.55;
  color: var(--text-2);
  max-width: 48ch;
  margin-bottom: 20px;
}

.item-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 24px;
}

.item-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
}

.work-stage {
  display: none;
}

/* ---------- Desktop: rows on the left, pinned screen on the right ---------- */
@media (min-width: 960px) {
  .work-layout {
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
    gap: 64px;
  }

  .work-item {
    min-height: 62vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 48px 0;
    border-bottom: none;
    opacity: 0.3;
    transition: opacity 0.5s ease;
  }

  .work-item.active,
  .work-item:hover,
  .work-item:focus-within {
    opacity: 1;
  }

  .item-shot {
    display: none;
  }

  .group-label:not(:first-child) {
    margin-top: 24px;
  }

  .work-stage {
    display: block;
    position: relative;
  }

  .stage-inner {
    --stage-h: 470px;
    position: sticky;
    top: max(calc(var(--nav-h) + 16px), calc(var(--nav-h) + (100vh - var(--nav-h) - var(--stage-h)) / 2));
  }

  .stage-frame {
    display: block;
    width: 100%;
    padding: 0;
    border: 1px solid var(--line);
    border-radius: 16px;
    overflow: hidden;
    background: var(--surface-2);
    box-shadow: var(--shadow);
    cursor: pointer;
    text-align: left;
    color: inherit;
  }

  .stage-bar {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 10px 14px;
    border-bottom: 1px solid var(--line-soft);
  }

  .stage-url {
    flex: 1;
    margin-right: 32px;
    text-align: center;
    font-size: 12px;
    color: var(--text-2);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .stage-screen {
    position: relative;
    display: block;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    background: var(--surface-3);
  }

  .stage-screen img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: left top;
    transition: clip-path 0.8s var(--ease-out), transform 1s var(--ease-out);
  }

  .stage-screen img.current {
    clip-path: inset(0 0 0 0);
    transform: scale(1);
    z-index: 2;
  }

  .stage-screen img.below {
    clip-path: inset(100% 0 0 0);
    transform: scale(1.05);
    z-index: 1;
  }

  .stage-screen img.above {
    clip-path: inset(0 0 100% 0);
    transform: scale(1.05);
    z-index: 1;
  }

  .stage-caption {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-top: 16px;
  }

  .stage-name {
    font-size: 14px;
    font-weight: 500;
    color: var(--text-2);
  }

  .stage-ticks {
    display: flex;
    gap: 6px;
  }

  .stage-ticks button {
    width: 18px;
    height: 4px;
    padding: 0;
    border: none;
    border-radius: 2px;
    background: var(--surface-3);
    cursor: pointer;
    transition: background-color 0.3s ease, width 0.4s var(--ease-out);
  }

  .stage-ticks button.on {
    width: 36px;
    background: var(--text);
  }
}
</style>
