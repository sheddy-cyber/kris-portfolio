<template>
  <section id="work" class="works-section">
    <div class="container">
      <div class="works-head reveal">
        <div class="works-head-copy">
          <p class="eyebrow">Selected Work</p>
          <h2 class="section-title">Built for clients and<br />everyday users.</h2>
        </div>

        <div class="segmented" role="tablist" aria-label="Filter projects by category">
          <button
            v-for="tab in tabs"
            :key="tab.value"
            type="button"
            role="tab"
            :aria-selected="activeTab === tab.value"
            class="seg-btn"
            :class="{ active: activeTab === tab.value }"
            @click="activeTab = tab.value"
          >
            <span>{{ tab.label }}</span>
            <span class="seg-count">{{ tab.count }}</span>
          </button>
        </div>
      </div>

      <!-- CLIENT WORK -->
      <div v-if="activeTab === 'all' || activeTab === 'client'" class="work-group">
        <div class="group-header reveal">
          <div>
            <h3 class="group-title">Client Work</h3>
            <p class="group-sub">Websites designed and launched for organizations, schools, and local businesses.</p>
          </div>
          <span class="group-pill">3 projects</span>
        </div>

        <div class="client-layout">
          <!-- Featured Client Card (RUGAN) -->
          <article
            v-if="featuredClient"
            class="project-card client-featured reveal"
            tabindex="0"
            role="button"
            :aria-label="`Open case study for ${featuredClient.name}`"
            @click="$emit('select-project', featuredClient)"
            @keydown.enter="$emit('select-project', featuredClient)"
          >
            <div class="card-content">
              <div class="card-meta">
                <span>{{ featuredClient.roleLabel }}</span>
                <span aria-hidden="true">·</span>
                <span>{{ featuredClient.year }}</span>
              </div>
              <h4 class="card-title featured-title">{{ featuredClient.name }}</h4>
              <p class="card-summary">{{ featuredClient.summary }}</p>

              <div class="card-tech" aria-label="Technologies used" @click.stop>
                <TechIcon
                  v-for="icon in featuredClient.techIcons"
                  :key="icon"
                  :iconKey="icon"
                  size="md"
                />
              </div>

              <div class="card-actions">
                <span class="action-primary">
                  Read case study
                  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
                    <path d="M6 3.5L10.5 8 6 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
                <a
                  :href="featuredClient.liveUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="action-ext"
                  @click.stop
                >
                  Visit site
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                    <path d="M5 11L11 5M11 5H6M11 5v5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </a>
              </div>
            </div>

            <div class="card-visual featured-visual">
              <div class="browser-frame">
                <div class="browser-dots" aria-hidden="true">
                  <span></span><span></span><span></span>
                </div>
                <img
                  :src="featuredClient.thumbnail"
                  :alt="featuredClient.fullName"
                />
              </div>
            </div>
          </article>

          <!-- Remaining 2 Client Cards -->
          <div class="client-pair">
            <article
              v-for="project in otherClients"
              :key="project.id"
              class="project-card client-card reveal"
              tabindex="0"
              role="button"
              :aria-label="`Open case study for ${project.name}`"
              @click="$emit('select-project', project)"
              @keydown.enter="$emit('select-project', project)"
            >
              <div class="card-visual">
                <div class="browser-frame">
                  <div class="browser-dots" aria-hidden="true">
                    <span></span><span></span><span></span>
                  </div>
                  <img
                    :src="project.thumbnail"
                    :alt="project.fullName"
                  />
                </div>
              </div>

              <div class="card-content">
                <div class="card-meta">
                  <span>{{ project.roleLabel }}</span>
                  <span aria-hidden="true">·</span>
                  <span>{{ project.year }}</span>
                </div>
                <h4 class="card-title">{{ project.name }}</h4>
                <p class="card-summary">{{ project.summary }}</p>

                <div class="card-tech" aria-label="Technologies used" @click.stop>
                  <TechIcon
                    v-for="icon in project.techIcons"
                    :key="icon"
                    :iconKey="icon"
                    size="sm"
                  />
                </div>

                <div class="card-actions">
                  <span class="action-primary">
                    Read case study
                    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
                      <path d="M6 3.5L10.5 8 6 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  </span>
                  <a
                    :href="project.liveUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="action-ext"
                    @click.stop
                  >
                    Visit site
                    <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                      <path d="M5 11L11 5M11 5H6M11 5v5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>

      <!-- PERSONAL PROJECTS -->
      <div
        v-if="activeTab === 'all' || activeTab === 'personal'"
        class="work-group"
        :class="{ 'group-spaced': activeTab === 'all' }"
      >
        <div class="group-header reveal">
          <div>
            <h3 class="group-title">Personal Projects</h3>
            <p class="group-sub">Products I built from scratch to solve everyday problems in shops, classrooms, and daily life.</p>
          </div>
          <span class="group-pill">5 projects</span>
        </div>

        <div class="personal-bento">
          <article
            v-for="(project, index) in personalProjects"
            :key="project.id"
            class="project-card personal-card reveal"
            :class="index < 2 ? 'bento-wide' : 'bento-compact'"
            tabindex="0"
            role="button"
            :aria-label="`Open case study for ${project.name}`"
            @click="$emit('select-project', project)"
            @keydown.enter="$emit('select-project', project)"
          >
            <div class="card-visual">
              <div class="browser-frame">
                <div class="browser-dots" aria-hidden="true">
                  <span></span><span></span><span></span>
                </div>
                <img
                  :src="project.thumbnail"
                  :alt="project.fullName"
                />
              </div>
            </div>

            <div class="card-content">
              <div class="card-meta">
                <span>{{ project.roleLabel }}</span>
                <span aria-hidden="true">·</span>
                <span>{{ project.type === 'mobile' ? 'Mobile' : 'Web' }}</span>
                <span aria-hidden="true">·</span>
                <span>{{ project.year }}</span>
              </div>
              <h4 class="card-title">{{ project.name }}</h4>
              <p class="card-summary">{{ project.summary }}</p>

              <div class="card-tech" aria-label="Technologies used" @click.stop>
                <TechIcon
                  v-for="icon in project.techIcons"
                  :key="icon"
                  :iconKey="icon"
                  size="sm"
                />
              </div>

              <div class="card-actions">
                <span class="action-primary">
                  Read case study
                  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
                    <path d="M6 3.5L10.5 8 6 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
                <a
                  :href="project.liveUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="action-ext"
                  @click.stop
                >
                  {{ project.type === 'mobile' ? 'View app' : 'Visit site' }}
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                    <path d="M5 11L11 5M11 5H6M11 5v5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { clientProjects, personalProjects, projects } from '../data/projects'
import TechIcon from './TechIcon.vue'

