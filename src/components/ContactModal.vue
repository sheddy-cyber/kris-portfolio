<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="contactModal.open"
        class="modal-backdrop"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        @click.self="closeContact"
      >
        <div ref="sheetEl" class="modal-sheet" data-lenis-prevent>
          <div
            class="sheet-grab"
            aria-hidden="true"
            @touchstart.passive="drag.onTouchStart"
            @touchmove.passive="drag.onTouchMove"
            @touchend="drag.onTouchEnd"
            @touchcancel="drag.onTouchEnd"
          >
            <span></span>
          </div>
          <button type="button" class="sheet-close" aria-label="Close contact form" @click="closeContact">
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            </svg>
          </button>

          <div class="sheet-head">
            <span class="sheet-avatar" aria-hidden="true" v-html="portraitSvg"></span>
            <div>
              <h2 id="contact-modal-title" class="sheet-title">Get in touch</h2>
              <p class="sheet-sub">
                <template v-if="contactModal.service">About: <strong>{{ contactModal.service }}</strong>. </template>
                I'll reply within 12 hours.
              </p>
            </div>
          </div>

          <ContactForm uid="modal" :service="contactModal.service" />

          <p class="sheet-alt">
            Prefer email?
            <a :href="`mailto:${contactInfo.email}`">{{ contactInfo.email }}</a>
          </p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, watch, onUnmounted, nextTick } from 'vue'
import portraitSvg from '../assets/kris-portrait.svg?raw'
import { contactModal, closeContact } from '../composables/useContact'
import { lockScroll } from '../composables/useLenis'
import { useSheetDrag } from '../composables/useSheetDrag'
import { contactInfo } from '../data/portfolio'
import ContactForm from './ContactForm.vue'

// Phones: drag the sheet's top edge down to close it
const sheetEl = ref(null)
const drag = useSheetDrag(() => sheetEl.value, closeContact)

function onKey(e) {
  if (e.key === 'Escape') closeContact()
}

let lastFocus = null

watch(
  () => contactModal.open,
  (open) => {
    lockScroll(open)
    if (open) {
      lastFocus = document.activeElement
      window.addEventListener('keydown', onKey)
      // On touch screens, don't pop the keyboard up before the visitor has read the sheet
      if (!window.matchMedia('(pointer: coarse)').matches) {
        nextTick(() => document.querySelector('.modal-sheet input')?.focus({ preventScroll: true }))
      }
    } else {
      window.removeEventListener('keydown', onKey)
      lastFocus?.focus?.({ preventScroll: true })
    }
  }
)

onUnmounted(() => window.removeEventListener('keydown', onKey))
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: var(--overlay);
  backdrop-filter: blur(16px) saturate(140%);
  -webkit-backdrop-filter: blur(16px) saturate(140%);
}

.modal-sheet {
  position: relative;
  width: 100%;
  max-width: 600px;
  max-height: calc(100dvh - 32px);
  overflow-y: auto;
  padding: 32px 24px 24px;
  border-radius: var(--radius-lg);
  background: var(--surface);
  border: 1px solid var(--line);
  box-shadow: var(--shadow);
}

.sheet-close {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: var(--surface-2);
  color: var(--text);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.sheet-close:hover {
  background: var(--surface-3);
}

.sheet-head {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 26px;
  padding-right: 40px;
}

.sheet-avatar {
  flex-shrink: 0;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  overflow: hidden;
  background: var(--surface-2);
}

.sheet-avatar :deep(svg) {
  width: 100%;
  height: 100%;
  transform: scale(1.5) translateY(14%);
}

.sheet-avatar :deep(.tone-0) { fill: var(--tone-0); }
.sheet-avatar :deep(.tone-1) { fill: var(--tone-1); }
.sheet-avatar :deep(.tone-2) { fill: var(--tone-2); }
.sheet-avatar :deep(.tone-3) { fill: var(--tone-3); }
.sheet-avatar :deep(.tone-4) { fill: var(--tone-4); }
.sheet-avatar :deep(.tone-5) { fill: var(--tone-5); }

.sheet-title {
  font-size: clamp(1.6rem, 3.4vw, 2rem);
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.1;
  margin-bottom: 6px;
}

.sheet-sub {
  font-size: 15px;
  line-height: 1.55;
  color: var(--text-2);
}

.sheet-sub strong {
  color: var(--text);
  font-weight: 600;
}

.sheet-alt {
  margin-top: 18px;
  font-size: 13px;
  color: var(--text-3);
  text-align: center;
}

.sheet-alt a {
  color: var(--accent);
  text-decoration: none;
}

.sheet-grab {
  display: none;
}

@media (min-width: 640px) {
  .modal-sheet {
    padding: 40px;
  }
}

/* ---------- Phones: a bottom sheet ---------- */
@media (max-width: 639px) {
  .modal-backdrop {
    align-items: flex-end;
    padding: 0;
  }

  .modal-sheet {
    max-height: 94dvh;
    padding: 30px 20px calc(20px + env(safe-area-inset-bottom));
    border-radius: 22px 22px 0 0;
    border-bottom: none;
  }

  .sheet-grab {
    display: block;
    position: absolute;
    top: 0;
    left: 0;
    right: 64px;
    height: 30px;
    touch-action: none;
  }

  .sheet-grab span {
    position: absolute;
    top: 8px;
    left: calc(50% + 32px);
    width: 38px;
    height: 5px;
    margin-left: -19px;
    border-radius: 3px;
    background: var(--line);
  }

  .sheet-close {
    top: 14px;
    right: 14px;
  }

}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.35s ease;
}

.modal-enter-active .modal-sheet,
.modal-leave-active .modal-sheet {
  transition: transform 0.55s var(--ease-out), opacity 0.35s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-sheet {
  transform: translateY(24px);
  opacity: 0;
}

.modal-leave-to .modal-sheet {
  transform: translateY(12px);
  opacity: 0;
}

/* Phones: the sheet slides up from the bottom edge (after the default transition rules) */
@media (max-width: 639px) {
  .modal-enter-from .modal-sheet,
  .modal-leave-to .modal-sheet {
    transform: translateY(100%);
    opacity: 1;
  }
}
</style>
