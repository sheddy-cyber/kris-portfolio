<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="project"
        class="modal-backdrop"
        role="dialog"
        aria-modal="true"
        :aria-label="project.fullName || project.name"
        @click.self="$emit('close')"
      >
        <div class="modal-sheet">
          <div class="sheet-topbar">
            <div class="sheet-meta">
              <span class="sheet-badge">
                {{ project.category === 'client' ? 'Client Work' : 'Personal Project' }}
              </span>
              <span class="sheet-sep" aria-hidden="true">·</span>
              <span class="sheet-type">{{ project.type === 'mobile' ? 'Mobile App' : 'Web' }}</span>
              <span class="sheet-sep" aria-hidden="true">·</span>
              <span class="sheet-year">{{ project.year }}</span>
            </div>

            <button
              type="button"
              class="sheet-close"
              aria-label="Close case study"
              @click="$emit('close')"
            >
              <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
              </svg>
            </button>
          </div>

          <div class="sheet-body">
            <header class="sheet-header">
              <p class="sheet-role">{{ project.roleLabel }}</p>
              <h2 class="sheet-title">{{ project.fullName || project.name }}</h2>
              <p class="sheet-desc">{{ project.desc }}</p>
            </header>

            <div class="sheet-preview">
              <img
                :src="project.thumbnail || '/projects/project-placeholder.jpg'"
                :alt="project.fullName || project.name"
              />
            </div>

            <div v-if="project.metrics?.length" class="sheet-metrics">
              <div v-for="m in project.metrics" :key="m.label" class="metric-card">
                <span class="metric-val">{{ m.val }}</span>
                <span class="metric-lbl">{{ m.label }}</span>
              </div>
            </div>

            <div class="sheet-section">
              <h3>Overview &amp; System Design</h3>
              <p>{{ project.architecture }}</p>
            </div>

            <div v-if="project.challenges?.length" class="sheet-section">
              <h3>Key Challenges Solved</h3>
              <div class="challenges-grid">
                <div v-for="(ch, i) in project.challenges" :key="i" class="challenge-card">
                  <h4>{{ ch.title }}</h4>
                  <p>{{ ch.desc }}</p>
                </div>
              </div>
            </div>

            <div class="sheet-section">
              <h3>Tools &amp; Technologies</h3>
              <div class="sheet-tech-list">
                <template v-for="item in project.stack" :key="item">
                  <div class="stack-item">
                    <TechIcon
                      v-if="resolveTechIconKey(item)"
                      :iconKey="resolveTechIconKey(item)"
                      size="sm"
                    />
                    <span>{{ item }}</span>
                  </div>
                </template>
              </div>
            </div>

            <footer class="sheet-footer">
              <a
                v-if="project.liveUrl"
                :href="project.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="footer-btn primary"
              >
                <span>Visit live site</span>
                <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
                  <path d="M5 11L11 5M11 5H6M11 5v5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </a>
              <a
                v-if="project.githubUrl"
                :href="project.githubUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="footer-btn secondary"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                <span>View on GitHub</span>
              </a>
            </footer>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { watch, onUnmounted } from 'vue'
import TechIcon from './TechIcon.vue'
import { resolveTechIconKey } from '../data/techIcons'

const props = defineProps({
  project: { type: Object, default: null },
})

const emit = defineEmits(['close'])

function onKeyDown(e) {
  if (e.key === 'Escape' && props.project) {
    emit('close')
  }
}

watch(
  () => props.project,
  (val) => {
    if (val) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKeyDown)
    } else {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  },
  { immediate: true }
)

onUnmounted(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKeyDown)
})
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(0, 0, 0, 0.56);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.modal-sheet {
  width: 100%;
  max-width: 820px;
  max-height: min(88vh, 920px);
  background: #ffffff;
  color: var(--ink-primary);
  border-radius: 26px;
  box-shadow: 0 32px 90px rgba(0, 0, 0, 0.32);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.sheet-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 28px;
  border-bottom: 1px solid var(--hairline-light);
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  flex-shrink: 0;
}

.sheet-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--ink-secondary);
}

.sheet-badge {
  font-weight: 600;
  color: var(--ink-primary);
}

.sheet-close {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: none;
  background: var(--bg-stone);
  color: var(--ink-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.16s ease, transform 0.16s ease;
}

.sheet-close:hover {
  background: #e5e5ea;
  transform: scale(1.04);
}

.sheet-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 32px 28px 36px;
  display: block;
}

.sheet-body > * + * {
  margin-top: 28px;
}

@media (min-width: 640px) {
  .sheet-body {
    padding: 36px 40px 44px;
  }
}

.sheet-role {
  font-size: 13px;
  font-weight: 600;
  color: var(--blue);
  margin-bottom: 6px;
}

.sheet-title {
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif;
  font-size: clamp(1.75rem, 3.2vw, 2.35rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.1;
  margin-bottom: 12px;
}

.sheet-desc {
  font-size: 16px;
  line-height: 1.6;
  color: var(--ink-secondary);
}

.sheet-preview {
  width: 100%;
  aspect-ratio: 2.14 / 1;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid var(--hairline-light);
  background: var(--bg-stone);
  box-shadow: var(--shadow-device);
}

.sheet-preview img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: top center;
}

.sheet-metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

@media (max-width: 560px) {
  .sheet-metrics {
    grid-template-columns: 1fr;
  }
}

.metric-card {
  background: var(--bg-stone);
  border-radius: 16px;
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.metric-val {
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: var(--ink-primary);
}

.metric-lbl {
  font-size: 13px;
  color: var(--ink-secondary);
}

.sheet-section h3 {
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.02em;
  margin-bottom: 10px;
  color: var(--ink-primary);
}

.sheet-section > p {
  font-size: 15px;
  line-height: 1.65;
  color: var(--ink-secondary);
}

.challenges-grid {
  display: grid;
  gap: 12px;
}

.challenge-card {
  background: var(--bg-stone);
  border-radius: 16px;
  padding: 18px 20px;
}

.challenge-card h4 {
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.015em;
  margin-bottom: 6px;
  color: var(--ink-primary);
}

.challenge-card p {
  font-size: 14px;
  line-height: 1.6;
  color: var(--ink-secondary);
}

.sheet-tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.stack-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--bg-stone);
  padding: 6px 12px;
  border-radius: 9999px;
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-primary);
}

.sheet-footer {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--hairline-light);
}

.footer-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 22px;
  border-radius: var(--radius-pill);
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  transition: transform 0.18s ease, background-color 0.18s ease;
}

.footer-btn.primary {
  background: var(--blue);
  color: #ffffff;
}

.footer-btn.primary:hover {
  background: var(--blue-hover);
  transform: translateY(-1px);
}

.footer-btn.secondary {
  background: var(--bg-stone);
  color: var(--ink-primary);
}

.footer-btn.secondary:hover {
  background: #e5e5ea;
}

/* Modal Transitions */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.24s ease;
}

.modal-enter-active .modal-sheet,
.modal-leave-active .modal-sheet {
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.24s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-sheet,
.modal-leave-to .modal-sheet {
  transform: translateY(16px) scale(0.98);
  opacity: 0;
}
</style>