defineEmits(['select-project'])

const activeTab = ref('all')

const tabs = [
  { label: 'All', value: 'all', count: projects.length },
  { label: 'Client Work', value: 'client', count: clientProjects.length },
  { label: 'Personal', value: 'personal', count: personalProjects.length },
]

const featuredClient = computed(() => clientProjects[0] || null)
const otherClients = computed(() => clientProjects.slice(1))
</script>

<style scoped>
.works-section {
  background: var(--bg-white);
  color: var(--ink-primary);
  padding: 96px 0 112px;
}

.works-head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 56px;
}

.works-head-copy .eyebrow {
  margin-bottom: 10px;
  color: var(--blue);
}

.segmented {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: var(--bg-stone);
  padding: 5px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--hairline-light);
}

.seg-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  border: none;
  background: transparent;
  color: var(--ink-secondary);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: -0.01em;
  padding: 8px 16px;
  border-radius: var(--radius-pill);
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
}

.seg-btn:hover {
  color: var(--ink-primary);
}

.seg-btn.active {
  background: #ffffff;
  color: var(--ink-primary);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.seg-count {
  font-size: 11px;
  font-weight: 600;
  color: var(--ink-tertiary);
}

.seg-btn.active .seg-count {
  color: var(--blue);
}

.group-spaced {
  margin-top: 84px;
}

.group-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 20px;
  margin-bottom: 28px;
  border-bottom: 1px solid var(--hairline-light);
}

.group-title {
  font-size: clamp(1.375rem, 2.4vw, 1.75rem);
  font-weight: 600;
  letter-spacing: -0.028em;
  line-height: 1.15;
  margin-bottom: 6px;
}

.group-sub {
  font-size: 15px;
  color: var(--ink-secondary);
  letter-spacing: -0.01em;
}

.group-pill {
  font-size: 12px;
  font-weight: 500;
  color: var(--ink-secondary);
  background: var(--bg-stone);
  padding: 5px 12px;
  border-radius: var(--radius-pill);
  white-space: nowrap;
}

/* Shared Card Styles */
.project-card {
  background: var(--bg-stone);
  border: 1px solid var(--hairline-light);
  border-radius: var(--radius-lg);
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  cursor: pointer;
  transition: transform 0.35s var(--ease-out), box-shadow 0.35s var(--ease-out), border-color 0.25s ease;
}

.project-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-card-hover);
  border-color: var(--hairline-light-strong);
}

.browser-frame {
  background: #ffffff;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.07);
}

.browser-dots {
  height: 22px;
  padding: 0 10px;
  background: #fafafa;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  display: flex;
  align-items: center;
  gap: 5px;
}

.browser-dots span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #d8d8dd;
}

.browser-frame img {
  width: 100%;
  aspect-ratio: 2.14 / 1;
  object-fit: cover;
  object-position: top center;
  transition: transform 0.5s var(--ease-out);
}

.project-card:hover .browser-frame img {
  transform: scale(1.025);
}

.card-content {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.card-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 500;
  color: var(--ink-secondary);
  margin-bottom: 8px;
}

.card-title {
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif;
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.18;
  color: var(--ink-primary);
  margin-bottom: 10px;
}

.featured-title {
  font-size: clamp(1.625rem, 2.8vw, 2.125rem);
}

.card-summary {
  font-size: 15px;
  line-height: 1.58;
  color: var(--ink-secondary);
  margin-bottom: 26px;
}

.card-tech {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: auto;
  padding-bottom: 20px;
}

.card-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid var(--hairline-light);
}

.action-primary {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
  font-weight: 500;
  color: var(--blue);
}

.action-primary svg {
  transition: transform 0.2s ease;
}

.project-card:hover .action-primary svg {
  transform: translateX(3px);
}

.action-ext {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-secondary);
  text-decoration: none;
  padding: 5px 11px;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid var(--hairline-light);
  transition: color 0.16s ease, border-color 0.16s ease, background-color 0.16s ease;
}

.action-ext:hover {
  color: var(--ink-primary);
  border-color: var(--hairline-light-strong);
  background: #ffffff;
}

/* Client Work Layouts */
.client-layout {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.client-featured {
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;
}

.client-pair {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
}

/* Personal Bento Grid */
.personal-bento {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
}

@media (min-width: 768px) {
  .works-head {
    flex-direction: row;
    align-items: flex-end;
  }

  .project-card {
    padding: 28px;
  }

  .client-pair {
    grid-template-columns: repeat(2, 1fr);
  }

  .personal-bento {
    grid-template-columns: repeat(6, 1fr);
  }

  .bento-wide {
    grid-column: span 3;
  }

  .bento-compact {
    grid-column: span 3;
  }
}

@media (min-width: 960px) {
  .client-featured {
    grid-template-columns: 0.95fr 1.15fr;
    align-items: center;
    padding: 36px;
    gap: 40px;
  }

  .bento-wide {
    grid-column: span 3;
  }

  .bento-compact {
    grid-column: span 2;
  }
}

@media (max-width: 640px) {
  .works-section {
    padding: 72px 0 84px;
  }

  .group-header {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
